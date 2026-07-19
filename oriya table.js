/**
 * Oriya's Table - Home page recipe rendering and navigation.
 * This script keeps the recipe grid, search field, and section navigation
 * in sync with the shared recipe data from recipes.js.
 */

const recipeGridElement = document.getElementById('recipe-grid');
const recipeSearchInput = document.getElementById('recipe-search');
const dietaryFilterSelect = document.getElementById('dietary-filter');
const cuisineFilterSelect = document.getElementById('cuisine-filter');
const galleryGridElement = document.getElementById('gallery-grid');
const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
const contentSections = Array.from(document.querySelectorAll('.content-section'));

const galleryImages = [
    'asado in oven.jpeg',
    'pasta pic.jpeg',
    'sweet potato pasta.jpeg',
    'בולונז איטלקי.jpeg',
    'סלט מלפפון.jpeg',
    'פאד תאי.jpeg',
    'פסטה נקניקיות.jpeg',
    'צלי בקר.jpeg',
    'כנפיים על האש.jpeg',
    'פרגיות על האש.jpeg',
    'crispy air fried salmon.jpeg',
    'french onion pasta.jpeg',
    'garlic bread.jpeg',
    'Grilled Chicken Thighs.jpeg',
    'mushroom risotto.jpeg',
    'orange soup.jpeg',
    'original french onion pasta.jpeg',
    'Teriyaki Glazed Salmon.jpeg'
];

let activeDietaryFilter = 'all';
let activeCuisineFilter = 'all';
let activeRecipeSearchText = '';

/**
 * Converts internal category values to readable labels for the UI.
 * @param {string} categoryValue
 * @returns {string}
 */
function formatCategoryLabel(categoryValue) {
    if (!categoryValue) {
        return '';
    }

    const categoryLabels = {
        dairy: 'Dairy',
        parve: 'Parve',
        meat: 'Meat',
        italian: 'Italian',
        asian: 'Asian',
        'middle-eastern': 'Middle Eastern'
    };

    return categoryLabels[categoryValue] || categoryValue;
}

/**
 * Builds the filter dropdowns from the shared category configuration.
 */
function renderFilterDropdowns() {
    const renderSelect = (selectElement, options, selectedValue) => {
        if (!selectElement) {
            return;
        }

        selectElement.innerHTML = '';
        options.forEach((option) => {
            const optionElement = document.createElement('option');
            optionElement.value = option.value;
            optionElement.textContent = option.label;
            if (option.value === selectedValue) {
                optionElement.selected = true;
            }
            selectElement.appendChild(optionElement);
        });
    };

    if (dietaryFilterSelect) {
        renderSelect(dietaryFilterSelect, recipeCategories.dietary, activeDietaryFilter);
    }

    if (cuisineFilterSelect) {
        renderSelect(cuisineFilterSelect, recipeCategories.cuisine, activeCuisineFilter);
    }
}

/**
 * Returns the recipes that match the current filter and search text.
 * @returns {Array<object>}
 */
function getVisibleRecipes() {
    const normalizedSearchText = activeRecipeSearchText.trim().toLowerCase();

    return recipes.filter((recipe) => {
        const matchesDietaryFilter = activeDietaryFilter === 'all' || recipe.dietaryCategory === activeDietaryFilter;
        const matchesCuisineFilter = activeCuisineFilter === 'all' || recipe.cuisineCategory === activeCuisineFilter;
        const searchableText = [
            recipe.title,
            recipe.description,
            recipe.dietaryCategory,
            recipe.cuisineCategory,
            ...(recipe.filterCategories || [])
        ].join(' ').toLowerCase();
        const matchesSearch = normalizedSearchText === '' || searchableText.includes(normalizedSearchText);

        return matchesDietaryFilter && matchesCuisineFilter && matchesSearch;
    });
}

/**
 * Builds the HTML for a single recipe card.
 * @param {object} recipe
 * @returns {string}
 */
function buildRecipeImageMarkup(recipe) {
    const imageValue = recipe.image || '';
    const isImageFile = /\.(png|jpe?g|gif|webp|svg)$/i.test(imageValue);

    if (!imageValue || !isImageFile) {
        return `<div class="recipe-img-placeholder"><span>Recipe Image</span></div>`;
    }

    const imageSrc = encodeURI(imageValue);
    return `<div class="recipe-img-placeholder"><img src="${imageSrc}" alt="${recipe.title}" /></div>`;
}

function buildRecipeCardMarkup(recipe) {
    const categoryBadges = [recipe.dietaryCategory, recipe.cuisineCategory]
        .map((categoryValue) => `<span class="recipe-category-badge">${formatCategoryLabel(categoryValue)}</span>`)
        .join('');

    return `
        <article class="recipe-card">
            <div class="recipe-img-container">
                ${buildRecipeImageMarkup(recipe)}
            </div>
            <div class="recipe-content">
                <div class="recipe-category-badges">${categoryBadges}</div>
                <h2 class="recipe-title">${recipe.title}</h2>
                <a href="recipe.html?id=${recipe.id}" class="view-btn">View Recipe</a>
            </div>
        </article>
    `;
}

/**
 * Renders the recipe grid using the current filter and search state.
 */
function renderRecipes() {
    if (!recipeGridElement) {
        return;
    }

    recipeGridElement.innerHTML = '';

    const visibleRecipes = getVisibleRecipes();

    if (visibleRecipes.length === 0) {
        recipeGridElement.innerHTML = '<div class="loading">No recipes found matching your search.</div>';
        return;
    }

    visibleRecipes.forEach((recipe) => {
        recipeGridElement.insertAdjacentHTML('beforeend', buildRecipeCardMarkup(recipe));
    });
}

function buildGalleryItemMarkup(imageFileName) {
    const altText = imageFileName.replace(/\.[^.]+$/, '').replace(/_/g, ' ');
    return `
        <div class="gallery-item">
            <img src="${encodeURI(imageFileName)}" alt="${altText}" />
        </div>
    `;
}

function renderGallery() {
    if (!galleryGridElement) {
        return;
    }

    galleryGridElement.innerHTML = '';
    galleryImages.forEach((imageFileName) => {
        galleryGridElement.insertAdjacentHTML('beforeend', buildGalleryItemMarkup(imageFileName));
    });
}

/**
 * Wires up the filter dropdowns to the recipe grid.
 */
function setupRecipeFilters() {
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
}

/**
 * Wires up the search field.
 */
function setupRecipeSearch() {
    if (!recipeSearchInput) {
        return;
    }

    recipeSearchInput.addEventListener('input', (event) => {
        activeRecipeSearchText = event.target.value;
        renderRecipes();
    });
}

/**
 * Switches between the main sections of the page.
 * @param {string} sectionId
 */
function switchSection(sectionId) {
    contentSections.forEach((section) => {
        section.style.display = 'none';
    });

    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.style.display = 'block';
    }

    navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
        }
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Bootstraps the page when the DOM is ready.
 */
document.addEventListener('DOMContentLoaded', () => {
    renderFilterDropdowns();
    renderRecipes();
    renderGallery();

    const urlParams = new URLSearchParams(window.location.search);
    const requestedSection = urlParams.get('section');
    if (requestedSection) {
        switchSection(requestedSection);
    }

    setupRecipeFilters();
    setupRecipeSearch();

    navLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const sectionId = link.getAttribute('data-section');
            if (sectionId) {
                switchSection(sectionId);
            }
        });
    });
});