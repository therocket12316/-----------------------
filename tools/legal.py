# Text of the legal pages (Hebrew + English). Used by tools/build.py.
# Keep it true to how the site works: no accounts, no forms, no ads,
# Vercel Web Analytics (cookieless, aggregated), self-hosted fonts, data saved only in the browser.

CONTACT_HE = '<a href="https://ig.me/m/oriyas_table" target="_blank" rel="noopener">הודעה פרטית באינסטגרם (@oriyas_table)</a>'
CONTACT_EN = '<a href="https://ig.me/m/oriyas_table" target="_blank" rel="noopener">a direct message on Instagram (@oriyas_table)</a>'

LEGAL_UPDATED = {'he': '12 בדצמבר 2026', 'en': 'December 12, 2026'}

LEGAL_PAGES = {
    'accessibility.html': {
        'he_title': 'הצהרת נגישות',
        'en_title': 'Accessibility statement',
        'desc': "הצהרת הנגישות של האתר השולחן של אוריה. Accessibility statement for Oriya's Table.",
        'he': f'''        <p>האתר "השולחן של אוריה" הוא אתר מתכונים ביתיים אישי. חשוב לי שכל אחד ואחת יוכלו להשתמש בו, כולל אנשים עם מוגבלות.</p>
        <h2>רמת הנגישות</h2>
        <p>האתר הותאם בהתאם לתקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע"ג-2013, ולפי התקן הישראלי ת"י 5568, המבוסס על הנחיות WCAG ברמה AA, ככל שהדבר ניתן.</p>
        <h2>מה נעשה באתר</h2>
        <ul>
            <li>ניווט מלא באמצעות המקלדת, עם סימון ברור של הפריט שבפוקוס, וקישור "דילוג לתוכן" בתחילת כל עמוד.</li>
            <li>שפה וכיווניות מוגדרות נכון (עברית מימין לשמאל, אנגלית משמאל לימין) כדי שקוראי מסך יקראו נכון.</li>
            <li>טקסט חלופי לתמונות, כותרות מסודרות ורשימות מסומנות.</li>
            <li>האתר מותאם לטלפון, לטאבלט ולמחשב, וניתן להגדיל את הטקסט בדפדפן בלי לאבד תוכן.</li>
            <li>כיבוד הגדרת "הפחתת תנועה" של המכשיר.</li>
            <li>כל מתכון זמין בעברית ובאנגלית.</li>
        </ul>
        <h2>הסתייגות</h2>
        <p>למרות המאמצים, ייתכן שחלקים מסוימים באתר עדיין אינם נגישים במלואם. התמונות במתכונים הן תמונות להמחשה שנוצרו בבינה מלאכותית, ויתכן שאינן זהות בדיוק למנה.</p>
        <h2>נתקלתם בבעיה? דברו איתי</h2>
        <p>אם נתקלתם בקושי בשימוש באתר, או שיש לכם הצעה לשיפור הנגישות, אשמח שתפנו אליי ב{CONTACT_HE}. אשתדל לענות ולתקן בהקדם.</p>
        <p>רכז הנגישות: אוריה, בעל האתר.</p>''',
        'en': f'''        <p>"Oriya's Table" is a personal home-cooking recipe site. I want everyone to be able to use it, including people with disabilities.</p>
        <h2>Accessibility level</h2>
        <p>The site was adapted in line with Israel's Equal Rights for Persons with Disabilities (Service Accessibility Adjustments) Regulations, 2013, and the Israeli standard SI 5568, which is based on WCAG at level AA, as far as possible.</p>
        <h2>What the site does</h2>
        <ul>
            <li>Full keyboard navigation with a clear focus indicator, and a "Skip to content" link at the top of every page.</li>
            <li>Correct language and direction (Hebrew right-to-left, English left-to-right) so screen readers read it properly.</li>
            <li>Text alternatives for images, structured headings and marked-up lists.</li>
            <li>Works on phone, tablet and computer, and text can be enlarged in the browser without losing content.</li>
            <li>Respects the device's "reduce motion" setting.</li>
            <li>Every recipe is available in Hebrew and English.</li>
        </ul>
        <h2>Limitations</h2>
        <p>Despite these efforts, some parts of the site may not yet be fully accessible. Recipe pictures are illustration images created with AI and may not look exactly like the dish.</p>
        <h2>Found a problem? Tell me</h2>
        <p>If something on the site is hard to use, or you have an idea to make it more accessible, please contact me with {CONTACT_EN}. I will try to answer and fix it quickly.</p>
        <p>Accessibility contact: Oriya, the site owner.</p>''',
    },
    'privacy.html': {
        'he_title': 'מדיניות פרטיות',
        'en_title': 'Privacy policy',
        'desc': "מדיניות הפרטיות של האתר השולחן של אוריה. Privacy policy for Oriya's Table.",
        'he': f'''        <p>הפרטיות שלכם חשובה לי. בעמוד הזה מוסבר בפשטות איזה מידע נאסף כשאתם גולשים באתר "השולחן של אוריה", ולמה.</p>
        <h2>אין הרשמה ואין טפסים</h2>
        <p>באתר אין הרשמה, אין חשבונות משתמש ואין טפסים. אני לא מבקש מכם שם, טלפון, אימייל או כל פרט אישי אחר.</p>
        <h2>מידע שנשמר רק בדפדפן שלכם</h2>
        <p>כדי שהאתר יעבוד בנוחות, נשמרים בדפדפן שלכם בלבד (באחסון המקומי שלו, לא בעוגיות) השפה שבחרתם ורשימת הקניות שיצרתם. המידע הזה לא נשלח אליי ולא לאף אחד אחר, ואפשר למחוק אותו בכל רגע דרך הגדרות הדפדפן או בכפתור "ניקוי הכול" ברשימת הקניות.</p>
        <h2>סטטיסטיקת ביקורים</h2>
        <p>האתר משתמש ב-Vercel Web Analytics כדי לדעת כמה אנשים מבקרים ואילו מתכונים פופולריים. הכלי לא משתמש בעוגיות ולא מזהה אתכם אישית. הוא שומר נתונים מצטברים בלבד, כמו העמוד שבו ביקרתם, האתר שממנו הגעתם, המדינה, סוג המכשיר והדפדפן. מזהה הביקור נמחק אוטומטית אחרי 24 שעות.</p>
        <h2>שירותים חיצוניים</h2>
        <ul>
            <li><strong>אחסון:</strong> האתר מאוחסן אצל Vercel, שעשויה לקבל מידע טכני רגיל (כמו כתובת IP) כדי להציג לכם את האתר ולהגן עליו.</li>
            <li><strong>גופנים:</strong> הגופנים שמורים באתר עצמו, כך שהדפדפן לא פונה בשבילם לאף שרת חיצוני.</li>
            <li><strong>קישורים:</strong> כפתורי וואטסאפ, אינסטגרם וטיקטוק מובילים לשירותים חיצוניים שיש להם מדיניות פרטיות משלהם.</li>
        </ul>
        <h2>שאלות ובקשות</h2>
        <p>לכל שאלה על פרטיות, או בקשה לגבי מידע עליכם, פנו אליי ב{CONTACT_HE}.</p>
        <h2>שינויים במדיניות</h2>
        <p>אם המדיניות תשתנה, העמוד הזה יעודכן והתאריך למעלה ישתנה.</p>''',
        'en': f'''        <p>Your privacy matters to me. This page explains simply what information is collected when you browse "Oriya's Table", and why.</p>
        <h2>No sign-up, no forms</h2>
        <p>The site has no sign-up, no user accounts and no forms. I don't ask for your name, phone, email or any other personal details.</p>
        <h2>Information saved only in your browser</h2>
        <p>To make the site easier to use, your browser keeps (in its local storage, not in cookies) the language you chose and the shopping list you made. This information is not sent to me or anyone else, and you can delete it at any time in your browser settings or with "Clear all" in the shopping list.</p>
        <h2>Visit statistics</h2>
        <p>The site uses Vercel Web Analytics to see how many people visit and which recipes are popular. It does not use cookies and does not identify you personally. It keeps only aggregated data, such as the page visited, the site you came from, country, device type and browser. The visit identifier is deleted automatically after 24 hours.</p>
        <h2>Outside services</h2>
        <ul>
            <li><strong>Hosting:</strong> the site is hosted by Vercel, which may receive ordinary technical information (such as your IP address) to serve and protect the site.</li>
            <li><strong>Fonts:</strong> the fonts are stored on the site itself, so your browser does not contact any outside server for them.</li>
            <li><strong>Links:</strong> the WhatsApp, Instagram and TikTok buttons lead to outside services with their own privacy policies.</li>
        </ul>
        <h2>Questions and requests</h2>
        <p>For any privacy question or request about information about you, contact me with {CONTACT_EN}.</p>
        <h2>Changes</h2>
        <p>If this policy changes, this page will be updated along with the date above.</p>''',
    },
    'terms.html': {
        'he_title': 'תנאי שימוש',
        'en_title': 'Terms of use',
        'desc': "תנאי השימוש באתר השולחן של אוריה. Terms of use for Oriya's Table.",
        'he': f'''        <p>ברוכים הבאים ל"השולחן של אוריה". השימוש באתר מהווה הסכמה לתנאים האלה. הם כתובים בלשון זכר מטעמי נוחות, ומיועדים לכולם.</p>
        <h2>מה יש באתר</h2>
        <p>האתר מציג מתכונים ביתיים וטיפים לבישול שכתבתי, לשימוש אישי. התרגום לאנגלית נועד לנוחות, ואם יש הבדל, הנוסח העברי המקורי הוא הקובע.</p>
        <h2>בטיחות ואלרגיות</h2>
        <ul>
            <li>המתכונים הם המלצות ביתיות ואינם ייעוץ תזונתי או רפואי.</li>
            <li>בדקו את רשימת המצרכים לפני הבישול, במיוחד אם יש לכם אלרגיות או רגישויות (למשל גלוטן, חלב, ביצים, אגוזים, שומשום, סויה או דגים).</li>
            <li>הקפידו על כללי בטיחות במטבח ועל בישול מלא של בשר, עוף ודגים.</li>
            <li>חלק מהמתכונים כוללים יין לבישול.</li>
        </ul>
        <h2>תמונות</h2>
        <p>תמונות המנות באתר הן תמונות להמחשה שנוצרו בבינה מלאכותית. המנה שתכינו עשויה להיראות אחרת.</p>
        <h2>זכויות יוצרים</h2>
        <p>כל התכנים באתר (מתכונים, טקסטים, תמונות וסרטונים) שייכים לאוריה, אלא אם צוין אחרת. מותר לשתף קישורים למתכונים ולהשתמש בהם לבישול בבית. אין להעתיק או לפרסם את התכנים, כולם או חלקם, לשימוש מסחרי בלי אישור בכתב.</p>
        <h2>שמות מותגים</h2>
        <p>שמות מותגים שמוזכרים במתכונים הם דוגמאות בלבד. אין לי קשר עסקי איתם ואני לא מקבל מהם תמורה.</p>
        <h2>אחריות</h2>
        <p>המידע באתר ניתן כפי שהוא (As-Is). אני משתדל שיהיה מדויק, אבל ייתכנו טעויות. ככל שהחוק מאפשר, אני לא אחראי לנזק שנגרם משימוש במתכונים או במידע באתר.</p>
        <h2>קישורים חיצוניים</h2>
        <p>קישורים לאתרים ולשירותים אחרים (כמו וואטסאפ, אינסטגרם וטיקטוק) ניתנים לנוחות, ואני לא אחראי לתוכן שלהם.</p>
        <h2>שינויים ודין</h2>
        <p>התנאים עשויים להתעדכן מעת לעת. על התנאים חלים דיני מדינת ישראל.</p>
        <h2>יצירת קשר</h2>
        <p>לכל שאלה: {CONTACT_HE}.</p>''',
        'en': f'''        <p>Welcome to "Oriya's Table". By using the site you agree to these terms.</p>
        <h2>What's on the site</h2>
        <p>The site shows home recipes and cooking tips I wrote, for personal use. The English translation is for convenience; if they differ, the original Hebrew text applies.</p>
        <h2>Safety and allergies</h2>
        <ul>
            <li>The recipes are home-cooking suggestions, not nutritional or medical advice.</li>
            <li>Check the ingredients before cooking, especially if you have allergies or sensitivities (for example gluten, dairy, eggs, nuts, sesame, soy or fish).</li>
            <li>Follow kitchen safety rules and cook meat, poultry and fish thoroughly.</li>
            <li>Some recipes include wine for cooking.</li>
        </ul>
        <h2>Pictures</h2>
        <p>The dish pictures on the site are illustration images created with AI. Your dish may look different.</p>
        <h2>Copyright</h2>
        <p>All content on the site (recipes, text, pictures and videos) belongs to Oriya unless stated otherwise. You may share links to the recipes and use them to cook at home. Do not copy or publish the content, in whole or in part, for commercial use without written permission.</p>
        <h2>Brand names</h2>
        <p>Brand names mentioned in recipes are examples only. I have no business relationship with them and receive nothing from them.</p>
        <h2>Liability</h2>
        <p>The information on the site is provided as is. I try to keep it accurate, but mistakes can happen. To the extent the law allows, I am not liable for damage caused by using the recipes or information on the site.</p>
        <h2>Outside links</h2>
        <p>Links to other sites and services (such as WhatsApp, Instagram and TikTok) are provided for convenience, and I am not responsible for their content.</p>
        <h2>Changes and law</h2>
        <p>These terms may be updated from time to time. The laws of the State of Israel apply.</p>
        <h2>Contact</h2>
        <p>For any question: {CONTACT_EN}.</p>''',
    },
}
