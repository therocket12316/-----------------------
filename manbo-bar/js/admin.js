/* Manbo bar — admin editor (admin.html).
   Edits a copy of window.MANBO (js/content.js), keeps a draft on this device only,
   shows it on the real site via index.html?preview=1, and exports a new js/content.js.
   No server, nothing is sent anywhere. The code screen only keeps casual visitors out:
   the live site can only change when someone uploads the new content.js to the hosting. */
(function () {
  "use strict";

  /* Direct publishing: the admin page saves straight to the site's GitHub repository and
     the hosting (any host that deploys from GitHub) puts it online by itself (~1 minute). Fill this in once at launch (README → "Direct
     publishing"). The token is NOT stored here: the admin types it once on their own device. */
  const PUBLISH_DEFAULTS = { repo: "", branch: "main", dir: "" };
  const PUBLISH_KEY = "manbo-admin-publish";

  /* SHA-256 of the admin code. To change the code, see README.md → "Admin page". */
  const CODE_HASH = "bec40e986450e43f9fa2bb2db67e6b7a8773bb83083e69faea5c8d0e1accb901";
  const DRAFT = "manbo-admin-draft";
  const AUTH = "manbo-admin-ok";

  const $ = (s, r = document) => r.querySelector(s);
  const mkStore = (getS) => ({
    get(k) { try { return getS().getItem(k); } catch (e) { return null; } },
    set(k, v) { try { getS().setItem(k, v); return true; } catch (e) { return false; } },
    del(k) { try { getS().removeItem(k); } catch (e) { /* ignore */ } }
  });
  const local = mkStore(() => localStorage);
  const session = mkStore(() => sessionStorage);
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const strHash = (s) => { let x = 0; for (let i = 0; i < s.length; i++) x = (x * 31 + s.charCodeAt(i)) | 0; return String(x); };

  let PUBLISHED = clone(window.MANBO);
  let PUB_HASH = strHash(JSON.stringify(PUBLISHED));
  let S = clone(PUBLISHED);
  let draftIsOld = false;
  try {
    const d = JSON.parse(local.get(DRAFT) || "null");
    if (d && d.data) { S = d.data; draftIsOld = d.base !== PUB_HASH; }
  } catch (e) { /* broken draft: start from the site */ }
  if (!S.photos) S.photos = [];
  if (!S.about) S.about = { he: [], en: [] };
  (function upgradeDraft() {
    const fill = (to, from) => Object.keys(from).forEach((k) => {
      if (to[k] === undefined) to[k] = clone(from[k]);
      else if (from[k] && typeof from[k] === "object" && !Array.isArray(from[k]) && to[k] && typeof to[k] === "object") fill(to[k], from[k]);
    });
    fill(S.info, PUBLISHED.info);
    const clean = (o) => Object.keys(o).forEach((k) => {
      if (typeof o[k] === "string" && o[k].includes("[REPLACE")) o[k] = "";
      else if (o[k] && typeof o[k] === "object") clean(o[k]);
    });
    clean(S.info);
  })();
  const filled = (v) => v !== undefined && v !== null && String(v).trim() !== "" && !String(v).includes("[REPLACE");
  /* Legal must-haves before going live. Shown in "פרטי הבר" and on the publish tab. */
  function legalChecks() {
    const I = S.info, A = I.accessibilityContact || {}, at = I.accessibilityAtBar || {};
    const checked = Date.parse(I.accessibilityChecked || "");
    return [
      { ok: filled(I.businessName), text: "שם העסק החוקי (חוק הגנת הצרכן)" },
      { ok: filled(I.companyId), text: "מספר ח.פ. / ע.מ." },
      { ok: filled(I.email), text: "אימייל לפניות (פרטיות ונגישות)" },
      { ok: filled(A.name), text: "שם רכז/ת הנגישות" },
      { ok: filled(at.he) && filled(at.en), text: "הסדרי הנגישות בבר עצמו, בעברית ובאנגלית" },
      { ok: !!checked && Date.now() - checked < 365 * 864e5, text: "בדיקת נגישות מהשנה האחרונה" },
      { ok: !I.kosher || filled(I.kosherBy), text: "גוף הכשרות (כשמסומן \"בר כשר\")" },
      { ok: filled(I.hosting && I.hosting.he), text: "ספק האחסון (אחרי שמחליטים איפה האתר יושב)" },
      { ok: /^9725\d{8}$/.test(I.whatsapp || ""), text: "מספר וואטסאפ תקין להזמנות" },
      { ok: (S.photos || []).every((p) => !p.src || (filled(p.altHe) && filled(p.altEn))), text: "תיאור (alt) לכל תמונה בגלריה" }
    ];
  }
  const MANUAL = [
    ["perm", "יש אישור בכתב מהבר לשימוש בשם, בלוגו ובתמונות"],
    ["kosher", "תעודת הכשרות בתוקף (אם פגה: לבטל את \"בר כשר\")"],
    ["prices", "המחירים בתפריט עדכניים וכוללים מע\"מ"],
    ["spam", "הצוות יודע: לא שולחים פרסומות למי שהזמין מקום בלי הסכמה"],
    ["deal", "תנאי הדיל נבדקו (מוגבל ל-18+, בלי עידוד שתייה מופרזת)"],
    ["photos18", "אין בתמונות אף אחד שנראה מתחת לגיל 18"],
    ["lawyer", "עורך/ת דין עבר/ה על דפי הפרטיות והנגישות (מומלץ)"]
  ];
  const MANUAL_KEY = "manbo-admin-manual";
  const legalSummary = (n) => (n ? `⚠️ בדיקה משפטית: חסרים ${n} פרטים` : "✅ בדיקה משפטית: כל הפרטים מולאו");
  const legalItems = (checks) => checks.map((c) => h("li", null, (c.ok ? "✅ " : "⚠️ ") + c.text));
  function refreshLegal() { /* keep the checklist live while typing */
    const ul = $("#legalList"), sum = $("#legalSummary");
    if (!ul || !sum) return;
    const checks = legalChecks();
    ul.replaceChildren(...legalItems(checks));
    sum.textContent = legalSummary(checks.filter((c) => !c.ok).length);
  }

  const isDirty = () => JSON.stringify(S) !== JSON.stringify(PUBLISHED);

  /* ---------- tiny DOM helper ---------- */
  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const k in attrs || {}) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (k === "text") e.textContent = v;
      else if (k === "checked" || k === "value") e[k] = v;
      else e.setAttribute(k, v === true ? "" : v);
    }
    kids.flat().forEach((c) => { if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(c)); });
    return e;
  }

  /* ---------- status + draft ---------- */
  let statusTimer;
  function setStatus(msg) {
    const el = $("#status");
    el.textContent = msg;
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => { el.textContent = isDirty() ? "יש שינויים שעוד לא עלו לאתר" : ""; }, 3500);
  }
  function save() {
    refreshLegal();
    if (!isDirty()) { local.del(DRAFT); setStatus("אין שינויים"); return; }
    const ok = local.set(DRAFT, JSON.stringify({ base: PUB_HASH, data: S }));
    setStatus(ok ? "✓ נשמר כטיוטה במכשיר הזה" : "⚠️ הטיוטה לא נשמרה במכשיר (אולי יותר מדי תמונות). הורידו את הקובץ עכשיו כדי לא לאבד שינויים");
  }

  /* ---------- photos: shrink on the device, keep as data until export ---------- */
  function readAsDataURL(file) {
    return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file); });
  }
  async function prepareImage(file) {
    if (file.type === "image/svg+xml" || file.type === "image/gif") return readAsDataURL(file);
    const url = await readAsDataURL(file);
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    const MAX = 1600, k = Math.min(1, MAX / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement("canvas");
    c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.82);
  }
  /* A button that opens the phone's gallery / camera roll. */
  function uploadButton(text, multiple, onImages) {
    const input = h("input", { type: "file", accept: "image/*", multiple: multiple || null, class: "sr-only" });
    input.addEventListener("change", async () => {
      const files = Array.from(input.files || []);
      if (!files.length) return;
      setStatus("מכין תמונות…");
      const out = [];
      for (const f of files) { try { out.push(await prepareImage(f)); } catch (e) { setStatus("⚠️ לא הצלחתי לקרוא את " + f.name); } }
      input.value = "";
      if (out.length) { onImages(out); save(); render(); }
    });
    return h("label", { class: "btn upload" }, input, text);
  }
  const thumb = (src) => (src ? h("img", { src, alt: "", class: "thumb", loading: "lazy" }) : h("span", { class: "thumb empty", "aria-hidden": "true" }, "🖼️"));

  /* ---------- form building blocks ---------- */
  function field(label, value, onChange, o = {}) {
    const input = o.textarea
      ? h("textarea", { dir: o.dir })
      : h("input", { type: o.type || "text", dir: o.dir, inputmode: o.inputmode, placeholder: o.ph });
    input.value = value ?? "";
    input.addEventListener("input", () => { onChange(input.value, input); save(); });
    if (o.disabled) input.disabled = true;
    return h("label", { class: "f" + (o.wide ? " wide" : "") },
      h("span", null, label), input, o.hint ? h("span", { class: "muted" }, o.hint) : null);
  }
  const setKey = (obj, key, optional) => (v) => { if (optional && !v.trim()) delete obj[key]; else obj[key] = v; };
  function check(label, checked, onChange) {
    const input = h("input", { type: "checkbox", checked: !!checked });
    input.addEventListener("change", () => { onChange(input.checked); save(); });
    return h("label", { class: "chk" }, input, label);
  }
  const btn = (text, aria, onClick, o = {}) =>
    h("button", { type: "button", class: o.cls || "", "aria-label": aria, disabled: !!o.disabled, onclick: onClick }, text);
  const grid = (...kids) => h("div", { class: "grid" }, ...kids);
  const card = (title, ...kids) => h("section", { class: "card" }, title ? h("h2", null, title) : null, ...kids);

  /* Up / down / delete for any list. what = "הפריט", "האירוע"... */
  function listControls(arr, i, what, after) {
    const move = (d) => () => { const j = i + d; [arr[i], arr[j]] = [arr[j], arr[i]]; save(); (after || render)(j); };
    return h("div", { class: "row" },
      btn("↑", `הזזת ${what} למעלה`, move(-1), { cls: "icon", disabled: i === 0 }),
      btn("↓", `הזזת ${what} למטה`, move(1), { cls: "icon", disabled: i === arr.length - 1 }),
      btn("🗑", `מחיקת ${what}`, () => {
        if (!confirm(`למחוק את ${what}?`)) return;
        arr.splice(i, 1); save(); (after || render)(Math.max(0, i - 1));
      }, { cls: "icon danger" }));
  }

  /* Names: same text in both languages is stored once as "n" (brands like "Mojito"). */
  function nameFields(obj, heLabel, enLabel) {
    let he = obj.he ?? obj.n ?? "", en = obj.en ?? obj.n ?? "";
    const apply = () => {
      delete obj.n; delete obj.he; delete obj.en;
      if (he.trim() && he.trim() === en.trim()) obj.n = he.trim(); else { obj.he = he; obj.en = en; }
    };
    return [
      field(heLabel, he, (v) => { he = v; apply(); }),
      field(enLabel, en, (v) => { en = v; apply(); }, { dir: "ltr" })
    ];
  }

  const priceText = (p) => (Array.isArray(p) ? p.join(" / ") : p ?? "");
  function parsePrice(v) {
    const nums = v.split(/[\/,]/).map((s) => parseFloat(s.trim())).filter((n) => !isNaN(n) && n >= 0);
    return nums.length > 1 ? nums.slice(0, 2) : nums.length ? nums[0] : null;
  }

  const openKeys = new Set();
  function details(key, summary, ...body) {
    const d = h("details", { class: "card inner", open: openKeys.has(key) }, h("summary", null, summary), ...body);
    d.addEventListener("toggle", () => { d.open ? openKeys.add(key) : openKeys.delete(key); });
    return d;
  }

  /* ---------- TABS ---------- */
  const TABS = [
    { id: "info", label: "פרטי הבר", render: renderInfo },
    { id: "hours", label: "שעות", render: renderHours },
    { id: "menu", label: "תפריט", render: renderMenu },
    { id: "events", label: "אירועים", render: renderEvents },
    { id: "deal", label: "דיל", render: renderDeal },
    { id: "favs", label: "מועדפים", render: renderFavs },
    { id: "photos", label: "גלריה", render: renderPhotos },
    { id: "publish", label: "שמירה ופרסום", render: renderPublish }
  ];
  let tab = session.get("manbo-admin-tab") || "info";
  if (!TABS.some((t) => t.id === tab)) tab = "info";

  function renderTabs() {
    const nav = $("#tabs");
    nav.replaceChildren(...TABS.map((t) => h("button", {
      type: "button", role: "tab", id: "tab-" + t.id, "aria-selected": String(t.id === tab), "aria-controls": "panel",
      onclick: () => { tab = t.id; session.set("manbo-admin-tab", tab); render(); $("#panel").focus({ preventScroll: true }); }
    }, t.label)));
  }

  function render() {
    renderTabs();
    renderHeaderBtn();
    const panel = $("#panel");
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", "tab-" + tab);
    const y = window.scrollY;
    const kids = [];
    if (draftIsOld) {
      kids.push(card(null,
        h("p", { class: "warn" }, "⚠️ האתר עודכן מאז שהטיוטה הזאת נשמרה. אם תשמרו אותה, היא תדרוס את העדכון."),
        h("div", { class: "row" },
          btn("להתחיל מהגרסה שבאתר", null, () => { S = clone(PUBLISHED); local.del(DRAFT); draftIsOld = false; render(); }, { cls: "primary" }),
          btn("להמשיך עם הטיוטה", null, () => { draftIsOld = false; save(); render(); }))));
    }
    kids.push(...[].concat(TABS.find((t) => t.id === tab).render()));
    panel.replaceChildren(...kids);
    window.scrollTo(0, y);
  }

  /* ---------- 1. Bar details ---------- */
  function renderInfo() {
    const I = S.info, A = I.accessibilityContact, AB = I.accessibilityAtBar, HO = I.hosting;
    const checks = legalChecks(), missing = checks.filter((c) => !c.ok).length;
    let manual = {};
    try { manual = JSON.parse(local.get(MANUAL_KEY) || "{}"); } catch (e) { /* ignore */ }
    const today = new Date().toISOString().slice(0, 10);
    return [
      details("legal", h("span", { id: "legalSummary" }, legalSummary(missing)),
        h("p", { class: "muted" }, "מה צריך לפני שהאתר עולה לאוויר. ממלאים בשדות למטה, והרשימה מתעדכנת."),
        h("ul", { class: "checklist", id: "legalList" }, ...legalItems(checks)),
        h("h3", null, "דברים שבודקים בעצמכם"),
        h("div", { class: "checklist" }, ...MANUAL.map(([k, label]) => check(label, manual[k], (v) => {
          manual[k] = v; local.set(MANUAL_KEY, JSON.stringify(manual));
        }))),
        h("p", { class: "muted" }, "הסימונים האלה נשמרים רק במכשיר הזה ולא מופיעים באתר."),
        h("p", { class: "muted" }, "זו רשימת תזכורות, לא ייעוץ משפטי.")),
      card("פרטי התקשרות", grid(
        field("טלפון (כפי שיוצג באתר)", I.phoneDisplay, setKey(I, "phoneDisplay"), { type: "tel", dir: "ltr" }),
        field("מספר וואטסאפ להזמנות", I.whatsapp, (v) => { I.whatsapp = v.replace(/\D/g, ""); },
          { dir: "ltr", inputmode: "numeric", hint: "972 ואז המספר בלי ה-0 הראשון (לדוגמה: 972587556101)" }),
        field("אימייל של הבר", I.email, setKey(I, "email"), { type: "email", dir: "ltr", hint: "מופיע בתחתית האתר ובדף הפרטיות" }),
        field("כתובת בעברית", I.address.he, setKey(I.address, "he")),
        field("כתובת באנגלית", I.address.en, setKey(I.address, "en"), { dir: "ltr" }),
        field("מה לחפש בגוגל מפות / וייז", I.mapsQuery, setKey(I, "mapsQuery"), { hint: "בדרך כלל הכתובת בעברית" })
      )),
      card("קישורים", grid(
        field("אינסטגרם", I.instagram, setKey(I, "instagram"), { type: "url", dir: "ltr" }),
        field("התפריט הדיגיטלי", I.fullMenuUrl, setKey(I, "fullMenuUrl"), { type: "url", dir: "ltr" }),
        field("פרופיל גוגל (Google Maps)", I.googleProfile, setKey(I, "googleProfile"), { type: "url", dir: "ltr", hint: "ריק = לא מוצג" }),
        field("פייסבוק", I.facebook, setKey(I, "facebook"), { type: "url", dir: "ltr", hint: "ריק = לא מוצג" }),
        field("טיקטוק", I.tiktok, setKey(I, "tiktok"), { type: "url", dir: "ltr", hint: "ריק = לא מוצג" })
      )),
      card("כשרות",
        h("p", null, check("בר כשר (יש תעודת כשרות בתוקף)", I.kosher, (v) => { I.kosher = v; render(); })),
        I.kosher ? grid(field("בהשגחת", I.kosherBy, setKey(I, "kosherBy"), { hint: "לדוגמה: הרבנות אריאל. מופיע בתחתית האתר" })) : null,
        h("p", { class: "muted" }, "בלי הסימון, המילה \"כשר\" יורדת מכל האתר. אם התעודה פגה, חובה לבטל אותו (חוק איסור הונאה בכשרות).")),
      card("פרטי העסק (חובה לפי חוק)", grid(
        field("שם העסק החוקי", I.businessName, setKey(I, "businessName"), { hint: "כמו ברישום: חברה בע\"מ או שם העוסק" }),
        field("ח.פ. / ע.מ.", I.companyId, setKey(I, "companyId"), { dir: "ltr", inputmode: "numeric" }),
        field("ספק האחסון בעברית", HO.he, setKey(HO, "he"), { hint: "לדוגמה: Netlify Inc., ארה\"ב. ריק = נוסח כללי" }),
        field("ספק האחסון באנגלית", HO.en, setKey(HO, "en"), { dir: "ltr", hint: "e.g. Netlify Inc., USA" }),
        field("כמה חודשים שומרים הודעות הזמנה", I.retentionMonths, (v) => { I.retentionMonths = Math.max(1, parseInt(v, 10) || 12); },
          { type: "number", inputmode: "numeric", dir: "ltr", hint: "מופיע בדף הפרטיות. ברירת מחדל: 12" })
      )),
      card("נגישות",
        grid(
          field("רכז/ת נגישות: שם", A.name, setKey(A, "name"), { hint: "ריק = \"צוות הבר\"" }),
          field("רכז/ת נגישות: טלפון", A.phone, setKey(A, "phone"), { type: "tel", dir: "ltr", hint: "ריק = הטלפון של הבר" }),
          field("רכז/ת נגישות: אימייל", A.email, setKey(A, "email"), { type: "email", dir: "ltr", hint: "ריק = האימייל של הבר" }),
          field("תאריך בדיקת הנגישות האחרונה", I.accessibilityChecked, setKey(I, "accessibilityChecked"),
            { type: "date", dir: "ltr", hint: "בודקים שוב אחרי שינוי גדול, ולפחות פעם בשנה" }),
          field("הסדרי נגישות בבר, בעברית", AB.he, setKey(AB, "he"), { wide: true, textarea: true,
            hint: "מה באמת יש: כניסה בלי מדרגות? שירותי נכים? חניה נגישה קרובה? שולחנות נמוכים? כלבי שירות?" }),
          field("הסדרי נגישות בבר, באנגלית", AB.en, setKey(AB, "en"), { wide: true, textarea: true, dir: "ltr" })
        ),
        h("div", { class: "row" }, btn("📅 נבדק היום", "עדכון תאריך הבדיקה להיום", () => { I.accessibilityChecked = today; save(); render(); }))),
      card("טקסט \"ברוכים הבאים\"",
        h("p", { class: "muted" }, "שתי פסקאות קצרות. שדה ריק = הטקסט המקורי של האתר. כדאי לבדוק עם הבר שהתיאור נכון (מדפים מוארים, קוקטיילים מול העיניים, מוזיקה)."),
        grid(
          ...[0, 1].map((k) => field(`פסקה ${k + 1} בעברית`, S.about.he[k], (v) => { S.about.he[k] = v; }, { wide: true, textarea: true })),
          ...[0, 1].map((k) => field(`פסקה ${k + 1} באנגלית`, S.about.en[k], (v) => { S.about.en[k] = v; }, { wide: true, textarea: true, dir: "ltr" }))))
    ];
  }

  /* ---------- 2. Hours ---------- */
  function renderHours() {
    const DAYS = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
    const H = S.info.hours;
    const rows = DAYS.map((name, d) => {
      const v = H[d];
      const body = v
        ? h("div", { class: "row" },
            field("פתיחה", v.open, setKey(v, "open"), { type: "time", dir: "ltr" }),
            field("סגירה", v.close === "late" ? "" : v.close, setKey(v, "close"), { type: "time", dir: "ltr", disabled: v.close === "late" }),
            check("עד מאוחר", v.close === "late", (on) => { v.close = on ? "late" : "02:00"; render(); }),
            check("סגור", false, () => { H[d] = null; render(); }))
        : h("div", { class: "row" },
            check("סגור", true, () => { H[d] = { open: "18:00", close: "late" }; render(); }));
      return h("div", { class: "day", role: "group", "aria-label": "יום " + name }, h("strong", null, name), body);
    });
    return [
      card("שעות פתיחה", ...rows),
      card("\"עד מאוחר\"", grid(
        field("השעה שבה האתר מפסיק להראות \"פתוח עכשיו\"", S.info.lateCloseAssumed, setKey(S.info, "lateCloseAssumed"),
          { type: "time", dir: "ltr", hint: "בימים של \"עד מאוחר\". עדיף מוקדם מדי מאשר להראות \"פתוח\" כשסגור." })))
    ];
  }

  /* ---------- 3. Menu ---------- */
  let cat = 0, menuSearch = "";
  const TAGS = [["vegan", "טבעוני"], ["veg", "צמחוני"], ["mild", "חריף קל"], ["spicy", "חריף"], ["hot", "חריף מאוד"], ["top", "הכי מוזמן"]];

  function itemEditor(sec, it, i, key) {
    const priceWarn = h("span", { class: "warn", hidden: true }, "מחיר לא תקין: מספר אחד, או שני מספרים עם / ביניהם");
    const tags = h("fieldset", { class: "tags", style: "border:0;padding:0;margin:0" },
      h("legend", { class: "muted", style: "padding:0;margin-bottom:4px" }, "תגיות"),
      ...TAGS.map(([k, label]) => check(label, (it.tags || []).includes(k), (on) => {
        const t = new Set(it.tags || []); on ? t.add(k) : t.delete(k);
        if (t.size) it.tags = [...t]; else delete it.tags;
      })));
    const title = it.n || it.he || "(בלי שם)";
    return h("div", { class: "item", "data-search": [it.n, it.he, it.en].join(" ").toLowerCase() },
      h("div", { class: "row space" }, h("strong", null, title), listControls(sec.items, i, `הפריט "${title}"`, () => { openKeys.add(key); render(); })),
      grid(
        ...nameFields(it, "שם בעברית", "שם באנגלית"),
        h("label", { class: "f" }, h("span", null, "מחיר ב-₪ (כולל מע״מ)"),
          (() => {
            const inp = h("input", { type: "text", dir: "ltr", inputmode: "decimal", value: priceText(it.p) });
            inp.addEventListener("input", () => {
              const p = parsePrice(inp.value);
              priceWarn.hidden = p !== null;
              if (p !== null) { it.p = p; save(); }
            });
            return inp;
          })(),
          h("span", { class: "muted" }, "שתי מידות? כתבו 19 / 37"), priceWarn),
        field("תיאור בעברית (לא חובה)", it.dHe, setKey(it, "dHe", true), { wide: true }),
        field("תיאור באנגלית (לא חובה)", it.dEn, setKey(it, "dEn", true), { wide: true, dir: "ltr" }),
        tags));
  }

  function renderMenu() {
    if (cat >= S.menu.length) cat = S.menu.length - 1;
    const C = S.menu[cat];
    const catBar = h("div", { class: "row", role: "group", "aria-label": "קטגוריות בתפריט" },
      ...S.menu.map((c, i) => h("button", { type: "button", "aria-pressed": String(i === cat), class: i === cat ? "primary" : "",
        onclick: () => { cat = i; render(); } }, c.he)),
      btn("+ קטגוריה", "הוספת קטגוריה חדשה", () => {
        S.menu.push({ id: "cat" + Date.now().toString(36), he: "קטגוריה חדשה", en: "New category", sections: [] });
        cat = S.menu.length - 1; save(); render();
      }));

    const search = field("חיפוש פריט בקטגוריה הזאת", menuSearch, (v) => { menuSearch = v; applySearch(); }, { type: "search", ph: "לדוגמה: מוחיטו" });

    const catCard = card("הגדרות הקטגוריה",
      grid(
        field("שם בעברית", C.he, setKey(C, "he")),
        field("שם באנגלית", C.en, setKey(C, "en"), { dir: "ltr" }),
        field("הערה בעברית (לא חובה)", C.noteHe, setKey(C, "noteHe", true)),
        field("הערה באנגלית (לא חובה)", C.noteEn, setKey(C, "noteEn", true), { dir: "ltr" })),
      h("div", { class: "row", style: "margin-top:10px" },
        S.menu.length > 1
          ? listControls(S.menu, cat, `הקטגוריה "${C.he}"`, (j) => { cat = j; render(); })
          : h("span", { class: "muted" }, "צריכה להישאר לפחות קטגוריה אחת")));

    const sections = C.sections.map((s, si) => {
      const key = `s-${C.id}-${si}`;
      return details(key, h("h3", null, `${s.he} `, h("span", { class: "muted" }, `(${s.items.length} פריטים)`)),
        grid(
          field("שם המדור בעברית", s.he, setKey(s, "he")),
          field("שם המדור באנגלית", s.en, setKey(s, "en"), { dir: "ltr" }),
          field("הערה בעברית (לא חובה)", s.noteHe, setKey(s, "noteHe", true), { hint: "לדוגמה: כל הקוקטיילים ב-52 ₪" }),
          field("הערה באנגלית (לא חובה)", s.noteEn, setKey(s, "noteEn", true), { dir: "ltr" })),
        h("p", { class: "row space" },
          check("תצוגה צפופה (רשימה קצרה, בלי תיאורים)", s.compact, (on) => { if (on) s.compact = true; else delete s.compact; }),
          listControls(C.sections, si, `המדור "${s.he}"`)),
        h("div", { class: "card inner" },
          ...s.items.map((it, i) => itemEditor(s, it, i, key)),
          h("p", null, btn("+ פריט חדש", `הוספת פריט למדור ${s.he}`, () => {
            s.items.push({ he: "", en: "", p: 0 }); openKeys.add(key); save(); render();
          }, { cls: "primary" }))));
    });

    setTimeout(applySearch);
    return [
      card("תפריט", catBar, h("div", { style: "margin-top:12px" }, search)),
      ...sections,
      h("p", null, btn("+ מדור חדש", "הוספת מדור לקטגוריה", () => {
        C.sections.push({ he: "מדור חדש", en: "New section", items: [] });
        openKeys.add(`s-${C.id}-${C.sections.length - 1}`); save(); render();
      })),
      catCard
    ];
  }

  function applySearch() {
    const q = menuSearch.trim().toLowerCase();
    document.querySelectorAll("#panel details").forEach((d) => {
      let any = false;
      d.querySelectorAll(".item").forEach((it) => {
        const typed = [...it.querySelectorAll("input")].slice(0, 2).map((x) => x.value).join(" ").toLowerCase();
        const hit = !q || it.dataset.search.includes(q) || typed.includes(q);
        it.hidden = !hit; any = any || hit;
      });
      if (q) { d.hidden = !any; if (any) d.open = true; } else d.hidden = false;
    });
  }

  /* ---------- 4. Events ---------- */
  function renderEvents() {
    const today = new Date().toISOString().slice(0, 10);
    const list = S.events.map((e, i) => {
      const past = e.date && e.date < today;
      return h("div", { class: "card inner" },
        h("div", { class: "row space" },
          h("strong", null, (e.he || "אירוע חדש") + (past ? " · (עבר, לא מוצג)" : "")),
          listControls(S.events, i, `האירוע "${e.he || "חדש"}"`)),
        grid(
          field("תאריך", e.date, setKey(e, "date"), { type: "date", dir: "ltr" }),
          field("שעה", e.time, setKey(e, "time"), { type: "time", dir: "ltr" }),
          field("שם האירוע בעברית", e.he, setKey(e, "he")),
          field("שם האירוע באנגלית", e.en, setKey(e, "en"), { dir: "ltr" }),
          field("תיאור קצר בעברית", e.descHe, setKey(e, "descHe"), { wide: true, textarea: true }),
          field("תיאור קצר באנגלית", e.descEn, setKey(e, "descEn"), { wide: true, textarea: true, dir: "ltr" })));
    });
    return [
      card("אירועים",
        h("p", { class: "muted" }, "אירועים שהתאריך שלהם עבר נעלמים מהאתר לבד. בלי אירועים, האתר מציג \"אירועים חדשים בקרוב\"."),
        h("p", { class: "muted" }, "⚠️ חוק הפרסומת לאלכוהול: בלי פנייה לקטינים, ובלי לקשר שתייה לנהיגה, הצלחה בספורט או מין."),
        h("p", null, btn("+ אירוע חדש", "הוספת אירוע חדש", () => {
          const d = new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10);
          S.events.unshift({ date: d, time: "22:00", he: "", en: "", descHe: "", descEn: "" }); save(); render();
        }, { cls: "primary" }))),
      ...list
    ];
  }

  /* ---------- 5. Deal banner ---------- */
  let lastDeal = S.happyHour || PUBLISHED.happyHour || { he: "", en: "" };
  function renderDeal() {
    const D = S.happyHour;
    return card("באנר דיל (מופיע באזור האירועים)",
      h("p", null, check("להציג את הבאנר", !!D, (on) => { if (D) lastDeal = D; S.happyHour = on ? lastDeal : null; render(); })),
      D ? grid(
        field("טקסט בעברית", D.he, setKey(D, "he"), { wide: true }),
        field("טקסט באנגלית", D.en, setKey(D, "en"), { wide: true, dir: "ltr" })) : null);
  }

  /* ---------- 6. Crowd favorites ---------- */
  function renderFavs() {
    const list = S.gallery.map((g, i) => h("div", { class: "card inner" },
      h("div", { class: "row space" }, h("strong", null, `${g.icon || "✨"} ${g.altHe || "אריח חדש"}`), listControls(S.gallery, i, `האריח "${g.altHe || "חדש"}"`)),
      h("div", { class: "row", style: "margin:8px 0" }, thumb(g.src),
        uploadButton(g.src ? "📷 החלפת תמונה" : "📷 הוספת תמונה", false, ([src]) => { g.src = src; }),
        g.src ? btn("הסרת התמונה", `הסרת התמונה מהאריח ${g.altHe || ""}`, () => { g.src = ""; save(); render(); }, { cls: "danger" }) : null),
      grid(
        field("אימוג'י (כשאין תמונה)", g.icon, setKey(g, "icon")),
        field("שם בעברית", g.altHe, setKey(g, "altHe"), { hint: "משמש גם כתיאור התמונה לעיוורים (חובה לפי חוק)" }),
        field("שם באנגלית", g.altEn, setKey(g, "altEn"), { dir: "ltr" }),
        field("שורה קטנה בעברית", g.subHe, setKey(g, "subHe"), { ph: "הכי מוזמן · 38 ₪" }),
        field("שורה קטנה באנגלית", g.subEn, setKey(g, "subEn"), { dir: "ltr" }),
        g.src && g.src.startsWith("data:") ? null
          : field("או נתיב לקובץ (לא חובה)", g.src, setKey(g, "src"), { dir: "ltr", ph: "images/edamame.jpg" }))));
    return [
      card("האהובים על הקהל",
        h("p", { class: "muted" }, "האריחים הזוהרים באתר. עד שיהיו צילומים מוצג האימוג'י."),
        h("p", null, btn("+ אריח חדש", "הוספת אריח חדש", () => {
          S.gallery.push({ src: "", icon: "✨", altHe: "", altEn: "", subHe: "", subEn: "" }); save(); render();
        }, { cls: "primary" }))),
      ...list
    ];
  }

  /* ---------- 7. Photo gallery ---------- */
  function renderPhotos() {
    const P = S.photos;
    const list = P.map((p, i) => h("div", { class: "card inner" },
      h("div", { class: "row space" },
        h("div", { class: "row" }, thumb(p.src), h("strong", null, p.capHe || p.altHe || `תמונה ${i + 1}`)),
        listControls(P, i, `התמונה "${p.capHe || p.altHe || i + 1}"`)),
      !p.altHe || !p.altEn ? h("p", { class: "warn" }, "⚠️ חסר תיאור. חובה לפי חוק הנגישות (בשביל עיוורים).") : null,
      h("p", null, uploadButton("📷 החלפת התמונה", false, ([src]) => { p.src = src; })),
      grid(
        field("מה רואים בתמונה? (עברית, חובה)", p.altHe, setKey(p, "altHe"), { ph: "לדוגמה: הבר המואר בערב" }),
        field("מה רואים בתמונה? (אנגלית, חובה)", p.altEn, setKey(p, "altEn"), { dir: "ltr", ph: "e.g. The bar lit up at night" }),
        field("כיתוב בעברית (לא חובה)", p.capHe, setKey(p, "capHe", true)),
        field("כיתוב באנגלית (לא חובה)", p.capEn, setKey(p, "capEn", true), { dir: "ltr" }))));
    return [
      card("גלריית תמונות",
        h("p", { class: "muted" }, "התמונות מוצגות באתר ונפתחות בגדול בלחיצה. אפשר לבחור כמה תמונות ביחד. הן מוקטנות אוטומטית כדי שהאתר יישאר מהיר."),
        h("p", { class: "muted" }, "⚠️ רק תמונות שלכם (או באישור הצלם), ובלי אנשים שהם או נראים מתחת לגיל 18 (חוק הפרסומת לאלכוהול)."),
        h("p", null, uploadButton("📷 הוספת תמונות", true, (srcs) => {
          srcs.forEach((src) => P.push({ src, altHe: "", altEn: "" }));
        })),
        !P.length ? h("p", { class: "muted" }, "אין תמונות כרגע, אז אזור הגלריה מוסתר באתר.") : null),
      ...list
    ];
  }

  /* ---------- 8. Save & publish ---------- */
  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; }
    return t;
  })();
  const crc32 = (b) => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC_TABLE[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  /* Minimal .zip writer (stored, no compression: photos are already compressed). */
  function makeZip(entries) {
    const enc = new TextEncoder(), parts = [], central = [];
    let off = 0;
    for (const [name, data] of entries) {
      const nb = enc.encode(name), crc = crc32(data);
      const lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true);
      lh.setUint16(12, 0x21, true); lh.setUint32(14, crc, true); lh.setUint32(18, data.length, true);
      lh.setUint32(22, data.length, true); lh.setUint16(26, nb.length, true);
      parts.push(lh, nb, data);
      const ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true);
      ch.setUint16(14, 0x21, true); ch.setUint32(16, crc, true); ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true);
      ch.setUint16(28, nb.length, true); ch.setUint32(42, off, true);
      central.push(ch, nb);
      off += 30 + nb.length + data.length;
    }
    const size = central.reduce((n, p) => n + p.byteLength, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, entries.length, true); end.setUint16(10, entries.length, true);
    end.setUint32(12, size, true); end.setUint32(16, off, true);
    return new Blob([...parts, ...central, end], { type: "application/zip" });
  }
  function download(blob, name) {
    const url = URL.createObjectURL(blob);
    const a = h("a", { href: url, download: name });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
  function buildExport() {
    const date = new Date().toISOString().slice(0, 10);
    const out = clone(S), files = [];
    const extract = (o) => {
      const m = /^data:image\/([\w+.-]+)[^,]*;base64,(.*)$/.exec(o.src || "");
      if (!m) return;
      const ext = { jpeg: "jpg", "svg+xml": "svg" }[m[1]] || m[1];
      const name = `images/up-${strHash(o.src).replace("-", "n")}.${ext}`;
      if (!files.some((f) => f[0] === name)) files.push([name, Uint8Array.from(atob(m[2]), (ch) => ch.charCodeAt(0))]);
      o.src = name;
    };
    out.photos.forEach(extract); out.gallery.forEach(extract);
    const txt = "/* =====================================================================\n" +
      "   MANBO BAR — ALL EDITABLE CONTENT\n" +
      `   Saved from admin.html on ${date}. Easiest way to edit: open admin.html.\n` +
      "   Prices INCLUDE VAT. Field guide: README.md (\"Common edits\").\n" +
      "   ===================================================================== */\n\n" +
      "window.MANBO = " + JSON.stringify(out, null, 2) + ";\n";
    return { txt, files, out };
  }
  function exportFile() {
    const { txt, files } = buildExport();
    if (!files.length) {
      download(new Blob([txt], { type: "text/javascript" }), "content.js");
      setStatus("✓ הקובץ content.js ירד למכשיר");
    } else {
      download(makeZip([["js/content.js", new TextEncoder().encode(txt)], ...files]), "manbo-update.zip");
      setStatus(`✓ ירד קובץ manbo-update.zip (עם ${files.length} תמונות)`);
    }
  }

  /* ---------- direct publishing (GitHub API → the host auto-deploys) ---------- */
  function pubCfg() {
    let c = {};
    try { c = JSON.parse(local.get(PUBLISH_KEY) || "{}"); } catch (e) { c = {}; }
    return Object.assign({}, PUBLISH_DEFAULTS, { token: "" }, c);
  }
  const savePubCfg = (c) => local.set(PUBLISH_KEY, JSON.stringify(c));
  const canPublish = () => { const c = pubCfg(); return !!(c.repo && c.branch && c.token); };
  const toB64 = (bytes) => { let bin = ""; for (let i = 0; i < bytes.length; i += 8192) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192)); return btoa(bin); };

  async function gh(c, path, method, body) {
    let res;
    try {
      res = await fetch(`https://api.github.com/repos/${c.repo}${path}`, {
        method: method || "GET",
        headers: { Authorization: "Bearer " + c.token, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
        body: body ? JSON.stringify(body) : undefined
      });
    } catch (e) { throw new Error("אין חיבור לאינטרנט, נסו שוב"); }
    if (!res.ok) {
      const why = { 401: "קוד הגישה (טוקן) לא תקין או שפג תוקפו", 403: "לטוקן אין הרשאה לכתוב למאגר", 404: "המאגר, הענף או התיקייה לא נמצאו (או שלטוקן אין גישה)", 409: "מישהו עדכן את האתר באותו רגע, נסו שוב", 422: "מישהו עדכן את האתר באותו רגע, נסו שוב" }[res.status];
      throw new Error(why || "שגיאה " + res.status);
    }
    return res.json();
  }

  let publishing = false;
  async function publishNow() {
    if (publishing) return;
    const c = pubCfg();
    if (!canPublish()) { tab = "publish"; render(); setStatus("קודם צריך להגדיר פרסום ישיר (פעם אחת)"); return; }
    if (!isDirty()) { setStatus("אין שינויים לפרסם"); return; }
    if (JSON.stringify(S.photos).includes('"altHe":""') || JSON.stringify(S.photos).includes('"altEn":""')) {
      if (!confirm("יש תמונות בלי תיאור (חובה לפי חוק הנגישות). לפרסם בכל זאת?")) return;
    }
    if (!confirm("לפרסם את השינויים באתר עכשיו?")) return;
    publishing = true; render();
    setStatus("מפרסם… לא לסגור את הדף");
    try {
      const { txt, files, out } = buildExport();
      const dir = c.dir ? c.dir.replace(/^\/+|\/+$/g, "") + "/" : "";
      const ref = await gh(c, `/git/ref/heads/${encodeURIComponent(c.branch)}`);
      const head = await gh(c, `/git/commits/${ref.object.sha}`);
      const tree = [];
      for (const [name, bytes] of [["js/content.js", new TextEncoder().encode(txt)], ...files]) {
        const blob = await gh(c, "/git/blobs", "POST", { content: toB64(bytes), encoding: "base64" });
        tree.push({ path: dir + name, mode: "100644", type: "blob", sha: blob.sha });
      }
      const newTree = await gh(c, "/git/trees", "POST", { base_tree: head.tree.sha, tree });
      const when = new Date().toLocaleString("he-IL");
      const commit = await gh(c, "/git/commits", "POST", { message: `עדכון מדף הניהול (${when})`, tree: newTree.sha, parents: [ref.object.sha] });
      await gh(c, `/git/refs/heads/${encodeURIComponent(c.branch)}`, "PATCH", { sha: commit.sha });
      S = out; PUBLISHED = clone(out); PUB_HASH = strHash(JSON.stringify(PUBLISHED));
      local.del(DRAFT); draftIsOld = false; lastDeal = S.happyHour || lastDeal;
      publishing = false; render();
      setStatus("✓ פורסם! האתר יתעדכן תוך כדקה");
    } catch (e) {
      publishing = false; render();
      setStatus("⚠️ הפרסום לא הצליח: " + e.message + ". השינויים נשמרו בטיוטה.");
    }
  }

  function publishSettings() {
    const c = pubCfg();
    const upd = (k) => (v) => { const n = pubCfg(); n[k] = v.trim(); savePubCfg(n); renderHeaderBtn(); };
    const result = h("p", { class: "status", role: "status" });
    /* When the setup becomes complete (or incomplete), redraw so the publish button appears. */
    const was = canPublish();
    const redraw = (el) => { el.addEventListener("change", () => { if (canPublish() !== was) render(); }); return el; };
    return details("pub-settings", h("h3", null, "⚙️ הגדרות פרסום ישיר (פעם אחת)"),
      h("p", { class: "muted" }, "ממלאים פעם אחת בכל מכשיר. ההגדרות נשמרות רק במכשיר הזה."),
      grid(
        redraw(field("מאגר ב-GitHub", c.repo, upd("repo"), { dir: "ltr", ph: "username/manbo-site" })),
        redraw(field("ענף", c.branch, upd("branch"), { dir: "ltr", ph: "main" })),
        field("תיקיית האתר במאגר (ריק = הראשית)", c.dir, upd("dir"), { dir: "ltr", ph: "manbo-bar" }),
        redraw(field("קוד גישה (טוקן GitHub)", c.token, upd("token"), { type: "password", dir: "ltr",
          hint: "טוקן עם הרשאת Contents (קריאה וכתיבה) למאגר הזה בלבד. לא לשתף אותו עם אף אחד." }))),
      h("div", { class: "row", style: "margin-top:10px" },
        btn("בדיקת חיבור", null, async () => {
          const n = pubCfg();
          if (!n.repo || !n.token) { result.textContent = "חסר מאגר או טוקן"; return; }
          result.textContent = "בודק…";
          try {
            const r = await gh(n, "");
            await gh(n, `/git/ref/heads/${encodeURIComponent(n.branch)}`);
            result.textContent = r.permissions && r.permissions.push === false ? "⚠️ מחובר, אבל אין הרשאת כתיבה" : "✓ מחובר ומוכן לפרסום";
          } catch (e) { result.textContent = "⚠️ " + e.message; }
        }),
        btn("מחיקת הטוקן מהמכשיר", null, () => { const n = pubCfg(); n.token = ""; savePubCfg(n); render(); setStatus("הטוקן נמחק מהמכשיר"); }, { cls: "danger" })),
      result);
  }

  function renderHeaderBtn() {
    const b = $("#exportBtn");
    if (!b) return;
    const direct = canPublish();
    b.textContent = publishing ? "מפרסם…" : direct ? "🚀 פרסום לאתר" : "⬇️ הורדת הקובץ";
    b.disabled = publishing;
    b.onclick = direct ? publishNow : exportFile;
  }

  /* Visitor statistics without cookies (Cloudflare Web Analytics or Plausible). */
  function statsCard() {
    const A = S.info.analytics || (S.info.analytics = { provider: "cloudflare", id: "", dashboard: "" });
    const on = !!(A.id && A.id.trim());
    const sel = h("select", { onchange: (e) => { A.provider = e.target.value; save(); render(); } },
      h("option", { value: "cloudflare" }, "Cloudflare Web Analytics (חינם)"),
      h("option", { value: "plausible" }, "Plausible (בתשלום, כ-9$ לחודש)"));
    sel.value = A.provider;
    const cf = A.provider === "cloudflare";
    return card("📊 סטטיסטיקת ביקורים (בלי עוגיות)",
      h("p", { class: on ? "" : "muted" }, !on ? "כבוי. ממלאים את הקוד למטה ומפרסמים, והספירה מתחילה."
        : JSON.stringify(A) === JSON.stringify((PUBLISHED.info || {}).analytics) ? "✅ פעיל: האתר סופר ביקורים."
        : "✅ מוגדר. הספירה תתחיל אחרי פרסום השינויים."),
      h("p", { class: "muted" }, "סופר כמה נכנסו, לאילו עמודים, מאיזו מדינה ומאיזה מכשיר. בלי עוגיות, בלי לזהות אף אחד, ובלי באנר הסכמה. מדיניות הפרטיות מתעדכנת לבד."),
      grid(
        h("label", { class: "f" }, h("span", null, "שירות"), sel),
        field(cf ? "קוד האתר (token)" : "הדומיין של האתר", A.id, (v) => { A.id = v.trim(); refreshLegal(); },
          { dir: "ltr", ph: cf ? "לדוגמה: 3f2a9c…" : "manbo.co.il", hint: "ריק = כבוי" }),
        field("קישור ללוח הסטטיסטיקה (לא חובה)", A.dashboard, setKey(A, "dashboard"), { type: "url", dir: "ltr", wide: true })),
      A.dashboard ? h("p", null, h("a", { class: "btn", href: A.dashboard, target: "_blank", rel: "noopener" }, "📊 לצפייה בסטטיסטיקה")) : null,
      details("stats-how", h("h3", null, "איך מקבלים את הקוד? (פעם אחת, כ-5 דקות)"),
        cf
          ? h("ol", { class: "steps" },
              h("li", null, "נכנסים ל-dash.cloudflare.com ופותחים חשבון חינם (או נכנסים לקיים)."),
              h("li", null, "בתפריט: Analytics & Logs ← Web Analytics ← Add a site."),
              h("li", null, "כותבים את כתובת האתר, ובוחרים באפשרות להתקין קטע קוד (JS snippet)."),
              h("li", null, "מעתיקים מהקטע רק את הערך של token (מחרוזת אותיות ומספרים) ומדביקים כאן."),
              h("li", null, "את קישור הדף שבו רואים את הנתונים אפשר להדביק ב\"קישור ללוח הסטטיסטיקה\"."),
              h("li", null, "אם האתר יושב ב-Cloudflare Pages: אפשר גם להדליק שם Web Analytics בלחיצה, ואז להשאיר כאן ריק."))
          : h("ol", { class: "steps" },
              h("li", null, "נכנסים ל-plausible.io ופותחים חשבון (יש ניסיון חינם)."),
              h("li", null, "Add website ← כותבים את הדומיין של האתר (בלי https://)."),
              h("li", null, "מדביקים כאן את אותו דומיין בדיוק, ומפרסמים."))));
  }

  function renderPublish() {
    const wa = S.info.whatsapp || "";
    const problems = [];
    if (!/^9725\d{8}$/.test(wa)) problems.push("מספר הוואטסאפ לא בפורמט 9725XXXXXXXX, אז כפתור ההזמנה לא יעבוד.");
    const missing = legalChecks().filter((c) => !c.ok);
    if (missing.length) problems.push(`חסרים ${missing.length} פרטים משפטיים (${missing.map((c) => c.text).join(", ")}). אפשר לפרסם, אבל צריך למלא לפני שהאתר עולה לאוויר. הרשימה בלשונית "פרטי הבר".`);
    const direct = canPublish();
    const dirtyNote = h("span", { class: "muted" }, isDirty() ? "יש שינויים שעוד לא עלו לאתר" : "אין שינויים מהגרסה שבאתר");
    return [
      card("🚀 פרסום לאתר",
        h("ol", { class: "steps" },
          h("li", null, "בודקים איך זה נראה: ", h("a", { href: "index.html?preview=1", target: "_blank", rel: "noopener" }, "תצוגה מקדימה"), " (רק במכשיר הזה)."),
          direct
            ? h("li", null, "לוחצים \"פרסום לאתר\". תוך כדקה השינויים באוויר. כל פרסום נשמר בהיסטוריה, אפשר לשחזר.")
            : h("li", null, "פרסום ישיר עוד לא הוגדר במכשיר הזה. עד אז: \"הורדת הקובץ\" ושליחה למי שמנהל את האתר.")),
        problems.length ? h("div", null, ...problems.map((p) => h("p", { class: "warn" }, "⚠️ " + p))) : null,
        h("div", { class: "row" },
          direct ? btn(publishing ? "מפרסם…" : "🚀 פרסום לאתר עכשיו", null, publishNow, { cls: "primary", disabled: publishing }) : null,
          btn("⬇️ הורדת הקובץ", null, exportFile, { cls: direct ? "" : "primary" }),
          dirtyNote),
        publishSettings()),
      statsCard(),
      card("ביטול",
        h("p", { class: "muted" }, "מוחק את כל השינויים שעוד לא עלו וחוזר לגרסה שבאתר."),
        btn("ביטול כל השינויים", null, () => {
          if (!confirm("לבטל את כל השינויים?")) return;
          S = clone(PUBLISHED); local.del(DRAFT); lastDeal = S.happyHour || lastDeal; render(); setStatus("השינויים בוטלו");
        }, { cls: "danger" })),
      card("יציאה",
        btn("יציאה מהניהול", null, () => { session.del(AUTH); location.reload(); }))
    ];
  }

  /* ---------- login ---------- */
  /* Plain-JS SHA-256, used when the browser blocks crypto.subtle (e.g. a file opened from WhatsApp). */
  function sha256js(str) {
    const K = [], H = [];
    let n = 2;
    for (let found = 0; found < 64; n++) {
      let prime = true;
      for (let d = 2; d * d <= n; d++) if (n % d === 0) { prime = false; break; }
      if (!prime) continue;
      if (found < 8) H[found] = (Math.pow(n, 1 / 2) * 4294967296) | 0;
      K[found++] = (Math.pow(n, 1 / 3) * 4294967296) | 0;
    }
    const bytes = Array.from(new TextEncoder().encode(str));
    const bitLen = bytes.length * 8;
    bytes.push(0x80);
    while (bytes.length % 64 !== 56) bytes.push(0);
    for (let i = 7; i >= 0; i--) bytes.push(i >= 4 ? 0 : (bitLen >>> (i * 8)) & 255);
    const rot = (x, k) => (x >>> k) | (x << (32 - k));
    const W = new Array(64);
    for (let off = 0; off < bytes.length; off += 64) {
      for (let i = 0; i < 16; i++) W[i] = (bytes[off + i * 4] << 24) | (bytes[off + i * 4 + 1] << 16) | (bytes[off + i * 4 + 2] << 8) | bytes[off + i * 4 + 3];
      for (let i = 16; i < 64; i++) {
        const s0 = rot(W[i - 15], 7) ^ rot(W[i - 15], 18) ^ (W[i - 15] >>> 3);
        const s1 = rot(W[i - 2], 17) ^ rot(W[i - 2], 19) ^ (W[i - 2] >>> 10);
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) | 0;
      }
      let [a, b, c, d, e, f, g, hh] = H;
      for (let i = 0; i < 64; i++) {
        const t1 = (hh + (rot(e, 6) ^ rot(e, 11) ^ rot(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + W[i]) | 0;
        const t2 = ((rot(a, 2) ^ rot(a, 13) ^ rot(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      [a, b, c, d, e, f, g, hh].forEach((v, i) => { H[i] = (H[i] + v) | 0; });
    }
    return H.map((v) => (v >>> 0).toString(16).padStart(8, "0")).join("");
  }
  async function sha256(s) {
    try {
      if (window.crypto && crypto.subtle) {
        const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
        return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
      }
    } catch (e) { /* fall through */ }
    return sha256js(s);
  }
  function openApp() {
    $("#login").hidden = true;
    $("#app").hidden = false;
    render();
    if (isDirty()) setStatus("יש טיוטה שעוד לא עלתה לאתר");
  }
  $("#loginForm").addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const code = $("#code").value.trim();
    const hash = await sha256(code);
    if (hash === null) { $("#loginErr").textContent = "פתחו את הדף בכתובת מאובטחת (https)"; $("#loginErr").hidden = false; return; }
    if (hash === CODE_HASH) { session.set(AUTH, "1"); openApp(); }
    else { $("#loginErr").hidden = false; $("#code").select(); }
  });
  if (session.get(AUTH) === "1") openApp(); else $("#code").focus();
})();
