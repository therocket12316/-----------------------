/**
 * Oriya's Table - Recipe detail controller.
 * Fetches the recipe ID from the query parameter (?id=X),
 * retrieves the corresponding recipe data, and populates the page.
 */

function formatCategoryLabel(categoryValue) {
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

function buildCategoryBadges(recipe) {
    return [recipe.dietaryCategory, recipe.cuisineCategory]
        .map((categoryValue) => `<span class="recipe-category-badge">${formatCategoryLabel(categoryValue)}</span>`)
        .join('');
}

document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const recipeIdStr = params.get('id');
    const recipeId = parseInt(recipeIdStr, 10);

    const recipeView = document.getElementById('recipe-view');
    const errorView = document.getElementById('error-view');
    const recipe = recipes.find((item) => item.id === recipeId);

    if (!recipe) {
        if (recipeView) recipeView.style.display = 'none';
        if (errorView) errorView.style.display = 'block';
        return;
    }

    document.title = `${recipe.title} | Oriya's Table`;

    const elements = {
        title: document.getElementById('detail-title'),
        category: document.getElementById('detail-category'),
        description: document.getElementById('detail-description'),
        prep: document.getElementById('stat-prep'),
        cook: document.getElementById('stat-cook'),
        servings: document.getElementById('stat-servings'),
        difficulty: document.getElementById('stat-difficulty'),
        placeholderSpan: document.querySelector('#detail-img-placeholder span'),
        ingredientsList: document.getElementById('ingredients-list'),
        instructionsList: document.getElementById('instructions-list')
    };

    if (elements.title) elements.title.textContent = recipe.title;
    if (elements.category) elements.category.innerHTML = buildCategoryBadges(recipe);
    if (elements.description) elements.description.textContent = recipe.description || "A delicious savory recipe perfect for any table.";
    if (elements.prep) elements.prep.textContent = recipe.prepTime || "N/A";
    if (elements.cook) elements.cook.textContent = recipe.cookTime || "N/A";
    if (elements.servings) elements.servings.textContent = recipe.servings || "N/A";
    if (elements.difficulty) elements.difficulty.textContent = recipe.difficulty || "Easy";

    const detailImageContainer = document.getElementById('detail-img-placeholder');
    if (detailImageContainer) {
        const imageValue = recipe.image || '';
        const isImageFile = /\.(png|jpe?g|gif|webp|svg)$/i.test(imageValue);

        if (imageValue && isImageFile) {
            detailImageContainer.innerHTML = `<img src="${encodeURI(imageValue)}" alt="${recipe.title}" />`;
        } else if (elements.placeholderSpan) {
            elements.placeholderSpan.textContent = imageValue || 'Recipe Image';
        }
    }

    if (elements.ingredientsList) {
        elements.ingredientsList.innerHTML = '';
        recipe.ingredients.forEach((ingredient, index) => {
            const li = document.createElement('li');
            li.className = 'checkbox-item';
            li.innerHTML = `
                <label class="checkbox-label">
                    <input type="checkbox" id="ing-${index}">
                    <span class="checkbox-custom"></span>
                    <span class="ingredient-text">${ingredient}</span>
                </label>
            `;
            elements.ingredientsList.appendChild(li);
        });
    }

    if (elements.instructionsList) {
        elements.instructionsList.innerHTML = '';
        recipe.instructions.forEach((instruction, index) => {
            const li = document.createElement('li');
            li.className = 'step-item';
            li.innerHTML = `
                <div class="step-num">${index + 1}</div>
                <div class="step-text">${instruction}</div>
            `;
            elements.instructionsList.appendChild(li);
        });
    }

    // Translation controls
    const translateBtn = document.getElementById('translate-btn');
    const viewOriginalBtn = document.getElementById('view-original-btn');
    const currentLang = (function(){ try{ return localStorage.getItem('siteLang') || 'en'; }catch(e){ return 'en'; } })();

    // If page should be shown in another language automatically, attempt to load cached translation
    const cacheKey = `translated_recipe_${recipe.id}_${currentLang}`;
    const cached = (function(){ try{ return JSON.parse(localStorage.getItem(cacheKey)||'null'); }catch(e){return null;} })();
    if(currentLang && currentLang !== 'en' && cached){
        // apply cached translation
        if(elements.title) elements.title.textContent = cached.title || elements.title.textContent;
        if(elements.description) elements.description.textContent = cached.description || elements.description.textContent;
        if(elements.ingredientsList && cached.ingredients){
            elements.ingredientsList.innerHTML = '';
            cached.ingredients.forEach((ingredient, index) => {
                const li = document.createElement('li');
                li.className = 'checkbox-item';
                li.innerHTML = `
                    <label class="checkbox-label">
                        <input type="checkbox" id="ing-${index}">
                        <span class="checkbox-custom"></span>
                        <span class="ingredient-text">${ingredient}</span>
                    </label>
                `;
                elements.ingredientsList.appendChild(li);
            });
        }
        if(elements.instructionsList && cached.instructions){
            elements.instructionsList.innerHTML = '';
            cached.instructions.forEach((instruction, index) => {
                const li = document.createElement('li');
                li.className = 'step-item';
                li.innerHTML = `
                    <div class="step-num">${index + 1}</div>
                    <div class="step-text">${instruction}</div>
                `;
                elements.instructionsList.appendChild(li);
            });
        }
        // show 'Original' button
        if(viewOriginalBtn) viewOriginalBtn.style.display = 'inline-block';
    }

    if(translateBtn){
        translateBtn.addEventListener('click', async function(){
            var target = currentLang && currentLang !== 'en' ? currentLang : (confirm('Translate to Hebrew? OK=Hebrew, Cancel=English') ? 'he' : 'en');
            if(target === 'en') return;
            if(!confirm('Translate this recipe to ' + (target==='he'?'Hebrew':'English') + '?')) return;
            translateBtn.disabled = true; translateBtn.textContent = 'Translating...';
            try{
                // collect pieces and translate sequentially
                const translated = { title:'', description:'', ingredients:[], instructions:[] };
                translated.title = await window.i18n.translateText(recipe.title, target);
                translated.description = await window.i18n.translateText(recipe.description||'', target);
                for(const ing of recipe.ingredients){
                    translated.ingredients.push(await window.i18n.translateText(ing, target));
                }
                for(const inst of recipe.instructions){
                    translated.instructions.push(await window.i18n.translateText(inst, target));
                }
                // apply
                if(elements.title) elements.title.textContent = translated.title || elements.title.textContent;
                if(elements.description) elements.description.textContent = translated.description || elements.description.textContent;
                if(elements.ingredientsList){
                    elements.ingredientsList.innerHTML = '';
                    translated.ingredients.forEach((ingredient, index) => {
                        const li = document.createElement('li');
                        li.className = 'checkbox-item';
                        li.innerHTML = `
                            <label class="checkbox-label">
                                <input type="checkbox" id="ing-${index}">
                                <span class="checkbox-custom"></span>
                                <span class="ingredient-text">${ingredient}</span>
                            </label>
                        `;
                        elements.ingredientsList.appendChild(li);
                    });
                }
                if(elements.instructionsList){
                    elements.instructionsList.innerHTML = '';
                    translated.instructions.forEach((instruction, index) => {
                        const li = document.createElement('li');
                        li.className = 'step-item';
                        li.innerHTML = `
                            <div class="step-num">${index + 1}</div>
                            <div class="step-text">${instruction}</div>
                        `;
                        elements.instructionsList.appendChild(li);
                    });
                }
                // cache
                try{ localStorage.setItem(cacheKey, JSON.stringify(translated)); }catch(e){/* ignore */}
                if(viewOriginalBtn) viewOriginalBtn.style.display = 'inline-block';
            }catch(e){
                alert('Translation failed. See console for details.');
                console.error(e);
            }finally{
                translateBtn.disabled = false;
                translateBtn.textContent = 'Translate';
            }
        });
    }

    if(viewOriginalBtn){
        viewOriginalBtn.addEventListener('click', function(){
            // reload original content from recipe object
            if(elements.title) elements.title.textContent = recipe.title;
            if(elements.description) elements.description.textContent = recipe.description || '';
            if(elements.ingredientsList){
                elements.ingredientsList.innerHTML = '';
                recipe.ingredients.forEach((ingredient, index) => {
                    const li = document.createElement('li');
                    li.className = 'checkbox-item';
                    li.innerHTML = `
                        <label class="checkbox-label">
                            <input type="checkbox" id="ing-${index}">
                            <span class="checkbox-custom"></span>
                            <span class="ingredient-text">${ingredient}</span>
                        </label>
                    `;
                    elements.ingredientsList.appendChild(li);
                });
            }
            if(elements.instructionsList){
                elements.instructionsList.innerHTML = '';
                recipe.instructions.forEach((instruction, index) => {
                    const li = document.createElement('li');
                    li.className = 'step-item';
                    li.innerHTML = `
                        <div class="step-num">${index + 1}</div>
                        <div class="step-text">${instruction}</div>
                    `;
                    elements.instructionsList.appendChild(li);
                });
            }
            viewOriginalBtn.style.display = 'none';
        });
    }
});
