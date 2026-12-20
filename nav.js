/* Phone menu: the ☰ button opens and closes the top menu. */
(function () {
    var btn = document.querySelector('.nav-toggle');
    var menu = document.getElementById('site-menu');
    var bar = document.querySelector('.navbar');
    if (!btn || !menu || !bar) return;
    function set(open) {
        bar.classList.toggle('menu-open', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    btn.addEventListener('click', function (e) {
        e.stopPropagation();
        set(!bar.classList.contains('menu-open'));
    });
    menu.addEventListener('click', function (e) {
        if (e.target.closest('a')) set(false);
    });
    document.addEventListener('click', function (e) {
        if (bar.classList.contains('menu-open') && !bar.contains(e.target)) set(false);
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && bar.classList.contains('menu-open')) { set(false); btn.focus(); }
    });
    window.addEventListener('resize', function () {
        if (window.innerWidth > 600) set(false);
    });
})();
