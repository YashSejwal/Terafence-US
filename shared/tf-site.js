/* =====================================================================
   Terafence US - shared site script
   EDIT HERE: navigation menus, footer links and the rotating hero
   messages. Both home page options read from this one file, so a change
   here updates both.
   ===================================================================== */
window.TF = window.TF || {};

/* ---------- 1. Navigation (main bar + BASF-style black layer) ---------- */
TF.NAV = [
  {
    label: "Products", href: "/products",
    intro: { title: "Products", text: "Five FPGA-based gateways: four one-way models and one controlled two-way gateway. Sized for the cabinet, the rack or the product it goes inside.", link: { label: "All products", href: "/products" } },
    cols: [
      { title: "One-way (unidirectional)", links: [
        { label: "TFG-121", sub: "DIN-rail, fan-less edge isolation", href: "/products/tfg-121" },
        { label: "TFG-1URP", sub: "1U rack: plant boundary and SOC ingestion", href: "/products/tfg-1urp" },
        { label: "TFG121-BF", sub: "1-10 Gbps, 10 Gbps versions confirmed per quote", href: "/products/tfg121-bf" },
        { label: "TFG-VSecure", sub: "CCTV gateway for RTSP / ONVIF video", href: "/contact?topic=datasheet&model=tfg-vsecure" }
      ]},
      { title: "Controlled two-way", links: [
        { label: "TFG121-BSG", sub: "Controlled two-way gateway, not a diode", href: "/products/tfg121-bsg" }
      ]},
      { title: "Custom", links: [
        { label: "Custom Build", sub: "Your protocols and workloads, built on FPGA", href: "/products/custom-build" },
        { label: "Build your solution", sub: "Choose a gateway, then add what you need", href: "/products/build-your-solution" }
      ]}
    ]
  },
  {
    label: "Platform", href: "/platform",
    intro: { title: "Platform", text: "Four families of software and hardware services that extend the Terafence core.", link: { label: "All platform", href: "/platform" } },
    cols: [
      { title: "Platform", links: [
        { label: "All platform", sub: "How the four families extend the core", href: "/platform" },
        { label: "TeraSecure", sub: "Cyber defense", href: "/platform#terasecure" },
        { label: "TeraObserve", sub: "Intelligence & visibility", href: "/platform#teraobserve" },
        { label: "TeraCommunicate", sub: "Secure collaboration", href: "/platform#teracommunicate" },
        { label: "TeraQuantum", sub: "Future-ready encryption", href: "/platform#teraquantum" }
      ]}
    ]
  },
  {
    label: "Technology", href: "/technology",
    intro: { title: "Technology", text: "Enforcement in silicon at OSI Layers 1-2. The FPGA core on the data path has no IP or MAC address.", link: { label: "How it works", href: "/technology" } },
    cols: [
      { title: "How it works", links: [
        { label: "The one-way principle", sub: "Why the return path is absent, not denied", href: "/technology#principle" },
        { label: "Why FPGA hardware", sub: "Immutable logic, deterministic throughput", href: "/technology#fpga" },
        { label: "Where diodes sit in a network", sub: "Zone boundary and asset boundary", href: "/technology#placement" },
        { label: "Data diode vs firewall vs air gap", sub: "When to use which", href: "/technology#comparison" }
      ]}
    ]
  },
  {
    label: "Solutions", href: "/solutions",
    intro: { title: "Solutions", text: "One principle applied wherever operational data must leave and nothing may return.", link: { label: "Solutions overview", href: "/solutions" } },
    cols: [
      { title: "By industry", links: [
        { label: "Energy and Renewables", href: "/industries/energy-renewables" },
        { label: "Oil and Gas", href: "/industries/oil-gas" },
        { label: "Utilities – Water / Electric / Gas", href: "/industries/utilities" },
        { label: "Defense and Government", href: "/industries/defense-government" },
        { label: "Lifescience & Pharmaceuticals", href: "/industries/lifescience-pharma" },
        { label: "Industrial Manufacturing", href: "/industries/industrial-manufacturing" },
        { label: "Transportation", href: "/case-studies/railway-ot-it" }
      ]},
      { title: "By use case", links: [
        { label: "OT data to SIEM and monitoring", href: "/insights/ot-data-to-siem/" },
        { label: "Secure file transfer into isolated networks", href: "/insights/secure-patch-software-distribution/" },
        { label: "OT data to the cloud", href: "/insights/ot-data-to-cloud/" },
        { label: "CCTV and video export", href: "/insights/reinforcing-cctv-security/" }
      ]}
    ]
  },
  {
    label: "Services", href: "/services",
    intro: { title: "Services", text: "Advisory, consulting and cybersecurity services for enterprises and critical infrastructure, across IT and OT.", link: { label: "All services", href: "/services" } },
    cols: [
      { title: "Services", links: [
        { label: "Advisory & Consulting", sub: "Zero trust, segmentation, OT/IT and AI roadmaps", href: "/services#advisory" },
        { label: "Cybersecurity", sub: "Protect, detect and recover, across IT and OT", href: "/services#cybersecurity" }
      ]}
    ]
  },
  {
    label: "Resources", href: "/resources",
    intro: { title: "Resources", text: "Datasheets, technical specifications, white papers, case studies and articles.", link: { label: "Resource library", href: "/resources" } },
    cols: [
      { title: "Library", links: [
        { label: "Case studies", sub: "Real deployments, problem to impact", href: "/resources/case-studies" },
        { label: "Insights", sub: "Articles on OT security and one-way transfer", href: "/insights/" },
        { label: "Certifications and compliance", sub: "Documentation available on request", href: "/contact?topic=certifications" }
      ]},
      { title: "Datasheets", links: [
        { label: "TFG-121", sub: "Documentation available on request", href: "/contact?topic=datasheet&model=tfg-121" },
        { label: "TFG-1URP", sub: "Documentation available on request", href: "/contact?topic=datasheet&model=tfg-1urp" },
        { label: "TFG121-BF", sub: "Documentation available on request", href: "/contact?topic=datasheet&model=tfg121-bf" },
        { label: "TFG121-BSG", sub: "Documentation available on request", href: "/contact?topic=datasheet&model=tfg121-bsg" },
        { label: "TFG-VSecure", sub: "Documentation available on request", href: "/contact?topic=datasheet&model=tfg-vsecure" }
      ]}
    ]
  },
  {
    label: "About us", href: "/about",
    intro: { title: "About us", text: "Founded in 2015. FPGA engineering in Israel, sales and support across the Americas, Europe and Asia.", link: { label: "About Terafence", href: "/about" } },
    cols: [
      { title: "Terafence", links: [
        { label: "About Terafence", href: "/about" }
      ]},
      { title: "Get in touch", links: [
        { label: "Contact and request a quote", href: "/contact" },
        { label: "Support", href: "/support" }
      ]}
    ]
  }
];
TF.UTIL = [ { label: "Support", href: "/support" }, { label: "info@terafence.us" } ];
TF.CTA = { primary: { label: "Plan a pilot", href: "/contact?topic=pilot" }, secondary: { label: "Contact", href: "/contact" } };

/* ---------- 2. Rotating hero messages (Banner 1) ---------- */
TF.HERO_MESSAGES = [
  { title: "Uninterrupted<br>isolation <em>of every connected IT / IoT &amp; OT device on the planet</em>", text: "Our patent-protected solutions physically isolate IT / IoT and OT devices while maintaining data flow and control uninterrupted." },
  { title: "Transform your security with <em>Terafence Gateway Protection</em>", text: "Next-Gen solutions that protect your most vulnerable assets with unidirectional data flow technology" },
  { title: "Protecting <em>Critical Infrastructure</em>", text: "Cutting-edge cybersecurity solutions designed for mission-critical environments in the modern threat landscape" }
];
TF.HERO_INTERVAL_MS = 6000;

/* ---------- 3. Footer ---------- */
TF.FOOTER = [
  {
    "title": "Products",
    "links": [
      [
        "TFG-121",
        "/products/tfg-121"
      ],
      [
        "TFG-1URP",
        "/products/tfg-1urp"
      ],
      [
        "TFG121-BF",
        "/products/tfg121-bf"
      ],
      [
        "TFG121-BSG",
        "/products/tfg121-bsg"
      ],
      [
        "TFG-VSecure",
        "/contact?topic=datasheet&model=tfg-vsecure"
      ]
    ]
  },
  {
    "title": "Industries",
    "links": [
      [
        "Energy and Renewables",
        "/industries/energy-renewables"
      ],
      [
        "Oil and Gas",
        "/industries/oil-gas"
      ],
      [
        "Utilities – Water / Electric / Gas",
        "/industries/utilities"
      ],
      [
        "Defense and Government",
        "/industries/defense-government"
      ],
      [
        "Lifescience & Pharmaceuticals",
        "/industries/lifescience-pharma"
      ],
      [
        "Industrial Manufacturing",
        "/industries/industrial-manufacturing"
      ],
      [
        "Transportation",
        "/case-studies/railway-ot-it"
      ]
    ]
  },
  {
    "title": "Resources",
    "links": [
      [
        "Resource library",
        "/resources"
      ],
      [
        "Insights",
        "/insights/"
      ],
      [
        "Case studies",
        "/resources/case-studies"
      ]
    ]
  },
  {
    "title": "Company",
    "links": [
      [
        "About Terafence",
        "/about"
      ],
      [
        "Support",
        "/support"
      ],
      [
        "Contact",
        "/contact"
      ]
    ]
  }
];
TF.LEGAL = [["Privacy policy", "/privacy"], ["Terms of use", "/terms"], ["Cookie policy", "/cookie"]];

/* ---------- Google Tag Manager / Analytics + cookie banner ----------
   Both load on every page, but only for visitors who accept Analytics in the cookie banner.
   GA4 (G-2BLT0JZRG3, from Robin 7 Dec 2026) loads directly with gtag.js. Do not also add a
   GA4 tag with this ID inside the Tag Manager container, or every page view counts twice. */
TF.GTM_ID = TF.GTM_ID || "GTM-NJLGKMJ4";
TF.GA4_ID = TF.GA4_ID || "G-2BLT0JZRG3";
/* Cookie banner wording. The banner itself is the free Silktide Consent Manager
   (shared/silktide-consent-manager.js, MIT licence), restyled in shared/tf-consent.css. */
TF.COOKIES = {
  prompt: "We use essential cookies to run this site. With your permission we also use analytics cookies to see how visitors use it, so we can improve it.",
  essential: "Needed for the site to work, for example to remember your cookie choice. These are always on.",
  analytics: "Help us understand how visitors find and use the site, for example with Google Analytics. No data is collected until you accept."
};

/* ---------- 4. Settings ---------- */
/* Pages not built yet: clicking shows a short notice instead of a 404.
   Set to false once the real pages exist on the server. */
TF.PLACEHOLDER_LINKS = true;
TF.LOGO_DARK_BG = "assets/tf-logo-dark-bg.webp";
/* Where the header logo points. "#top" keeps you on the page you are viewing.
   On the live site set this to "/" so it goes to the real home page. */
TF.LOGO_HREF = "#top";
/* Pages that exist as real files in this prototype. While PLACEHOLDER_LINKS is on,
   a link to the address on the left opens the file on the right. Add a line when
   a new page is built; remove all of this once the real site is live. */
/* Every address under /insights/ is a real generated page (insights/.../index.html),
   so no line per article is needed. */
TF.REAL_PREFIXES = ["/insights"];
/* Pages inside sub-folders (e.g. insights/) set TF.ROOT = "../" or "../../" so the
   logo and the links above still point at the right files. Top-level pages leave it empty. */
TF.ROOT = TF.ROOT || "";
TF.REAL_PAGES = { "/about": "about.html", "/": "index.html", "/products": "products.html", "/resources": "resources.html", "/products/tfg-1urp": "tfg-1urp.html", "/products/tfg-121": "tfg-121.html", "/products/build-your-solution": "build-your-solution.html", "/products/custom-build": "custom-build.html", "/services": "services.html", "/platform": "platform.html", "/technology": "technology.html", "/industries/oil-gas": "industry-oil-gas.html", "/industries/energy-renewables": "industry-energy-renewables.html", "/industries/utilities": "industry-utilities.html", "/industries/lifescience-pharma": "industry-lifescience-pharma.html", "/industries/industrial-manufacturing": "industry-industrial-manufacturing.html", "/industries/defense-government": "industry-defense-government.html", "/solutions": "solutions.html", "/case-studies/railway-ot-it": "case-railway-ot-it.html", "/resources/case-studies": "case-studies.html", "/case-studies/power-plant-emissions": "case-power-plant-emissions.html", "/case-studies/water-syslog-soc": "case-water-syslog-soc.html", "/case-studies/defense-bms-segmentation": "case-defense-bms-segmentation.html", "/case-studies/engine-turbine-modbus": "case-engine-turbine-modbus.html", "/case-studies/managed-soc": "case-managed-soc.html", "/case-studies/pharma-machinery-oem": "case-pharma-machinery-oem.html", "/case-studies/water-smtp-telemetry": "case-water-smtp-telemetry.html", "/case-studies/defense-cctv-japan": "case-defense-cctv-japan.html", "/case-studies/petrochemical-gas-flare": "case-petrochemical-gas-flare.html", "/products/tfg121-bf": "tfg121-bf.html", "/products/tfg121-bsg": "tfg121-bsg.html", "/products/compare": "compare.html", "/privacy": "privacy.html", "/terms": "terms.html", "/cookie": "cookie.html", "/support": "support.html" };

/* =====================================================================
   Below this line: behaviour. No content to edit.
   ===================================================================== */
(function () {
  const SHARED = document.currentScript ? document.currentScript.src.replace(/tf-site\.js(\?.*)?$/, "") : TF.ROOT + "shared/";
  // Phone and tablet layer: every page links shared/tf-mobile.css in its <head>. Pages made by a
  // generator (insights/) can lose that line when they are rebuilt, so add it here if it is missing.
  if (!document.querySelector('link[href$="tf-mobile.css"]') && document.currentScript) {
    const l = document.createElement("link");
    l.rel = "stylesheet"; l.href = document.currentScript.src.replace(/tf-site\.js(\?.*)?$/, "tf-mobile.css");
    document.head.appendChild(l);
  }
  const ARROW = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6"/></svg>';
  const CHEV = '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  TF.ARROW = ARROW;
  const esc = s => String(s);

  function renderHeader(el) {
    const util = TF.UTIL.map(u => u.href ? `<a href="${u.href}">${u.label}</a>` : `<span class="tf-util__plain">${u.label}</span>`).join("");
    const items = TF.NAV.map((m, i) => {
      const cols = m.cols.map(c => `<div class="tf-mega__col"><h4>${c.title}</h4>${c.links.map(l => `<a${l.href ? ` href="${l.href}"` : ""}><strong>${l.label}</strong>${l.sub ? `<span>${l.sub}</span>` : ""}</a>`).join("")}</div>`).join("");
      const feat = m.feature ? `<div class="tf-mega__feature"><small>${m.feature.kicker}</small><p>${m.feature.text}</p><a class="tf-link" href="${m.feature.link.href}">${m.feature.link.label} ${ARROW}</a></div>` : "";
      return `<div class="tf-nav__item" data-i="${i}">
        <a class="tf-nav__trigger" href="${m.href}" aria-expanded="false" aria-controls="tf-mega-${i}">${m.label} ${CHEV}</a>
        <div class="tf-mega" id="tf-mega-${i}" role="region" aria-label="${m.label}">
          <div class="tf-mega__inner">
            <div class="tf-mega__intro"><h3>${m.intro.title}</h3><p>${m.intro.text}</p><a class="tf-link" href="${m.intro.link.href}">${m.intro.link.label} ${ARROW}</a></div>
            <div class="tf-mega__cols">${cols}${feat}</div>
          </div>
        </div></div>`;
    }).join("");
    el.innerHTML = `
      <div class="tf-util"><div class="tf-wrap"><span class="tf-util__tag">UNREACHABLE <b>BY</b> DESIGN</span>${util}</div></div>
      <div class="tf-bar"><div class="tf-wrap">
        <a class="tf-logo" href="${TF.LOGO_HREF || "#top"}" aria-label="Terafence USA home"><img src="${TF.ROOT + TF.LOGO_DARK_BG}" alt="Terafence - Reliable Transformations!" width="400" height="106" decoding="async"></a>
        <nav class="tf-nav" aria-label="Main">${items}</nav>
        <div class="tf-bar__actions">
          <a class="tf-btn tf-btn--ghost" href="${TF.CTA.secondary.href}">${TF.CTA.secondary.label}</a>
          <a class="tf-btn tf-btn--primary" href="${TF.CTA.primary.href}">${TF.CTA.primary.label}</a>
          <button class="tf-burger" aria-label="Open menu"><svg viewBox="0 0 24 24" fill="none"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="1.8"/></svg></button>
        </div>
      </div></div>`;

    const mob = document.createElement("div");
    mob.className = "tf-mobile"; mob.setAttribute("aria-label", "Menu");
    mob.innerHTML = `<div class="tf-mobile__top"><img src="${TF.ROOT + TF.LOGO_DARK_BG}" alt="Terafence" width="400" height="106" decoding="async"><button class="tf-mobile__close" aria-label="Close menu"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="1.8"/></svg></button></div>
      ${TF.NAV.map(m => `<details><summary>${m.label}</summary><div class="tf-mobile__group"><a href="${m.intro.link.href}"><strong>${m.intro.link.label}</strong></a>${m.cols.map(c => { const ls = c.links.filter(l => l.href !== m.intro.link.href); return ls.length ? `<h4>${c.title}</h4>${ls.map(l => `<a${l.href ? ` href="${l.href}"` : ""}>${l.label}</a>`).join("")}` : ""; }).join("")}</div></details>`).join("")}
      <div class="tf-mobile__cta"><a class="tf-btn tf-btn--primary" href="${TF.CTA.primary.href}">${TF.CTA.primary.label}</a><a class="tf-btn tf-btn--ghost" href="${TF.CTA.secondary.href}">${TF.CTA.secondary.label}</a></div>
      <div class="tf-mobile__util">${util}</div>`;
    document.body.appendChild(mob);
    const scrim = document.createElement("div"); scrim.className = "tf-scrim"; document.body.appendChild(scrim);

    const navItems = [...el.querySelectorAll(".tf-nav__item")];
    const bg = document.createElement("div"); bg.className = "tf-megabg"; bg.setAttribute("aria-hidden", "true"); el.appendChild(bg);
    let closeTimer, openTimer, current = null;
    function open(item) {
      clearTimeout(closeTimer); clearTimeout(openTimer);
      current = item;
      navItems.forEach(n => { const on = n === item; n.classList.toggle("is-active", on); n.querySelector(".tf-nav__trigger").setAttribute("aria-expanded", on); });
      if (item && !el.classList.contains("is-open")) {
        // over a light section the layer darkens so the links stay readable
        const y = el.getBoundingClientRect().bottom + 60;
        const under = document.elementsFromPoint(innerWidth / 2, y).find(n => !el.contains(n) && n.closest("section"));
        const sec = under && under.closest("section");
        const c = sec ? getComputedStyle(sec).backgroundColor.match(/\d+/g) : null;
        el.classList.toggle("is-over-light", !!c && (+c[0] + +c[1] + +c[2]) / 3 > 160);
      }
      el.classList.toggle("is-open", !!item); scrim.classList.toggle("is-on", !!item);
      // the shared layer glides to the height of the menu being shown
      bg.style.height = item ? item.querySelector(".tf-mega").scrollHeight + "px" : "0px";
    }
    const closeAll = () => open(null);
    // Hover opens the menu whenever a mouse or pen is used, even on touchscreen laptops
    // (a media-query check alone misses those). Touch still opens with a tap.
    const isMouse = e => e.pointerType === "mouse" || e.pointerType === "pen";
    let hoverOpenedAt = 0;
    navItems.forEach(n => {
      const t = n.querySelector(".tf-nav__trigger");
      n.addEventListener("pointerenter", e => {
        if (!isMouse(e)) return;
        clearTimeout(closeTimer); clearTimeout(openTimer);
        // small delay before the first open (avoids flicker when the cursor passes over); instant when switching
        if (current) { open(n); hoverOpenedAt = Date.now(); }
        else openTimer = setTimeout(() => { open(n); hoverOpenedAt = Date.now(); }, 90);
      });
      n.addEventListener("pointerleave", e => { if (!isMouse(e)) return; clearTimeout(openTimer); closeTimer = setTimeout(closeAll, 260); });
      // A click on the menu word goes to its page; hovering opens the dropdown.
      // On touch there is no hover, so the first tap opens the dropdown and a second tap goes to the page.
      let lastPointer = "mouse";
      t.addEventListener("pointerdown", e => { lastPointer = e.pointerType; });
      t.addEventListener("click", e => {
        if (lastPointer === "touch" && !n.classList.contains("is-active")) { e.preventDefault(); open(n); }
        lastPointer = "mouse";
      });
      // keyboard: Enter goes to the page, Space or Arrow Down opens the dropdown
      t.addEventListener("keydown", e => {
        if (e.key === " " || e.key === "ArrowDown") {
          e.preventDefault(); open(n);
          const first = n.querySelector(".tf-mega a"); if (first) setTimeout(() => first.focus({ preventScroll: true }), 60);
        }
      });
    });
    bg.addEventListener("pointerenter", () => clearTimeout(closeTimer));
    addEventListener("resize", () => { if (current) bg.style.height = current.querySelector(".tf-mega").scrollHeight + "px"; });
    scrim.addEventListener("click", closeAll);
    // a link chosen in the menu closes it (matters for links to another spot on the same page)
    el.querySelectorAll(".tf-mega a").forEach(l => l.addEventListener("click", closeAll));
    // Mobile menu: a full-screen dialog. While open, the page behind it cannot scroll,
    // focus moves into the menu, and closing it hands focus back to the burger button.
    const burger = el.querySelector(".tf-burger");
    mob.setAttribute("role", "dialog"); mob.setAttribute("aria-modal", "true");
    burger.setAttribute("aria-expanded", "false");
    function setMob(on) {
      if (mob.classList.contains("is-open") === on) return;
      mob.classList.toggle("is-open", on);
      burger.setAttribute("aria-expanded", String(on));
      document.documentElement.classList.toggle("tf-locked", on);
      (on ? mob.querySelector(".tf-mobile__close") : burger).focus({ preventScroll: true });
    }
    mob.querySelectorAll("a").forEach(l => l.addEventListener("click", () => setMob(false)));
    document.addEventListener("keydown", e => { if (e.key === "Escape") { closeAll(); setMob(false); } });
    burger.addEventListener("click", () => setMob(true));
    mob.querySelector(".tf-mobile__close").addEventListener("click", () => setMob(false));
    addEventListener("resize", () => { if (innerWidth > 1200) setMob(false); });

    const onScroll = () => { const y = scrollY; el.classList.toggle("is-solid", y > 40); el.classList.toggle("is-scrolled", y > 120); };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  function renderFooter(el) {
    if (!document.querySelector('link[data-tf-footer-style]')) { const sheet=document.createElement("link"); sheet.rel="stylesheet"; sheet.href=TF.ROOT+"shared/tf-footer.css"; sheet.dataset.tfFooterStyle=""; document.head.appendChild(sheet); }
    const cols = TF.FOOTER.map(c => `<div><h4>${c.title}</h4><ul>${c.links.map(([l, h]) => h ? `<li><a href="${h}">${l}</a></li>` : `<li><span>${l}</span></li>`).join("")}</ul></div>`).join("");
    el.innerHTML = `<div class="tf-wrap"><div class="tf-footer__grid">
        <div class="tf-footer__brand"><img src="${TF.ROOT + TF.LOGO_DARK_BG}" alt="Terafence" width="400" height="106" loading="lazy" decoding="async"><p>FPGA-based data diodes and unidirectional gateways that let operational data out while keeping critical systems unreachable.</p>
          <address>12788 Royal Oaks Lane<br>Farmers Branch, TX 75234</address><p class="tf-mail">info@terafence.us</p><div class="tf-social"><a class="tf-social__pending" href="https://www.linkedin.com/company/terafence-usa/" target="_blank" rel="noopener" aria-label="Terafence USA on LinkedIn" title="LinkedIn"><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4M3 9h4v12H3zm6 0h4v2c1-2 7-4 8 3v7h-4v-7c0-3-4-3-4 0v7H9z"/></svg><span class="sr-only">LinkedIn</span></a><a class="tf-social__pending" href="https://www.youtube.com/@TerafenceUSA" target="_blank" rel="noopener" aria-label="Terafence USA on YouTube" title="YouTube"><svg width="28" height="24" viewBox="0 0 28 24" fill="currentColor" aria-hidden="true"><path d="M26 6c-.3-1.4-1.3-2.4-2.7-2.7C20.9 3 7.1 3 4.7 3.3 3.3 3.6 2.3 4.6 2 6c-.6 3-.6 9 0 12 .3 1.4 1.3 2.4 2.7 2.7 2.4.3 16.2.3 18.6 0 1.4-.3 2.4-1.3 2.7-2.7.6-3 .6-9 0-12M11 16V8l7 4z"/></svg></a><span class="tf-social__pending" role="img" aria-label="Twitter / X" title="Twitter / X"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23.2 22H17l-4.9-7.4L5.6 22H2.4l8.2-9.5L.8 2h6.4l4.5 6.7L18.9 2M17.6 20h1.7L6 3.9H4.2z"/></svg></span></div><div class="tf-footer__slogan">UNBREACHABLE <b>BY</b> DESIGN</div></div>
        ${cols}</div>
        <div class="tf-footer__base"><span>&copy; ${new Date().getFullYear()} Terafence USA Inc. All rights reserved.</span><nav>${TF.LEGAL.map(([l, h]) => `<a href="${h}">${l}</a>`).join("")}</nav></div></div>`;
  }

  function placeholderLinks() {
    // files (datasheet PDFs) open in a new tab, from any folder depth
    document.querySelectorAll('a[href^="/assets/"]').forEach(a => {
      a.setAttribute("href", TF.ROOT + a.getAttribute("href").slice(1)); a.target = "_blank"; a.rel = "noopener";
    });
    if (!TF.PLACEHOLDER_LINKS) return;
    // links to pages that exist as files open the file, not a notice
    document.querySelectorAll('a[href^="/"]').forEach(a => {
      const h = a.getAttribute("href"), path = h.split(/[?#]/)[0], hash = h.includes("#") ? "#" + h.split("#")[1] : "";
      if (h.includes("?")) return;
      if (TF.REAL_PAGES && TF.REAL_PAGES[path]) { a.setAttribute("href", TF.ROOT + TF.REAL_PAGES[path] + hash); return; }
      if ((TF.REAL_PREFIXES || []).some(p => path === p || path.startsWith(p + "/")))
        a.setAttribute("href", TF.ROOT + path.slice(1).replace(/\/?$/, "/") + "index.html" + hash);
    });
    const toast = document.createElement("div"); toast.className = "tf-toast"; document.body.appendChild(toast);
    let t;
    document.addEventListener("click", e => {
      const a = e.target.closest("a[href]"); if (!a) return;
      const h = a.getAttribute("href");
      if (h.startsWith("/")) {
        e.preventDefault();
        toast.textContent = `"${a.textContent.trim().replace(/\s+/g, " ").slice(0, 60)}" is a planned page (${h.split("?")[0]}). It will be built in the next phase.`;
        toast.classList.add("is-on"); clearTimeout(t); t = setTimeout(() => toast.classList.remove("is-on"), 3200);
      }
    });
  }

  function reveal() {
    const els = document.querySelectorAll(".tf-reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("is-in")); return; }
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { threshold: 0.12 });
    els.forEach(e => io.observe(e));
  }

  /* Rotating hero messages. el contains [data-hero-kicker], [data-hero-title], [data-hero-text], [data-hero-dots] */
  TF.heroRotator = function (el) {
    const k = el.querySelector("[data-hero-kicker]"), ti = el.querySelector("[data-hero-title]"), tx = el.querySelector("[data-hero-text]"), dots = el.querySelector("[data-hero-dots]"), box = el.querySelector("[data-hero-msg]");
    const M = TF.HERO_MESSAGES; let i = 0, timer;
    dots.innerHTML = M.map((m, j) => `<button aria-label="Message ${j + 1}"><span></span></button>`).join("");
    const btns = [...dots.children];
    function show(j) {
      i = (j + M.length) % M.length;
      box.classList.add("is-out");
      setTimeout(() => {
        if (k) k.textContent = M[i].kicker || ""; ti.innerHTML = M[i].title; ti.classList.toggle("is-long", !!M[i].long); tx.textContent = M[i].text;
        box.classList.remove("is-out");
      }, 380);
      btns.forEach((b, n) => b.classList.toggle("is-on", n === i));
      clearTimeout(timer);
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) timer = setTimeout(() => show(i + 1), TF.HERO_INTERVAL_MS);
    }
    btns.forEach((b, n) => b.addEventListener("click", () => show(n)));
    if (k) k.textContent = M[0].kicker || ""; ti.innerHTML = M[0].title; ti.classList.toggle("is-long", !!M[0].long); tx.textContent = M[0].text;
    btns[0].classList.add("is-on");
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) timer = setTimeout(() => show(1), TF.HERO_INTERVAL_MS);
  };

  /* Animated boundary: packets flow left to right through a hardware boundary;
     occasional reverse attempts stop at the boundary (red). Draws on a canvas. */
  TF.flowCanvas = function (canvas, opt) {
    opt = Object.assign({ boundaryX: 0.62, lanes: 9, density: 1, light: false }, opt || {});
    const ctx = canvas.getContext("2d");
    let W, H, dpr, packets = [], blocks = [], t0 = performance.now(), grid = [];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function size() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      grid = [];
      for (let n = 0; n < 70; n++) grid.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.2 + .3, a: Math.random() * .5 + .1 });
    }
    const laneY = l => H * (0.16 + 0.68 * (l / (opt.lanes - 1)));
    function spawn() {
      const l = Math.floor(Math.random() * opt.lanes);
      packets.push({ x: -20, l, v: 1.1 + Math.random() * 1.6, len: 18 + Math.random() * 40 });
    }
    function spawnReverse() {
      const l = Math.floor(Math.random() * opt.lanes);
      blocks.push({ x: W + 20, l, v: 2.2 + Math.random(), state: "in", life: 0 });
    }
    function frame(now) {
      const t = (now - t0) / 1000, bx = W * opt.boundaryX;
      ctx.clearRect(0, 0, W, H);
      // star grid
      grid.forEach(g => { ctx.fillStyle = `rgba(124,139,230,${g.a * (0.6 + 0.4 * Math.sin(t + g.x))})`; ctx.beginPath(); ctx.arc(g.x, g.y, g.r, 0, 6.28); ctx.fill(); });
      // lanes
      for (let l = 0; l < opt.lanes; l++) {
        const y = laneY(l);
        const grd = ctx.createLinearGradient(0, 0, W, 0);
        grd.addColorStop(0, "rgba(74,92,196,0)"); grd.addColorStop(.35, "rgba(74,92,196,.22)"); grd.addColorStop(1, "rgba(74,92,196,.10)");
        ctx.strokeStyle = grd; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }
      // boundary (the diode)
      const pulse = 0.55 + 0.45 * Math.sin(t * 2);
      const bg = ctx.createLinearGradient(bx - 40, 0, bx + 40, 0);
      bg.addColorStop(0, "rgba(41,58,146,0)"); bg.addColorStop(.5, `rgba(74,92,196,${0.35 + 0.2 * pulse})`); bg.addColorStop(1, "rgba(41,58,146,0)");
      ctx.fillStyle = bg; ctx.fillRect(bx - 40, 0, 80, H);
      ctx.strokeStyle = `rgba(160,172,240,${0.7 + 0.3 * pulse})`; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(bx, H * .06); ctx.lineTo(bx, H * .94); ctx.stroke();
      // chip ticks
      for (let y = H * .1; y < H * .92; y += 26) { ctx.strokeStyle = "rgba(160,172,240,.35)"; ctx.beginPath(); ctx.moveTo(bx - 7, y); ctx.lineTo(bx + 7, y); ctx.stroke(); }
      // packets (out)
      if (!reduce && Math.random() < 0.09 * opt.density) spawn();
      packets.forEach(p => {
        p.x += p.v * (p.x > bx ? 1.25 : 1);
        const y = laneY(p.l);
        const g = ctx.createLinearGradient(p.x - p.len, 0, p.x, 0);
        g.addColorStop(0, "rgba(124,139,230,0)"); g.addColorStop(1, p.x > bx ? "rgba(235,238,255,.95)" : "rgba(124,139,230,.9)");
        ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(p.x - p.len, y); ctx.lineTo(p.x, y); ctx.stroke();
        ctx.fillStyle = p.x > bx ? "#fff" : "#9DA9F0"; ctx.beginPath(); ctx.arc(p.x, y, 1.8, 0, 6.28); ctx.fill();
      });
      packets = packets.filter(p => p.x - p.len < W + 10);
      // reverse attempts (blocked at the boundary)
      if (!reduce && Math.random() < 0.006 * opt.density && blocks.length < 2) spawnReverse();
      blocks.forEach(b => {
        const y = laneY(b.l);
        if (b.state === "in") { b.x -= b.v; if (b.x <= bx + 10) { b.x = bx + 10; b.state = "stop"; } }
        else b.life += 1;
        const a = b.state === "stop" ? Math.max(0, 1 - b.life / 70) : 0.9;
        const g = ctx.createLinearGradient(b.x, 0, b.x + 40, 0);
        g.addColorStop(0, `rgba(242,26,50,${a})`); g.addColorStop(1, "rgba(242,26,50,0)");
        ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(b.x, y); ctx.lineTo(b.x + 40, y); ctx.stroke();
        if (b.state === "stop") {
          const s = 6 + b.life * 0.08; ctx.strokeStyle = `rgba(242,26,50,${a})`; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(b.x - s, y - s); ctx.lineTo(b.x + s, y + s); ctx.moveTo(b.x + s, y - s); ctx.lineTo(b.x - s, y + s); ctx.stroke();
          ctx.strokeStyle = `rgba(242,26,50,${a * 0.5})`; ctx.beginPath(); ctx.arc(b.x, y, s * 1.8, 0, 6.28); ctx.stroke();
        }
      });
      blocks = blocks.filter(b => b.life < 70);
      if (!reduce) requestAnimationFrame(frame);
    }
    size(); addEventListener("resize", size);
    if (reduce) { for (let n = 0; n < 40; n++) { spawn(); packets[packets.length - 1].x = Math.random() * W; } }
    requestAnimationFrame(frame);
  };

  /* Cookie banner: asks once, remembers the choice in the browser, then shows a small cookie
     button in the corner so the choice can be changed. Google Analytics only loads after a
     visitor accepts Analytics. If they later turn it off, the page reloads without it. */
  function cookieBanner() {
    if (window.silktideConsentManager || window.TF_NO_COOKIE_BANNER) return;
    ["silktide-consent-manager.css", "tf-consent.css"].forEach(f => {
      const l = document.createElement("link"); l.rel = "stylesheet"; l.href = SHARED + f; document.head.appendChild(l);
    });
    const policy = TF.PLACEHOLDER_LINKS ? TF.ROOT + "cookie.html" : "/cookie";
    const G = "https://www.googletagmanager.com/";
    const tags = [];
    if (TF.GTM_ID) tags.push({ url: G + "gtm.js?id=" + encodeURIComponent(TF.GTM_ID), load: "async" });
    if (TF.GA4_ID) tags.push({ url: G + "gtag/js?id=" + encodeURIComponent(TF.GA4_ID), load: "async" });
    const s = document.createElement("script"); s.src = SHARED + "silktide-consent-manager.js";
    s.onload = () => window.silktideConsentManager && window.silktideConsentManager.init({
      prompt: { position: "bottomLeft" },
      icon: { position: "bottomLeft" },
      text: {
        prompt: { description: `<p>${TF.COOKIES.prompt} <a href="${policy}">Cookie Policy</a></p>`, acceptAllButtonText: "Accept all", acceptAllButtonAccessibleLabel: "Accept all cookies", rejectNonEssentialButtonText: "Reject non-essential", rejectNonEssentialButtonAccessibleLabel: "Reject all non-essential cookies", preferencesButtonText: "Preferences", preferencesButtonAccessibleLabel: "Choose which cookies to allow" },
        preferences: { title: "Your cookie preferences", description: `<p>Choose which cookies we may use. You can change this at any time with the cookie button in the corner of the page. <a href="${policy}">Cookie Policy</a></p>`, saveButtonText: "Save and close", saveButtonAccessibleLabel: "Save your cookie preferences" }
      },
      consentTypes: [
        { id: "essential", label: "Essential", description: TF.COOKIES.essential, required: true },
        { id: "analytics", label: "Analytics", description: TF.COOKIES.analytics, defaultValue: false, gtag: "analytics_storage", scripts: tags,
          onAccept: () => {
            if (TF._tags) return; TF._tags = true;
            window.dataLayer = window.dataLayer || []; window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
            /* the visitor accepted Analytics only: analytics allowed, advertising stays off */
            gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
            if (TF.GTM_ID) window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
            if (TF.GA4_ID) { gtag("js", new Date()); gtag("config", TF.GA4_ID); }
          } }
      ]
    });
    document.body.appendChild(s);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const h = document.querySelector("[data-tf-header]"); if (h) renderHeader(h);
    const f = document.querySelector("[data-tf-footer]"); if (f) renderFooter(f);
    placeholderLinks(); reveal(); cookieBanner();
    document.querySelectorAll("[data-arrow]").forEach(a => a.insertAdjacentHTML("beforeend", " " + ARROW));
  });
})();
