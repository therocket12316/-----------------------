/* Phone menu: the ☰ button opens and closes the top menu. */
(function () {
    function init() {
        var btn = document.querySelector('.nav-toggle');
        var menu = document.getElementById('site-menu');
        var bar = document.querySelector('.navbar');
        if (!btn || !menu || !bar || btn.dataset.navReady) return;
        btn.dataset.navReady = '1';
        var lastToggle = 0;
        function isOpen() { return bar.classList.contains('menu-open'); }
        function set(open) {
            bar.classList.toggle('menu-open', open);
            btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        }
        function toggle(e) {
            e.preventDefault();
            e.stopPropagation();
            var now = Date.now();
            if (now - lastToggle < 250) return; // one tap, one toggle
            lastToggle = now;
            set(!isOpen());
        }
        btn.addEventListener('click', toggle);
        menu.addEventListener('click', function (e) {
            if (e.target.closest('a')) set(false);
        });
        document.addEventListener('click', function (e) {
            if (isOpen() && !bar.contains(e.target)) set(false);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && isOpen()) { set(false); btn.focus(); }
        });
        var mq = window.matchMedia('(min-width: 601px)');
        var onWide = function () { if (mq.matches) set(false); };
        if (mq.addEventListener) mq.addEventListener('change', onWide); else mq.addListener(onWide);
        window.addEventListener('pageshow', function () { set(false); });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
