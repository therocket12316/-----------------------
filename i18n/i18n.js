/* Minimal client-side i18n loader
   Usage: include <script src="i18n/i18n.js" defer></script> on pages.
   Add data-i18n="key" to elements. For placeholders use data-i18n-placeholder="key".
*/
(function(window){
    var root = {};
    function qs(name){
        var params = new URLSearchParams(window.location.search);
        return params.get(name);
    }

    function load(lang){
        return fetch('i18n/' + lang + '.json').then(function(r){ return r.json(); });
    }

    function apply(trans){
        // set lang and dir
        var lang = trans.__lang || document.documentElement.lang || 'en';
        document.documentElement.lang = lang;
        document.documentElement.dir = (lang === 'he') ? 'rtl' : 'ltr';

        // text content
        document.querySelectorAll('[data-i18n]').forEach(function(el){
            var key = el.getAttribute('data-i18n');
            if(key && trans[key]) el.textContent = trans[key];
        });

        // placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el){
            var key = el.getAttribute('data-i18n-placeholder');
            if(key && trans[key]) el.setAttribute('placeholder', trans[key]);
        });

        // options
        document.querySelectorAll('option[data-i18n]').forEach(function(opt){
            var key = opt.getAttribute('data-i18n');
            if(key && trans[key]) opt.textContent = trans[key];
        });

        // attributes (value, title) if needed
    }

    root.setLang = function(lang){
        try{ localStorage.setItem('siteLang', lang); }catch(e){}
        window.location.reload();
    };

    root.get = function(key, fallback){
        return (root._map && root._map[key]) || fallback || '';
    };

    // Load translation API config (optional)
    function loadConfig(){
        return fetch('i18n/translate-config.json').then(function(r){ return r.json(); }).catch(function(){ return {}; });
    }

    // Translate text using configured API or public LibreTranslate endpoint.
    root.translateText = async function(text, targetLang, sourceLang){
        sourceLang = sourceLang || 'auto';
        var cfg = await loadConfig();
        var apiUrl = cfg.apiUrl || 'https://libretranslate.de/translate';
        var body = {
            q: text,
            source: sourceLang,
            target: targetLang,
            format: 'text'
        };
        if(cfg.apiKey) body.api_key = cfg.apiKey;

        try{
            var res = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });
            var json = await res.json();
            // LibreTranslate returns { translatedText: '...' } or {translatedText}
            return json.translatedText || json.translated_text || '';
        }catch(e){
            console.error('Translation error', e);
            throw e;
        }
    };

    // auto-run: decide language
    var forced = qs('choose');
    var stored = null;
    try{ stored = localStorage.getItem('siteLang'); }catch(e){}
    var lang = forced ? null : stored;
    if(!lang) {
        // default to en
        lang = 'en';
    }

    // If page is index.html we should not perform redirect here; pages include this script to translate UI.
    load(lang).then(function(map){
        map.__lang = lang;
        root._map = map;
        apply(map);
    }).catch(function(){ /* ignore */ });

    window.i18n = root;
})(window);
