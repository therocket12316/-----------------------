# 🍸 Manbo Bar — Website

A dark-neon, Hebrew + English website for Manbo bar.
No server, no monthly cost. It runs on free hosting (GitHub Pages / Netlify).

---

## 📁 What's in this folder

| File | What it is | Do you edit it? |
|---|---|---|
| `js/content.js` | **All bar info**: phone, address, hours, menu, events, photos | ✅ **Yes, this is the only file you normally edit** |
| `images/` | Put the bar's photos here | ✅ Yes |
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
- ✅ "Full menu" button → their Vardo menu (the link in their Instagram bio is broken — a nice thing to mention in the pitch!)

## ✅ Checklist BEFORE showing it to the bar (the demo)

- [ ] Add 6–12 photos from their Instagram to `images/` and list them in `content.js` → `gallery`
- [ ] Copy 6–10 real items + prices from their Vardo menu into `content.js` → `menu` (current items are samples)
- [ ] Replace the sample events with real ones (or delete them)

## ✅ Checklist BEFORE going live (after they buy)

**Legal — do not skip:**
- [ ] Get **written permission** (even a WhatsApp message) from the bar to use their photos, logo and name
- [ ] Fill the **accessibility coordinator** name/phone/email in `content.js` → `accessibilityContact`
- [ ] Fill the **accessibility at the bar** paragraph in `accessibility.html` (search `[REPLACE]`, in both Hebrew and English)
- [ ] Fill the **legal business name / ח.פ.** in `content.js` → `businessName`
- [ ] Use the **real menu prices, including VAT**
- [ ] **Kosher:** confirm they hold a valid kashrut certificate. Israeli law (Kashrut Fraud Prohibition Law) forbids calling a business "kosher" without one. Their Instagram says "בר כשר", so they probably do — just confirm
- [ ] Confirm the real closing time ("till late") → `content.js` → `lateCloseAssumed`
- [ ] Confirm 058-755-6101 has WhatsApp (bookings go there)
- [ ] Ask a lawyer to give the legal pages a quick look (recommended, not a must)

**Technical:**
- [ ] Set the bar's **WhatsApp number** in `content.js` → `whatsapp` (format `9725XXXXXXXX`)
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

## 🔧 Common edits (all in `js/content.js`)

- **Add an event:** copy one `{ date: ..., ... }` block in `events` and change it. Past events disappear by themselves.
- **Change hours:** edit `hours`. `0` = Sunday … `6` = Saturday. Closing after midnight is fine (`"02:00"`). Closed day = `null`.
- **Add a photo:** put `bar1.jpg` in `images/`, then set `src: "images/bar1.jpg"` and write the alt text (what's in the photo; **required by law**).
