/* Oriya's Table - "Cook your own recipe" engine.
 * Turns a pasted recipe (Hebrew first, English works too) into small cooking steps:
 *   take   - what to pick up now, with exact amounts
 *   text   - one action, in the imperative
 *   done   - "you're done when..."
 *   warn   - only for mistakes that ruin the dish
 *   tip    - text that was in brackets
 *   timer  - {seconds, label, background}
 * Rule-based and free: no server, no AI model, nothing leaves the phone.
 * Works in the browser (window.CookEngine) and in Node (module.exports) for tests.
 */
(function (root) {
    'use strict';

    // ---------- verbs: infinitive / plural present -> singular imperative ----------
    var IMPERATIVE = {
        'לחתוך': 'חתוך', 'חותכים': 'חתוך', 'לקצוץ': 'קצוץ', 'קוצצים': 'קצוץ',
        'להוסיף': 'הוסף', 'מוסיפים': 'הוסף', 'לערבב': 'ערבב', 'מערבבים': 'ערבב',
        'לבשל': 'בשל', 'מבשלים': 'בשל', 'לטגן': 'טגן', 'מטגנים': 'טגן',
        'לאפות': 'אפה', 'אופים': 'אפה', 'לחמם': 'חמם', 'מחממים': 'חמם',
        'לשים': 'שים', 'שמים': 'שים', 'להכניס': 'הכנס', 'מכניסים': 'הכנס',
        'לשפוך': 'שפוך', 'שופכים': 'שפוך', 'להניח': 'הנח', 'מניחים': 'הנח',
        'לסנן': 'סנן', 'מסננים': 'סנן', 'להעביר': 'העבר', 'מעבירים': 'העבר',
        'לקלף': 'קלף', 'מקלפים': 'קלף', 'לשטוף': 'שטוף', 'שוטפים': 'שטוף',
        'להרתיח': 'הרתח', 'מרתיחים': 'הרתח', 'לצלות': 'צלה', 'צולים': 'צלה',
        'להקציף': 'הקצף', 'מקציפים': 'הקצף', 'לפזר': 'פזר', 'מפזרים': 'פזר',
        'לגרד': 'גרד', 'מגררים': 'גרר', 'לגרר': 'גרר', 'לסחוט': 'סחוט', 'סוחטים': 'סחוט',
        'לכסות': 'כסה', 'מכסים': 'כסה', 'להגיש': 'הגש', 'מגישים': 'הגש',
        'לצנן': 'צנן', 'מצננים': 'צנן', 'לקרר': 'קרר', 'מקררים': 'קרר',
        'ללוש': 'לוש', 'לשים את הבצק': 'לוש את הבצק', 'למרוח': 'מרח', 'מורחים': 'מרח',
        'לגלגל': 'גלגל', 'מגלגלים': 'גלגל', 'לקפל': 'קפל', 'מקפלים': 'קפל',
        'לחלק': 'חלק', 'מחלקים': 'חלק', 'לטחון': 'טחון', 'טוחנים': 'טחון',
        'לרסק': 'רסק', 'מרסקים': 'רסק', 'להשרות': 'השרה', 'משרים': 'השרה',
        'לייבש': 'ייבש', 'מייבשים': 'ייבש', 'לנגב': 'נגב', 'מנגבים': 'נגב',
        'להפוך': 'הפוך', 'הופכים': 'הפוך', 'לצרוב': 'צרוב', 'צורבים': 'צרוב',
        'להקפיא': 'הקפא', 'מקפיאים': 'הקפא', 'לתבל': 'תבל', 'מתבלים': 'תבל',
        'להמליח': 'המלח', 'ממליחים': 'המלח', 'לטעום': 'טעם', 'טועמים': 'טעם',
        'לכבות': 'כבה', 'מכבים': 'כבה', 'להנמיך': 'הנמך', 'מנמיכים': 'הנמך',
        'להגביר': 'הגבר', 'מגבירים': 'הגבר', 'לסגור': 'סגור', 'סוגרים': 'סגור',
        'לשבור': 'שבור', 'שוברים': 'שבור', 'להפריד': 'הפרד', 'מפרידים': 'הפרד',
        'להמיס': 'המס', 'ממיסים': 'המס', 'להוציא': 'הוצא', 'מוציאים': 'הוצא',
        'לבזוק': 'בזוק', 'בוזקים': 'בזוק', 'לטבול': 'טבול', 'טובלים': 'טבול',
        'לרפד': 'רפד', 'מרפדים': 'רפד', 'לשמן': 'שמן', 'משמנים': 'שמן',
        'לבלול': 'בלול', 'בוללים': 'בלול', 'לפרוס': 'פרוס', 'פורסים': 'פרוס',
        'לקחת': 'קח', 'לוקחים': 'קח', 'להשאיר': 'השאר', 'משאירים': 'השאר',
        'לחכות': 'חכה', 'מחכים': 'חכה', 'להמתין': 'המתן', 'ממתינים': 'המתן',
        'להתסיס': 'התסס', 'לצמצם': 'צמצם', 'מצמצמים': 'צמצם', 'לאדות': 'אדה', 'מאדים': 'אדה', 'לקלות': 'קלה', 'קולים': 'קלה', 'להשרות קודם': 'השרה קודם', 'לשרות': 'השרה',
        'לקשט': 'קשט', 'מקשטים': 'קשט', 'להזליף': 'הזלף', 'מזליפים': 'הזלף',
        'לנער': 'נער', 'מנערים': 'נער', 'למעוך': 'מעוך', 'מועכים': 'מעוך',
        'לכתוש': 'כתוש', 'כותשים': 'כתוש', 'למלא': 'מלא', 'ממלאים': 'מלא',
        'לסדר': 'סדר', 'מסדרים': 'סדר', 'לגזור': 'גזור', 'גוזרים': 'גזור',
        'לבצע': 'בצע', 'להשרות את': 'השרה את', 'לעטוף': 'עטוף', 'עוטפים': 'עטוף',
        'להשחים': 'השחם', 'משחימים': 'השחם', 'לזהיב': 'הזהב', 'להזהיב': 'הזהב',
        'להקטין': 'הקטן', 'מקטינים': 'הקטן', 'לפתוח': 'פתח', 'פותחים': 'פתח',
        'להדליק': 'הדלק', 'מדליקים': 'הדלק', 'להשתמש': 'השתמש', 'משתמשים': 'השתמש',
        'לחזור': 'חזור', 'חוזרים': 'חזור', 'להמשיך': 'המשך', 'ממשיכים': 'המשך',
        'לשמור': 'שמור', 'שומרים': 'שמור', 'ליצור': 'צור', 'יוצרים': 'צור',
        'להשרות': 'השרה', 'לבדוק': 'בדוק', 'בודקים': 'בדוק', 'לצקת': 'צוק', 'יוצקים': 'צוק',
        'לדקור': 'דקור', 'דוקרים': 'דקור', 'להגיש מיד': 'הגש מיד', 'לסובב': 'סובב', 'מסובבים': 'סובב',
        'להחזיר': 'החזר', 'מחזירים': 'החזר', 'לרדד': 'רדד', 'מרדדים': 'רדד',
        'לקמח': 'קמח', 'מקמחים': 'קמח', 'לצפות': 'צפה', 'מצפים': 'צפה'
    };
    var VERB_KEYS = Object.keys(IMPERATIVE).filter(function (k) { return k.indexOf(' ') === -1; });

    // ---------- small helpers ----------
    function clean(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
    function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
    var HEB = /[\u0590-\u05FF]/;
    var BULLET = /^\s*(?:[-*•·▪●◦–—]+|\d{1,2}\s*[.)](?=\s)|[א-ת]\s*[.)](?=\s))\s*/;
    // Emoji and pictures people put in front of lines ("🛒 מצרכים:", "▪️ 2 ביצים").
    var PICT = /[\u2190-\u21FF\u2300-\u27BF\u2B00-\u2BFF\u25A0-\u25FF\uFE0F\u200D\u20E3]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDC00-\uDFFF]/g;
    function stripPict(s) { return String(s).replace(PICT, ' ').replace(/\s+/g, ' ').trim(); }
    var FRACTIONS = { '½': 0.5, '¼': 0.25, '¾': 0.75, '⅓': 1 / 3, '⅔': 2 / 3, '⅛': 0.125 };
    var NUM_WORDS = { 'חצי': 0.5, 'רבע': 0.25, 'שליש': 1 / 3, 'אחת': 1, 'אחד': 1, 'שתי': 2, 'שני': 2, 'שתיים': 2, 'שניים': 2, 'שלוש': 3, 'שלושה': 3, 'ארבע': 4, 'ארבעה': 4, 'חמש': 5, 'חמישה': 5, 'שש': 6, 'שישה': 6 };
    var UNITS = 'מיכלים|מיכל|גביעים|גביע|שקיות|שקית|בקבוקים|בקבוק|צנצנת|כוסות|כוס|כפות|כף|כפיות|כפית|גרם|גר\'|ג\'|ק"ג|קג|קילו|מ"ל|מל|ליטרים|ליטר|יחידות|יחידה|שיני|שן|קורט|חופן|חופנים|חבילות|חבילה|פחיות|פחית|קופסאות|קופסה|קופסת|צרורות|צרור|ענפי|ענף|פרוסות|פרוסה|ראשי|ראש|קוביות|קוביה|cups?|tbsp|tsp|tablespoons?|teaspoons?|grams?|g|kg|ml|liters?|l|pinch|cloves?|handfuls?|bunch(?:es)?|box(?:es)?|cans?|packages?|sprigs?|stalks?';
    var QTY = '(?:\\d+(?:[.,]\\d+)?(?:\\s*[-–]\\s*\\d+(?:[.,]\\d+)?)?(?:\\s*\\/\\s*\\d+)?\\s*[½¼¾⅓⅔⅛]?|[½¼¾⅓⅔⅛]|' + Object.keys(NUM_WORDS).join('|') + ')';
    var LEAD_QTY_RE = new RegExp('^(' + QTY + ')\\s*(?:(' + UNITS + ')(?=[\\s,.]|$))?\\s*(.*)$', 'i');
    var TRAIL_QTY_RE = new RegExp('^(.*?)\\s*[-–:]?\\s+(' + QTY + ')\\s*(' + UNITS + ')?\\s*$', 'i');
    var STOP_FIRST = /^(?:של|עם|או|ו|גבעול|גבעולי|חופן|קורט|ענף|ענפי|עלי|קופסה|קופסת|מיכל|חבילה|חבילת|צרור|טרי|טריים|טרייה|גדול|גדולה|קטן|קטנה|בינוני|בינונית)$/;

    var HEADER_ING = /^(?:מצרכים|המצרכים|מרכיבים|המרכיבים|רכיבים|חומרים|מה צריך|ingredients?)(?=$|[\s:])[^\n]{0,25}:?$/i;
    var HEADER_STEPS = /^(?:הכנה|ההכנה|אופן ההכנה|אופן הכנה|דרך ההכנה|שלבי הכנה|שלבי ההכנה|שלבים|הוראות|instructions?|method|directions|preparation|steps)(?=$|[\s:])[^\n]{0,25}:?$/i;
    var HEADER_OTHER = /^(?:טיפים|טיפ|הערות|הערה|tips?|notes?)\s*:?$/i;
    var SIGN_OFF = /^(?:ב?תאבון+|בתיאבון+|enjoy!?|bon app[ée]tit!?)[!.\s]*$/i;

    function hasVerbStart(line) {
        var w = clean(line).split(' ')[0] || '';
        w = w.replace(/^ו(?=[א-ת]{3})/, '');
        return Object.prototype.hasOwnProperty.call(IMPERATIVE, w);
    }

    function isPresent(k) { return !/^ל/.test(k) || /ים$/.test(k); }
    var PRESENT_KEYS = VERB_KEYS.filter(isPresent);
    var MID_VERB_RE = new RegExp('(^|\\s)(ו?)(' + VERB_KEYS.map(escRe).join('|') + ')(?=$|[\\s,.;:])', 'g');

    function convertAll(s) {
        return s.replace(MID_VERB_RE, function (all, sp, vav, word, offset) {
            if (offset === 0 && !vav) return all; // first word handled by toImperative
            if (!vav && !isPresent(word)) return all; // "אפשר להוסיף" stays
            return sp + vav + IMPERATIVE[word];
        });
    }

    function toImperative(sentence) {
        return convertAll(toImperativeFirst(sentence));
    }

    function toImperativeFirst(sentence) {
        var s = clean(sentence);
        // Skip a leading "then / now" word, keep it.
        var m = s.match(/^((?:ואז|אז|עכשיו|לאחר מכן|אחר כך|בסוף|במקביל|then|now)[,]?\s+)?(ו)?(\S+)(.*)$/);
        if (!m) return s;
        var lead = m[1] || '', vav = m[2] || '', word = m[3], rest = m[4] || '';
        var key = word.replace(/[,.:]$/, '');
        var tail = word.slice(key.length);
        if (Object.prototype.hasOwnProperty.call(IMPERATIVE, key)) {
            return lead + vav + IMPERATIVE[key] + tail + rest;
        }
        if (vav) return s; // "ו" + unknown word: leave as is
        return s;
    }

    function parseQty(q) {
        if (!q) return null;
        q = clean(q);
        if (Object.prototype.hasOwnProperty.call(NUM_WORDS, q)) return NUM_WORDS[q];
        if (FRACTIONS[q] !== undefined) return FRACTIONS[q];
        var frac = q.match(/^(\d+)\s*\/\s*(\d+)$/);
        if (frac) return Number(frac[1]) / Number(frac[2]);
        var mixed = q.match(/^(\d+)\s*([½¼¾⅓⅔⅛])$/);
        if (mixed) return Number(mixed[1]) + FRACTIONS[mixed[2]];
        var range = q.match(/^(\d+(?:[.,]\d+)?)/);
        return range ? Number(range[1].replace(',', '.')) : null;
    }

    // ---------- ingredients ----------
    var PREP_WORDS = [
        { re: /(קצוצ\S*|קצוץ)/, imp: 'קצוץ', stems: ['קוצצ', 'קצו', 'קצוץ', 'לקצוץ'] },
        { re: /(פרוס\S*)/, imp: 'פרוס', stems: ['פורס', 'פרוס', 'לפרוס'] },
        { re: /(מגורד\S*|מגורר\S*)/, imp: 'גרר', stems: ['מגרר', 'גרר', 'גרד', 'לגרד', 'לגרר'] },
        { re: /(חתוכ\S*|חתוך)/, imp: 'חתוך', stems: ['חותכ', 'חתוך', 'לחתוך'] },
        { re: /(כתוש\S*)/, imp: 'כתוש', stems: ['כותש', 'כתוש', 'לכתוש'] },
        { re: /(מרוסק\S*)/, imp: 'רסק', stems: ['מרסק', 'רסק', 'לרסק'] },
        { re: /(קלופ\S*|קלוף)/, imp: 'קלף', stems: ['מקלפ', 'קלף', 'לקלף'] },
        { re: /(מומס\S*)/, imp: 'המס', stems: ['ממיס', 'המס', 'להמיס'] }
    ];

    function parseIngredient(raw) {
        var line = clean(raw.replace(BULLET, ''));
        var out = { raw: line, qty: null, qtyText: '', unit: '', name: line, prep: null, tip: '' };
        var paren = line.match(/\(([^)]*)\)/);
        if (paren) { out.tip = clean(paren[1]); }
        var noParen = clean(line.replace(/\([^)]*\)/g, ' '));
        var m = noParen.match(LEAD_QTY_RE);
        if (m && m[1] && (m[3] || m[2])) {
            out.qtyText = clean(m[1]);
            out.qty = parseQty(m[1]);
            out.unit = m[2] || '';
            out.name = clean(m[3]);
        } else {
            var t = noParen.match(TRAIL_QTY_RE);
            if (t && t[1] && t[2] && /\d|½|¼|¾/.test(t[2])) {
                out.name = clean(t[1]);
                out.qtyText = clean(t[2]);
                out.qty = parseQty(t[2]);
                out.unit = t[3] || '';
            } else {
                out.name = noParen;
            }
        }
        out.name = out.name.replace(/^של\s+/, '').replace(/[,:;.]+$/, '');
        PREP_WORDS.some(function (p) {
            var pm = noParen.match(p.re);
            if (pm) { out.prep = { imp: p.imp, word: pm[1], stems: p.stems }; return true; }
            return false;
        });
        out.amount = clean([out.qtyText, out.unit].join(' '));
        var words = out.name.replace(/^ה(?=[א-ת]{2})/, '').split(/[\s,]+/).filter(function (w) {
            return w && !STOP_FIRST.test(w) && !/^\d/.test(w);
        });
        out.key1 = (words[0] || '').replace(/[^\u0590-\u05FFa-zA-Z'"-]/g, '');
        out.key2 = words.length > 1 ? (out.key1 + ' ' + words[1].replace(/[^\u0590-\u05FFa-zA-Z'"-]/g, '')) : '';
        out.short = clean(out.name.replace(/\s*(?:קצוצ\S*|קצוץ|פרוס\S*|מגורד\S*|מגורר\S*|חתוכ\S*|חתוך|כתוש\S*|מרוסק\S*|קלופ\S*|קלוף|מומס\S*|דק|דקה|גס|גסה|לקוביות|לרצועות|לטבעות|לחצי|לרבעים)(?=\s|$).*$/, ''));
        out.short = out.short.replace(/[,;:]+$/, '');
        if (!out.short) out.short = out.name;
        if (!HEB.test(out.name)) englishIngredient(out, noParen);
        return out;
    }

    // ---------- English ingredients ----------
    var EN_PREP = [
        { re: /\b(finely |roughly |thinly |coarsely )?(chopped)\b/i, imp: 'Chop', stems: ['chop'] },
        { re: /\b(finely |roughly |thinly )?(diced)\b/i, imp: 'Dice', stems: ['dice'] },
        { re: /\b(finely )?(minced)\b/i, imp: 'Mince', stems: ['mince'] },
        { re: /\b(thinly |finely )?(sliced)\b/i, imp: 'Slice', stems: ['slice'] },
        { re: /\b(crushed)\b/i, imp: 'Crush', stems: ['crush'] },
        { re: /\b(finely )?(grated)\b/i, imp: 'Grate', stems: ['grate'] },
        { re: /\b(peeled)\b/i, imp: 'Peel', stems: ['peel'] }
    ];
    // Words too common to tell ingredients apart on their own.
    var EN_STOP = /^(?:of|and|or|the|a|an|to|for|fresh|large|small|medium|big|extra|virgin|whole|ripe|taste|cloves?|pinch|handful|cups?|tbsp|tsp|tablespoons?|teaspoons?|g|kg|ml|l|grams?|pieces?|water|juice|optional|garnish|serving|in|with|on|into|at|some|about|plus|stalks?|sprigs?|leaf|leaves|squares?|cans?|box|boxes|packages?|bunch|heads?|slices?)$/i;

    function englishIngredient(out, noParen) {
        var name = clean(out.name);
        var head = clean(name.split(',')[0]);
        out.prep = null;
        EN_PREP.some(function (p) {
            var pm = name.match(p.re);
            if (pm) { out.prep = { imp: p.imp, word: pm[0], stems: p.stems, how: clean(pm[0].replace(/chopped|diced|minced|sliced|crushed|grated|peeled/i, '')) }; return true; }
            return false;
        });
        head = clean(head.replace(/\b(?:finely|roughly|thinly|coarsely)?\s*(?:chopped|diced|minced|sliced|crushed|grated|peeled|melted)\b/ig, ' '));
        head = clean(head.replace(/\bto taste\b|\bfor (?:garnish|serving)\b/ig, ' '));
        out.short = head || name;
        out.en = true;
        out.phrase = out.short.toLowerCase();
        out.words = out.phrase.split(/[^a-z'-]+/).filter(function (w) { return w && !EN_STOP.test(w); });
        if (!out.words.length) out.words = out.phrase.split(/[^a-z'-]+/).filter(function (w) { return w.length > 2 && !/^(?:cups?|tbsp|tsp|the|and|for)$/.test(w); }).slice(-1);
        // The last real word names the ingredient ("penne pasta" is pasta, "rice vinegar" is vinegar).
        out.head = out.words[out.words.length - 1] || '';
        out.lead = out.words.length > 1 ? out.words.slice(0, -1).join(' ') : '';
        out.key1 = out.head;
        out.key2 = '';
    }

    function enKeys(ing) {
        var k = [ing.phrase];
        if (ing.words.length > 1) k.push(ing.words.join(' '));
        if (ing.lead && ing.lead.indexOf(' ') !== -1) k.push(ing.lead); // "sweet chili" in "sweet chili sauce"
        if (ing.head) k.push(ing.head);
        return k;
    }

    function enRe(w) { return new RegExp('\\b' + escRe(w) + '(?:s|es)?\\b', 'i'); }

    function wordRe(key) {
        // Hebrew glues prefixes (ו ה ב ל מ ש כ) to words; allow up to three of them.
        return new RegExp('(?:^|[\\s,.;:()"\'\\-–])(?:[והבלמשכ]{0,3})' + escRe(key) + '(?=$|[\\s,.;:()"\'\\-–]|[יםותה]{1,2}(?=$|[\\s,.;:()]))', 'i');
    }

    function mentions(text, ing, all) {
        if (ing.en) return enKeys(ing).some(function (k) { return enRe(k).test(text); });
        if (!ing.key1 || ing.key1.length < 2) return false;
        var shared = all.filter(function (o) { return o !== ing && o.key1 === ing.key1; }).length > 0;
        if ((shared || ing.key1.length <= 2) && ing.key2) {
            var parts = ing.key2.split(' ');
            return new RegExp('(?:^|[\\s,.;:()])(?:[והבלמשכ]{0,3})' + escRe(parts[0]) + '\\s+ה?' + escRe(parts[1])).test(text);
        }
        return wordRe(ing.key1).test(text);
    }

    // ---------- durations -> timers ----------
    var BACKGROUND_RE = /(מנוחה|לנוח|ינוח|להתפיח|התפחה|תפיחה|במקרר|למקרר|להקפיא|מקפיא|להשרות|השריה|משרים|במרינדה|מרינדה|לצנן|מצננים|בתנור|לתנור|אופים|לאפות|אפה|להתקרר|לילה|rest|chill|freeze|marinate|bake|oven)/i;

    function findTimer(text) {
        var t = text;
        var m;
        var secs = 0, label = '';
        if ((m = t.match(/(\d+(?:[.,]\d+)?)(?:\s*[-–]\s*(\d+(?:[.,]\d+)?))?\s*(דקות|דקה|דק'|דק\b|שעות|שעה|שניות|minutes?|mins?|hours?|hrs?|seconds?|secs?)/i))) {
            var a = Number(m[1].replace(',', '.'));
            var unit = m[3];
            var mult = /שעה|שעות|hour|hr/i.test(unit) ? 3600 : /שני|sec/i.test(unit) ? 1 : 60;
            secs = Math.round(a * mult);
            label = clean(m[0]);
        } else if ((m = t.match(/(שעה וחצי|שעתיים וחצי|שעתיים|חצי שעה|רבע שעה|שלושת רבעי שעה|(?:כ|ל|במשך\s)?שעה(?!\s*ל))/))) {
            var map = { 'שעה וחצי': 5400, 'שעתיים וחצי': 9000, 'שעתיים': 7200, 'חצי שעה': 1800, 'רבע שעה': 900, 'שלושת רבעי שעה': 2700 };
            var k = m[1].replace(/^(?:כ|ל|במשך\s)/, '');
            secs = map[k] || 3600;
            label = k;
        }
        if (!secs || secs < 20 || secs > 12 * 3600) return null;
        return { seconds: secs, label: label, background: secs >= 15 * 60 || BACKGROUND_RE.test(text) };
    }

    // ---------- "done when" ----------
    function keepIfShort(text, clause) {
        var rest = clean(text.replace(clause, ''));
        return rest.split(' ').length <= 2 ? clean(text) : rest;
    }

    function findDone(text) {
        var m = text.match(/,?\s*עד\s*ש(\S.*?)(?=[.;!]|$)/);
        if (m) return { done: 'סיימת כש' + clean(m[1]), text: keepIfShort(text, m[0]) };
        m = text.match(/,?\s*עד\s*ל(?:ה|כ)?(\S.*?)(?=[.;!]|$)/);
        if (m && !/\d/.test(m[1].slice(0, 6))) return { done: 'סיימת כשזה מגיע ל' + clean(m[1]).replace(/^ה?/, 'ה').replace(/^הה/, 'ה'), text: keepIfShort(text, m[0]) };
        m = text.match(/,?\s*until\s+(.*?)(?=[.;!]|\s+and\s+(?:then\s+)?(?:move|transfer|set|put|remove|add|take|serve|let|leave|place)\b|$)/i);
        if (m) return { done: "You're done when " + clean(m[1]), text: clean(text.replace(m[0], '')) };
        return null;
    }

    var DEFAULT_DONE = [
        { re: /^(?:ו)?(?:הרתח)/, done: 'סיימת כשהמים מבעבעים חזק' },
        { re: /^(?:ו)?(?:ערבב|בלול)/, done: 'סיימת כשהכל אחיד ואין גושים' },
        { re: /^(?:ו)?(?:קצוץ|חתוך|פרוס|גרר|גרד)/, done: 'סיימת כשהכל חתוך ומחכה בצד' },
        { re: /^(?:ו)?(?:הקצף)/, done: 'סיימת כשהתערובת אוורירית ומחזיקה צורה' },
        { re: /^(?:ו)?(?:לוש)/, done: 'סיימת כשהבצק חלק ולא נדבק לידיים' },
        { re: /^(?:ו)?חמם.*תנור/, done: 'סיימת כשהתנור הגיע לחום (בערך 10–15 דקות)' }
    ];

    // ---------- warnings (only mistakes that ruin the dish) ----------
    var WARNINGS = [
        { test: function (s) { return /שום/.test(s) && /(טגן|מטגנ|לטגן|שמן חם|מחממ|הזהב)/.test(s); }, warn: 'אל תשחים את השום: הוא נשרף מהר ונהיה מר.' },
        { test: function (s) { return /שמנת/.test(s) && /(לימון|חומץ)/.test(s) && /(אש|מבשל|בשל|הרתח|רותח)/.test(s); }, warn: 'אל תוסיף לימון לשמנת על האש: היא נחתכת.' },
        { test: function (s) { return /ביצ/.test(s) && /(חם|חמה|רותח|רותחת)/.test(s) && /(הוסף|שפוך|ערבב)/.test(s); }, warn: 'הוסף בהדרגה ותוך כדי ערבוב, כדי שהביצים לא יתבשלו.' },
        { test: function (s) { return /(מים|נוזל)/.test(s) && /(שמן חם|לשמן החם|שמן רותח)/.test(s); }, warn: 'זהירות: מים בשמן חם ניתזים.' },
        { test: function (s) { return /(עוף|חזה|פרגית|כרעיים|chicken)/i.test(s) && /(צלה|טגן|צרוב|אפה|בשל)/.test(s); }, done: 'סיימת כשאין ורוד בפנים' }
    ];

    // ---------- splitting into small steps ----------
    var SPLIT_CONNECTORS = /\s*(?:,\s*)?(?:ואז|ולאחר מכן|לאחר מכן|אחר כך|ואחר כך|then)\s+/i;
    var WARN_START = /^(?:חשוב|שימו לב|שים לב|זהירות|אל\s|לא ל|אסור|important|careful|don'?t|do not)/i;
    var CRITICAL = /(לא\s|אל\s|אסור|זהירות|נשרף|נחתך|יתפרק|never|don'?t|do not|careful)/i;
    var TIP_START = /^(?:טיפ|הערה|אפשר גם|אפשר להחליף|tip|note)[\s:]/i;

    function splitSentences(text) {
        var out = [];
        clean(text).split(/(?<=[.!?;])\s+(?=[^\d])/).forEach(function (part) {
            part.split(SPLIT_CONNECTORS).forEach(function (p2) {
                // ", ומוסיפים ..." -> new step when a known verb follows the comma
                var re = new RegExp(',\\s*(?=ו?(?:' + VERB_KEYS.map(escRe).join('|') + ')(?:\\s|$))');
                p2.split(re).forEach(function (p3) {
                    // "...עם מלח ומבשלים את הפסטה" -> two steps, when the first part is a real action
                    var reVav = new RegExp('\\s+(?=ו(?:' + PRESENT_KEYS.map(escRe).join('|') + ')(?:\\s|$))');
                    var pieces = clean(p3).split(reVav);
                    var acc = [];
                    pieces.forEach(function (pc) {
                        if (acc.length && acc[acc.length - 1].split(' ').length < 3) acc[acc.length - 1] += ' ' + pc;
                        else acc.push(pc);
                    });
                    acc.forEach(function (pc) {
                        var c = clean(pc).replace(/^[,.;]\s*/, '');
                        // Drop the joining "ו" of a new step, but keep it on a tiny tail that gets glued back.
                        if (c.replace(/[.!?]/g, '').length >= 12) c = c.replace(/^ו(?=[א-ת]{3})/, function (v) {
                            return hasVerbStart(c.replace(/^ו/, '')) ? '' : v;
                        });
                        if (c) out.push(c);
                    });
                });
            });
        });
        // Glue tiny fragments to the step before them.
        var merged = [];
        out.forEach(function (s) {
            if (merged.length && s.replace(/[.!?]/g, '').length < 12 && !WARN_START.test(s)) {
                merged[merged.length - 1] += ' ' + s;
            } else merged.push(s);
        });
        return merged;
    }

    // ---------- main ----------
    function classify(lines) {
        var ing = [], steps = [], tips = [], title = '';
        var mode = null, sawHeader = false;
        var section = '';
        // A story or intro before the first header is not a cooking step.
        function parkIntro() {
            if (sawHeaderBefore) return;
            sawHeaderBefore = true;
            steps = steps.filter(function (st) { if (st.pre) { tips.push(st.line); return false; } return true; });
        }
        var sawHeaderBefore = false;
        lines.forEach(function (rawLine, idx) {
            var line = clean(rawLine);
            if (!line || SIGN_OFF.test(line)) return;
            var hadPict = /^\s*(?:[\u25A0-\u25FF\u2022\u2705\u2714\u2611]|\uD83D[\uDD38-\uDD39\uDC49])/.test(line); // ▪️ • ✅ ✔ 🔸 👉 used as bullets
            line = stripPict(line);
            if (!line) return;
            var bare = line.replace(BULLET, '').replace(/[*_#]/g, '').trim();
            if (!bare || SIGN_OFF.test(bare)) return;
            if (HEADER_ING.test(bare)) { mode = 'ing'; sawHeader = true; section = ''; parkIntro(); return; }
            if (HEADER_STEPS.test(bare)) { mode = 'steps'; sawHeader = true; section = ''; parkIntro(); return; }
            if (HEADER_OTHER.test(bare)) { mode = 'tips'; sawHeader = true; return; }
            var isSub = /:$/.test(bare) && bare.length <= 32 && !/\d/.test(bare);
            if (isSub) {
                section = bare.replace(/:$/, '');
                if (mode === 'ing') ing.push({ sub: section });
                return;
            }
            if (mode === 'ing') { ing.push({ line: bare, section: section }); return; }
            if (mode === 'steps') { steps.push({ line: bare, section: section }); return; }
            if (mode === 'tips') { tips.push(bare); return; }
            // No header yet: guess.
            var looksIng = bare.length <= 60 && !hasVerbStart(bare) &&
                (LEAD_QTY_RE.test(bare) && /^(?:\d|[½¼¾⅓⅔]|חצי|רבע|שליש|אחת|אחד|שתי|שני|שלוש|ארבע|חמש)/.test(bare) || (BULLET.test(line) || hadPict) && bare.split(' ').length <= 6);
            if (!title && idx < 3 && !looksIng && bare.length <= 50 && !hasVerbStart(bare) && !/[.!?]$/.test(bare)) { title = bare; return; }
            if (looksIng) ing.push({ line: bare, section: section });
            else if (bare.length > 0) steps.push({ line: bare, section: section, pre: true });
        });
        return { ing: ing, steps: steps, tips: tips, title: title, sawHeader: sawHeader };
    }

    function parseRecipe(text, givenTitle) {
        var lines = String(text || '').replace(/\r/g, '').split('\n');
        // A recipe pasted as one long paragraph: break it on numbered steps.
        if (lines.length <= 2 && String(text).length > 160) {
            lines = String(text)
                .replace(/\s*((?:מצרכים|המצרכים|מרכיבים|אופן ההכנה|אופן הכנה|דרך ההכנה|ההכנה|הכנה|הוראות|טיפים|ingredients|instructions|method|directions|preparation|tips)\s*:)/gi, '\n$1\n')
                .replace(/\s(?=[▪•●◦]\uFE0F?\s)/g, '\n')
                .replace(/\s(?=\d{1,2}[.)]\s)/g, '\n')
                .split('\n');
        }
        var c = classify(lines);
        var ingredients = c.ing.filter(function (x) { return x.line; }).map(function (x) {
            var p = parseIngredient(x.line); p.section = x.section; return p;
        });
        var groups = [];
        c.ing.forEach(function (x) { if (x.sub) groups.push(x.sub); });

        var steps = [];
        var taken = {};

        // "Mix with all the marinade ingredients": take the whole "for the marinade" group.
        function sectionKey(sec) {
            var w = clean(sec).replace(/[:.]/g, '').split(' ').pop() || '';
            return w.replace(/^(?:ל|ה|לה)(?=[א-ת]{3})/, '').toLowerCase();
        }
        function takeSections(text, list) {
            var done = {};
            ingredients.forEach(function (ing, i) {
                if (taken[i] || !ing.section) return;
                var k = sectionKey(ing.section);
                if (!k || k.length < 3) return;
                // Only when the step says "all" of it: "כל מרכיבי המרינדה", "all the marinade ingredients".
                if (done[k] === undefined) done[k] = HEB.test(k)
                    ? new RegExp('(?:^|\\s)[וב]?כל\\s+(?:\\S+\\s+){0,2}[הלו]{0,2}' + escRe(k)).test(text)
                    : new RegExp('\\ball\\s+(?:the\\s+)?(?:\\w+\\s+)?' + escRe(k), 'i').test(text);
                if (done[k]) { taken[i] = true; list.push(clean((ing.amount ? ing.amount + ' ' : '') + ing.short)); }
            });
        }

        function takeFor(text) {
            var list = [];
            takeSections(text, list);
            if (!HEB.test(text)) return takeForEn(text, list);
            ingredients.forEach(function (ing, i) {
                if (taken[i]) return;
                if (mentions(text, ing, ingredients)) {
                    taken[i] = true;
                    list.push(clean((ing.amount ? ing.amount + ' ' : '') + ing.short));
                }
            });
            return list;
        }

        // English: whole names first ("pasta water"), then single words ("pasta"),
        // and each match is blanked out so one word never feeds two ingredients.
        function takeForEn(text, list) {
            var t = ' ' + text + ' ';
            var order = ingredients.map(function (ing, i) { return i; }).filter(function (i) { return ingredients[i].en && !taken[i]; });
            order.sort(function (a, b) { return ingredients[b].words.length - ingredients[a].words.length; });
            var hit = {};
            function mark(i, re) { hit[i] = true; taken[i] = true; t = t.replace(re, ' ~ '); }
            order.forEach(function (i) {
                var ing = ingredients[i];
                if (ing.words.length > 1 && enRe(ing.phrase).test(t)) mark(i, new RegExp(enRe(ing.phrase).source, 'ig'));
            });
            order.forEach(function (i) {
                if (hit[i]) return;
                var ing = ingredients[i];
                var k = enKeys(ing).slice(1).filter(function (x) { return x && enRe(x).test(t); })[0];
                if (k) mark(i, new RegExp(enRe(k).source, 'ig'));
            });
            ingredients.forEach(function (ing, i) {
                if (hit[i]) list.push(clean((ing.amount ? ing.amount + ' ' : '') + ing.short));
            });
            return list;
        }

        // 1) Prep first: things the ingredient list wants chopped / sliced / grated.
        var allStepText = c.steps.map(function (s) { return s.line; }).join(' ');
        ingredients.forEach(function (ing, i) {
            if (!ing.prep || !ing.key1) return;
            var already = ing.prep.stems.some(function (st) {
                return new RegExp(escRe(st), 'i').test(allStepText) && mentions(allStepText, ing, ingredients);
            });
            if (already) return;
            if (ing.en) {
                taken[i] = true;
                steps.push({
                    section: 'Prep',
                    take: [clean((ing.amount ? ing.amount + ' ' : '') + ing.short)],
                    text: clean(ing.prep.imp + ' the ' + ing.short + (ing.prep.how ? ' ' + ing.prep.how : '')),
                    done: "You're done when it's all cut and set aside",
                    warn: '', tip: ing.tip || '', timer: null, kind: 'prep'
                });
                return;
            }
            var how = clean(ing.name.slice(ing.short.length).replace(ing.prep.word, ''));
            var obj = /^ה/.test(ing.short) || !HEB.test(ing.short) || ing.short.indexOf(' ') !== -1 ? ing.short : 'ה' + ing.short;
            taken[i] = true;
            steps.push({
                section: 'הכנות מראש',
                take: [clean((ing.amount ? ing.amount + ' ' : '') + ing.short)],
                text: clean(ing.prep.imp + ' את ' + obj + (how ? ' ' + how : '')),
                done: 'סיימת כשהכל חתוך ומחכה בצד',
                warn: '', tip: ing.tip || '', timer: null, kind: 'prep'
            });
        });

        // 2) The cooking steps, cut small.
        c.steps.forEach(function (s) {
            var line = s.line;
            var tips = [];
            var warnsIn = [];
            line = line.replace(/\(([^)]*)\)/g, function (_, inner) {
                (/^(?:לא|אל|אסור|זהירות)/.test(clean(inner)) ? warnsIn : tips).push(clean(inner)); return ' ';
            });
            splitSentences(line).forEach(function (sentence) {
                var prev = steps[steps.length - 1];
                if (WARN_START.test(sentence) && prev) {
                    if (CRITICAL.test(sentence)) prev.warn = clean((prev.warn ? prev.warn + ' ' : '') + sentence);
                    else prev.tip = clean((prev.tip ? prev.tip + ' ' : '') + sentence);
                    return;
                }
                if (TIP_START.test(sentence) && prev) { prev.tip = clean((prev.tip ? prev.tip + ' ' : '') + sentence.replace(TIP_START, '')); return; }
                var txt = toImperative(sentence.replace(/[.]+$/, ''));
                var d = findDone(txt);
                var done = '';
                if (d) { done = d.done; txt = d.text; }
                if (!done) {
                    DEFAULT_DONE.some(function (r) { if (r.re.test(txt)) { done = r.done; return true; } return false; });
                }
                var warn = warnsIn.join(' ');
                warnsIn = [];
                WARNINGS.forEach(function (w) {
                    if (!w.test(txt)) return;
                    if (w.warn && !warn) warn = w.warn;
                    if (w.done && !done) done = w.done;
                });
                steps.push({
                    section: s.section || '',
                    take: takeFor(txt),
                    text: txt,
                    done: done,
                    warn: warn,
                    tip: tips.join(' '),
                    timer: findTimer(sentence),
                    kind: 'cook'
                });
                tips = [];
            });
        });

        // "Salt and pepper to taste" belongs to the last step that seasons, not the pot of pasta water.
        ingredients.forEach(function (ing, i) {
            if (!taken[i] || !/לפי הטעם|to taste/i.test(ing.raw)) return;
            var item = clean((ing.amount ? ing.amount + ' ' : '') + ing.short);
            var from = -1, to = -1;
            steps.forEach(function (st, k) {
                if (st.take.indexOf(item) !== -1) from = k;
                if (st.kind === 'cook' && mentions(st.text, ing, ingredients)) to = k;
            });
            if (from !== -1 && to > from) {
                steps[from].take.splice(steps[from].take.indexOf(item), 1);
                steps[to].take.push(item);
            }
        });

        // 3) Anything never used gets picked up at the first cooking step, so nothing is forgotten.
        var leftover = [];
        ingredients.forEach(function (ing, i) {
            if (!taken[i] && !/לפי הטעם|לקישוט|להגשה|optional|לא חובה|to taste|for garnish|for serving/i.test(ing.raw)) leftover.push(ing);
        });

        var tipsOut = c.tips.slice();
        return {
            title: clean(givenTitle) || c.title || 'המתכון שלי',
            ingredients: ingredients.map(function (i) { return { raw: i.raw, amount: i.amount, name: i.short, section: i.section }; }),
            groups: groups,
            steps: steps.filter(function (s) { return s.text; }),
            unused: leftover.map(function (i) { return clean((i.amount ? i.amount + ' ' : '') + i.short); }),
            tips: tipsOut
        };
    }

    function formatTime(sec) {
        sec = Math.max(0, Math.round(sec));
        var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
        var mm = String(m).padStart(2, '0'), ss = String(s).padStart(2, '0');
        return h ? h + ':' + mm + ':' + ss : m + ':' + ss;
    }

    var api = { parseRecipe: parseRecipe, parseIngredient: parseIngredient, toImperative: toImperative, findTimer: findTimer, formatTime: formatTime, splitSentences: splitSentences };
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
    else root.CookEngine = api;
})(typeof window !== 'undefined' ? window : this);
