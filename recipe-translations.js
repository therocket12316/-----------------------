/**
 * Oriya's Table - built-in recipe translations.
 *
 * recipeTranslations[id][lang] holds a full translation of a recipe:
 * { title, description, prepTime, cookTime, difficulty, ingredients[], instructions[] }
 * English recipes carry a Hebrew ("he") translation, Hebrew recipes an English ("en") one.
 * The site shows each recipe in the visitor's language when a translation exists,
 * and the Translate button switches between the original and the translation instantly
 * (no outside translation service needed).
 */
const recipeTranslations = {
    1: { he: {
        title: 'פסטה בצל צרפתית',
        description: 'פסטה עשירה וקרמית בהשראת מרק בצל צרפתי קלאסי, עם בצל מקורמל, גבינת גרוייר, פרמזן ורוטב קטיפתי.',
        prepTime: '20 דק׳', cookTime: '40 דק׳', difficulty: 'בינוני',
        ingredients: [
            '500 גרם ספגטי',
            '3 בצלים לבנים, פרוסים דק',
            '6 שיני שום, קצוצות',
            '1/3 כוס קמח',
            '2 כפות ברנדי או יין לבן',
            '1/2 כוס ציר עוף',
            '1 כף קרם בלסמי',
            '1/2 כוס שמנת מתוקה',
            'גבינת פרמזן, לפי הטעם',
            'גבינת גרוייר, לפי הטעם',
            '5 כפות חמאה',
            'פלפל שחור, לפי הטעם',
            'בצל ירוק, לקישוט',
            'פירורי לחם, לקישוט'
        ],
        instructions: [
            'מחממים מחבת גדולה על אש בינונית ומטגנים את הבצל הפרוס עד שהוא מקורמל עמוק וזהוב.',
            'מוסיפים את השום הקצוץ ומבשלים דקה עד שמתפתח ריח.',
            'מוסיפים את הקמח ומבשלים 1–2 דקות תוך ערבוב ליצירת רו.',
            'מוסיפים את הברנדי או היין ומגרדים את המשקעים מתחתית המחבת.',
            'מוסיפים בהדרגה את ציר העוף תוך טריפה עד שהרוטב חלק.',
            'מוסיפים את הקרם בלסמי, השמנת, הפרמזן והגרוייר ומערבבים עד שהגבינות נמסות ומתאחדות.',
            'מתבלים בפלפל שחור לפי הטעם.',
            'מבשלים את הספגטי לפי הוראות היצרן עד אל דנטה. שומרים מעט ממי הבישול לפני הסינון.',
            'מוסיפים את הספגטי לרוטב יחד עם מעט ממי הבישול והחמאה, ומערבבים עד שהפסטה קרמית ומצופה היטב.',
            'מגישים מיד ומקשטים בבצל ירוק ופירורי לחם.'
        ]
    } },
    2: { he: {
        title: 'סלמון בזיגוג טריאקי',
        description: 'נתח סלמון רך מצופה בזיגוג טריאקי מתוק-מלוח, מקורמל ומלא טעם.',
        prepTime: '10 דק׳', cookTime: '15 דק׳', difficulty: 'קל',
        ingredients: [
            '4 נתחי סלמון',
            '1/3 כוס רוטב סויה',
            '2 כפות דבש',
            '2 כפות סוכר חום',
            '2 כפות מירין או חומץ אורז',
            '2 שיני שום, קצוצות',
            '1 כפית ג׳ינג׳ר טרי, מגורד',
            '1 כף שמן שומשום',
            '1 כף קורנפלור מעורבבת עם 2 כפות מים',
            '1 כף שומשום, לקישוט',
            '2 בצלים ירוקים, פרוסים, לקישוט'
        ],
        instructions: [
            'מייבשים את נתחי הסלמון ומתבלים קלות בפלפל שחור.',
            'בקערה מערבבים רוטב סויה, דבש, סוכר חום, מירין, שום, ג׳ינג׳ר ושמן שומשום ליצירת רוטב הטריאקי.',
            'מניחים את הסלמון ברוטב ומשרים 15–30 דקות, אם רוצים.',
            'מחממים מחבת על אש בינונית-גבוהה וצורבים את הסלמון 3–4 דקות מכל צד עד שהוא מזהיב.',
            'שופכים את שארית רוטב הטריאקי למחבת ומבשלים עד שהוא מצטמצם מעט.',
            'מוסיפים את תערובת הקורנפלור ומערבבים עד שהזיגוג סמיך ומבריק.',
            'מצפים את הסלמון בזיגוג ומבשלים עד שהוא רך ומתפרק בקלות.',
            'מקשטים בשומשום ובבצל ירוק פרוס לפני ההגשה.'
        ]
    } },
    3: { he: {
        title: 'ריזוטו פטריות קרמי',
        description: 'ריזוטו איטלקי עשיר וקרמי עם תערובת פטריות, יין לבן, פרמזן וחמאה — מנה מפנקת ומנחמת.',
        prepTime: '10 דק׳', cookTime: '35 דק׳', difficulty: 'בינוני',
        ingredients: [
            '500 מ״ל שמנת לבישול',
            '1/2 כוס יין לבן',
            '1/2 כוס גבינת גרנה פדנו או פרמזן, מגורדת',
            '2 חבילות פטריות, פרוסות דק (רצוי שילוב של שמפיניון ופורטובלו)',
            '500 גרם אורז לריזוטו',
            '1 ליטר ציר ירקות חם, או מים עם כפית גדושה אבקת מרק עוף פרווה',
            '100 גרם חמאה קרה, חתוכה לקוביות',
            '4 שיני שום, כתושות',
            '1/8 כפית אגוז מוסקט',
            'פלפל שחור, לפי הטעם',
            'מלח, לפי הטעם',
            'שמן זית לבישול'
        ],
        instructions: [
            'מחממים סיר גדול על אש גבוהה עם מעט שמן זית עד שהשמן מעלה אדים קלים.',
            'מוסיפים את הפטריות ומטגנים עד שהן מצטמקות מעט, כ-2 דקות.',
            'מוסיפים את השום והתבלינים ומערבבים היטב.',
            'מוסיפים את היין הלבן ומבשלים עד שהפטריות מתרככות והיין מתאדה, כ-30–60 שניות.',
            'מוסיפים את האורז ומערבבים ללא הפסקה כ-2 דקות כדי לקלות קלות את הגרגרים.',
            'מוסיפים ציר חם עד שהוא מכסה את האורז, מערבבים, מכסים ומנמיכים לאש בינונית.',
            'ממשיכים להוסיף ציר בהדרגה בכל פעם שהנוזל נספג, תוך ערבוב מדי פעם, עד שהאורז מבושל וקרמי.',
            'כשהציר נגמר מוסיפים את הפרמזן, מתקנים תיבול ומוסיפים את השמנת.',
            'מערבבים היטב עד שהריזוטו עשיר, חלק וקרמי.',
            'מורידים מהאש, מוסיפים את החמאה הקרה ועוד פרמזן ומערבבים עד שהחמאה נמסה לגמרי.'
        ]
    } },
    4: { he: {
        title: 'לחמניות פוקאצ׳ה נשלפות בחמאת שום וגבינה',
        description: 'לחמניות פוקאצ׳ה רכות ואווריריות עם חמאת שום, מוצרלה נמסה ופרמזן, אפויות עד הזהבה ומושלמות לשליפה.',
        prepTime: '3 שעות', cookTime: '30 דק׳', difficulty: 'בינוני',
        ingredients: [
            'מנה אחת בצק פוקאצ׳ה',
            '115 גרם חמאת שום, מגורדת וקפואה',
            '125 גרם גבינת מוצרלה דלת לחות, מגורדת',
            '40 גרם פרמזן, מגורד דק',
            '6 כפות חמאה מלוחה',
            '5–6 שיני שום, קצוצות דק',
            '1 כפית גרגירי שום מיובש',
            '1.5 כפות פטרוזיליה טרייה, קצוצה דק',
            '2 כפות פרמזן, בצד לקישוט'
        ],
        instructions: [
            'מכינים מנה של בצק פוקאצ׳ה באותו היום.',
            'במהלך המתיחות והקיפולים מפזרים מחצית מחמאת השום הקפואה על הבצק ומקפלים פנימה.',
            'ממתינים 15 דקות וחוזרים על הפעולה עם שארית חמאת השום, תוך שמירתה קפואה בין הקיפולים.',
            'מניחים לבצק לנוח בטמפרטורת החדר שעה עד שעה וחצי.',
            'ממיסים במחבת קטנה על אש בינונית את החמאה המלוחה, השום הקצוץ וגרגירי השום.',
            'מבשלים 1–2 דקות ומערבבים פנימה את הפטרוזיליה הקצוצה ליצירת רוטב חמאת שום.',
            'מורחים מעט מרוטב חמאת השום על תבנית בגודל 23x33 ס״מ.',
            'מניחים את הבצק על המשטח המשומן ומותחים בעדינות למלבן אחיד באצבעות משומנות בחמאה.',
            'חותכים את הבצק ל-15 חלקים שווים — 3 שורות על 5 טורים.',
            'מצפים כל חלק ברוטב חמאת השום ומסדרים במבנה של 3x5 בתבנית מרופדת בנייר אפייה.',
            'מכסים ומניחים לבצק לתפוח בטמפרטורת החדר שעה עד שעה וחצי.',
            'מפזרים מחצית מהמוצרלה והפרמזן מעל הבצק ולוחצים בעדינות גומות על פני השטח.',
            'אופים בשלב התחתון של התנור ב-220°C במשך 12 דקות.',
            'מוציאים מהתנור ומוסיפים את שארית הגבינה, תוך שמירת מעט פרמזן לקישוט.',
            'אופים עוד 8–10 דקות עד הזהבה ואפייה מלאה.',
            'מברישים בשארית רוטב חמאת השום ומפזרים את הפרמזן ששמרנו.',
            'שולפים ללחמניות נפרדות ומגישים חם.'
        ]
    } },
    5: { he: {
        title: 'מרק ירקות כתום עשיר וקרמי',
        description: 'מרק כתום קטיפתי ומנחם מבטטות, דלעת, גזר וכרישה, טחון עם שמנת למרקם עשיר וחלק.',
        prepTime: '15 דק׳', cookTime: 'שעה וחצי', difficulty: 'קל',
        ingredients: [
            '2 כרישות, קצוצות גס',
            '6 שיני שום, קצוצות גס',
            '2 בטטות גדולות, בקוביות',
            '2 חתיכות דלעת, בקוביות',
            '2 תפוחי אדמה גדולים, בקוביות',
            '4 גזרים גדולים, קצוצים גס',
            '4 כפות שמן זית',
            '4 כפות חמאה (אופציונלי, אפשר לוותר לגרסה טבעונית/פרווה)',
            'מים, כמעט עד כיסוי הירקות',
            'מלח, לפי הטעם',
            '1 כפית פלפל לבן',
            '1 כפית אגוז מוסקט',
            '2 ענפי טימין טרי, העלים בלבד',
            '500 מ״ל שמנת לבישול או שמנת מתוקה'
        ],
        instructions: [
            'שוטפים, מקלפים וחותכים את כל הירקות מראש.',
            'בסיר גדול מחממים בעדינות את שמן הזית והחמאה. מוסיפים את הכרישה והשום ומטגנים עד שהכרישה מעט שקופה, בלי להשחים.',
            'מוסיפים את שאר הירקות ומתבלים במלח, פלפל לבן, טימין ואגוז מוסקט.',
            'מוסיפים מים כמעט עד כיסוי הירקות. מביאים לרתיחה עדינה, מכסים ומבשלים כשעה או עד שכל הירקות רכים מאוד.',
            'מוסיפים את השמנת וטוחנים בבלנדר מוט עד שהמרק חלק וקרמי לגמרי.',
            'מגישים עם קרוטונים או שקדי מרק, ואפשר לקשט בפלפל שחור, עירית קצוצה וזילוף שמנת.'
        ]
    } },
    6: { he: {
        title: 'סלמון פריך ועסיסי',
        description: 'שניצל סלמון עסיסי ורך בציפוי זהוב ופריך, עם מרינדת טריאקי-חרדל מלאת טעם וקראנץ׳ מתובל.',
        prepTime: '5 דק׳', cookTime: '15 דק׳', difficulty: 'קל',
        ingredients: [
            '1 ביצה',
            '1/2 כוס רוטב טריאקי',
            '1 כפית חרדל דיז׳ון',
            '1 כפית חרדל גרגירים',
            '1 כף מיונז',
            '1/2 כוס פירורי לחם זהובים',
            '1/2 כוס פירורי לחם לבנים',
            '2 כפות קורנפלור',
            '1 כפית אבקת אפייה',
            '1/2 כפית פפריקה',
            'קורט מלח',
            'קורט פלפל שחור',
            '1/2 כפית תיבול שום',
            '1 כף שומשום',
            '4 פרוסות פילה סלמון'
        ],
        instructions: [
            'בקערה טורפים את הביצה ומוסיפים בהדרגה את שאר מרכיבי הציפוי הרטוב תוך ערבוב עד שהתערובת חלקה ואחידה.',
            'בקערה נפרדת מערבבים את כל מרכיבי הציפוי היבש.',
            'טובלים כל פרוסת סלמון בציפוי הרטוב ואז מצפים היטב בתערובת הפירורים.',
            'מניחים את הסלמון המצופה בסיר האוויר ומרססים קלות שמן משני הצדדים כדי שהציפוי ייצמד ויהיה פריך.',
            'מטגנים בסיר האוויר 12–15 דקות והופכים לקראת הסוף, עד שהסלמון זהוב ומבושל.'
        ]
    } },
    7: { he: {
        title: 'פסטה דיטליני בשמנת עגבניות שרי ובוראטה',
        description: 'מנת פסטה יפהפייה לערב דייט מיוחד.',
        prepTime: '45 דק׳', cookTime: '20 דק׳', difficulty: 'קל',
        ingredients: [
            '450 גרם פסטה דיטליני',
            'קופסת עגבניות שרי (חצויות)',
            '4 שיני שום (קצוצות)',
            '1/4 כוס שמן זית (ועוד מעט להגשה)',
            '1/2 כוס יין לבן',
            '1/2 כוס רוטב עגבניות',
            '1 כוס שמנת מתוקה',
            '1/2 כוס פרמזן (מגורד, ועוד להגשה)',
            'מלח ופלפל שחור (לפי הטעם)',
            'כדור גבינת בוראטה (להגשה)',
            'קורט אגוז מוסקט'
        ],
        instructions: [
            'מבשלים את הפסטה בסיר מים מומלחים לפי הוראות היצרן עד אל דנטה. שומרים כוס ממי הבישול, מסננים ומניחים בצד.',
            'מחממים שמן זית במחבת גדולה על אש בינונית ומטגנים את השום דקה עד שמתפתח ריח.',
            'מוסיפים את עגבניות השרי ומבשלים 5–7 דקות עד שהן מתרככות ומתחילות להתפקע.',
            'מוסיפים את היין הלבן ומבשלים 2–3 דקות עד שהנוזל מצטמצם בערך בחצי.',
            'מוסיפים את רוטב העגבניות ומבשלים 2 דקות תוך ערבוב.',
            'מוסיפים את השמנת, מערבבים עד שהרוטב חלק ומביאים לבעבוע עדין.',
            'מוסיפים מעט ממי הבישול של הפסטה עד שהרוטב מגיע למרקם הרצוי.',
            'מתבלים במלח, פלפל ואגוז מוסקט לפי הטעם.',
            'מוסיפים את הפרמזן ואת הפסטה ומבשלים 2 דקות תוך ערבוב.',
            'מגישים עם בוראטה מעל, זילוף שמן זית, עוד פרמזן ועשבי תיבול טריים.'
        ]
    } },
    8: { he: {
        title: 'פסטה בטטה קרמית עם פרמזן',
        description: 'פסטה עשירה ומפנקת עם בטטה צלויה, שמנת משיית ונגיעה של אגוז מוסקט.',
        prepTime: '45 דק׳', cookTime: '20 דק׳', difficulty: 'בינוני',
        ingredients: [
            '1 בטטה קטנה (חתוכה לקוביות)',
            '2 כפות סילאן',
            '2 שיני שום (שלמות)',
            '2 בצלי שאלוט (פרוסים)',
            '250 מ״ל שמנת לבישול',
            'חבילת פסטה (רצוי פרפלה)',
            '1/2 כוס יין לבן',
            'קורט אגוז מוסקט',
            'מלח',
            'פלפל שחור (לפי הטעם)',
            'פרמזן (לפי הטעם, רצוי בנדיבות)'
        ],
        instructions: [
            'מבשלים את קוביות הבטטה במים חמים 5 דקות מרגע הרתיחה.',
            'מסננים את הבטטה ומצננים במקפיא 10 דקות.',
            'מחממים תנור ל-150°C.',
            'מערבבים בקערה את קוביות הבטטה עם הסילאן ומעט פרמזן.',
            'פורסים את הבטטה על תבנית מרופדת בנייר אפייה וצולים עד שהיא משחימה קלות.',
            'מבשלים את הפסטה עד אל דנטה, דקה פחות מהוראות היצרן, ושומרים כוס ממי הבישול.',
            'במחבת מטגנים את השאלוט והשום דקה, מוסיפים את היין ומביאים לרתיחה.',
            'מוסיפים את הבטטה הצלויה ומערבבים יחד.',
            'מתבלים במעט אגוז מוסקט, מלח ופלפל.',
            'מוסיפים את השמנת, מביאים לרתיחה ומוסיפים את מי הבישול ששמרנו.',
            'מבשלים כמה דקות עד שהרוטב מתחיל להסמיך.',
            'מוסיפים פרמזן בהדרגה תוך ערבוב עד שהרוטב קרמי.',
            'מוסיפים את הפסטה למחבת ומערבבים עד שהיא מצופה ברוטב.',
            'מגישים חם, ואפשר עם עוד פרמזן.'
        ]
    } },
    9: { he: {
        title: 'צלי בקר בבישול איטי עם ירקות שורש ויין אדום',
        description: 'בשר בקר רך בבישול איטי עם ירקות שורש מתקתקים ורוטב יין אדום עשיר.',
        prepTime: '15 דק׳', cookTime: '4 שעות ורבע', difficulty: 'בינוני',
        ingredients: [
            '1 שורש פטרוזיליה (חתוך לחתיכות קטנות)',
            '300 גרם ארטישוק ירושלמי (חתוך לחתיכות קטנות)',
            '2 גזרים (חתוכים לחתיכות קטנות)',
            '1 בצל (חתוך לחתיכות קטנות)',
            '3 כפות שמן זית',
            '1 ק״ג אסאדו (עם עצם, או נתח דומה)',
            '1 כף פלפל שחור (גרוס טרי, לפי הטעם)',
            '1 כפית מלח גס (בזהירות)',
            '1 כוס יין אדום יבש'
        ],
        instructions: [
            'חותכים את שורש הפטרוזיליה, הארטישוק הירושלמי, הגזרים והבצל לחתיכות קטנות.',
            'מזלפים שמן זית בתחתית תבנית ופורסים מעליו את הירקות החתוכים.',
            'מתבלים את הבשר בנדיבות בפלפל שחור ומעט מלח גס מכל הצדדים.',
            'מניחים את הבשר במרכז התבנית מעל הירקות.',
            'שופכים את היין האדום מסביב לבשר בתבנית.',
            'מכסים היטב בנייר אפייה ואז אוטמים היטב בשכבה כפולה של נייר כסף.',
            'אופים בתנור שחומם מראש ל-180°C במשך 4 שעות, עד שהבשר רך מאוד.'
        ]
    } },
    10: { he: {
        title: 'סלט מלפפונים',
        description: 'סלט מלפפונים פריך עם שום, שמיר, שומשום ורוטב סויה קליל.',
        prepTime: '10 דק׳', cookTime: '0 דק׳', difficulty: 'קל',
        ingredients: [
            '2 מלפפונים גדולים',
            'חופן שמיר טרי',
            '1 שן שום (כתושה)',
            '1.5 כפות רוטב סויה',
            '1 כפית גדושה שומשום',
            'קורט מלח'
        ],
        instructions: [
            'פורסים את המלפפונים לפרוסות אלכסוניות ארוכות ודקות מאוד.',
            'מכניסים לקופסה עם מכסה את המלפפונים, השמיר, השום, רוטב הסויה, השומשום והמלח.',
            'מערבבים היטב ומניחים לסלט לנוח 5 דקות לפני ההגשה.'
        ]
    } },
    11: { he: {
        title: 'פאד תאי מסורתי',
        description: 'מנת נודלס מוקפצת קלאסית עם עוף רך, ירקות ורוטב עשיר ומלא טעם.',
        prepTime: '15 דק׳', cookTime: '15 דק׳', difficulty: 'בינוני',
        ingredients: [
            '500 גרם חזה עוף',
            '2 כפות שמן זית',
            '2 כפות רוטב סויה',
            '4 כפות קורנפלור',
            '3 כפות חמאת בוטנים',
            '10 כפות רוטב סויה',
            '3 כפות חומץ אורז',
            '4 כפות סוכר חום',
            '14 כפות מים',
            '4 כפיות רוטב צ׳ילי',
            '2 גזרים (חתוכים לרצועות דקות)',
            '4 כוסות כרוב מגורד',
            '2 פלפלים אדומים (חתוכים לרצועות דקות)',
            '2 בצלים ירוקים',
            '2 כוסות נבטים',
            '2 שיני שום',
            '2 ביצים',
            '500 גרם נודלס (מבושלים מראש)',
            '2 פלפלי צ׳ילי (אופציונלי)'
        ],
        instructions: [
            'משרים את העוף בשמן זית, רוטב סויה, קורנפלור ומעט סודה לשתייה אם משתמשים, ומקררים 20 דקות.',
            'מערבבים את כל מרכיבי הרוטב בקערה נפרדת.',
            'מטגנים את העוף עד שהוא משחים קלות, מזיזים לצד המחבת ומוסיפים את הביצים הטרופות.',
            'מוסיפים את הירקות ומקפיצים כ-2 דקות.',
            'שופכים את הרוטב ומערבבים היטב.',
            'מוסיפים את הנודלס ומערבבים עד שהם מצופים באופן אחיד.',
            'מסיימים בבצל ירוק ומגישים, ואפשר עם תוספות נוספות.'
        ]
    } },
    12: { he: {
        title: 'תבשיל בקר ביין אדום, פטריות וערמונים',
        description: 'תבשיל בקר בבישול איטי עם יין אדום עשיר, פטריות, ערמונים וירקות רכים.',
        prepTime: '20 דק׳', cookTime: '6 שעות', difficulty: 'בינוני',
        ingredients: [
            '2 ק״ג צלי כתף בקר',
            '1 שורש פטרוזיליה',
            '1 שורש סלרי',
            '1 בצל לבן',
            '2 כפות רסק עגבניות',
            '240 גרם מחית עגבניות מרוכזת',
            '2 כפות סילאן',
            '1 כפית כורכום',
            '1 כוס יין אדום',
            '2 ליטר מים',
            '2 עלי דפנה',
            '2 מגשי פטריות',
            '200 גרם ערמונים קלויים',
            '2 בצלים סגולים',
            '2 תפוחי אדמה',
            '2 כוסות קורנפלור',
            '5 שיני שום',
            '1.5 כוסות יין אדום',
            '1 כפית מלח',
            '1 כפית פלפל שחור'
        ],
        instructions: [
            'צורבים את הבשר במחבת חמה עם מעט שמן עד שהוא משחים עמוק מכל הצדדים.',
            'מוסיפים את הסילאן, רסק העגבניות, מחית העגבניות, עלי הדפנה והכורכום.',
            'מוסיפים את שורש הפטרוזיליה, שורש הסלרי והבצל השלם, ושופכים את המים והיין האדום.',
            'מביאים לרתיחה, מנמיכים את האש ומבשלים 3–4 שעות עד שהבשר רך מאוד.',
            'מצננים את הבשר, פורסים ושומרים את הציר להמשך.',
            'מחממים שוב את הציר, מסמיכים בקורנפלור ומוסיפים את הפטריות, תפוחי האדמה, הערמונים, הבצלים, השום, המלח והפלפל.',
            'מסדרים את פרוסות הבשר מעל הירקות, שופכים מעל את הציר ומבשלים עד שהרוטב מסמיך.'
        ]
    } },
    13: { he: {
        title: 'פסטה בסיר אחד ברוטב עגבניות ונקניקיות',
        description: 'פסטה ביתית בסיר אחד עם נקניקיות, רוטב עגבניות והמון טעם.',
        prepTime: '10 דק׳', cookTime: '20 דק׳', difficulty: 'קל',
        ingredients: [
            '500 גרם פסטה',
            '3 כפות שמן זית',
            '1 בצל לבן (קצוץ)',
            '4 שיני שום (כתושות)',
            '1 כפית גדושה אבקת מרק עוף',
            '2 כפות פפריקה מתוקה',
            '1 כפית מלח',
            '1/2 כפית פלפל שחור',
            '1 כף סוכר',
            '250 גרם רוטב עגבניות מרוכז מאוד',
            '2 כפות רוטב פסטה',
            'חבילת נקניקיות (פרוסות)',
            '1 ליטר מים רותחים'
        ],
        instructions: [
            'מחממים שמן זית בסיר עמוק עד שהוא חם מאוד.',
            'מוסיפים את הבצל והשום ומבשלים בעדינות דקה.',
            'מוסיפים את הנקניקיות הפרוסות ומבשלים עד שהן מתחילות להשחים.',
            'מוסיפים את הפפריקה, המלח, הפלפל, אבקת המרק והסוכר ומערבבים.',
            'מוסיפים את רטבי העגבניות ומערבבים יחד.',
            'מפזרים את הפסטה היבשה מעל התערובת ושופכים מים רותחים עד כיסוי מלא ועוד סנטימטר.',
            'מבשלים תוך ערבוב כל 2 דקות עד שהפסטה רכה והרוטב קרמי.'
        ]
    } },
    14: { he: {
        title: 'בולונז איטלקי קלאסי',
        description: 'קלאסיקה עשירה ומנחמת עם בשר בקר בבישול איטי, ירקות ורוטב עגבניות.',
        prepTime: '20 דק׳', cookTime: 'שעה ו-50 דק׳', difficulty: 'בינוני',
        ingredients: [
            '1 גזר בינוני (קצוץ דק)',
            '1 בצל בינוני (קצוץ דק)',
            '1 גבעול סלרי (קצוץ דק)',
            '3 שיני שום (כתושות)',
            '1/2 כוס יין אדום או רוזה',
            '400 גרם עגבניות מרוסקות',
            '3 כפות רסק עגבניות',
            '3 כפות רוטב פסטה',
            '500 גרם בשר בקר טחון',
            '1/2 כוס מי בישול של פסטה',
            'מלח (לפי הטעם)',
            'פלפל שחור (לפי הטעם)'
        ],
        instructions: [
            'משחימים את הבשר הטחון בסיר עד שהוא מקבל צבע חום עמוק.',
            'מוסיפים את הבצל, הגזר, הסלרי והשום הקצוצים ומבשלים 2 דקות תוך ערבוב.',
            'שופכים את היין ומגרדים את המשקעים מתחתית הסיר.',
            'מוסיפים את רסק העגבניות, רוטב הפסטה, העגבניות המרוסקות ומי הבישול של הפסטה.',
            'מבשלים על אש נמוכה שעה וחצי תוך ערבוב כל 5 דקות, עד שהרוטב סמיך ועשיר.'
        ]
    } },
    15: { he: {
        title: 'פרגיות על האש',
        description: 'פרגיות עסיסיות על האש במרינדה מתוקה-מלוחה עם רוטב סצ׳ואן, רוטב שזיפים, טריאקי ותבלינים — מושלמות לארוחת מנגל.',
        prepTime: 'שעה ורבע', cookTime: '25 דק׳', difficulty: 'קל',
        ingredients: [
            '1 ק״ג פרגיות (ללא עצם וללא עור)',
            '2 כפות רוטב סצ׳ואן',
            '2 כפות רוטב שזיפים',
            '1 כפית פלפל שחור',
            '1 כפית מלח גס',
            '1 כפית פפריקה',
            '1 כף תיבול לפרגיות',
            '1 בצל גדול, חתוך לפלחים',
            '2 כפות קטשופ',
            '2 כפות רוטב טריאקי'
        ],
        instructions: [
            'מערבבים בקערה גדולה את כל מרכיבי המרינדה.',
            'מוסיפים את הפרגיות למרינדה ומערבבים היטב עד שהן מצופות לגמרי.',
            'מכסים ומקררים לפחות 1–2 שעות כדי שהטעמים ייספגו.',
            'מוציאים את הפרגיות מהמקרר ומניחים על גריל חם.',
            'צולים על אש בינונית עד שהפרגיות מבושלות לגמרי וחרוכות יפה.',
            'לתוצאה עסיסית במיוחד, צולים לאט על אש נמוכה יותר או מגביהים את הרשת כדי לאפשר בישול ארוך.',
            'מגישים חם עם התוספות האהובות עליכם.'
        ]
    } },
    16: { en: {
        title: 'Pickled Vegetable Salad',
        description: 'The longer it sits, the tastier it gets (up to about two or three days).',
        ingredients: [
            'Ingredients:',
            'Kohlrabi',
            'Cauliflower',
            'Bell pepper (a few colors look great)',
            'Celery',
            'Cucumber',
            'Carrot',
            'White cabbage',
            'Seasoning:',
            'Citric acid (lemon salt)',
            'Vinegar',
            'Lemon juice'
        ],
        instructions: [
            'Chop everything fairly coarsely, add the seasoning, mix well and taste.',
            'The seasoning will still be mild, but you will be able to tell if something is missing.',
            'After adding a little of each until it tastes good, put it in a closed container or bowl and refrigerate for at least 3 hours.',
            'The longer it sits, the tastier it gets (up to about two or three days).',
            'You can also add 5–6 thin lemon slices with the peel for flavor.'
        ]
    } },
    17: { en: {
        title: 'The 3-Flavor Burger (Bitter, Salty, Sweet)',
        description: 'I invented this today, just go with it.',
        ingredients: [
            'Plum sauce',
            '3 thin mango slices (right? it looks like cheddar)',
            'Angus patty, of course',
            'Caramelized, seasoned onion',
            'Fresh parsley',
            'Sunny-side-up egg (runny inside, of course)',
            'Sriracha'
        ],
        instructions: [
            'Order of layers, from bottom to top:',
            'Plum sauce',
            '3 thin mango slices',
            'Angus patty',
            'Caramelized, seasoned onion',
            'Fresh parsley',
            'Sunny-side-up egg',
            'And of course, sriracha spread on top'
        ]
    } },
    18: { en: {
        title: 'Rosé Pasta with Caramelized Onions',
        description: 'Creamy rosé pasta with slow-caramelized onions, balsamic glaze and Parmesan.',
        ingredients: [
            '500g pasta',
            '1 cup white wine',
            '4 white onions',
            '2 tbsp reduced balsamic glaze (a bit pricey, but worth it!)',
            '5–6 garlic cloves (preferably thinly sliced)',
            'A pinch of nutmeg',
            '200ml tomato puree',
            '500ml cooking cream',
            '1 cup vegetable stock (you can just use water, but for the flavor...)',
            '1 cup pasta cooking water',
            'Salt and pepper',
            '4 tbsp white flour',
            'Parmesan'
        ],
        instructions: [
            'Bring water to a boil for the pasta and add the pasta once it boils. (Save a cup of the water at the end of cooking, al dente.)',
            'Slice the onions into half-moons and put them in a deep pot with a little hot olive oil.',
            'Caramelize the onions (stirring a lot) for a long time over medium heat (it can take about an hour - worth it).',
            'When the onions are caramelized, add the garlic, salt, pepper and a little nutmeg, and stir for 2 minutes.',
            'Add the balsamic glaze and mix well.',
            'Add the flour and mix really well, being careful not to burn it.',
            'Add the tomato puree and the vegetable stock and stir until everything comes together (about a minute).',
            'Turn the heat to high and add the cream and the pasta cooking water.',
            'After it reduces a little, add the al dente pasta (don\'t rinse it after cooking!!!!!).',
            'Mix really well and grate Parmesan on top.',
            'And serve!'
        ]
    } },
    19: { en: {
        title: 'Asian Chicken Thigh Stew',
        description: 'Working time: 3 hours (most of it is just resting).',
        totalTime: '3 hours',
        ingredients: [
            'For the marinade:',
            '1kg chicken thighs',
            '1/2 cup sweet chili sauce',
            '1/2 cup teriyaki',
            '1/2 cup date syrup (silan)',
            '3 tsp sesame oil',
            '1 handful parsley (chopped)',
            '2 tsp rice vinegar',
            '3 tsp cornstarch',
            '3 tbsp sweet paprika',
            'Separately:',
            '1 box champignon mushrooms (quartered)',
            '1 white onion (cut into half-moons)',
            '1/4 cup white wine',
            '2 tbsp canola oil (for frying)',
            '1 cup water (for cooking)',
            '1/2 cup water (to mix with cornstarch)',
            '2 tbsp cornstarch (extra, to mix with water)',
            '2 tbsp sweet chili (for the cooking stage)',
            '2 tbsp teriyaki (for the cooking stage)',
            '1 tsp sesame oil (for the cooking stage)'
        ],
        instructions: [
            'Two hours before cooking, mix the chicken thighs with all the marinade ingredients in a bowl and refrigerate.',
            'Heat a little canola oil in a sauté pan, sear the chicken on both sides until nicely colored, and move it to a separate dish.',
            'In the same pan, caramelize the onion, then add the mushrooms.',
            'When the mushrooms are slightly cooked, add the white wine.',
            'Add 2 tbsp sweet chili, 2 tbsp teriyaki and 1 tsp sesame oil to the pan and mix well.',
            'Return the chicken to the pan, add a cup of water, cover and cook.',
            'After about half an hour of cooking, add half a cup of water mixed with a tablespoon of cornstarch, stir, and keep cooking until it has cooked for an hour in total.',
            'Best served with fresh white rice and sesame seeds on top.'
        ]
    } },
    20: { en: {
        title: 'Pasta in Tomato, Cream and Caramelized Onion Sauce',
        description: 'My tip: don\'t skip the pasta cooking water - it helps the sauce cling to the pasta and gives it that creamy texture.',
        totalTime: 'About 40 mins',
        ingredients: [
            '4 large white onions, thinly sliced',
            '3 tbsp white flour',
            '½ cup white wine',
            '2 tbsp reduced balsamic glaze',
            '200g finely chopped tomatoes in juice',
            '3 tbsp tomato puree',
            '500ml cooking cream',
            '1 cup pasta cooking water (or as needed)',
            'Nutmeg',
            'Salt and black pepper',
            'Pasta of your choice (rigatoni is best)',
            'Parmesan for serving'
        ],
        instructions: [
            'Thinly slice the onions and fry them in a deep pot with a little oil over medium-low heat until soft and deep golden.',
            'Add 3 tbsp flour and mix well until it is absorbed into the onions.',
            'Pour in half a cup of white wine and keep stirring until the wine reduces and evaporates.',
            'Add the balsamic glaze, nutmeg, salt and black pepper. Mix well.',
            'Add the chopped tomatoes and tomato puree, stir and let them cook together for a few minutes. (You can swap in a ready-made pasta tomato sauce.)',
            'Add 500ml cooking cream and stir until the sauce is smooth.',
            'Add a cup of the pasta cooking water and mix well until the sauce is smooth and creamy.',
            'Add the cooked pasta straight into the sauce and mix well until all the pasta is coated.',
            'To serve: serve hot with plenty of grated Parmesan on top.'
        ]
    } },
    21: { en: {
        title: 'Tilapia in Lemon Garlic Butter and White Wine Sauce',
        description: 'Bon appétit!!!!',
        ingredients: [
            'For the soak:',
            '½ lemon',
            'A pinch of coarse salt',
            'For the sauce and cooking:',
            '3 tilapia fillets (skin-on is best, but fine without)',
            '50g butter',
            'A handful of cilantro',
            '½ lemon + lemon zest',
            '2 tbsp olive oil',
            'A pinch of nutmeg, salt and pepper',
            '2 tbsp white wine',
            '2 garlic cloves'
        ],
        instructions: [
            'Start by soaking the fish in a little lemon juice and coarse salt for half an hour.',
            'Meanwhile, microwave the garlic with a little olive oil for 20 seconds until it is confit, then chop it coarsely.',
            'In the same cup with the garlic and olive oil, add the chopped cilantro, lemon juice, lemon zest, white wine and 25g butter, and mix well until combined.',
            'After half an hour of soaking, rinse the fish well.',
            'Heat the pan with a little olive oil, and when it is hot add 25g butter.',
            'Place the fish on the skinless (rounded) side until it gets a sear, then flip.',
            'Sprinkle a little seasoning (nutmeg, salt and pepper) on the rounded side and cover with the lid.',
            'After about 7 minutes, add the sauce and make sure every fillet gets sauce on top (basting is recommended if you know how).',
            'Cook in the sauce for about 5 more minutes, and that\'s it - bon appétit!!!!'
        ]
    } },
    22: { en: {
        title: 'Majadra Rice with Vegetables',
        description: 'That\'s it - a simple, quick recipe. Highly recommended!',
        ingredients: [
            '1 white onion (chopped or in half-moons, however you like)',
            '2 medium potatoes',
            '1 red bell pepper',
            '1 zucchini',
            '2 garlic cloves, crushed',
            '2 cups jasmine/basmati rice',
            '1 cup green lentils',
            'Spices - 2 tsp cumin, 4 tsp turmeric, 1 tsp cinnamon, salt and black pepper to taste.',
            'About 1 liter vegetable/chicken stock (you can use hot water with soup powder)'
        ],
        instructions: [
            'Start by soaking the lentils in water for two hours.',
            'Chop all the vegetables into small, bite-size pieces.',
            'Heat the pot with a generous amount of olive oil.',
            'Fry the onion a little, then add the rest of the vegetables and the lentils.',
            'Add the spices and garlic and mix well.',
            'Add the rice and mix again.',
            'Pour the stock into the pot until it covers everything, and close the pot.',
            'Every now and then add stock to cover, until the rice is ready.'
        ]
    } },
    23: { en: {
        title: 'Classic French Onion Soup',
        description: 'It didn\'t photograph its best, but with lots of cheese it\'s just perfect.',
        totalTime: '2 hours',
        ingredients: [
            'For the soup:',
            '3/4 kg white onions (thinly sliced)',
            '25g butter',
            '1 tbsp olive oil',
            '1 tbsp white flour',
            '3/4 cup dry white wine',
            '1 liter vegetable stock',
            '1½ sprigs thyme (fresh)',
            '1 bay leaf',
            '1/2 tsp salt (to taste)',
            '1/4 tsp black pepper (to taste)',
            '1/2 pinch nutmeg (optional)',
            '1 garlic clove (crushed, optional)',
            'For serving:',
            '100g Gruyère cheese (grated)'
        ],
        instructions: [
            'Caramelizing the onions: In a wide pot, heat the olive oil and butter over low heat. Add the sliced onions and a little salt and cook, stirring occasionally, for about 45–60 minutes until the onions are soft and deeply browned.',
            'Toasting the flour and wine: Sprinkle the flour over the onions and stir for a minute or two. Pour in the white wine and scrape the bottom of the pot with a wooden spoon until most of the wine has reduced.',
            'Cooking the stock: Add the hot stock, thyme, bay leaf and black pepper. Bring to a boil, lower the heat, cover and cook for about 30–60 minutes. Adjust the seasoning with salt and pepper.',
            'Gratinating and serving: Lightly toast the baguette slices in the oven or a toaster. Ladle the soup into heat-proof bowls, top with a baguette slice and sprinkle generously with grated cheese. Put under the oven grill for a few minutes until the cheese is bubbling and golden.'
        ]
    } }
};

/**
 * Returns the recipe's original language ('en' unless the recipe says otherwise).
 * @param {object} recipe
 */
function getRecipeLang(recipe) {
    return recipe.lang || 'en';
}

/**
 * Returns the translation of a recipe into `lang`, or null if there is none.
 */
function getRecipeTranslation(recipe, lang) {
    const entry = recipeTranslations[recipe.id];
    return (entry && entry[lang]) || null;
}

/**
 * Builds the version of a recipe to display in `lang`:
 * the original if it is already in that language, otherwise the built-in translation,
 * otherwise the original. Adds `displayLang` and `isTranslated`.
 */
function getRecipeView(recipe, lang) {
    const original = getRecipeLang(recipe);
    if (lang === original) {
        return Object.assign({}, recipe, { displayLang: original, isTranslated: false });
    }
    const translation = getRecipeTranslation(recipe, lang);
    if (!translation) {
        return Object.assign({}, recipe, { displayLang: original, isTranslated: false });
    }
    return Object.assign({}, recipe, translation, { displayLang: lang, isTranslated: true });
}

/**
 * Address of a recipe's own page, e.g. /he/recipe/22-majadra-rice-with-vegetables.html
 * These pages are generated by tools/build-pages.js so Google (and WhatsApp link
 * previews) see the full recipe without running any script.
 */
function recipeSlug(recipe) {
    const en = getRecipeView(recipe, 'en');
    const slug = String(en.title || '')
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/&/g, ' and ')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 60)
        .replace(/-+$/g, '');
    return `${recipe.id}${slug ? '-' + slug : ''}`;
}

function recipePageUrl(recipe, lang) {
    const l = lang === 'he' ? 'he' : 'en';
    return `/${l}/recipe/${recipeSlug(recipe)}.html`;
}
