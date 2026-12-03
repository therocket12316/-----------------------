# 🍸 Manbo Bar — Website

A dark-neon, Hebrew + English website for Manbo bar.
No server, no monthly cost. It runs on free hosting (GitHub Pages / Netlify).

---

## 📁 What's in this folder

| File | What it is | Do you edit it? |
|---|---|---|
| `admin.html` | **Admin page** for the bar owner (see "Admin page" below) | ❌ No (only to change the code) |
| `js/content.js` | **All bar info**: phone, address, hours, menu, events, photos | ✅ **Yes, this is the only file you normally edit** (or use `admin.html`) |
| `images/` | Put the bar's photos here. `images/art/` = demo neon pictures, `og.jpg` = link preview image, `icon.svg` = tab icon | ✅ Yes |
| `_headers` | Security + caching rules, read automatically by Netlify | ❌ No |
| `index.html` | The main page | ❌ No |
| `accessibility.html` | Accessibility statement (required by law) | Only the `[REPLACE]` part |
| `privacy.html` | Privacy policy + terms of use | ❌ No |
| `css/style.css` | Colors and design | ❌ No |
| `js/main.js`, `js/i18n.js` | Site logic + interface text | ❌ No |

---

## ✅ Already filled in from their Instagram

- ✅ Address: רמת הגולן 29, אריאל · Phone/WhatsApp: 058-755-6101
- ✅ Hours: Sun–Thu 18:00 till late · Friday closed · Saturday night from 19:00
- ✅ Their brand look: black + warm amber neon, round "MANBO" logo, "FUN & FRIENDS"
- ✅ Their taglines: "הבילוי הבא שלכם מתחיל כאן" · "דרינקים • אווירה • אנשים טובים"
- ✅ **Full real menu: 137 items, 5 tabs** (food, cocktails, spirits, wine & beer, soft drinks) with vegan/spicy/most-ordered tags
- ✅ "Digital menu" button → their Vardo menu (the link in their Instagram bio is broken — a nice thing to mention in the pitch!)
- ✅ Kosher with a valid certificate (confirmed) · WhatsApp on 058-755-6101 (confirmed)
- ✅ Closing time varies (~01:00–02:00), so the site shows "till late" and the "open now" badge uses 01:00 to never mislead

## ✅ Checklist BEFORE showing it to the bar (the demo)

- [ ] Nothing required! The demo is ready to show.
- [ ] Optional: double-check a few Hebrew dish names against their printed menu (the menu was received in English and translated)

## 💡 Upsell ideas for the pitch
- Their Instagram is only funny reels — offer a **professional photo shoot** of the drinks and food; the "Favorites" tiles are ready to take the photos
- Offer to **manage events** on the site (DJ nights, holidays) — the events section appears empty until they have some

## ✅ Checklist BEFORE going live (after they buy)

**Legal — do not skip:**
- [ ] Get **written permission** (even a WhatsApp message) from the bar to use their photos, logo and name
- [ ] Fill the **accessibility coordinator** name/phone/email in `content.js` → `accessibilityContact`
- [ ] Fill the **accessibility at the bar** paragraph in `accessibility.html` (search `[REPLACE]`, in both Hebrew and English)
- [ ] Fill the **legal business name / ח.פ.** in `content.js` → `businessName`
- [ ] Ask the bar to confirm the **menu prices are current** (prices include VAT)
- [ ] Ask what the **two spirit prices** mean exactly (single/double?) and update the note in `content.js`
- [ ] Ask which **second Hendrick's** edition they carry (left out for now)
- [ ] **Kosher:** keep the kashrut certificate valid. If it ever lapses, remove the word "כשר" from the site (Kashrut Fraud Prohibition Law)
- [ ] Ask a lawyer to give the legal pages a quick look (recommended, not a must)

**Technical:**
- [ ] Replace the **demo neon pictures** in the gallery (`images/art/`) with the bar's real photos, or keep them if the bar likes them
- [ ] In `index.html`, change `og:image` to the full address (e.g. `https://manbo.co.il/images/og.jpg`) so WhatsApp shows the preview picture
- [x] Set the bar's **WhatsApp number** in `content.js` → `whatsapp` (done: `972587556101`)
- [ ] Change the **admin code** from the demo code (see "Admin page") and give it only to the owner
- [ ] Test the booking button from a phone: it should open WhatsApp with the message ready
- [ ] Search the whole folder for `REPLACE`: nothing should be left
- [ ] Put it online (see below) and connect a domain (e.g. `manbo.co.il`, about ₪60–100/year)

---

## ⚖️ Legal things already built in (Israel)

| Law | What the site does |
|---|---|
| Accessibility regulations 2013 / IS 5568 (WCAG AA) | Keyboard navigation, screen-reader support, contrast, a11y menu, stop-animations button, accessibility statement. **Automated scan: 0 violations.** |
| Alcohol advertising restriction law 2012 | Warning "צריכה מופרזת של אלכוהול מסכנת חיים" on every page; 18+ age check; nothing aimed at minors |
| Privacy Protection Law (incl. Amendment 13) | No cookies, no tracking, no stored personal data; privacy policy page |
| Consumer Protection Law | Prices shown including VAT |
| Communications law (anti-spam) | No marketing messages without consent (stated in the privacy policy) |

> ⚠️ Rules for posts and content you add later: no photos of anyone who is or looks under 18,
> don't link alcohol with driving, sports success or sex, and keep the warning line visible.

---

## 🚀 How to put it online (free, ~10 minutes)

**Netlify (easiest):**
1. Go to app.netlify.com/drop
2. Drag the whole `manbo-bar` folder onto the page
3. Done. You get a link. Connect the bar's domain under *Domain settings*.

**To preview on your computer:** just double-click `index.html`.

---

## 🔑 Admin page (`admin.html`)

The bar owner can edit everything without touching code: **bar details, the welcome text, hours, the whole menu** (add / edit / move / delete items, sections and categories, prices, tags), **events, the deal banner, the favorites tiles and the photo gallery** (upload from the phone; photos are shrunk automatically).

| Step | What happens |
|---|---|
| 1. Open `yoursite/admin.html` | Code screen (demo code: **`manbo6101`**) |
| 2. Edit | Every change is kept as a draft **on that device only** |
| 3. "👁️ תצוגה מקדימה" | Shows the real site with the draft (`index.html?preview=1`), with a yellow "Preview" bar |
| 4. "⬇️ הורדת הקובץ" | Downloads a new `content.js`, or `manbo-update.zip` when photos were added |
| 5. Publish | Replace `js/content.js` (or unzip the zip **into** the site folder, replacing files) and upload the folder again |

**Good to know**
- The code only keeps curious visitors out. It's checked in the browser, so it's **not real security**. The real protection: the live site only changes when someone uploads the new file to the hosting.
- The page has `noindex` (Google won't list it) and isn't linked from the site.
- No server, no cookies, nothing sent anywhere. The draft lives only in the admin's own browser.
- If the live site changed since a draft was saved, the admin page warns before overwriting it.
- **Change the code:** run `printf '%s' 'NEW-CODE' | sha256sum` (Git Bash) and paste the result into `CODE_HASH` at the top of `js/admin.js`.
- **Direct publishing** (no file upload): see "Direct publishing" below.

---

## 🔧 Common edits (all in `js/content.js`)

- **Add an event:** copy one `{ date: ..., ... }` block in `events` and change it. Past events disappear by themselves.
- **Change hours:** edit `hours`. `0` = Sunday … `6` = Saturday. Closing after midnight is fine (`"02:00"`). Closed day = `null`.
- **Add a photo:** put `bar1.jpg` in `images/`, then set `src: "images/bar1.jpg"` and write the alt text (what's in the photo; **required by law**).

---

## 📸 Photo gallery

- Shows under "Favorites" and in the menu bar. Tap a photo to see it big (arrows, swipe, Esc to close).
- **Hidden automatically** when there are no photos.
- The 6 neon pictures now there are **our own demo illustrations** (no people, no copyright issue). They show the bar where their photos will go — a natural lead-in to the photo-shoot upsell.
- Every photo needs a description (alt text) in Hebrew and English — **required by the accessibility law**. The admin page warns if it's missing.

---

## 🚀 Direct publishing (the owner updates the site alone)

Once set up, the owner presses **"🚀 פרסום לאתר"** in the admin page and the site updates by itself in ~1 minute. No files, no work from you. Every publish is saved as a commit in GitHub, so any change can be undone.

**How it works:** admin page → saves to the site's GitHub repository → Netlify sees the change and puts it online.

**One-time setup at launch (~15 min):**
1. Put the site in **its own GitHub repository** (e.g. `manbo-site`), not this one: the token can then touch only the bar's site, never your recipe site.
2. In Netlify: *Add new site → Import from Git* → pick that repository (base directory: empty, or `manbo-bar` if you keep the folder).
3. In GitHub: *Settings → Developer settings → Fine-grained tokens → Generate*: only that repository, permission **Contents: Read and write**, expiry 1 year.
4. On the owner's phone: admin page → **שמירה ופרסום → הגדרות פרסום ישיר**: fill in the repository (`owner/manbo-site`), branch (`main`), folder, paste the token → **בדיקת חיבור** should say ✓.
5. Put a reminder in your calendar to renew the token before it expires.

**Good to know**
- The token is saved only on that device (never in the site files). "מחיקת הטוקן מהמכשיר" removes it.
- Without the setup, the admin page still works the old way (download the file).
- `_headers` already allows the connection to GitHub (`connect-src https://api.github.com`).
