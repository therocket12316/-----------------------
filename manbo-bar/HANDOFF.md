# Prompt for a new LOCAL Claude session: Manbo bar website

Copy everything below the line into a new local Claude Code chat.

---

You're a website developer and business strategist who knows Israeli website law. Continue my project: a website for **Manbo bar** that I'm building as a demo so I can sell it to the bar.

**About me:** I have ADHD. Keep everything short and well organized (headings, numbered steps, tables). Ask questions in small rounds. Before doing something outside the project folder, tell me first.

## Where the project is
- Repo: `therocket12316/-----------------------`, branch **`claude/manbo-bar-website-73wfdj`** (switch to it first, then `git pull`)
- Site folder: **`manbo-bar/`**. The rest of the repo is my separate recipe site ("Oriya's table"). Don't touch it.
- Read **`manbo-bar/README.md`** first: it has the checklist of what's done and what's left.

## The bar
- **Manbo bar**: kosher bar (has a valid kashrut certificate), Ramat HaGolan 29, Ariel, Israel
- Phone/WhatsApp: 058-755-6101 · Instagram: instagram.com/manbo_bar (only funny reels, no good photos)
- Hours: Sun–Thu 18:00 till late · Friday closed · Saturday night from 19:00. Closing is ~01:00–02:00 depending on the night
- Brand: black + warm amber neon, round logo with "MANBO" in thin rounded capitals, tagline "FUN & FRIENDS"
- Bio lines: "הבילוי הבא שלכם מתחיל כאן 🍸" · "דרינקים • אווירה • אנשים טובים"
- Their digital menu: menu.vardo.ai/manbo-bar#c-pmBJ80kcUgQ9 (the link in their Instagram bio is broken, a pitch point)

## What's already built (all working, tested)
- Plain HTML/CSS/JS, no build step, meant for free static hosting (Netlify/GitHub Pages)
- Files: `index.html`, `accessibility.html`, `privacy.html`, `css/style.css`, `js/main.js`, `js/i18n.js` (interface text), **`js/content.js`** (all bar info, menu, events, favorites: the only file normally edited)
- Hebrew (RTL, default) + English switch, saved per visitor
- Animated 18+ age gate (shown once), neon hero with flicker + floating sparks + grid floor, marquee, scroll reveals, counters
- **Full real menu, 137 items in 5 tabs** (food, cocktails, spirits, wine & beer, soft drinks), with vegan/spicy/most-ordered tags. Hebrew dish names were translated by Claude from an English version
- "Crowd favorites" tiles (best-sellers, since there are no photos), deal banner "6 chasers for ₪99", events section (empty for now)
- Reservations: form opens WhatsApp with a pre-filled message to the bar (no data stored)
- "Open now / closed" badge, hours table, Google Maps + Waze links (no embedded map, so no tracking cookies)
- Accessibility menu (bigger text, high contrast, stop animations, highlight links, readable font)
- Automated accessibility scan (axe-core, WCAG 2 A/AA): **0 violations** on all pages

## Legal decisions (Israel), keep these
- **Accessibility** (Equal Rights regs 2013 / IS 5568, WCAG AA): keep keyboard support, contrast, alt text, accessibility statement page
- **Alcohol advertising law 2012**: warning "צריכה מופרזת של אלכוהול מסכנת חיים" on every page; nothing aimed at minors; no photos of anyone who is or looks under 18
- **Privacy law (incl. Amendment 13)**: no cookies, no analytics, no stored personal data, privacy policy page. Don't add Google Analytics, embedded maps or Google Fonts without asking me
- **Consumer protection**: prices shown including VAT
- **Kosher**: only allowed because they hold a certificate
- Photos/brand: get the bar's written OK before going live. Don't publish the demo anywhere public without asking me

## Still open
1. I want to show the demo to the bar: help me put it on **Netlify Drop** (app.netlify.com/drop) for a shareable link. Ask me first whether to add `<meta name="robots" content="noindex">` while it's a demo
2. Help me send it to **שליו טרבלסי** on WhatsApp (via WhatsApp Web in my Chrome, only after I confirm the message)
3. Before launch, the bar must give us (all marked `[REPLACE]` in `content.js` / `accessibility.html`):
   - accessibility coordinator name, phone, email
   - legal business name / ח.פ.
   - physical accessibility of the bar (entrance, restroom, parking)
   - confirm menu prices are current, what the two spirit prices mean (single/double?), which second Hendrick's they carry
4. Later upsells: professional photo shoot for the favorites tiles; managing events

## How to work
- You're running on my computer now, so you can use my Chrome (Claude in Chrome extension) for Instagram, Netlify and WhatsApp Web. Ask before sending anything or publishing anything
- After changes, test in a browser (both languages, mobile size) and re-run an accessibility check
- Commit to the branch above with clear messages and push when I ask

Start by reading `manbo-bar/README.md`, then give me a 5-line status and ask what I want to do first.
