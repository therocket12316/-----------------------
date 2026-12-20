/**
 * Oriya's Table - Recipe detail page.
 * Reads ?id=X, shows the recipe in the visitor's language when a built-in translation
 * exists (recipe-translations.js), and lets the visitor switch between the original
 * and the translation instantly.
 */

function t(key, fallback) {
    return window.i18n ? window.i18n.t(key, fallback) : (fallback || key);
}

function siteLang() {
    return (window.i18n && window.i18n.lang) || 'en';
}

function escapeHtml(text) {
    return String(text == null ? '' : text)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function categoryKey(value) {
    return 'filters.options.' + String(value).toLowerCase().replace(/\s+/g, '-');
}

function formatCategoryLabel(categoryValue) {
    if (!categoryValue) return '';
    const option = [...recipeCategories.dietary, ...recipeCategories.cuisine]
        .find((item) => item.value === categoryValue);
    return t(categoryKey(categoryValue), option ? option.label : categoryValue);
}

function isSubheading(line) {
    return /:\s*$/.test(line);
}

document.addEventListener('DOMContentLoaded', () => {
    // Recipe pages (/he/recipe/..., /en/recipe/...) carry their id on <html>;
    // the old recipe.html?id=N address forwards to the matching page.
    const pageId = document.documentElement.getAttribute('data-recipe-id');
    const queryId = new URLSearchParams(window.location.search).get('id');
    const recipeId = parseInt(pageId || queryId, 10);
    const recipe = recipes.find((item) => item.id === recipeId);
    if (recipe && !pageId && typeof recipePageUrl === 'function') {
        window.location.replace(recipePageUrl(recipe, siteLang()));
        return;
    }
    const recipeView = document.getElementById('recipe-view');
    const errorView = document.getElementById('error-view');

    if (!recipe) {
        if (recipeView) recipeView.style.display = 'none';
        if (errorView) errorView.style.display = 'block';
        return;
    }

    const el = {
        content: document.getElementById('recipe-content-area'),
        title: document.getElementById('detail-title'),
        category: document.getElementById('detail-category'),
        description: document.getElementById('detail-description'),
        stats: document.getElementById('stats-grid'),
        image: document.getElementById('detail-img-placeholder'),
        ingredients: document.getElementById('ingredients-list'),
        instructions: document.getElementById('instructions-list'),
        toggle: document.getElementById('translate-btn')
    };

    const originalLang = getRecipeLang(recipe);
    const otherLang = originalLang === 'he' ? 'en' : 'he';
    const hasTranslation = Boolean(getRecipeTranslation(recipe, otherLang));
    // Start in the visitor's language when possible.
    let showing = getRecipeView(recipe, siteLang()).displayLang;

    let currentView = null;

    function render() {
        const view = getRecipeView(recipe, showing);
        currentView = view;
        const dir = view.displayLang === 'he' ? 'rtl' : 'ltr';

        document.title = `${view.title} | ${siteLang() === 'he' ? 'השולחן של אוריה' : "Oriya's Table"}`;
        if (el.content) {
            el.content.setAttribute('dir', dir);
            el.content.setAttribute('lang', view.displayLang);
        }
        if (el.title) el.title.textContent = view.title;
        if (el.description) {
            el.description.textContent = view.description || '';
            el.description.style.display = view.description ? '' : 'none';
        }
        if (el.category) {
            el.category.innerHTML = [recipe.dietaryCategory, recipe.cuisineCategory]
                .filter(Boolean)
                .map((value) => `<span class="recipe-category-badge">${escapeHtml(formatCategoryLabel(value))}</span>`)
                .join('');
        }

        if (el.stats) {
            const stats = [
                ['recipe.prep', 'Prep Time', view.prepTime],
                ['recipe.cook', 'Cook Time', view.cookTime],
                ['recipe.total', 'Total Time', view.totalTime],
                ['recipe.servings', 'Servings', view.servings],
                ['recipe.difficulty', 'Difficulty', view.difficulty]
            ].filter((item) => item[2] !== undefined && item[2] !== null && item[2] !== '');
            el.stats.innerHTML = stats.map(([key, fallback, value]) => `
                <div class="stat-card">
                    <span class="stat-label">${escapeHtml(t(key, fallback))}</span>
                    <span class="stat-value">${escapeHtml(value)}</span>
                </div>`).join('');
            el.stats.style.display = stats.length ? '' : 'none';
            el.stats.dataset.count = String(stats.length);
        }

        if (el.ingredients) {
            el.ingredients.innerHTML = view.ingredients.map((line, index) => isSubheading(line)
                ? `<li class="list-subheading">${escapeHtml(line)}</li>`
                : `<li class="checkbox-item">
                        <label class="checkbox-label">
                            <input type="checkbox" id="ing-${index}">
                            <span class="checkbox-custom"></span>
                            <span class="ingredient-text">${escapeHtml(line)}</span>
                        </label>
                    </li>`).join('');
        }

        if (el.instructions) {
            let step = 0;
            el.instructions.innerHTML = view.instructions.map((line) => {
                if (isSubheading(line)) return `<li class="list-subheading">${escapeHtml(line)}</li>`;
                step += 1;
                return `<li class="step-item" id="step-${step}"><div class="step-num">${step}</div><div class="step-text">${escapeHtml(line)}</div></li>`;
            }).join('');
        }

        if (el.toggle) {
            el.toggle.style.display = hasTranslation ? '' : 'none';
            if (hasTranslation) {
                const target = showing === originalLang ? otherLang : originalLang;
                el.toggle.textContent = target === 'he' ? 'תרגם לעברית' : 'Translate to English';
                el.toggle.setAttribute('lang', target);
            }
        }
    }

    if (el.image) {
        if (/\.(png|jpe?g|gif|webp|svg)$/i.test(recipe.image || '')) {
            el.image.innerHTML = `<img src="/${encodeURI(recipe.image)}" alt="${escapeHtml(getRecipeView(recipe, showing).title)}" decoding="async" />`;
        }
    }

    if (el.toggle) {
        el.toggle.addEventListener('click', () => {
            showing = showing === originalLang ? otherLang : originalLang;
            render();
        });
    }

    // ---------- Share ----------
    const pageUrl = `https://oriyastablekitchen.vercel.app${recipePageUrl(recipe, siteLang())}`;
    const shareWa = document.getElementById('share-wa');
    const shareMore = document.getElementById('share-more');
    const shareMoreLabel = document.getElementById('share-more-label');

    function updateShare() {
        const view = getRecipeView(recipe, showing);
        const intro = siteLang() === 'he' ? 'מתכון מהשולחן של אוריה 🍽️' : "A recipe from Oriya's Table 🍽️";
        if (shareWa) shareWa.href = `https://wa.me/?text=${encodeURIComponent(`${intro}\n${view.title}\n${pageUrl}`)}`;
    }
    if (shareMore) {
        shareMore.addEventListener('click', async () => {
            const view = getRecipeView(recipe, showing);
            if (navigator.share) {
                try { await navigator.share({ title: view.title, url: pageUrl }); } catch (e) { /* cancelled */ }
                return;
            }
            try {
                await navigator.clipboard.writeText(pageUrl);
                if (shareMoreLabel) {
                    shareMoreLabel.textContent = t('share.copied', 'Link copied ✓');
                    setTimeout(() => { shareMoreLabel.textContent = t('share.link', 'Share link'); }, 1800);
                }
            } catch (e) { /* clipboard unavailable */ }
        });
    }

    // ---------- Shopping list ----------
    const addBtn = document.getElementById('add-to-list');
    const addLabel = document.getElementById('add-to-list-label');
    if (addBtn && window.shoppingList) {
        addBtn.addEventListener('click', () => {
            const view = getRecipeView(recipe, showing);
            // Ticked ingredients = "I already have it", so they are skipped.
            const lines = [];
            view.ingredients.forEach((line, index) => {
                if (isSubheading(line)) return;
                const box = document.getElementById(`ing-${index}`);
                if (!box || !box.checked) lines.push(line);
            });
            const added = window.shoppingList.add(recipe.id, view.title, lines);
            if (addLabel) {
                addLabel.textContent = added
                    ? t('shop.added', 'Added ✓ ({n})').replace('{n}', added)
                    : t('shop.already', 'Already in your list ✓');
                setTimeout(() => { addLabel.textContent = t('shop.add', 'Add to shopping list'); }, 2200);
            }
            window.shoppingList.open();
        });
    }

    // ---------- Google recipe info (structured data) ----------
    function updateStructuredData() {
        const view = getRecipeView(recipe, getRecipeLang(recipe));
        const data = {
            '@context': 'https://schema.org',
            '@type': 'Recipe',
            name: view.title,
            image: [`https://oriyastablekitchen.vercel.app/${encodeURI(recipe.image || '')}`],
            author: { '@type': 'Person', name: 'Oriya Peretz' },
            description: view.description || view.title,
            inLanguage: getRecipeLang(recipe),
            recipeCuisine: recipe.cuisineCategory || undefined,
            recipeYield: view.servings ? String(view.servings) : undefined,
            recipeIngredient: view.ingredients.filter((l) => !isSubheading(l)),
            recipeInstructions: view.instructions.filter((l) => !isSubheading(l)).map((text) => ({ '@type': 'HowToStep', text })),
            url: pageUrl
        };
        let tag = document.getElementById('recipe-jsonld');
        if (!tag) {
            tag = document.createElement('script');
            tag.type = 'application/ld+json';
            tag.id = 'recipe-jsonld';
            document.head.appendChild(tag);
        }
        tag.textContent = JSON.stringify(data);
        const canonical = document.querySelector('link[rel="canonical"]') || document.head.appendChild(Object.assign(document.createElement('link'), { rel: 'canonical' }));
        canonical.href = pageUrl;
    }

    // ---------- Cook mode: one big step at a time, screen kept on ----------
    const cook = {
        btn: document.getElementById('cook-mode-btn'),
        box: document.getElementById('cook-mode'),
        label: document.getElementById('cook-step-label'),
        bar: document.getElementById('cook-progress-bar'),
        section: document.getElementById('cook-section'),
        text: document.getElementById('cook-text'),
        note: document.getElementById('cook-note'),
        prev: document.getElementById('cook-prev'),
        next: document.getElementById('cook-next'),
        exit: document.getElementById('cook-exit'),
        ingBtn: document.getElementById('cook-ingredients-btn'),
        ingBox: document.getElementById('cook-ingredients'),
        ingList: document.getElementById('cook-ingredients-list')
    };
    let cookSteps = [];
    let cookIndex = 0;
    let wakeLock = null;
    let screenOn = false;

    function cookIsOpen() {
        return cook.box && !cook.box.hidden;
    }

    function buildCookSteps(view) {
        const out = [];
        let section = '';
        view.instructions.forEach((line) => {
            if (isSubheading(line)) { section = line.replace(/:\s*$/, ''); return; }
            out.push({ text: line, section });
        });
        return out;
    }

    function fillCookIngredients(view) {
        cook.ingList.innerHTML = view.ingredients.map((line) => isSubheading(line)
            ? `<li class="cook-ing-sub">${escapeHtml(line)}</li>`
            : `<li>${escapeHtml(line)}</li>`).join('');
    }

    function showCookStep() {
        const total = cookSteps.length;
        const step = cookSteps[cookIndex];
        if (!step) return;
        cook.label.textContent = t('recipe.cookStep', 'Step {n} of {total}')
            .replace('{n}', cookIndex + 1).replace('{total}', total);
        cook.section.textContent = step.section;
        cook.section.hidden = !step.section;
        cook.text.textContent = step.text;
        cook.bar.style.width = `${((cookIndex + 1) / total) * 100}%`;
        cook.prev.disabled = cookIndex === 0;
        const last = cookIndex === total - 1;
        cook.next.textContent = last ? t('recipe.cookDone', 'Done, enjoy!') : t('recipe.cookNext', 'Next step');
        cook.note.textContent = screenOn
            ? t('recipe.cookScreenOn', 'Your screen will stay on while cook mode is open.')
            : t('recipe.cookScreenOff', 'Tip: tap the big text or swipe to move between steps.');
    }

    async function keepScreenOn() {
        if (!('wakeLock' in navigator)) return false;
        try {
            wakeLock = await navigator.wakeLock.request('screen');
            return true;
        } catch (err) {
            return false;
        }
    }

    function syncCookView() {
        const dir = currentView.displayLang === 'he' ? 'rtl' : 'ltr';
        cook.box.setAttribute('dir', dir);
        cook.box.setAttribute('lang', currentView.displayLang);
        cookSteps = buildCookSteps(currentView);
        cookIndex = Math.min(cookIndex, Math.max(cookSteps.length - 1, 0));
        fillCookIngredients(currentView);
        showCookStep();
    }

    async function openCook() {
        if (!currentView) return;
        cookIndex = 0;
        cook.ingBox.hidden = true;
        cook.ingBtn.setAttribute('aria-expanded', 'false');
        cook.box.hidden = false;
        document.body.classList.add('cook-open');
        syncCookView();
        cook.next.focus();
        screenOn = await keepScreenOn();
        showCookStep();
    }

    function closeCook() {
        cook.box.hidden = true;
        document.body.classList.remove('cook-open');
        if (wakeLock) { wakeLock.release().catch(() => {}); wakeLock = null; }
        const target = document.getElementById(`step-${cookIndex + 1}`);
        if (target) target.scrollIntoView({ block: 'center' });
        cook.btn.focus();
    }

    function moveCook(delta) {
        const nextIndex = cookIndex + delta;
        if (nextIndex >= cookSteps.length) { closeCook(); return; }
        if (nextIndex < 0) return;
        cookIndex = nextIndex;
        showCookStep();
    }

    if (cook.btn && cook.box) {
        cook.btn.hidden = false;
        cook.btn.addEventListener('click', openCook);
        cook.exit.addEventListener('click', closeCook);
        cook.next.addEventListener('click', () => moveCook(1));
        cook.prev.addEventListener('click', () => moveCook(-1));
        cook.text.addEventListener('click', () => moveCook(1));
        cook.ingBtn.addEventListener('click', () => {
            cook.ingBox.hidden = !cook.ingBox.hidden;
            cook.ingBtn.setAttribute('aria-expanded', String(!cook.ingBox.hidden));
        });
        document.addEventListener('keydown', (event) => {
            if (!cookIsOpen()) return;
            const rtl = cook.box.getAttribute('dir') === 'rtl';
            if (event.key === 'Escape') closeCook();
            else if (event.key === 'ArrowRight') moveCook(rtl ? -1 : 1);
            else if (event.key === 'ArrowLeft') moveCook(rtl ? 1 : -1);
        });
        let touchX = null;
        cook.box.addEventListener('touchstart', (event) => { touchX = event.touches[0].clientX; }, { passive: true });
        cook.box.addEventListener('touchend', (event) => {
            if (touchX === null) return;
            const dx = event.changedTouches[0].clientX - touchX;
            touchX = null;
            if (Math.abs(dx) < 60) return;
            const rtl = cook.box.getAttribute('dir') === 'rtl';
            const forward = rtl ? dx > 0 : dx < 0;
            moveCook(forward ? 1 : -1);
        });
        // The browser lets go of the screen lock when the tab is hidden; take it back on return.
        document.addEventListener('visibilitychange', async () => {
            if (cookIsOpen() && document.visibilityState === 'visible' && screenOn) {
                screenOn = await keepScreenOn();
            }
        });
    }

    const baseRender = render;
    render = function () {
        baseRender();
        updateShare();
        if (cookIsOpen()) syncCookView();
    };

    render();
    if (!pageId) updateStructuredData();
    document.addEventListener('i18n:ready', render);
});

// Cook buddy: a small chef animation that pops up on recipe pages (cook-buddy.js).
(function () {
    var s = document.createElement('script');
    s.src = '/cook-buddy.js';
    s.defer = true;
    document.head.appendChild(s);
})();
