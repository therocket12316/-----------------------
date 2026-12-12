// Loads the site's recipe data into Node (used by the build and by checks).
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
global.window = {};
const code = fs.readFileSync(path.join(root, 'recipes.js'), 'utf8') + '\n' +
  fs.readFileSync(path.join(root, 'recipe-translations.js'), 'utf8') + '\n' +
  'module.exports = { recipes, recipeCategories, getRecipeLang, getRecipeTranslation, getRecipeView, recipeSlug, recipePageUrl };';
const m = { exports: {} };
new Function('module', 'require', code)(m, require);
module.exports = m.exports;
