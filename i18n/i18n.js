/* Oriya's Table - client-side i18n (English / Hebrew).
   Pages include: <script src="i18n/i18n.js"></script> (before page scripts).
   - data-i18n="key"             -> element text
   - data-i18n-placeholder="key" -> placeholder
   - window.i18n.lang            -> 'en' | 'he' (from localStorage 'siteLang', default 'en')
   - window.i18n.t(key, fallback)
   - window.i18n.setLang(lang)   -> saves and reloads
   - the visitor picks a language once per visit (sessionStorage 'siteLangChosen');
     every page and recipe then follows it
   - fires 'i18n:ready' on document once the dictionary is applied
*/
(function (window, document) {
    var SUPPORTED = ['en', 'he'];
    // Visitor's saved choice first; otherwise the page's own language (recipe pages
    // under /he/ and /en/ set data-page-lang); otherwise English.
    var pageLang = document.documentElement.getAttribute('data-page-lang');
    var lang = SUPPORTED.indexOf(pageLang) !== -1 ? pageLang : 'en';
    try {
        var stored = localStorage.getItem('siteLang');
        if (SUPPORTED.indexOf(stored) !== -1) lang = stored;
    } catch (e) { /* storage blocked: keep the page language */ }

    // Set language + direction immediately to avoid a flash of the wrong layout.
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';

    var root = { lang: lang, ready: false, _map: {} };

    root.t = function (key, fallback) {
        return (root._map && root._map[key]) || fallback || key;
    };

    root.apply = function (scope) {
        var el = scope || document;
        el.querySelectorAll('[data-i18n]').forEach(function (node) {
            var key = node.getAttribute('data-i18n');
            if (key && root._map[key]) node.textContent = root._map[key];
        });
        el.querySelectorAll('[data-i18n-placeholder]').forEach(function (node) {
            var key = node.getAttribute('data-i18n-placeholder');
            if (key && root._map[key]) node.setAttribute('placeholder', root._map[key]);
        });
        el.querySelectorAll('[data-i18n-aria]').forEach(function (node) {
            var key = node.getAttribute('data-i18n-aria');
            if (key && root._map[key]) node.setAttribute('aria-label', root._map[key]);
        });
    };

    function markChosen() {
        try { sessionStorage.setItem('siteLangChosen', '1'); } catch (e) { /* ignore */ }
    }

    root.setLang = function (newLang) {
        if (SUPPORTED.indexOf(newLang) === -1) return;
        try { localStorage.setItem('siteLang', newLang); } catch (e) { /* ignore */ }
        markChosen();
        window.location.reload();
    };

    // Ask for the language once per visit (the entrance page has its own chooser).
    function chosenThisVisit() {
        try { return sessionStorage.getItem('siteLangChosen') === '1'; } catch (e) { return true; }
    }
    function showLangChooser() {
        if (chosenThisVisit() || document.getElementById('chooser')) return;
        var box = document.createElement('div');
        box.className = 'lang-gate';
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-modal', 'true');
        box.setAttribute('aria-label', 'Choose language / בחירת שפה');
        box.innerHTML =
            '<div class="lang-gate-card">' +
            '<p class="lang-gate-brand">Oriya\u2019s Table</p>' +
            '<p class="lang-gate-q">Choose a language<br><span lang="he" dir="rtl">\u05d1\u05d7\u05e8\u05d5 \u05e9\u05e4\u05d4</span></p>' +
            '<div class="lang-gate-btns">' +
            '<button type="button" data-l="he" lang="he">\u05e2\u05d1\u05e8\u05d9\u05ea</button>' +
            '<button type="button" data-l="en" lang="en">English</button>' +
            '</div></div>';
        box.addEventListener('click', function (e) {
            var btn = e.target.closest('button[data-l]');
            if (!btn) return;
            var chosen = btn.getAttribute('data-l');
            if (chosen === lang) {
                markChosen();
                box.remove();
                document.body.classList.remove('lang-gate-open');
            } else {
                root.setLang(chosen);
            }
        });
        document.body.appendChild(box);
        document.body.classList.add('lang-gate-open');
        var first = box.querySelector('button[data-l="' + lang + '"]');
        if (first) first.focus();
    }

    function wireLangToggle() {
        document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
            btn.textContent = lang === 'he' ? 'English' : 'עברית';
            btn.setAttribute('lang', lang === 'he' ? 'en' : 'he');
            btn.addEventListener('click', function () {
                root.setLang(lang === 'he' ? 'en' : 'he');
            });
        });
    }

    function finish(map) {
        root._map = map || {};
        root.ready = true;
        root.apply(document);
        document.dispatchEvent(new CustomEvent('i18n:ready', { detail: { lang: lang } }));
    }

    window.i18n = root;

    document.addEventListener('DOMContentLoaded', function () {
        wireLangToggle();
        showLangChooser();
        fetch('/i18n/' + lang + '.json')
            .then(function (r) { return r.json(); })
            .then(finish)
            .catch(function () { finish({}); });
    });
})(window, document);
