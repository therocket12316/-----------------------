/* Manbo bar — site logic. Works on every page; skips parts a page doesn't have. */
(function () {
  "use strict";

  const C = window.MANBO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let lang = store.get("manbo-lang") === "en" ? "en" : "he";
  const t = (k) => (window.I18N[lang] && window.I18N[lang][k]) ?? k;
  const fill = (str, map) => str.replace(/\{(\w+)\}/g, (_, k) => map[k] ?? "");
  const reducedMotion = () =>
    document.documentElement.classList.contains("no-motion") ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- LANGUAGE ---------------- */
  function applyLang() {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "he" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
    $$("[data-lang-toggle]").forEach((b) => { if (b.classList.contains("icon-btn")) b.textContent = lang === "he" ? "EN" : "עב"; });
    $$("[data-lang-block]").forEach((el) => { el.hidden = el.dataset.langBlock !== lang; });
    renderAll();
  }
  $$("[data-lang-toggle]").forEach((b) => b.addEventListener("click", () => {
    lang = lang === "he" ? "en" : "he";
    store.set("manbo-lang", lang);
    applyLang();
  }));

  /* ---------------- RENDERERS ---------------- */
  let currentCat = "cocktails";
  /* Text in the current language, or the other language when it's missing (never blank). */
  const pick = (he, en) => (lang === "he" ? he || en : en || he) || "";
  const itemName = (it) => it.n || pick(it.he, it.en);
  /* The menu as visitors see it: no nameless items, no empty sections or categories. */
  const visibleMenu = () => (C ? C.menu : [])
    .map((c) => ({ ...c, sections: c.sections.map((s) => ({ ...s, items: s.items.filter((it) => itemName(it).trim()) })).filter((s) => s.items.length) }))
    .filter((c) => c.sections.length);
  const TAGS = { vegan: "tagVegan", veg: "tagVeg", spicy: "tagSpicy", hot: "tagHot", mild: "tagMild", top: "tagTop" };
  const price = (p) => Array.isArray(p) ? `₪${esc(p[0])} / ${esc(p[1])}` : `₪${esc(p)}`;

  function renderMenu() {
    const tabsEl = $("#menuTabs"), body = $("#menuBody");
    if (!tabsEl || !body || !C) return;
    const M = visibleMenu();
    if (!M.length) { tabsEl.innerHTML = ""; body.innerHTML = ""; return; }
    if (!M.some((c) => c.id === currentCat)) currentCat = M[0].id;
    const hadFocus = tabsEl.contains(document.activeElement);
    tabsEl.innerHTML = M.map((c) => {
      const on = c.id === currentCat;
      return `<button role="tab" id="tab-${esc(c.id)}" aria-controls="panel-menu" aria-selected="${on}" tabindex="${on ? 0 : -1}" data-cat="${esc(c.id)}">${esc(pick(c.he, c.en))}</button>`;
    }).join("");
    $("#panel-menu").setAttribute("aria-labelledby", "tab-" + currentCat);
    if (hadFocus) $(`[data-cat="${currentCat}"]`, tabsEl).focus();
    const cat = M.find((c) => c.id === currentCat);
    const catNote = lang === "he" ? cat.noteHe : cat.noteEn;
    let k = 0;
    body.innerHTML = (catNote ? `<p class="menu-note">${esc(catNote)}</p>` : "") + cat.sections.map((s) => {
      const note = lang === "he" ? s.noteHe : s.noteEn;
      const showTitle = cat.sections.length > 1 || s.he !== cat.he;
      return `<section class="menu-section${s.compact ? " compact" : ""}">
        ${showTitle ? `<h3 class="menu-section-title">${esc(pick(s.he, s.en))}${note ? ` <small>${esc(note)}</small>` : ""}</h3>` : (note ? `<p class="menu-note">${esc(note)}</p>` : "")}
        <ul class="menu-grid" role="list">${s.items.map((it) => {
          const d = pick(it.dHe, it.dEn);
          const tags = (it.tags || []).map((tg) => `<span class="tag tag-${esc(tg)}">${esc(t(TAGS[tg] || tg))}</span>`).join("");
          return `<li class="menu-item" style="--i:${Math.min(k++, 12)}">
            <div class="menu-item-head">
              <h4 ${it.n ? 'dir="ltr"' : ""}>${esc(itemName(it))}</h4>
              <span class="dots" aria-hidden="true"></span>
              <span class="price" dir="ltr">${price(it.p)}</span>
            </div>
            ${d ? `<p>${esc(d)}</p>` : ""}${tags ? `<div class="tags">${tags}</div>` : ""}
          </li>`;
        }).join("")}</ul>
      </section>`;
    }).join("");
  }

  function renderEvents() {
    const list = $("#eventsList");
    if (!list || !C) return;
    const hh = $("#happyHour");
    const deal = C.happyHour ? pick(C.happyHour.he, C.happyHour.en) : "";
    if (hh) { hh.hidden = !deal; hh.textContent = deal; }
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const upcoming = C.events
      .filter((e) => e.date && new Date(e.date + "T00:00:00") >= today && pick(e.he, e.en).trim())
      .sort((a, b) => a.date.localeCompare(b.date));
    if (!upcoming.length) { list.innerHTML = `<li class="event-empty">${esc(t("noEvents"))}</li>`; return; }
    const locale = lang === "he" ? "he-IL" : "en-GB";
    list.innerHTML = upcoming.map((e) => {
      const d = new Date(e.date + "T00:00:00");
      const day = d.toLocaleDateString(locale, { day: "numeric" });
      const mon = d.toLocaleDateString(locale, { month: "short" });
      const wd = d.toLocaleDateString(locale, { weekday: "long" });
      return `<li class="event reveal">
        <time datetime="${esc(e.date)}T${esc(e.time)}" class="event-date"><span class="event-day">${esc(day)}</span><span>${esc(mon)}</span></time>
        <div><h3>${esc(pick(e.he, e.en))}</h3>
        <p>${esc(wd)}${e.time ? ` · ${esc(e.time)}` : ""}${pick(e.descHe, e.descEn) ? ` — ${esc(pick(e.descHe, e.descEn))}` : ""}</p></div>
      </li>`;
    }).join("");
    observeReveals();
  }

  function renderGallery() {
    const g = $("#galleryGrid");
    if (!g || !C) return;
    g.innerHTML = C.gallery.map((p, i) => {
      const alt = pick(p.altHe, p.altEn);
      return p.src
        ? `<li class="g-item reveal" style="--i:${i}"><img src="${esc(p.src)}" alt="${esc(alt)}" loading="lazy" width="600" height="600"></li>`
        : `<li class="g-item reveal" style="--i:${i}"><div class="g-placeholder"><span class="g-icon" aria-hidden="true">${esc(p.icon || "✨")}</span><span class="g-name">${esc(alt)}</span><small>${esc(pick(p.subHe, p.subEn))}</small></div></li>`;
    }).join("");
    observeReveals();
  }

  function renderInfo() {
    if (!C) return;
    const i = C.info;
    ["#instaLink", "#footerInsta"].forEach((s) => { const a = $(s); if (a) a.href = i.instagram; });
    const addr = $("#addressText"); if (addr) addr.textContent = i.address[lang];
    const q = encodeURIComponent(i.mapsQuery);
    const m = $("#mapsLink"); if (m) m.href = "https://www.google.com/maps/search/?api=1&query=" + q;
    const w = $("#wazeLink"); if (w) w.href = "https://waze.com/ul?q=" + q + "&navigate=yes";
    const fm = $("#fullMenuLink"); if (fm) { fm.hidden = !i.fullMenuUrl; fm.href = i.fullMenuUrl || "#"; }
    const p = $("#phoneLink"); if (p) { p.textContent = i.phoneDisplay; p.href = "tel:+" + i.whatsapp; }
    /* [data-info="a.b|c"] = a field from content.js (the first filled one of the alternatives).
       data-fallback = text when empty. data-tpl="(x {v})" wraps the value. data-format="date".
       data-link="mail" / "tel" / "wa" turns it into a link. data-hide-empty hides the closest
       [data-hide-wrap] or <li>. "[REPLACE]..." counts as empty. */
    $$("[data-info]").forEach((el) => {
      let v = "";
      el.dataset.info.split("|").some((path) => {
        const x = path.split(".").reduce((o, k) => (o ? o[k] : ""), i);
        if (filled(x)) { v = String(x); return true; }
        return false;
      });
      const wrap = el.closest("[data-hide-wrap]") || el.closest("li");
      if ("hideEmpty" in el.dataset && wrap) wrap.hidden = !v;
      if (!v) { el.textContent = el.dataset.fallback || ""; return; }
      let shown = v;
      if (el.dataset.format === "date") {
        const d = new Date(v + "T12:00:00");
        if (!isNaN(d)) shown = d.toLocaleDateString(lang === "he" ? "he-IL" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
      }
      if (el.dataset.tpl) shown = el.dataset.tpl.replace("{v}", shown);
      const L = el.dataset.link;
      if (L === "mail") el.innerHTML = `<a class="text-link" href="mailto:${esc(v)}" dir="ltr">${esc(shown)}</a>`;
      else if (L === "tel") el.innerHTML = `<a class="text-link" href="tel:${esc(v.replace(/[^\d+]/g, "").replace(/^0/, "+972"))}" dir="ltr">${esc(shown)}</a>`;
      else if (L === "wa") el.innerHTML = `<a class="text-link" href="https://wa.me/${esc(i.whatsapp)}" target="_blank" rel="noopener noreferrer" dir="ltr">${esc(shown)}<span class="sr-only"> ${esc(t("newTab"))}</span></a>`;
      else el.textContent = shown;
    });
    renderBizLine();
    renderKosher();
    const stats = statsName();
    $$("[data-if-analytics]").forEach((el) => { el.hidden = (el.dataset.ifAnalytics === "on") !== !!stats; });
    $$("[data-analytics-name]").forEach((el) => { el.textContent = stats; });
    const body = $("#hoursTable tbody");
    if (body) {
      const now = new Date().getDay();
      body.innerHTML = [0, 1, 2, 3, 4, 5, 6].map((d) => {
        const h = i.hours[d];
        return `<tr${d === now ? ' class="today" aria-current="date"' : ""}><th scope="row">${esc(t("days")[d])}</th>
          <td>${h ? `<span dir="ltr">${esc(h.open)}</span> – ${h.close === "late" ? esc(t("tillLate")) : `<span dir="ltr">${esc(h.close)}</span>`}` : esc(t("closed"))}</td></tr>`;
      }).join("");
    }
    updateOpenStatus();
  }

  const toMin = (s) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
  function updateOpenStatus() {
    const el = $("#openStatus");
    if (!el || !C) return;
    const H = C.info.hours, now = new Date(), d = now.getDay(), mins = now.getHours() * 60 + now.getMinutes();
    const span = (day) => { const h = H[day]; if (!h) return null; let o = toMin(h.open), c = toMin(h.close === "late" ? (C.info.lateCloseAssumed || "02:00") : h.close); if (c <= o) c += 1440; return { o, c, h }; };
    const y = span((d + 6) % 7), td = span(d);
    let open = null;
    if (y && mins + 1440 < y.c) open = y.h.close;
    else if (td && mins >= td.o && mins < td.c) open = td.h.close;
    if (open) { el.textContent = open === "late" ? t("openLate") : fill(t("openNow"), { t: open }); el.className = "open-status is-open"; return; }
    for (let k = 0; k < 7; k++) {
      const day = (d + k) % 7, s = span(day);
      if (s && (k > 0 || mins < s.o)) {
        const dn = k === 0 ? t("today") : k === 1 ? t("tomorrow") : t("days")[day];
        el.textContent = fill(t("closedNow"), { d: dn, t: s.h.open });
        el.className = "open-status is-closed";
        return;
      }
    }
    el.textContent = "";
  }

  /* ---------------- BUSINESS DETAILS (Consumer Protection) + extra links ---------------- */
  const filled = (v) => v !== undefined && v !== null && String(v).trim() !== "" && !String(v).includes("[REPLACE]");

  /* ---------------- VISITOR STATISTICS (no cookies) ----------------
     Loads only when an id is set in content.js / admin, and never in preview, on a local
     test server (localhost) or when the page is opened as a file. */
  const STATS = {
    cloudflare: { name: "Cloudflare Web Analytics", src: "https://static.cloudflareinsights.com/beacon.min.js", attr: (id) => ["data-cf-beacon", JSON.stringify({ token: id })] },
    plausible: { name: "Plausible Analytics", src: "https://plausible.io/js/script.js", attr: (id) => ["data-domain", id] }
  };
  const statsCfg = () => { const a = C && C.info.analytics; return a && STATS[a.provider] && filled(a.id) ? a : null; };
  const statsName = () => { const a = statsCfg(); return a ? STATS[a.provider].name : ""; };
  (function startStats() {
    const a = statsCfg();
    if (!a || !/^https?:$/.test(location.protocol) || /(^|\.)localhost$/.test(location.hostname) || /[?&]preview=1\b/.test(location.search)) return;
    const P = STATS[a.provider], s = document.createElement("script");
    s.defer = true; s.id = "statsScript"; s.src = P.src;
    s.setAttribute(...P.attr(a.id.trim()));
    document.head.appendChild(s);
  })();
  function renderBizLine() {
    const el = $("#bizLine");
    if (!el || !C) return;
    const i = C.info, parts = [];
    if (filled(i.businessName)) parts.push(esc(i.businessName));
    if (filled(i.companyId)) parts.push(esc(t("companyId")) + " " + `<span dir="ltr">${esc(i.companyId)}</span>`);
    if (i.address && filled(i.address[lang])) parts.push(esc(i.address[lang]));
    if (filled(i.phoneDisplay)) parts.push(`<a class="text-link" href="tel:+${esc(i.whatsapp)}" dir="ltr">${esc(i.phoneDisplay)}</a>`);
    if (filled(i.email)) parts.push(`<a class="text-link" href="mailto:${esc(i.email)}" dir="ltr">${esc(i.email)}</a>`);
    if (i.kosher && filled(i.kosherBy)) parts.push(esc(fill(t("kosherBy"), { by: i.kosherBy })));
    el.innerHTML = parts.join(" · ");
    const nav = $(".site-footer .footer-links");
    if (nav) {
      $$("[data-extra-link]", nav).forEach((a) => a.remove());
      [["googleProfile", "Google"], ["facebook", "Facebook"], ["tiktok", "TikTok"]].forEach(([k, label]) => {
        if (!filled(i[k])) return;
        const a = document.createElement("a");
        a.href = i[k]; a.target = "_blank"; a.rel = "noopener noreferrer"; a.dataset.extraLink = "1";
        a.innerHTML = `${label} <span class="sr-only">${esc(t("newTab"))}</span>`;
        nav.appendChild(a);
      });
    }
  }

  /* Kashrut Fraud Prohibition Law: the word "kosher" appears only while info.kosher is true. */
  function renderKosher() {
    if (!C || C.info.kosher) return;
    $$("[data-i18n=heroEyebrow]").forEach((el) => { el.textContent = t("heroEyebrowPlain"); });
    const p1 = $("#aboutP1");
    if (p1 && !(C.about && C.about[lang] && filled(C.about[lang][0]))) p1.textContent = t("aboutP1Plain");
    const strip = (x) => x.replace(/בר כשר/g, "בר").replace(/Kosher Bar/g, "Bar").replace(/kosher bar/g, "bar");
    document.title = strip(document.title);
    $$('meta[name="description"], meta[property="og:title"], meta[property="og:description"]').forEach((m) => { m.content = strip(m.content); });
  }

  function renderMarquee() {
    const tr = $("#marqueeTrack");
    if (!tr) return;
    const words = t("marquee").filter((w) => (C && C.info.kosher) || !/כשר|kosher/i.test(w));
    const chunk = words.map((w) => `<span>${esc(w)}</span><span class="star">✦</span>`).join("");
    tr.innerHTML = chunk.repeat(4);
  }

  /* ---------------- PHOTO GALLERY + LIGHTBOX ---------------- */
  const photos = () => (C && C.photos ? C.photos.filter((p) => p.src) : []);
  function renderPhotos() {
    const sec = $("#photos"), grid = $("#photoGrid");
    if (!sec || !grid) return;
    const list = photos();
    sec.hidden = !list.length;
    const navItem = $("#navPhotosItem"); if (navItem) navItem.hidden = !list.length;
    grid.innerHTML = list.map((p, i) => {
      const alt = pick(p.altHe, p.altEn), cap = pick(p.capHe, p.capEn);
      return `<li class="photo reveal" style="--i:${Math.min(i, 8)}">
        <button type="button" class="photo-btn" data-photo="${i}" aria-label="${esc(fill(t("lbOpen"), { alt: alt || cap || "" }))}">
          <img src="${esc(p.src)}" alt="" loading="lazy" width="600" height="600">
          ${cap ? `<span class="photo-cap" aria-hidden="true">${esc(cap)}</span>` : ""}
        </button></li>`;
    }).join("");
    observeReveals();
  }
  const lb = $("#lightbox");
  let lbIndex = 0;
  function showPhoto(i) {
    const list = photos();
    if (!list.length) return;
    lbIndex = (i + list.length) % list.length;
    const p = list[lbIndex];
    const img = $("#lbImg");
    img.src = p.src;
    img.alt = pick(p.altHe, p.altEn);
    $("#lbCaption").textContent = pick(p.capHe, p.capEn);
    lb.setAttribute("aria-label", img.alt || t("photosTitle"));
    $("#lbCount").textContent = fill(t("lbCount"), { n: lbIndex + 1, total: list.length });
    const many = list.length > 1;
    $("#lbPrev").hidden = !many; $("#lbNext").hidden = !many;
  }
  if (lb && typeof lb.showModal === "function") {
    let opener = null;
    $("#photoGrid").addEventListener("click", (e) => {
      const b = e.target.closest("[data-photo]");
      if (!b) return;
      opener = b;
      showPhoto(+b.dataset.photo);
      lb.showModal();
      $("#lbClose").focus();
    });
    $("#lbClose").addEventListener("click", () => lb.close());
    $("#lbPrev").addEventListener("click", () => showPhoto(lbIndex - 1));
    $("#lbNext").addEventListener("click", () => showPhoto(lbIndex + 1));
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });   // click on the dark backdrop
    lb.addEventListener("keydown", (e) => {
      const rtl = document.documentElement.dir === "rtl";
      if (e.key === "ArrowRight") showPhoto(lbIndex + (rtl ? -1 : 1));
      if (e.key === "ArrowLeft") showPhoto(lbIndex + (rtl ? 1 : -1));
    });
    let x0 = null;   // swipe on phones
    lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) showPhoto(lbIndex + ((dx < 0) !== (document.documentElement.dir === "rtl") ? 1 : -1));
    });
    lb.addEventListener("close", () => { if (opener) opener.focus(); });
  }

  /* ---------------- ABOUT TEXT + STATS (from content.js) ---------------- */
  function renderAbout() {
    if (!C) return;
    const paras = C.about && C.about[lang] ? C.about[lang].filter((s) => s && s.trim()) : [];
    if (paras[0]) $("#aboutP1") && ($("#aboutP1").textContent = paras[0]);
    const p2 = $("#aboutP2");
    if (p2) {
      /* The built-in text says "open every day except Friday": only keep it while that's true. */
      const H = C.info.hours, usual = [0, 1, 2, 3, 4, 6].every((d) => H[d]) && !H[5];
      if (paras[1]) p2.textContent = paras[1];
      else if (!usual) p2.textContent = t("aboutP2Generic");
    }
    const count = (catId, skip) => {
      const cat = visibleMenu().find((c) => c.id === catId);
      return cat ? cat.sections.filter((s) => !skip(s)).reduce((n, s) => n + s.items.length, 0) : 0;
    };
    const set = (id, n) => { const el = $("#" + id); if (el && n > 0) { el.dataset.count = n; if (el.textContent !== "0") el.textContent = n; } };
    set("statCocktails", count("cocktails", (s) => /zero|ללא/i.test(s.en + s.he)));
    set("statNights", Object.values(C.info.hours).filter(Boolean).length);
    const spirits = count("spirits", (s) => s.items.length === 1 && /chaser|צ'ייסר/i.test(s.en + s.he));
    set("statSpirits", spirits >= 10 ? Math.floor(spirits / 10) * 10 : spirits);
  }

  /* ---------------- STRUCTURED DATA for Google (built from content.js) ---------------- */
  function renderSchema() {
    if (!C || document.getElementById("schemaBar")) return;
    const i = C.info, DAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const data = {
      "@context": "https://schema.org", "@type": "BarOrPub", name: "Manbo", alternateName: "מנבו",
      telephone: "+" + i.whatsapp, url: location.origin + location.pathname,
      sameAs: [i.instagram, i.googleProfile, i.facebook, i.tiktok].filter(filled),
      address: { "@type": "PostalAddress", streetAddress: i.address.he, addressLocality: "Ariel", addressCountry: "IL" },
      acceptsReservations: true, servesCuisine: i.kosher ? ["Bar food", "Kosher"] : ["Bar food"], priceRange: "₪₪",
      openingHoursSpecification: Object.entries(i.hours).filter(([, h]) => h).map(([d, h]) => ({
        "@type": "OpeningHoursSpecification", dayOfWeek: DAY[d], opens: h.open,
        closes: h.close === "late" ? (i.lateCloseAssumed || "02:00") : h.close
      }))
    };
    if (i.fullMenuUrl) data.hasMenu = i.fullMenuUrl;
    if (filled(i.email)) data.email = i.email;
    if (filled(i.businessName)) data.legalName = i.businessName;
    const s = document.createElement("script");
    s.type = "application/ld+json"; s.id = "schemaBar"; s.textContent = JSON.stringify(data);
    document.head.appendChild(s);
  }

  function renderAll() { renderMenu(); renderEvents(); renderGallery(); renderPhotos(); renderAbout(); renderInfo(); renderMarquee(); renderSchema(); }

  /* ---------------- MENU TABS (keyboard accessible, built from content.js) ---------------- */
  const tabsEl = $("#menuTabs");
  if (tabsEl) {
    const pick = (id) => { currentCat = id; renderMenu(); $(`[data-cat="${id}"]`, tabsEl).focus(); };
    tabsEl.addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (b) pick(b.dataset.cat); });
    tabsEl.addEventListener("keydown", (e) => {
      const ids = visibleMenu().map((c) => c.id), idx = ids.indexOf(currentCat);
      const rtl = document.documentElement.dir === "rtl";
      let n = null;
      if (e.key === "ArrowRight") n = rtl ? idx - 1 : idx + 1;
      if (e.key === "ArrowLeft") n = rtl ? idx + 1 : idx - 1;
      if (e.key === "Home") n = 0;
      if (e.key === "End") n = ids.length - 1;
      if (n !== null) { e.preventDefault(); pick(ids[(n + ids.length) % ids.length]); }
    });
  }

  /* ---------------- MOBILE NAV ---------------- */
  const mt = $("#menuToggle"), nl = $("#navList");
  if (mt && nl) {
    const setNav = (open) => {
      mt.setAttribute("aria-expanded", open);
      nl.classList.toggle("open", open);
      $(".sr-only", mt).textContent = t(open ? "closeMenu" : "openMenu");
    };
    mt.addEventListener("click", () => setNav(mt.getAttribute("aria-expanded") !== "true"));
    $$("a", nl).forEach((a) => a.addEventListener("click", () => setNav(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nl.classList.contains("open")) { setNav(false); mt.focus(); } });
  }

  /* ---------------- ACCESSIBILITY PANEL ---------------- */
  const A11Y = { bigText: "a11y-big", contrast: "a11y-contrast", noMotion: "no-motion", links: "a11y-links", readable: "a11y-readable" };
  let a11yState = {};
  try { a11yState = JSON.parse(store.get("manbo-a11y") || "{}"); } catch (e) { a11yState = {}; }
  function applyA11y() {
    Object.entries(A11Y).forEach(([k, cls]) => {
      document.documentElement.classList.toggle(cls, !!a11yState[k]);
      const b = $(`[data-a11y="${k}"]`); if (b) b.setAttribute("aria-pressed", !!a11yState[k]);
    });
    store.set("manbo-a11y", JSON.stringify(a11yState));
  }
  $$("[data-a11y]").forEach((b) => b.addEventListener("click", () => { a11yState[b.dataset.a11y] = !a11yState[b.dataset.a11y]; applyA11y(); }));
  const resetBtn = $("#a11yReset"); if (resetBtn) resetBtn.addEventListener("click", () => { a11yState = {}; applyA11y(); });
  const ab = $("#a11yBtn"), ap = $("#a11yPanel");
  if (ab && ap) {
    const setPanel = (open) => { ab.setAttribute("aria-expanded", open); ap.hidden = !open; if (open) $("button", ap).focus(); };
    ab.addEventListener("click", () => setPanel(ap.hidden));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !ap.hidden) { setPanel(false); ab.focus(); } });
    document.addEventListener("click", (e) => { if (!ap.hidden && !ap.contains(e.target) && !ab.contains(e.target)) setPanel(false); });
  }
  applyA11y();

  /* ---------------- AGE GATE ---------------- */
  const gate = $("#ageGate");
  if (gate && store.get("manbo-age") !== "yes") {
    const prevFocus = document.activeElement;
    gate.hidden = false;
    document.body.classList.add("locked");
    $("#main").setAttribute("inert", "");
    $$(".site-header, .site-footer, .skip-link").forEach((el) => el.setAttribute("inert", ""));
    setTimeout(() => $("#ageYes").focus(), 50);
    gate.addEventListener("keydown", (e) => {
      if (e.key !== "Tab") return;
      const f = $$("button:not([hidden])", gate).filter((b) => b.offsetParent !== null);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    $("#ageYes").addEventListener("click", () => {
      store.set("manbo-age", "yes");
      gate.classList.add("leaving");
      setTimeout(() => { gate.hidden = true; }, reducedMotion() ? 0 : 500);
      document.body.classList.remove("locked");
      $$("[inert]").forEach((el) => el.removeAttribute("inert"));
      $("#main").focus({ preventScroll: true });
    });
    $("#ageNo").addEventListener("click", () => {
      $(".age-actions", gate).hidden = true;
      $("#ageDenied").hidden = false;
    });
  }

  /* ---------------- RESERVATION → WHATSAPP ---------------- */
  const form = $("#reserveForm");
  if (form) {
    const dateIn = $("#rDate");
    const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    dateIn.min = iso(new Date());
    /* The time must be while the bar is open that night (after-midnight times count as the same night). */
    const timeProblem = (date, time) => {
      if (!date || date < dateIn.min) return "";
      const h = C.info.hours[new Date(date + "T00:00:00").getDay()];
      if (!h) return "";
      const o = toMin(h.open), c = toMin(h.close === "late" ? (C.info.lateCloseAssumed || "02:00") : h.close), m = toMin(time);
      const open = c > o ? m >= o && m < c : m >= o || m < c;
      if (!open) return fill(t("errHours"), { open: h.open });
      const now = new Date(), nowMin = now.getHours() * 60 + now.getMinutes();
      if (date === dateIn.min && m >= o && m < nowMin) return t("errPastTime");
      return "";
    };
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = Object.fromEntries(new FormData(form).entries());
      const errs = {
        rName: !v.name.trim() ? t("errName") : "",
        rDate: !v.date || v.date < dateIn.min ? t("errDate")
          : !C.info.hours[new Date(v.date + "T00:00:00").getDay()] ? t("errClosedDay") : "",
        rTime: !v.time ? t("errTime") : timeProblem(v.date, v.time),
        rPeople: !(+v.people >= 1 && +v.people <= 30) ? t("errPeople") : ""
      };
      let firstBad = null;
      Object.entries(errs).forEach(([id, msg]) => {
        const inp = $("#" + id);
        $("#" + id + "Err").textContent = msg;
        inp.setAttribute("aria-invalid", msg ? "true" : "false");
        if (msg && !firstBad) firstBad = inp;
      });
      if (firstBad) { firstBad.focus(); return; }
      const dateNice = new Date(v.date + "T00:00:00").toLocaleDateString(lang === "he" ? "he-IL" : "en-GB", { weekday: "long", day: "numeric", month: "long" });
      const msg = fill(t("waMsg"), {
        name: v.name.trim(), date: dateNice, time: v.time, people: v.people,
        notes: v.notes.trim() ? fill(t("waNotes"), { notes: v.notes.trim() }) : ""
      });
      window.open("https://wa.me/" + C.info.whatsapp + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
    });
  }

  /* ---------------- SCROLL REVEAL + COUNTERS ---------------- */
  let io = null;
  function observeReveals() {
    if (!("IntersectionObserver" in window)) { $$(".reveal").forEach((el) => el.classList.add("visible")); return; }
    if (!io) io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("visible");
      $$("[data-count]", en.target).forEach(countUp);
      io.unobserve(en.target);
    }), { threshold: 0.15 });
    $$(".reveal:not(.visible)").forEach((el) => io.observe(el));
  }
  function countUp(el) {
    const end = +el.dataset.count;
    if (reducedMotion()) { el.textContent = end; return; }
    const start = performance.now(), dur = 1400;
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------------- HEADER SHADOW ON SCROLL ---------------- */
  const header = $(".site-header");
  if (header) window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 40), { passive: true });

  /* ---------------- HERO BUBBLES (canvas) ---------------- */
  const cv = $("#bubbles");
  if (cv) {
    const ctx = cv.getContext("2d");
    let W, H, parts = [], raf = null;
    const colors = ["217,160,102", "240,212,166", "250,234,210", "160,105,60"];  // out-of-focus lights: caramel, cream, cognac
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      parts = Array.from({ length: Math.min(22, Math.max(10, Math.floor(W / 60))) }, () => ({  /* soft bokeh discs */
        x: Math.random() * W, y: Math.random() * H, r: 14 + Math.random() * Math.min(70, W / 10),
        vx: (Math.random() - 0.5) * 0.25, vy: -0.08 - Math.random() * 0.22, s: Math.random() * Math.PI * 2,
        c: colors[Math.floor(Math.random() * colors.length)], a: 0.09 + Math.random() * 0.2
      }));
    };
    const paint = (move) => {
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      parts.forEach((p) => {
        if (move) {
          p.x += p.vx; p.y += p.vy; p.s += 0.01;
          if (p.y < -p.r) { p.y = H + p.r; p.x = Math.random() * W; }
          if (p.x < -p.r) p.x = W + p.r; else if (p.x > W + p.r) p.x = -p.r;
        }
        const a = p.a * (0.8 + 0.2 * Math.sin(p.s));
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, `rgba(${p.c},${a})`); g.addColorStop(0.82, `rgba(${p.c},${a})`); g.addColorStop(1, `rgba(${p.c},0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalCompositeOperation = "source-over";
    };
    const draw = () => { paint(true); raf = requestAnimationFrame(draw); };
    const run = () => {
      cancelAnimationFrame(raf); raf = null;
      resize();
      if (reducedMotion() || document.hidden) { paint(false); return; }  /* still lights, no movement */
      draw();
    };
    window.addEventListener("resize", run);
    document.addEventListener("visibilitychange", run);
    new MutationObserver(run).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    run();
  }

  /* ---------------- INIT ---------------- */
  const yr = $("#year"); if (yr) yr.textContent = new Date().getFullYear();
  applyLang();
  observeReveals();
  setInterval(updateOpenStatus, 60000);
})();
