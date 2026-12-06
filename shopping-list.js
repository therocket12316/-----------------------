/*
 * Smart shopping list for Oriya's Table.
 * - Kept in this browser (localStorage), shared between all pages.
 * - Items are grouped by recipe; the same line is never added twice.
 * - On a recipe page, ingredients the visitor ticked ("I already have it") are skipped.
 * - The list can be ticked off while shopping, copied, or sent on WhatsApp.
 */
(function () {
    const KEY = 'oriyaShoppingList';

    function tr(key, fallback) {
        return (window.i18n && typeof window.i18n.t === 'function') ? window.i18n.t(key, fallback) : fallback;
    }
    function lang() {
        return document.documentElement.lang === 'he' ? 'he' : 'en';
    }
    function esc(text) {
        return String(text ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }
    function norm(text) {
        return String(text).replace(/\s+/g, ' ').trim().toLowerCase();
    }

    function load() {
        try {
            const data = JSON.parse(localStorage.getItem(KEY) || '[]');
            return Array.isArray(data) ? data.filter((g) => g && Array.isArray(g.items)) : [];
        } catch (e) {
            return [];
        }
    }
    let groups = load();
    function save() {
        try { localStorage.setItem(KEY, JSON.stringify(groups)); } catch (e) { /* storage unavailable */ }
        renderAll();
    }

    function count() {
        return groups.reduce((n, g) => n + g.items.filter((i) => !i.done).length, 0);
    }

    // Add lines for one recipe. Returns how many new lines were added.
    function add(recipeId, title, lines) {
        let group = groups.find((g) => String(g.id) === String(recipeId));
        if (!group) {
            group = { id: recipeId, title, items: [] };
            groups.unshift(group);
        }
        group.title = title;
        const existing = new Set(groups.flatMap((g) => g.items.map((i) => norm(i.text))));
        let added = 0;
        lines.forEach((line) => {
            const text = String(line).trim();
            if (!text || existing.has(norm(text))) return;
            existing.add(norm(text));
            group.items.push({ text, done: false });
            added += 1;
        });
        if (!group.items.length) groups = groups.filter((g) => g !== group);
        save();
        return added;
    }

    function asText() {
        const head = lang() === 'he' ? '🛒 רשימת קניות – השולחן של אוריה' : "🛒 Shopping list – Oriya's Table";
        const body = groups.map((g) => {
            const items = g.items.filter((i) => !i.done).map((i) => `• ${i.text}`);
            return items.length ? `\n*${g.title}*\n${items.join('\n')}` : '';
        }).filter(Boolean).join('\n');
        return `${head}\n${body}\n\nhttps://oriyastablekitchen.vercel.app`;
    }

    // ---------- UI ----------
    const fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'shop-fab';
    fab.setAttribute('aria-haspopup', 'dialog');

    const panel = document.createElement('div');
    panel.className = 'shop-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    panel.hidden = true;

    const backdrop = document.createElement('div');
    backdrop.className = 'shop-backdrop';
    backdrop.hidden = true;

    function open() {
        renderPanel();
        panel.hidden = false;
        backdrop.hidden = false;
        document.body.classList.add('shop-open');
        const closeBtn = panel.querySelector('.shop-close');
        if (closeBtn) closeBtn.focus();
    }
    function close() {
        panel.hidden = true;
        backdrop.hidden = true;
        document.body.classList.remove('shop-open');
        fab.focus();
    }

    function renderFab() {
        const n = count();
        fab.innerHTML = `<span aria-hidden="true">🛒</span><span class="shop-fab-count">${n}</span>`;
        fab.setAttribute('aria-label', `${tr('shop.title', 'Shopping list')} (${n})`);
        fab.hidden = groups.length === 0;
    }

    function renderPanel() {
        panel.setAttribute('dir', lang() === 'he' ? 'rtl' : 'ltr');
        panel.setAttribute('aria-label', tr('shop.title', 'Shopping list'));
        const list = groups.length
            ? groups.map((g, gi) => `
                <section class="shop-group">
                    <div class="shop-group-head">
                        <h3>${esc(g.title)}</h3>
                        <button type="button" class="shop-remove" data-remove="${gi}">${esc(tr('shop.removeRecipe', 'Remove'))}</button>
                    </div>
                    <ul>${g.items.map((item, ii) => `
                        <li><label class="${item.done ? 'done' : ''}">
                            <input type="checkbox" data-g="${gi}" data-i="${ii}" ${item.done ? 'checked' : ''}>
                            <span>${esc(item.text)}</span>
                        </label></li>`).join('')}
                    </ul>
                </section>`).join('')
            : `<p class="shop-empty">${esc(tr('shop.empty', 'Your list is empty. Open a recipe and tap "Add to shopping list".'))}</p>`;

        panel.innerHTML = `
            <div class="shop-head">
                <h2>🛒 ${esc(tr('shop.title', 'Shopping list'))}</h2>
                <button type="button" class="shop-close" aria-label="${esc(tr('shop.close', 'Close'))}">✕</button>
            </div>
            <div class="shop-body">${list}</div>
            ${groups.length ? `
            <div class="shop-actions">
                <a class="shop-btn shop-btn-wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(asText())}">${esc(tr('shop.sendWhatsapp', 'Send on WhatsApp'))}</a>
                <button type="button" class="shop-btn" data-copy>${esc(tr('shop.copy', 'Copy list'))}</button>
                <button type="button" class="shop-btn shop-btn-ghost" data-clear>${esc(tr('shop.clear', 'Clear all'))}</button>
            </div>` : ''}`;
    }

    function renderAll() {
        renderFab();
        if (!panel.hidden) renderPanel();
    }

    fab.addEventListener('click', open);
    backdrop.addEventListener('click', close);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) close(); });

    panel.addEventListener('change', (e) => {
        const box = e.target.closest('input[type="checkbox"][data-g]');
        if (!box) return;
        const item = groups[+box.dataset.g]?.items[+box.dataset.i];
        if (item) { item.done = box.checked; save(); }
    });
    panel.addEventListener('click', (e) => {
        if (e.target.closest('.shop-close')) { close(); return; }
        const rm = e.target.closest('[data-remove]');
        if (rm) { groups.splice(+rm.dataset.remove, 1); save(); return; }
        if (e.target.closest('[data-clear]')) {
            groups = []; save(); return;
        }
        const copy = e.target.closest('[data-copy]');
        if (copy) {
            const done = () => { copy.textContent = tr('shop.copied', 'Copied ✓'); setTimeout(renderPanel, 1500); };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(asText()).then(done).catch(() => {});
            }
        }
    });

    function mount() {
        document.body.appendChild(backdrop);
        document.body.appendChild(panel);
        document.body.appendChild(fab);
        renderFab();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
    else mount();
    document.addEventListener('i18n:ready', renderAll);
    // Keep several open tabs in sync.
    window.addEventListener('storage', (e) => { if (e.key === KEY) { groups = load(); renderAll(); } });

    window.shoppingList = { add, open, count };
})();
