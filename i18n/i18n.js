/* Oriya's Table - client-side i18n (English / Hebrew).
   Pages include: <script src="i18n/i18n.js"></script> (before page scripts).
   - data-i18n="key"             -> element text
   - data-i18n-placeholder="key" -> placeholder
   - window.i18n.lang            -> 'en' | 'he' (from localStorage 'siteLang', default 'en')
   - window.i18n.t(key, fallback)
   - window.i18n.setLang(lang)   -> saves and reloads
   - fires 'i18n:ready' on document once the dictionary is applied
*/
(function (window, document) {
    var SUPPORTED = ['en', 'he'];
    var lang = 'en';
    try {
        var stored = localStorage.getItem('siteLang');
        if (SUPPORTED.indexOf(stored) !== -1) lang = stored;
    } catch (e) { /* storage blocked: keep English */ }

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

    root.setLang = function (newLang) {
        if (SUPPORTED.indexOf(newLang) === -1) return;
        try { localStorage.setItem('siteLang', newLang); } catch (e) { /* ignore */ }
        window.location.reload();
    };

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
        fetch('i18n/' + lang + '.json')
            .then(function (r) { return r.json(); })
            .then(finish)
            .catch(function () { finish({}); });
    });
})(window, document);
