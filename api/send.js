/* Terafence US website forms -> email via Microsoft Graph (sends as noreply@terafence.us).
   Vercel runs this file as a Node function at /api/send. It does the same job as forms/send.php
   (which the PHP test server uses), so both must keep the same rules.

   Settings (Vercel > Project > Settings > Environment Variables). Nothing secret is in this file.
     TF_MAILER_KEY   the private key (PEM) of the "Terafence Website Mailer" certificate. Required.
     TF_MAILER_CERT  the matching certificate (PEM). Required.
     TF_TEST_TO      optional. When set, every form email goes only to this address, marked [TEST].
   A PEM pasted as one line with \n in place of line breaks also works.
   Every lead is also saved privately in the project's Blob store as a CSV (see _leads.js).
   Backup: when this function cannot send the email itself (no mail settings yet), it passes the
   lead to forms/relay.php on the Pivot server, which emails info@ and saves the lead there. */

const crypto = require("crypto");
const { waitUntil } = require("@vercel/functions");
const { saveLead, rebuildCsv } = require("./_leads");

const TENANT = "002dd23d-eb18-42be-acfb-6fd7c03873b2";
const CLIENT_ID = "cb2bff35-3127-468d-82df-bf56df9be81f";
const SENDER = "noreply@terafence.us";

/* Every form email goes to info@terafence.us (Atul Kumar, 20 Nov 2026). */
const ROUTE_TO = "info@terafence.us";

/* Backup receiver on the Pivot server (KVM). It holds the mailer certificate and keeps the lead file. */
const RELAY_URL = "https://app.pivotmkg.com/terafence-us-optionb/forms/relay.php";

const TOPIC_TITLES = { certifications: "Certifications and compliance", custom: "Custom build", consultation: "Book a consultation", pilot: "Plan a pilot", demo: "Request a demo", quote: "Get a quote", datasheet: "Request the datasheet", contact: "Talk to Terafence" };
const SUPPORT_TYPES = { technical: "Technical Support", sales: "Sales Inquiry", product: "Product Information", general: "General Inquiry" };
const MODELS = { "tfg-121": "TFG-121", "tfg-1urp": "TFG-1URP", "tfg121-bf": "TFG121-BF", "tfg121-bsg": "TFG121-BSG", "tfg-vsecure": "TFG-VSecure" };

const RATE_MAX = 5;               // submissions
const RATE_WINDOW = 600 * 1000;   // per 10 minutes per IP (per running instance)
const MIN_FILL_MS = 2500;

const hits = new Map();
let tokenCache = null;

function out(res, code, body) {
  res.statusCode = code;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.end(JSON.stringify(body));
}

const ref = () => "TF-" + crypto.randomInt(100000, 1000000);

/* Pass the visitor's form to the backup receiver. Returns null when it did not take the lead. */
async function relay(input, reference) {
  try {
    const r = await fetch(RELAY_URL, {
      method: "POST", headers: { "Content-Type": "application/json", "X-TF-Relay": "www.terafence.us" },
      body: JSON.stringify({ ...input, ref: reference }), signal: AbortSignal.timeout(20000)
    });
    const j = await r.json().catch(() => ({}));
    if (r.status === 200 && j.ok) return { emailed: Boolean(j.emailed) };
    console.error("tf-form: relay " + r.status + " " + (j.error || ""));
  } catch (e) { console.error("tf-form: relay " + (e && e.message)); }
  return null;
}
const pem = v => String(v || "").replace(/\\n/g, "\n").trim();
const b64u = buf => Buffer.from(buf).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const esc = v => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

function clean(input, key, max = 200) {
  const v = input[key];
  if (typeof v !== "string") return "";
  return [...v.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "").trim()].slice(0, max).join("");
}

async function graphToken() {
  if (tokenCache && tokenCache.exp > Date.now() + 120000) return tokenCache.tok;
  const keyPem = pem(process.env.TF_MAILER_KEY), certPem = pem(process.env.TF_MAILER_CERT);
  if (!keyPem || !certPem) { console.error("tf-form: TF_MAILER_KEY or TF_MAILER_CERT is not set"); return null; }
  const x5t = b64u(Buffer.from(new crypto.X509Certificate(certPem).fingerprint.replace(/:/g, ""), "hex"));
  const aud = "https://login.microsoftonline.com/" + TENANT + "/oauth2/v2.0/token";
  const t = Math.floor(Date.now() / 1000);
  const si = b64u(JSON.stringify({ alg: "RS256", typ: "JWT", x5t })) + "." +
    b64u(JSON.stringify({ aud, iss: CLIENT_ID, sub: CLIENT_ID, jti: crypto.randomBytes(16).toString("hex"), nbf: t, exp: t + 300 }));
  const sig = crypto.createSign("RSA-SHA256").update(si).sign(keyPem);
  const r = await fetch(aud, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: CLIENT_ID, scope: "https://graph.microsoft.com/.default", grant_type: "client_credentials",
      client_assertion_type: "urn:ietf:params:oauth:client-assertion-type:jwt-bearer", client_assertion: si + "." + b64u(sig) })
  }).then(x => x.json()).catch(() => ({}));
  if (!r.access_token) { console.error("tf-form: token failed " + (r.error || "?")); return null; }
  tokenCache = { tok: r.access_token, exp: Date.now() + (Number(r.expires_in) || 3000) * 1000 };
  return r.access_token;
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return out(res, 405, { ok: false, error: "method" });

  /* same-site only */
  const host = String(req.headers["x-forwarded-host"] || req.headers.host || "").toLowerCase().replace(/:\d+$/, "");
  const from = String(req.headers.origin || req.headers.referer || "");
  let fromHost = "";
  try { fromHost = new URL(from).hostname.toLowerCase(); } catch (e) { /* empty */ }
  if (!fromHost || fromHost !== host) return out(res, 403, { ok: false, error: "origin" });

  let input = req.body;
  if (typeof input === "string") { try { input = JSON.parse(input.slice(0, 20000)); } catch (e) { input = null; } }
  if (!input || typeof input !== "object" || Array.isArray(input)) return out(res, 400, { ok: false, error: "bad request" });

  /* spam traps: hidden field must be empty, form must not be filled instantly. Bots get a fake success. */
  if (clean(input, "website") !== "" || (parseInt(input.elapsed, 10) || 0) < MIN_FILL_MS) return out(res, 200, { ok: true, ref: ref() });

  /* rate limit per IP */
  const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "0").split(",")[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter(x => x > now - RATE_WINDOW);
  if (recent.length >= RATE_MAX) return out(res, 429, { ok: false, error: "too many" });
  recent.push(now); hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();

  const email = clean(input, "email", 254);
  if (!/^[^\s@<>"',;]+@[^\s@<>"',;]+\.[A-Za-z]{2,}$/.test(email)) return out(res, 422, { ok: false, error: "email" });

  const reference = ref();
  const page = clean(input, "page", 300);
  let subject, rows, lead;

  if (input.form === "support") {
    const name = clean(input, "name", 120), company = clean(input, "company", 160), type = clean(input, "supportType", 20), msg = clean(input, "message", 5000);
    if (!name || !msg || !SUPPORT_TYPES[type]) return out(res, 422, { ok: false, error: "fields" });
    subject = "Website support request: " + SUPPORT_TYPES[type] + " from " + name + (company ? ", " + company : "");
    rows = { Category: SUPPORT_TYPES[type], Name: name, Email: email, Company: company || "-", Message: msg };
    lead = { Form: "Support", Request: SUPPORT_TYPES[type], Product: "", Name: name, Email: email, Company: company, Message: msg };
  } else {
    let topic = clean(input, "topic", 20); if (!TOPIC_TITLES[topic]) topic = "contact";
    const model = MODELS[clean(input, "model", 30)] || "";
    const first = clean(input, "first_name", 120), org = clean(input, "organization", 160);
    if (!first || !org) return out(res, 422, { ok: false, error: "fields" });
    subject = "Website: " + TOPIC_TITLES[topic] + (model ? " (" + model + ")" : "") + " from " + first + ", " + org;
    rows = { Request: TOPIC_TITLES[topic], Product: model || "-", "First name": first, "Work email": email, Organization: org };
    lead = { Form: "Contact", Request: TOPIC_TITLES[topic], Product: model, Name: first, Email: email, Company: org, Message: "" };
  }
  rows["Sent from page"] = page || "-";
  rows.Reference = reference;

  const testTo = String(process.env.TF_TEST_TO || "").trim();
  const to = testTo || ROUTE_TO;
  if (testTo) subject = "[TEST] " + subject + " (would go to " + ROUTE_TO + ")";

  let html = '<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#111">' +
    '<p style="margin:0 0 12px">New form submission from the Terafence US website. Reply to this email to answer the visitor directly.</p>' +
    '<table cellpadding="6" cellspacing="0" style="border-collapse:collapse">';
  for (const [k, v] of Object.entries(rows)) {
    html += '<tr><td style="border:1px solid #ddd;background:#f6f6f8;font-weight:bold;vertical-align:top;white-space:nowrap">' + esc(k) +
      '</td><td style="border:1px solid #ddd;">' + esc(v).replace(/\r?\n/g, "<br>") + "</td></tr>";
  }
  html += "</table></div>";

  const fullLead = { "Date (UTC)": new Date().toISOString().slice(0, 19).replace("T", " "), Reference: reference, ...lead, "Sent from page": page };

  let sent = false;
  const tok = await graphToken();
  if (tok) {
    const mail = { message: { subject, body: { contentType: "HTML", content: html }, toRecipients: [{ emailAddress: { address: to } }], replyTo: [{ emailAddress: { address: email } }] }, saveToSentItems: false };
    const r = await fetch("https://graph.microsoft.com/v1.0/users/" + encodeURIComponent(SENDER) + "/sendMail", {
      method: "POST", headers: { Authorization: "Bearer " + tok, "Content-Type": "application/json" }, body: JSON.stringify(mail)
    }).catch(() => null);
    sent = Boolean(r && r.status === 202);
    if (!sent) console.error("tf-form: sendMail " + (r ? r.status + " " + (await r.text().catch(() => "")).slice(0, 300) : "network error"));
  }

  /* no mail settings here (or the send failed): the backup receiver emails info@ and keeps the lead */
  let relayed = null;
  if (!sent) relayed = await relay(input, reference);

  /* the lead is saved even when the email fails, so it is never lost */
  fullLead["Email status"] = relayed ? (relayed.emailed ? "Emailed to " + ROUTE_TO + " by the backup server" : "Saved on the backup server, email failed")
    : !sent ? "Email failed" : (testTo ? "Test, sent to " + testTo : "Emailed to " + to);
  const saved = await saveLead(fullLead);
  if (saved) waitUntil(rebuildCsv()); // the CSV is updated after the visitor already has an answer

  /* the visitor only sees an error when the lead was neither emailed nor saved */
  if (!sent && !relayed && !saved) return out(res, 502, { ok: false, error: "send" });
  return out(res, 200, { ok: true, ref: reference });
};
