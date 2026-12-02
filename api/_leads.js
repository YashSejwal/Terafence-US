/* Lead storage for the Vercel site. Nothing here is reachable from the website: the leads can only be
   opened by someone with access to the Vercel project (Vercel > Storage > the Blob store).
     leads/...json                  one private file per form submission (never changed, so no lead is lost)
     terafence-website-leads.csv    every lead in one file for Excel, rebuilt after each submission
   Files whose names start with "_" are not published as addresses by Vercel, so this is only a helper.

   Setup (Vercel > Project > Storage): create a Blob store with access set to Private and connect it to
   this project. Vercel then adds BLOB_READ_WRITE_TOKEN by itself. */

const { put, list, get } = require("@vercel/blob");

const COLUMNS = ["Date (UTC)", "Reference", "Form", "Request", "Product", "Name", "Email", "Company", "Message", "Sent from page", "Email status"];
const PREFIX = "leads/";
const CSV_FILE = "terafence-website-leads.csv";

const enabled = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

/* Save one lead. Never throws: a storage problem must not stop the form. */
async function saveLead(lead) {
  if (!enabled()) { console.error("tf-leads: BLOB_READ_WRITE_TOKEN is not set, lead not saved " + lead.Reference); return false; }
  const stamp = lead["Date (UTC)"].replace(/[: ]/g, "-");
  try {
    await put(PREFIX + stamp + "-" + lead.Reference + ".json", JSON.stringify(lead), {
      access: "private", addRandomSuffix: true, contentType: "application/json"
    });
    return true;
  } catch (e) {
    console.error("tf-leads: save failed " + lead.Reference + " " + (e && e.message));
    return false;
  }
}

async function listLeadFiles() {
  const items = [];
  let cursor;
  do {
    const page = await list({ prefix: PREFIX, cursor, limit: 1000 });
    items.push(...page.blobs.filter(b => b.pathname.startsWith(PREFIX) && b.pathname.endsWith(".json")));
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return items;
}

/* Read every saved lead, oldest first. */
async function allLeads(items) {
  items = items || await listLeadFiles();
  const leads = [];
  for (let i = 0; i < items.length; i += 10) {
    const batch = await Promise.all(items.slice(i, i + 10).map(async b => {
      try {
        const r = await get(b.url, { access: "private", useCache: false });
        return r && r.statusCode === 200 ? JSON.parse(await new Response(r.stream).text()) : null;
      } catch (e) {
        console.error("tf-leads: read failed " + b.pathname + " " + (e && e.message));
        return null;
      }
    }));
    leads.push(...batch.filter(Boolean));
  }
  return leads.sort((a, b) => String(a["Date (UTC)"]).localeCompare(String(b["Date (UTC)"])));
}

/* CSV that Excel opens correctly: UTF-8 mark, quoted cells, and text that starts like a formula
   (= + - @) gets a leading ' so Excel shows it instead of running it. */
function toCsv(leads) {
  const cell = v => {
    let s = v == null ? "" : String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return /[",\r\n]/.test(s) || s !== s.trim() ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  const lines = [COLUMNS.map(cell).join(",")].concat(leads.map(l => COLUMNS.map(c => cell(l[c])).join(",")));
  return "﻿" + lines.join("\r\n") + "\r\n";
}

/* Rewrite the CSV from all lead files. If a lead arrived while it was being written, run again. */
async function rebuildCsv() {
  if (!enabled()) return;
  try {
    for (let round = 0; round < 3; round++) {
      const items = await listLeadFiles();
      const leads = await allLeads(items);
      await put(CSV_FILE, toCsv(leads), { access: "private", addRandomSuffix: false, allowOverwrite: true, contentType: "text/csv; charset=utf-8" });
      if ((await listLeadFiles()).length === items.length) return;
    }
  } catch (e) {
    console.error("tf-leads: csv rebuild failed " + (e && e.message));
  }
}

module.exports = { COLUMNS, CSV_FILE, saveLead, allLeads, rebuildCsv, toCsv, enabled };
