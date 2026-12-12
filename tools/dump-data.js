// Prints the recipe data the page builder needs, as JSON (both languages per recipe).
const d = require('./load-data.js');

const out = d.recipes
  .filter((r) => r.id !== 999)
  .map((r) => {
    const views = {};
    for (const lang of ['he', 'en']) {
      const v = d.getRecipeView(r, lang);
      views[lang] = {
        displayLang: v.displayLang,
        isTranslated: v.isTranslated,
        title: v.title || '',
        description: v.description || '',
        ingredients: v.ingredients || [],
        instructions: v.instructions || [],
        prepTime: v.prepTime ?? null,
        cookTime: v.cookTime ?? null,
        totalTime: v.totalTime ?? null,
        servings: v.servings ?? null,
        difficulty: v.difficulty ?? null,
        url: d.recipePageUrl(r, lang)
      };
    }
    return {
      id: r.id,
      lang: d.getRecipeLang(r),
      image: r.image || '',
      dietaryCategory: r.dietaryCategory || '',
      cuisineCategory: r.cuisineCategory || '',
      hasTranslation: Boolean(d.getRecipeTranslation(r, d.getRecipeLang(r) === 'he' ? 'en' : 'he')),
      views
    };
  });

process.stdout.write(JSON.stringify(out));
