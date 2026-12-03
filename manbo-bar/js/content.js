/* =====================================================================
   MANBO BAR — ALL EDITABLE CONTENT LIVES IN THIS FILE
   ---------------------------------------------------------------------
   Anything marked [REPLACE] is a placeholder. Search this file for
   "REPLACE" to find every item that needs real information.
   Prices must INCLUDE VAT (Israeli Consumer Protection Law).
   ===================================================================== */

window.MANBO = {

  /* ---------- 1. BAR DETAILS ---------- */
  info: {
    // WhatsApp number in international format, digits only, no "+" or leading 0.
    // Example: 050-123-4567  ->  "972501234567"
    whatsapp: "972500000000",          // [REPLACE]
    phoneDisplay: "050-000-0000",      // [REPLACE]
    instagram: "https://www.instagram.com/manbo_bar/",
    address: {
      he: "[REPLACE] רחוב, מספר, עיר",
      en: "[REPLACE] Street, Number, City"
    },
    // Used for the "Open in Google Maps / Waze" buttons (no embedded map = no tracking cookies)
    mapsQuery: "Manbo bar",            // [REPLACE] with the full address
    // Opening hours. Day 0 = Sunday ... 6 = Saturday. Times are 24h "HH:MM".
    // A closing time after midnight is fine (e.g. open "19:00", close "02:00").
    // Use null for a closed day.
    hours: {                            // [REPLACE] all hours
      0: { open: "19:00", close: "01:00" },
      1: { open: "19:00", close: "01:00" },
      2: { open: "19:00", close: "01:00" },
      3: { open: "19:00", close: "02:00" },
      4: { open: "19:00", close: "03:00" },
      5: { open: "20:00", close: "03:00" },
      6: { open: "20:00", close: "01:00" }
    },
    // Legal contact for the accessibility statement (REQUIRED by Israeli regulations)
    accessibilityContact: {
      name: "[REPLACE] שם רכז/ת הנגישות",
      phone: "[REPLACE] 050-000-0000",
      email: "[REPLACE] accessibility@example.com"
    },
    businessName: "[REPLACE] Legal business name / ח.פ. or ע.מ."
  },

  /* ---------- 2. MENU (sample items — replace with the real menu) ---------- */
  menu: {
    cocktails: [
      { he: "ניאון מנבו", en: "Manbo Neon", price: 58, tag: "signature",
        descHe: "וודקה, פסיפלורה, ליים, סירופ וניל, מוגז ורוד",
        descEn: "Vodka, passion fruit, lime, vanilla syrup, pink soda" },
      { he: "מידנייט מזקל", en: "Midnight Mezcal", price: 62, tag: "signature",
        descHe: "מזקל, אננס צלוי, צ'ילי, ליים, מלח מעושן",
        descEn: "Mezcal, roasted pineapple, chili, lime, smoked salt" },
      { he: "סגול חשמלי", en: "Electric Violet", price: 56,
        descHe: "ג'ין, ליקר סיגליות, לימון, חלבון",
        descEn: "Gin, violet liqueur, lemon, egg white" },
      { he: "טוקיו ספריץ", en: "Tokyo Spritz", price: 52,
        descHe: "אפרול, יוזו, פרוסקו, סודה",
        descEn: "Aperol, yuzu, prosecco, soda" },
      { he: "אולד פשנד קפה", en: "Coffee Old Fashioned", price: 60,
        descHe: "בורבון, קפה קר, ביטרס תפוזים",
        descEn: "Bourbon, cold brew, orange bitters" },
      { he: "מוחיטו", en: "Mojito", price: 50,
        descHe: "רום לבן, נענע, ליים, סוכר קנים, סודה",
        descEn: "White rum, mint, lime, cane sugar, soda" }
    ],
    drinks: [
      { he: "בירה מהחבית (חצי ליטר)", en: "Draft beer (0.5L)", price: 34,
        descHe: "שאלו את הברמן על המבחר", descEn: "Ask the bartender what's on tap" },
      { he: "כוס יין", en: "Glass of wine", price: 42,
        descHe: "אדום / לבן / רוזה", descEn: "Red / white / rosé" },
      { he: "צ'ייסר", en: "Chaser", price: 22,
        descHe: "", descEn: "" },
      { he: "קוקטייל ללא אלכוהול", en: "Zero-proof cocktail", price: 32,
        descHe: "פירות עונתיים, ליים, סודה", descEn: "Seasonal fruit, lime, soda" }
    ],
    food: [
      { he: "נאצ'וס מנבו", en: "Manbo Nachos", price: 48,
        descHe: "צ'דר מותך, חלפיניו, סלסה, שמנת חמוצה",
        descEn: "Melted cheddar, jalapeño, salsa, sour cream" },
      { he: "כנפיים קוריאניות", en: "Korean Wings", price: 56,
        descHe: "גוצ'וג'אנג, שומשום, בצל ירוק",
        descEn: "Gochujang, sesame, scallions" },
      { he: "סליידרים", en: "Sliders", price: 64,
        descHe: "שלושה מיני בורגרים, צ'דר, רוטב הבית",
        descEn: "Three mini burgers, cheddar, house sauce" },
      { he: "צ'יפס כמהין", en: "Truffle Fries", price: 36,
        descHe: "שמן כמהין, פרמזן, פטרוזיליה",
        descEn: "Truffle oil, parmesan, parsley" },
      { he: "טאקו דג", en: "Fish Tacos", price: 58,
        descHe: "דג לבן פריך, כרוב סגול, איולי ליים",
        descEn: "Crispy white fish, red cabbage, lime aioli" }
    ]
  },

  /* ---------- 3. EVENTS (past events hide automatically) ---------- */
  // date format: "YYYY-MM-DD". Add as many as you like.
  events: [                             // [REPLACE] with real events
    { date: "2026-12-10", time: "22:00",
      he: "חמישי של DJ", en: "DJ Thursday",
      descHe: "האוס וטכנו עד הבוקר", descEn: "House & techno till late" },
    { date: "2026-12-17", time: "21:00",
      he: "ערב קוקטיילים חדשים", en: "New Cocktail Launch",
      descHe: "טעימות מהתפריט החורפי", descEn: "Tasting the new winter menu" },
    { date: "2026-12-31", time: "22:00",
      he: "מסיבת סילבסטר", en: "New Year's Eve Party",
      descHe: "כניסה בהרשמה מראש בלבד", descEn: "Pre-registration only" }
  ],

  // Weekly happy hour shown in the events section (set to null to hide)
  happyHour: { he: "הפי האוור: א׳–ה׳, 19:00–21:00 — 1+1 על בירה מהחבית",
               en: "Happy hour: Sun–Thu, 19:00–21:00 — 1+1 on draft beer" }, // [REPLACE]

  /* ---------- 4. GALLERY ---------- */
  // Put photos in the "images" folder and list them here.
  // Leave "src" empty to show a neon placeholder tile.
  // ALT TEXT IS REQUIRED for accessibility law — describe what is in the photo.
  gallery: [                            // [REPLACE] with real photos from the bar
    { src: "", altHe: "הבר בלילה", altEn: "The bar at night" },
    { src: "", altHe: "קוקטייל חתימה", altEn: "Signature cocktail" },
    { src: "", altHe: "הברמנים בפעולה", altEn: "Bartenders at work" },
    { src: "", altHe: "מנת אוכל מהתפריט", altEn: "A dish from the menu" },
    { src: "", altHe: "ערב DJ", altEn: "DJ night" },
    { src: "", altHe: "אנשים נהנים בבר", altEn: "Guests enjoying the bar" }
  ]
};
