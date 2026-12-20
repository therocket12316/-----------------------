/**
 * Oriya's Table - Home page recipe rendering and navigation.
 * Keeps the recipe grid, search, filters, gallery and section navigation in sync
 * with recipes.js + recipe-translations.js, in the visitor's language (i18n.lang).
 */

const recipeGridElement = document.getElementById('recipe-grid');
const recipeSearchInput = document.getElementById('recipe-search');
const dietaryFilterSelect = document.getElementById('dietary-filter');
const cuisineFilterSelect = document.getElementById('cuisine-filter');
const galleryGridElement = document.getElementById('gallery-grid');
const navLinks = Array.from(document.querySelectorAll('.nav-links a[data-section]'));
const contentSections = Array.from(document.querySelectorAll('.content-section'));

/* Extra photos shown in the gallery besides the recipe pictures. */
const extraGalleryImages = [
    'images/grilled-chicken-wings.jpg',
    'images/grilled-chicken-skewers.jpg'
];

let activeDietaryFilter = 'all';
let activeCuisineFilter = 'all';
let activeRecipeSearchText = '';

function siteLang() {
    return (window.i18n && window.i18n.lang) || 'en';
}

function t(key, fallback) {
    return window.i18n ? window.i18n.t(key, fallback) : (fallback || key);
}

function escapeHtml(text) {
    return String(text == null ? '' : text)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/** Filter values -> i18n keys (category values are kept as stored in recipes.js). */
function categoryKey(value) {
    return 'filters.options.' + String(value).toLowerCase().replace(/\s+/g, '-');
}

function formatCategoryLabel(categoryValue) {
    if (!categoryValue) return '';
    const option = [...recipeCategories.dietary, ...recipeCategories.cuisine]
        .find((item) => item.value === categoryValue);
    return t(categoryKey(categoryValue), option ? option.label : categoryValue);
}

function renderFilterDropdowns() {
    const renderSelect = (selectElement, options, selectedValue) => {
        if (!selectElement) return;
        selectElement.innerHTML = '';
        options.forEach((option) => {
            const optionElement = document.createElement('option');
            optionElement.value = option.value;
            optionElement.textContent = t(categoryKey(option.value), option.label);
            if (option.value === selectedValue) optionElement.selected = true;
            selectElement.appendChild(optionElement);
        });
    };
    renderSelect(dietaryFilterSelect, recipeCategories.dietary, activeDietaryFilter);
    renderSelect(cuisineFilterSelect, recipeCategories.cuisine, activeCuisineFilter);
}

/** Text used for search: original + translation, so both languages find the recipe. */
function searchableText(recipe) {
    const parts = [recipe.title, recipe.description, recipe.dietaryCategory, recipe.cuisineCategory,
        ...(recipe.filterCategories || []), ...(recipe.tags || [])];
    const entry = recipeTranslations[recipe.id] || {};
    Object.keys(entry).forEach((lang) => {
        parts.push(entry[lang].title, entry[lang].description);
    });
    parts.push(formatCategoryLabel(recipe.dietaryCategory), formatCategoryLabel(recipe.cuisineCategory));
    return normalizeSearch(parts.join(' '));
}

/** Treats Hebrew geresh/gershayim and plain quotes as the same character. */
function normalizeSearch(text) {
    return String(text || '').toLowerCase().replace(/[\u05F3\u2019\u2018`]/g, "'").replace(/[\u05F4\u201C\u201D]/g, '"');
}

function hasCategory(recipe, value) {
    return recipe.dietaryCategory === value || recipe.cuisineCategory === value ||
        (recipe.filterCategories || []).includes(value);
}

function getVisibleRecipes() {
    const query = normalizeSearch(activeRecipeSearchText.trim());
    return recipes.filter((recipe) =>
        (activeDietaryFilter === 'all' || hasCategory(recipe, activeDietaryFilter)) &&
        (activeCuisineFilter === 'all' || hasCategory(recipe, activeCuisineFilter)) &&
        (query === '' || searchableText(recipe).includes(query))
    );
}

function isImageFile(value) {
    return /\.(png|jpe?g|gif|webp|svg)$/i.test(value || '');
}

function buildRecipeImageMarkup(view) {
    if (!isImageFile(view.image)) {
        return `<div class="recipe-img-placeholder"><span>${escapeHtml(view.title)}</span></div>`;
    }
    return `<div class="recipe-img-placeholder"><img src="/${encodeURI(view.image)}" alt="${escapeHtml(view.title)}" loading="lazy" decoding="async" /></div>`;
}

function buildRecipeCardMarkup(recipe) {
    const view = getRecipeView(recipe, siteLang());
    const dir = view.displayLang === 'he' ? 'rtl' : 'ltr';
    const badges = [recipe.dietaryCategory, recipe.cuisineCategory]
        .filter(Boolean)
        .map((value) => `<span class="recipe-category-badge">${escapeHtml(formatCategoryLabel(value))}</span>`)
        .join('');

    return `
        <article class="recipe-card">
            <a class="recipe-img-container" href="${recipePageUrl(recipe, siteLang())}" tabindex="-1" aria-hidden="true">
                ${buildRecipeImageMarkup(view)}
            </a>
            <div class="recipe-content">
                <div class="recipe-category-badges">${badges}</div>
                <h2 class="recipe-title" dir="${dir}" lang="${view.displayLang}">${escapeHtml(view.title)}</h2>
                <a href="${recipePageUrl(recipe, siteLang())}" class="view-btn">${escapeHtml(t('card.view', 'View Recipe'))}</a>
            </div>
        </article>
    `;
}

function renderRecipes() {
    if (!recipeGridElement) return;
    const visibleRecipes = getVisibleRecipes();
    if (visibleRecipes.length === 0) {
        recipeGridElement.innerHTML = `<div class="loading">${escapeHtml(t('noResults', 'No recipes found matching your search.'))}</div>`;
        return;
    }
    // Newest recipes first.
    recipeGridElement.innerHTML = visibleRecipes.slice().reverse().map(buildRecipeCardMarkup).join('');
}

function renderGallery() {
    if (!galleryGridElement) return;
    const seen = new Set();
    const items = [];
    recipes.slice().reverse().forEach((recipe) => {
        if (isImageFile(recipe.image) && !seen.has(recipe.image)) {
            seen.add(recipe.image);
            const view = getRecipeView(recipe, siteLang());
            items.push(`<a class="gallery-item" href="${recipePageUrl(recipe, siteLang())}"><img src="/${encodeURI(recipe.image)}" alt="${escapeHtml(view.title)}" loading="lazy" decoding="async" /></a>`);
        }
    });
    extraGalleryImages.forEach((file) => {
        if (!seen.has(file)) {
            seen.add(file);
            items.push(`<div class="gallery-item"><img src="/${encodeURI(file)}" alt="${escapeHtml(file.split('/').pop().replace(/\.[^.]+$/, '').replace(/-/g, ' '))}" loading="lazy" decoding="async" /></div>`);
        }
    });
    galleryGridElement.innerHTML = items.join('');
}

function switchSection(sectionId, push) {
    const target = document.getElementById(sectionId);
    if (!target) return;
    contentSections.forEach((section) => { section.style.display = 'none'; });
    target.style.display = 'block';
    navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('data-section') === sectionId);
    });
    if (push) {
        const url = sectionId === 'recipes-section' ? location.pathname : `${location.pathname}?section=${sectionId}`;
        history.pushState({ section: sectionId }, '', url);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderRecipeCount() {
    const el = document.getElementById('recipe-count');
    if (!el || typeof recipes === 'undefined') return;
    const n = recipes.length;
    el.textContent = t('hero.count', '🍽️ {n} recipes on the site').replace('{n}', n);
}

function renderAll() {
    renderRecipeCount();
    renderFilterDropdowns();
    renderRecipes();
    renderGallery();
}

document.addEventListener('DOMContentLoaded', () => {
    renderAll();

    const requestedSection = new URLSearchParams(window.location.search).get('section');
    if (requestedSection) switchSection(requestedSection, false);

    if (dietaryFilterSelect) {
        dietaryFilterSelect.addEventListener('change', (event) => {
            activeDietaryFilter = event.target.value;
            renderRecipes();
        });
    }
    if (cuisineFilterSelect) {
        cuisineFilterSelect.addEventListener('change', (event) => {
            activeCuisineFilter = event.target.value;
            renderRecipes();
        });
    }
    if (recipeSearchInput) {
        recipeSearchInput.addEventListener('input', (event) => {
            activeRecipeSearchText = event.target.value;
            renderRecipes();
        });
    }

    navLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            switchSection(link.getAttribute('data-section'), true);
        });
    });

    window.addEventListener('popstate', () => {
        const section = new URLSearchParams(window.location.search).get('section') || 'recipes-section';
        switchSection(section, false);
    });
});

// Re-render translated labels once the language file has loaded.
document.addEventListener('i18n:ready', renderAll);
