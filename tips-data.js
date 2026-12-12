/**
 * Cooking tips page data.
 * Every tip is a pointer to a line Oriya wrote inside one of his recipes
 * (recipe id + field + line index), so the tips page always shows his exact words
 * (and the matching line of the built-in translation). Grouped by topic.
 * field: 'description' | 'ingredients' | 'instructions'
 */
const tipTopics = [
    { key: 'pasta', he: 'פסטה', en: 'Pasta' },
    { key: 'onions', he: 'בצל מקורמל וטיגון', en: 'Caramelized onion & frying' },
    { key: 'stock', he: 'ציר ותחליפים', en: 'Stock & swaps' },
    { key: 'fish', he: 'דגים', en: 'Fish' },
    { key: 'salads', he: 'סלטים וחמוצים', en: 'Salads & pickles' },
    { key: 'time', he: 'זמנים והגשה', en: 'Timing & serving' }
];

const tips = [
    { topic: 'pasta', recipe: 20, field: 'description', line: 0 },
    { topic: 'pasta', recipe: 18, field: 'instructions', line: 0 },
    { topic: 'pasta', recipe: 18, field: 'instructions', line: 8 },
    { topic: 'pasta', recipe: 20, field: 'ingredients', line: 10 },
    { topic: 'onions', recipe: 18, field: 'instructions', line: 2 },
    { topic: 'onions', recipe: 18, field: 'instructions', line: 5 },
    { topic: 'stock', recipe: 18, field: 'ingredients', line: 8 },
    { topic: 'stock', recipe: 22, field: 'ingredients', line: 8 },
    { topic: 'stock', recipe: 20, field: 'instructions', line: 4 },
    { topic: 'fish', recipe: 21, field: 'ingredients', line: 4 },
    { topic: 'fish', recipe: 21, field: 'instructions', line: 7 },
    { topic: 'salads', recipe: 16, field: 'description', line: 0 },
    { topic: 'salads', recipe: 16, field: 'instructions', line: 1 },
    { topic: 'salads', recipe: 16, field: 'instructions', line: 4 },
    { topic: 'salads', recipe: 16, field: 'ingredients', line: 3 },
    { topic: 'time', recipe: 19, field: 'description', line: 0 },
    { topic: 'time', recipe: 19, field: 'instructions', line: 7 }
];

if (typeof module !== 'undefined') module.exports = { tipTopics, tips };
