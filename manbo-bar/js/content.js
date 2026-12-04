/* =====================================================================
   MANBO BAR — ALL EDITABLE CONTENT LIVES IN THIS FILE
   ---------------------------------------------------------------------
   Empty "" fields are not shown on the site (or show a safe default).
   The admin page → פרטי הבר → בדיקה משפטית lists what must be filled before launch.
   Prices must INCLUDE VAT (Israeli Consumer Protection Law).
   ===================================================================== */

window.MANBO = {

  /* ---------- 1. BAR DETAILS ---------- */
  info: {
    // WhatsApp number in international format, digits only, no "+" or leading 0.
    // Example: 050-123-4567  ->  "972501234567"
    whatsapp: "972587556101",          // 058-755-6101 (has WhatsApp)
    phoneDisplay: "058-755-6101",
    instagram: "https://www.instagram.com/manbo_bar/",
    address: {
      he: "רמת הגולן 29, אריאל",
      en: "29 Ramat HaGolan St., Ariel"
    },
    // Their full menu on Vardo (from the Instagram bio — the plain link in the bio is broken)
    fullMenuUrl: "https://menu.vardo.ai/manbo-bar#c-pmBJ80kcUgQ9",
    // Used for the "Open in Google Maps / Waze" buttons (no embedded map = no tracking cookies)
    mapsQuery: "רמת הגולן 29 אריאל",
    // Opening hours. Day 0 = Sunday ... 6 = Saturday. Times are 24h "HH:MM".
    // A closing time after midnight is fine (e.g. open "19:00", close "02:00").
    // Use null for a closed day. close: "late" shows "till late" (see lateCloseAssumed below).
    hours: {                            // From Instagram: Sun–Thu 18:00 till late, Fri closed, Sat night from 19:00
      0: { open: "18:00", close: "late" },
      1: { open: "18:00", close: "late" },
      2: { open: "18:00", close: "late" },
      3: { open: "18:00", close: "late" },
      4: { open: "18:00", close: "late" },
      5: null,
      6: { open: "19:00", close: "late" }
    },
    lateCloseAssumed: "01:00",          // Real closing is ~01:00–02:00 depending on the night. 01:00 = never wrongly says "open".
    kosher: true,                        // Confirmed: valid kashrut certificate. If it lapses: set false (site stops saying "kosher")
    kosherBy: "",                        // Who supervises, e.g. "הרבנות הראשית אריאל" (optional, shown in the footer)

    /* ---- Business details (Consumer Protection Law: show the full business identity) ---- */
    businessName: "",                    // Legal name, e.g. "מנבו בע״מ"            [REQUIRED before launch]
    companyId: "",                       // ח.פ. / ע.מ. number                       [REQUIRED before launch]
    email: "",                           // Contact email                            [REQUIRED before launch]

    /* ---- Accessibility (Equal Rights regulations 2013) ---- */
    accessibilityContact: {              // Accessibility coordinator               [REQUIRED before launch]
      name: "",
      phone: "",
      email: ""
    },
    accessibilityAtBar: { he: "", en: "" },  // Entrance, restroom, parking, tables, service dogs [REQUIRED]
    accessibilityChecked: "2026-12-04",      // Date of the last accessibility check of the site

    /* ---- Privacy (Privacy Protection Law + Amendment 13) ---- */
    hosting: { he: "", en: "" },         // Hosting provider + country, e.g. "Netlify (ארה״ב)". Empty = generic text
    retentionMonths: 12,                 // How long booking messages are kept on the bar's phone

    /* ---- More links (optional, shown in the footer when filled) ---- */
    googleProfile: "",                   // Google Business profile / reviews link
    facebook: "",
    tiktok: "",

    /* ---- Visitor statistics WITHOUT cookies (empty id = off) ----
       provider: "cloudflare" (id = the token from Cloudflare Web Analytics)
              or "plausible"  (id = the site's domain, e.g. manbo.co.il)
       dashboard: link to the stats page, shown as a button in admin.html */
    analytics: { provider: "cloudflare", id: "", dashboard: "" }
  },

  /* ---------- 2. MENU (real menu, from their Vardo menu, Dec 2026) ----------
     HOW TO EDIT:
       he / en   = item name in Hebrew / English.  n = one name for both languages (brands)
       dHe / dEn = short description (optional)
       p         = price in ₪ INCLUDING VAT.  Two sizes: p: [19, 37]
       tags      = any of: "vegan", "veg", "spicy", "hot", "mild", "top"
     Tabs and sections are created automatically from this list.            */
  menu: [
    { id: "food", he: "אוכל", en: "Food", sections: [
      { he: "פתיחים", en: "Openers", items: [
        { he: "אדממה של הבר", en: "Bar edamame", p: 38, tags: ["vegan", "top"], dHe: "אדממה חמה, מלח גס, לימון", dEn: "Warm edamame, coarse salt, lemon" },
        { he: "זיתים קריספיים בפאנקו", en: "Crispy panko olives", p: 34, tags: ["veg"], dHe: "זיתים מטוגנים בציפוי פאנקו", dEn: "Fried olives in a panko coating" },
        { he: "תפוחי אדמה קריספיים לימון ונענע", en: "Crunchy lemon & mint potatoes", p: 44, tags: ["vegan"], dHe: "קוביות תפוחי אדמה פריכות, לימון, נענע, טימין", dEn: "Crispy potato cubes, lemon, mint, thyme" },
        { he: "נאצ'וס סומבררו עם מטבלים", en: "Sombrero nachos with dips", p: 35, tags: ["vegan"], dHe: "נאצ'וס, גוואקמולי, טחינת הריסה, סלסת עגבניות", dEn: "Nachos, guacamole, harissa tahini, tomato salsa" },
        { he: "תירס הוואנה", en: "Havana corn", p: 42, tags: ["veg", "spicy"], dHe: "צלעות תירס, קרם צ'יפוטלה, פפריקה מעושנת, צ'ילי", dEn: "Corn ribs, chipotle cream, smoked paprika, chili" },
        { he: "נגיסי פילה עוף בפאנקו", en: "Panko chicken fillet bites", p: 44, dHe: "עוף בציפוי פאנקו, איולי שום", dEn: "Fried panko chicken, garlic aioli" },
        { he: "לחם הבית עם מטבלים", en: "House bread with dips", p: 28, dHe: "פוקאצ'ה, קונפי שום, סלסת עגבניות, טחינה", dEn: "Focaccia, garlic confit, tomato salsa, tahini" },
        { he: "הצלחת החריפה של מנבו", en: "Manbo's spicy plate", p: 24, tags: ["vegan", "hot"], dHe: "סלסה ירוקה, קונפי שום, הריסה", dEn: "Green salsa, garlic confit, harissa" }
      ]},
      { he: "ראשונות", en: "Starters", items: [
        { he: "סלט מלפפונים מרענן", en: "Refreshing cucumber salad", p: 54, tags: ["vegan", "mild"], dHe: "מלפפון, אטריות שעועית, עשבי תיבול, רוטב ג'ינג'ר אסייתי", dEn: "Cucumber, bean noodles, herbs, Asian ginger sauce" },
        { he: "כנפיים באפלו Sweet Baby Ray's", en: "Sweet Baby Ray's Buffalo wings", p: 48, dHe: "כנפיים ברוטב ברביקיו מתוק, בצל ירוק", dEn: "Wings in sweet BBQ sauce, green onion" },
        { he: "קסדיה מנבו", en: "Manbo quesadilla", p: 54, dHe: "כתף בקר, צ'דר טבעוני, צ'ילי מתוק, מיונז", dEn: "Beef shoulder, vegan cheddar, sweet chili, mayo" },
        { he: "סיגר טוניסאי", en: "Tunisian cigar", p: 52, tags: ["mild"], dHe: "טונה ולימון כבוש, טחינת הריסה", dEn: "Tuna & preserved lemon, harissa tahini" },
        { he: "סיגר בשר משיכה", en: "Pulled beef cigar", p: 56, dHe: "בשר משיכה, טחינת הריסה, בצל ירוק", dEn: "Pulled beef, harissa tahini, green onion" },
        { he: "גיוזה עוף קריספית", en: "Crispy chicken gyoza", p: 64, dHe: "כיסוני עוף, רוטב אסייתי מתוק-חריף", dEn: "Chicken dumplings, sweet-spicy Asian sauce" },
        { he: "קרפצ'יו בלסמי וסלסה", en: "Balsamic carpaccio & salsa", p: 68, dHe: "קרפצ'יו, סלסה, רוקט, בלסמי, פרמזן טבעוני ולחם", dEn: "Carpaccio, salsa, arugula, balsamic, vegan parmesan, bread" }
      ]},
      { he: "עיקריות", en: "Mains", items: [
        { he: "טאקו בשר משיכה", en: "Pulled meat taco", p: 64, tags: ["mild"], dHe: "בשר משיכה, חסה, גוואקמולי, איולי צ'יפוטלה", dEn: "Pulled meat, lettuce, guacamole, chipotle aioli" },
        { he: "באן שניצל קוריאני", en: "Korean schnitzel bun", p: 68, tags: ["mild", "top"], dHe: "עוף בפאנקו, עשבי תיבול, ג'ינג'ר, איולי שום, סרירצ'ה", dEn: "Panko chicken, herbs, ginger, garlic aioli, sriracha" },
        { he: "באן בשר משיכה", en: "Pulled meat bun", p: 68, tags: ["mild"], dHe: "בשר משיכה, עשבי תיבול, ג'ינג'ר, איולי שום, סרירצ'ה", dEn: "Pulled meat, herbs, ginger, garlic aioli, sriracha" },
        { he: "נקניקיית השף בלחמנייה", en: "Chef's sausage in a bun", p: 46, tags: ["top"], dHe: "צ'וריסו עגל, לחמניית בייגלה, כרוב כבוש, איולים", dEn: "Veal chorizo, pretzel bun, sauerkraut, aiolis" },
        { he: "מיני בורגר מנבו", en: "Mini Manbo burger", p: 72, tags: ["mild"], dHe: "2 מיני המבורגרים מאנטריקוט בלחמניית בייגלה (תוספת צ'דר טבעוני: 8 ₪)", dEn: "2 mini entrecôte burgers in pretzel buns (vegan cheddar: +₪8)" },
        { he: "נמס עוף אסייתי", en: "Asian chicken nems", p: 64, dHe: "3 נמס עוף, חסה, עשבי תיבול, צ'ילי מתוק", dEn: "3 chicken nems, lettuce, herbs, sweet chili" }
      ]},
      { he: "צמחוני", en: "Vegetarian", items: [
        { he: "גיוזה צמחונית קריספית", en: "Crispy vegetarian gyoza", p: 64, tags: ["vegan", "spicy"], dHe: "כיסוני פטריות, רוטב חמוץ-מתוק", dEn: "Mushroom dumplings, sweet & sour sauce" },
        { he: "נמס ירקות אסייתי", en: "Asian vegetable nems", p: 64, tags: ["vegan"], dHe: "3 נמס ירקות, חסה, עשבי תיבול, צ'ילי מתוק", dEn: "3 vegetable nems, lettuce, herbs, sweet chili" },
        { he: "באן טופו קוריאני", en: "Korean tofu bun", p: 68, tags: ["veg", "mild"], dHe: "טופו בפאנקו, עשבי תיבול, איולי סרירצ'ה, טריאקי", dEn: "Panko tofu, herbs, sriracha aioli, teriyaki" }
      ]},
      { he: "קינוחים", en: "Desserts", items: [
        { he: "קינדר קוקיז", en: "Kinder cookies", p: 61, dHe: "שכבות עוגיית שוקולד צ'יפס, גנאש קינדר", dEn: "Chocolate chip cookie layers, Kinder ganache" },
        { he: "טבעת יוזו", en: "Yuzu ring", p: 58, dHe: "קינוח הדרים קרמי של יוזו", dEn: "Creamy citrus yuzu dessert" },
        { he: "קרמוסו שוקולד", en: "Chocolate cremoso", p: 53, dHe: "שוקולד, אגוזי לוז, קרם נוגט, טורט", dEn: "Chocolate, hazelnut, nougat cream, sponge" },
        { he: "קראמבל תפוחים", en: "Apple crumble", p: 56, dHe: "פאי תפוחים וקינמון עם קראמבל", dEn: "Apple-cinnamon pie with crumble" }
      ]}
    ]},

    { id: "cocktails", he: "קוקטיילים", en: "Cocktails", sections: [
      { he: "קוקטיילים", en: "Cocktails", noteHe: "כל הקוקטיילים ב-52 ₪", noteEn: "All cocktails ₪52", items: [
        { n: "Aperol Spritz", p: 52, dHe: "אפרול, פרוסקו, סודה, תפוז", dEn: "Aperol, prosecco, soda, orange" },
        { n: "Mai Tai", p: 52, dHe: "קפטן מורגן, ליקר תפוזים, שקדים, לימון", dEn: "Captain Morgan, orange liqueur, almond, lemon" },
        { n: "Basil Smash", p: 52, dHe: "ג'ין ביפיטר, בזיליקום, לימון", dEn: "Beefeater gin, basil, lemon" },
        { n: "Moscow Mule", p: 52, dHe: "פינלנדיה, ג'ינג'ר ביר, ליים", dEn: "Finlandia, ginger beer, lime" },
        { n: "Whiskey Sour", p: 52, dHe: "ג'ים בים, לימון, קצף", dEn: "Jim Beam, lemon, foam" },
        { n: "Mojito", p: 52, dHe: "הוואנה קלאב, נענע, לימון, סודה", dEn: "Havana Club, mint, lemon, soda" },
        { n: "Classic Margarita", p: 52, dHe: "טקילה, ליקר תפוזים, לימון, שפת מלח", dEn: "Tequila, orange liqueur, lemon, salt rim" },
        { n: "Spicy Margarita", p: 52, tags: ["spicy"], dHe: "טקילה, ליקר תפוזים, ליים, חלפיניו", dEn: "Tequila, orange liqueur, lime, jalapeño" },
        { n: "Pineapple & Lemongrass Margarita", p: 52, dHe: "טקילה בלנקו, אננס, למון גראס, ליים", dEn: "Blanco tequila, pineapple, lemongrass, lime" },
        { n: "Jasmine", p: 52, dHe: "ג'ין, וודקה, ביטר, פסיפלורה, תפוז", dEn: "Gin, vodka, bitter, passion fruit, orange" },
        { n: "Lychee Cosmo", p: 52, dHe: "ג'ין, וודקת תפוזים, ליצ'י, אפרסק, דובדבן", dEn: "Gin, orange vodka, lychee, peach, cherry" },
        { n: "Mr. Passion", p: 52, dHe: "ג'ק דניאלס אפל, גרנטס, פסיפלורה, נענע", dEn: "Jack Daniel's Apple, Grant's, passion fruit, mint" },
        { n: "Queen Bee", p: 52, dHe: "ביפיטר, תות, לימון, נענע, קצף", dEn: "Beefeater, strawberry, lemon, mint, foam" },
        { n: "Ariel Sunset", p: 52, dHe: "פינלנדיה, שקדים, לימון, סודה אשכוליות ורודה", dEn: "Finlandia, almond, lemon, pink grapefruit soda" }
      ]},
      { he: "קוקטיילים ללא אלכוהול", en: "Zero-proof cocktails", noteHe: "38 ₪", noteEn: "₪38", items: [
        { n: "Berry Iced Tea", p: 38, dHe: "תה שחור, פירות יער, לימון, סודה", dEn: "Black tea, berries, lemon, soda" },
        { n: "Virgin Mojito", p: 38, dHe: "נענע, לימון, סודה", dEn: "Mint, lemon, soda" },
        { he: "לימונדה פסיפלורה", en: "Passion fruit lemonade", p: 38, dHe: "פסיפלורה, לימון, סודה", dEn: "Passion fruit, lemon, soda" }
      ]}
    ]},

    { id: "spirits", he: "אלכוהול", en: "Spirits", noteHe: "שני מחירים = שתי מידות הגשה", noteEn: "Two prices = two serving sizes", sections: [
      { he: "דיל צ'ייסרים", en: "Chaser deal", items: [
        { he: "6 צ'ייסרים", en: "6 chasers", p: 99, tags: ["top"], dHe: "פינלנדיה, ביפיטר, חוסה קוארבו, גרנטס, ערק עלית, יגרמייסטר, פידג'", dEn: "Finlandia, Beefeater, Jose Cuervo, Grant's, Elite arak, Jägermeister, Pidge" }
      ]},
      { he: "וודקה", en: "Vodka", compact: true, items: [
        { n: "Beluga Noble", p: [26, 49] }, { n: "Finlandia", p: [19, 37] }, { n: "Absolut", p: [19, 37] },
        { n: "Belvedere Dirty Brew", p: [24, 42] }, { n: "Belvedere Organic", p: [26, 49] }, { n: "Van Gogh (flavored)", p: [25, 46] }
      ]},
      { he: "ג'ין", en: "Gin", compact: true, items: [
        // Their menu also lists a second Hendrick's item — ask the bar which edition and add it here
        { n: "Hendrick's", p: [26, 48] }, { n: "Gin Mare", p: [32, 58] }, { n: "Beefeater", p: [23, 42] },
        { n: "Beefeater Pink", p: [23, 42] }, { n: "Beefeater Blood Orange", p: [23, 42] }, { n: "MG Gin", p: [20, 38] }
      ]},
      { he: "רום", en: "Rum", compact: true, items: [
        { n: "Havana Club 3", p: [22, 42] }, { n: "Captain Morgan Spiced", p: [21, 39] }, { n: "Captain Morgan Silver", p: [21, 39] }
      ]},
      { he: "טקילה", en: "Tequila", compact: true, items: [
        { n: "Milagro Añejo", p: [28, 54] }, { n: "Milagro Silver", p: [23, 44] }, { n: "Milagro Reposado", p: [24, 46] },
        { n: "Jose Cuervo", p: [21, 38] }, { n: "Don Julio Blanco", p: [39, 69] }
      ]},
      { he: "סינגל מאלט", en: "Single malt", compact: true, items: [
        { n: "Glenfiddich 12", p: [27, 53] }, { n: "Glenfiddich 18", p: [46, 86] }, { n: "Glenlivet Founder's Reserve", p: [27, 53] },
        { n: "Glenlivet 12", p: [29, 56] }, { n: "Ardbeg 10", p: [36, 64] }, { n: "Balvenie 12 DoubleWood", p: [38, 66] },
        { n: "Glenmorangie 12", p: [29, 56] }, { n: "Glenmorangie Triple Cask", p: [27, 53] }
      ]},
      { he: "בלנדד סקוץ'", en: "Blended Scotch", compact: true, items: [
        { n: "Monkey Shoulder", p: [27, 49] }, { n: "Chivas Regal 12", p: [27, 49] }, { n: "Chivas Regal 18", p: [38, 74] },
        { n: "Royal Salute 21", p: [54, 99] }, { n: "Johnnie Walker Blonde", p: [25, 45] }, { n: "Johnnie Walker Black", p: [28, 52] },
        { n: "Johnnie Walker Green", p: [45, 79] }, { n: "Grant's", p: [19, 37] }
      ]},
      { he: "אירי", en: "Irish", compact: true, items: [
        { n: "Jameson", p: [21, 39] }, { n: "Tullamore D.E.W.", p: [21, 39] }
      ]},
      { he: "בורבון ואמריקאי", en: "Bourbon & American", compact: true, items: [
        { n: "Jack Daniel's", p: [26, 48] }, { n: "Jack Daniel's Apple / Blackberry / Honey / Fire", p: [26, 44] },
        { n: "Gentleman Jack", p: [32, 58] }
      ]},
      { he: "ליקרים, אניס ואפריטיף", en: "Liqueurs, anise & aperitifs", compact: true, items: [
        { he: "ערק עלית", en: "Arak Elite", p: [19, 34] }, { he: "ערק נח 12", en: "Arak Noah 12", p: [22, 42] },
        { he: "ערק נח 12 לימונים", en: "Arak Noah 12 Lemons", p: [22, 42] }, { n: "Pilavas Ouzo Nectar", p: [19, 36] },
        { he: "טובי 60", en: "Tubi 60", p: [25, 39] }, { n: "Jägermeister", p: [19, 37] }, { n: "Feigling", p: [19, 37] },
        { n: "Campari", p: [17, 35] }, { n: "Aperol", p: [19, 35] }, { he: "ליקר תפוזים", en: "Orange liqueur", p: [17, 33] },
        { he: "ליקר קפה", en: "Coffee liqueur", p: [17, 33] }, { n: "Drambuie", p: [24, 46] },
        { n: "Cinzano Vermouth Bianco", p: 37 }, { he: "לימונצ'לו", en: "Limoncello", p: [21, 38] }
      ]}
    ]},

    { id: "wine", he: "יין ובירה", en: "Wine & Beer", sections: [
      { he: "יין לבן", en: "White wine", noteHe: "כוס / בקבוק", noteEn: "Glass / bottle", compact: true, items: [
        { n: "Gewürztraminer", p: 160 }, { n: "Sauvignon Blanc", p: [32, 135] }
      ]},
      { he: "יין אדום", en: "Red wine", noteHe: "כוס / בקבוק", noteEn: "Glass / bottle", compact: true, items: [
        { n: "San Marco Primitivo DoePalme", p: 170, dHe: "אדום חצי יבש", dEn: "Semi-dry red" },
        { n: "Cabernet Sauvignon", p: [32, 135] }, { n: "Merlot", p: [32, 135] }
      ]},
      { he: "רוזה ומבעבע", en: "Rosé & sparkling", noteHe: "כוס / בקבוק", noteEn: "Glass / bottle", compact: true, items: [
        { n: "DuaPalme San Marco Rosato", p: 150, dHe: "רוזה יבש", dEn: "Dry rosé" },
        { n: "Mademoiselle – La Citadelle De Diamant", p: [44, 170], dHe: "רוזה יבש", dEn: "Dry rosé" },
        { n: "Cinzano (for spritz)", p: 140, dHe: "מבעבע לבן יבש", dEn: "Dry white sparkling" },
        { n: "Cava Iberica", p: 140, dHe: "מבעבע לבן חצי יבש", dEn: "Semi-dry white sparkling" }
      ]},
      { he: "בירה מהחבית", en: "Draft beer", noteHe: "330 / 500 מ״ל", noteEn: "330 / 500 ml", compact: true, items: [
        { n: "Heineken", p: [32, 37] }, { n: "Paulaner", p: [34, 38] }, { he: "גולדסטאר", en: "Goldstar", p: [30, 35] }
      ]},
      { he: "בירה בבקבוק", en: "Bottled beer", compact: true, items: [
        { he: "גולדסטאר אנפילטרד", en: "Goldstar Unfiltered", p: 28 }, { n: "Moretti", p: 27 }, { n: "Red Stripe", p: 27 },
        { n: "Heineken 0.0", p: 26, dHe: "ללא אלכוהול", dEn: "Alcohol-free" }, { n: "Kasteel", p: 35 }, { n: "Corona", p: 32 },
        { he: "שפירא", en: "Shapiro", p: 32, dHe: "אייל כשות חזק", dEn: "Strong hoppy ale" },
        { n: "Breezer Watermelon", p: 29, dHe: "משקה אלכוהולי בטעם אבטיח", dEn: "Alcoholic watermelon soda" }
      ]}
    ]},

    { id: "soft", he: "שתייה קלה", en: "Soft drinks", sections: [
      { he: "שתייה קלה", en: "Soft drinks", compact: true, items: [
        { he: "קוקה-קולה", en: "Coca-Cola", p: 15 }, { he: "קולה זירו", en: "Cola Zero", p: 15 },
        { he: "ספרייט", en: "Sprite", p: 15 }, { he: "ספרייט זירו", en: "Sprite Zero", p: 15 },
        { n: "Acqua Panna 250ml", p: 15 }, { n: "Acqua Panna 750ml", p: 26 },
        { he: "סודה קטנה", en: "Small soda", p: 15 }, { n: "San Pellegrino 250ml", p: 15 }, { n: "San Pellegrino 750ml", p: 28 },
        { n: "Russian & Tonic", p: 15 }, { he: "XL אנרגיה", en: "XL energy drink", p: 15 },
        { n: "XL TEN (Zero)", p: 15 }, { he: "מיץ תפוזים טבעי", en: "Fresh orange juice", p: 19 },
        { he: "לימונענע", en: "Lemonade with mint", p: 12 }, { he: "אשכוליות", en: "Grapefruit", p: 12 },
        { he: "חמוציות", en: "Cranberry", p: 12 }
      ]}
    ]}
  ],

  /* ---------- 3. EVENTS (past events hide automatically) ---------- */
  // Format: { date: "2026-12-31", time: "22:00", he: "שם", en: "Name", descHe: "...", descEn: "..." }
  // Empty list = shows "new events coming soon — follow us on Instagram".
  events: [],

  // Deal banner shown in the "What's on" section (set to null to hide)
  happyHour: { he: "🥃 דיל צ'ייסרים: 6 צ'ייסרים ב-99 ₪ · פתוחים כל יום חוץ משישי",
               en: "🥃 Chaser deal: 6 chasers for ₪99 · Open every day except Friday" },

  /* ---------- 4. PHOTO GALLERY (click a photo to enlarge) ----------
     src = file in /images. altHe / altEn = what's in the photo (REQUIRED by accessibility law).
     capHe / capEn = optional caption. Empty list = the gallery section is hidden.
     The images/art/*.svg pictures are DEMO neon illustrations: replace them with the bar's
     real photos (with written permission; nobody who is or looks under 18).            */
  photos: [
    { src: "images/art/cocktail.svg", altHe: "איור ניאון של כוס קוקטייל", altEn: "Neon illustration of a cocktail glass", capHe: "קוקטיילים", capEn: "Cocktails" },
    { src: "images/art/beer.svg", altHe: "איור ניאון של שתי כוסות בירה", altEn: "Neon illustration of two beer mugs", capHe: "בירה מהחבית", capEn: "Draft beer" },
    { src: "images/art/chasers.svg", altHe: "איור ניאון של שישה צ'ייסרים", altEn: "Neon illustration of six shot glasses", capHe: "6 צ'ייסרים ב-99 ₪", capEn: "6 chasers for ₪99" },
    { src: "images/art/bun.svg", altHe: "איור ניאון של המבורגר", altEn: "Neon illustration of a burger", capHe: "מטבח", capEn: "Kitchen" },
    { src: "images/art/sign.svg", altHe: "שלט ניאון עגול של מנבו", altEn: "Round Manbo neon sign", capHe: "Fun & Friends", capEn: "Fun & Friends" },
    { src: "images/art/music.svg", altHe: "איור ניאון של תקליט ותווים", altEn: "Neon illustration of a record and music notes", capHe: "מוזיקה", capEn: "Music" }
  ],

  /* ---------- 5. ABOUT TEXT (optional — leave empty to use the default text) ---------- */
  about: { he: [], en: [] },

  /* ---------- 6. CROWD FAVORITES (shown as glowing tiles) ----------
     Add a photo later: put it in /images and set src: "images/your-photo.jpg".
     Alt text (altHe / altEn) is REQUIRED by accessibility law.               */
  gallery: [
    { src: "", icon: "🫛", altHe: "אדממה של הבר", altEn: "Bar edamame", subHe: "הכי מוזמן · 38 ₪", subEn: "Most ordered · ₪38" },
    { src: "", icon: "🍔", altHe: "באן שניצל קוריאני", altEn: "Korean schnitzel bun", subHe: "הכי מוזמן · 68 ₪", subEn: "Most ordered · ₪68" },
    { src: "", icon: "🌅", altHe: "Ariel Sunset", altEn: "Ariel Sunset", subHe: "קוקטייל · 52 ₪", subEn: "Cocktail · ₪52" },
    { src: "", icon: "🌭", altHe: "נקניקיית השף בלחמנייה", altEn: "Chef's sausage in a bun", subHe: "הכי מוזמן · 46 ₪", subEn: "Most ordered · ₪46" },
    { src: "", icon: "🥃", altHe: "6 צ'ייסרים", altEn: "6 chasers", subHe: "דיל · 99 ₪", subEn: "Deal · ₪99" },
    { src: "", icon: "🍸", altHe: "Spicy Margarita", altEn: "Spicy Margarita", subHe: "קוקטייל · 52 ₪", subEn: "Cocktail · ₪52" }
  ]
};
