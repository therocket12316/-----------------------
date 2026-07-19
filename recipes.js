/**
 * Oriya's Table - Central Recipe Database.
 *
 * Add new recipes by creating a new object in this array.
 * Each recipe only needs a few required fields:
 * - id
 * - title
 * - dietaryCategory
 * - cuisineCategory
 * - description
 * - ingredients
 * - instructions
 *
 * The UI will automatically pick up the new values.
 */

const recipeCategories = {
    dietary: [
        { value: 'all', label: 'All' },
        { value: 'dairy', label: 'Dairy' },
        { value: 'parve', label: 'Parve' },
        { value: 'meat', label: 'Meat' }
    ],
    cuisine: [
        { value: 'all', label: 'All' },
        { value: 'italian', label: 'Italian' },
        { value: 'asian', label: 'Asian' },
        { value: 'middle-eastern', label: 'Middle Eastern' }
    ]
};

/**
 * Template for a recipe object.
 * Copy this structure when adding a new recipe.
 */
const recipeTemplate = {
    id: 999,
    title: 'Recipe Name',
    category: 'Category Name',
    dietaryCategory: 'meat',
    cuisineCategory: 'asian',
    filterCategories: ['meat', 'asian'],
    image: 'Image Label',
    description: 'Short description of the recipe.',
    prepTime: '10 mins',
    cookTime: '15 mins',
    servings: 2,
    difficulty: 'Easy',
    ingredients: [
        'Ingredient 1',
        'Ingredient 2'
    ],
    instructions: [
        'Step 1',
        'Step 2'
    ]
};

const recipes = [
    {
    id: 1,
    title: "French Onion Pasta",
    category: "Italian",
    dietaryCategory: "dairy",
    cuisineCategory: "italian",
    filterCategories: ["dairy", "italian"],
    tags: ["dairy", "italian", "pasta", "onion"],
    image: "original french onion pasta.jpeg",
    description: "A rich and creamy pasta inspired by classic French onion soup, featuring caramelized onions, Gruyere, Parmesan, and a velvety sauce.",
    prepTime: "20 mins",
    cookTime: "40 mins",
    servings: 4,
    difficulty: "Medium",
    ingredients: [
        "500g spaghetti",
        "3 white onions, thinly sliced",
        "6 cloves garlic, minced",
        "1/3 cup flour",
        "2 tbsp brandy or white wine",
        "1/2 cup chicken stock",
        "1 tbsp balsamic glaze",
        "1/2 cup heavy cream",
        "Parmesan cheese, to taste",
        "Gruyere cheese, to taste",
        "5 tbsp butter",
        "Black pepper, to taste",
        "Spring onions, for garnish",
        "Bread crumbs, for garnish"
    ],
    instructions: [
        "Heat a large pan over medium heat and sauté the sliced onions until deeply caramelized and golden brown.",
        "Add the minced garlic and cook for 1 minute until fragrant.",
        "Stir in the flour and cook for 1–2 minutes to create a roux.",
        "Deglaze the pan with the brandy or white wine, scraping up any browned bits from the bottom.",
        "Gradually whisk in the chicken stock until the sauce is smooth.",
        "Add the balsamic glaze, heavy cream, Parmesan cheese, and Gruyere cheese. Stir until melted and combined.",
        "Season with black pepper to taste.",
        "Cook the spaghetti according to the package instructions until al dente. Reserve some pasta water before draining.",
        "Add the cooked spaghetti to the sauce along with a splash of reserved pasta water and the butter. Toss until creamy and well coated.",
        "Serve immediately and garnish with spring onions and bread crumbs."
    ]
    },
    {
        id: 2,
        title: "Teriyaki Glazed Salmon",
        category: "Asian",
        dietaryCategory: "meat",
        cuisineCategory: "asian",
        filterCategories: ["meat", "asian"],
        tags: ["meat", "asian"],
        image: "Teriyaki Salmon",
        description: "Tender, flaky pan-seared salmon fillets glazed with a rich homemade teriyaki sauce.",
        prepTime: "10 mins",
        cookTime: "15 mins",
        servings: 2,
        difficulty: "Easy",
        ingredients: [
            "2 fresh salmon fillets",
            "1/4 cup soy sauce",
            "1/4 cup water",
            "2 tbsp honey",
            "1 clove garlic",
            "1 tsp fresh ginger"
        ],
        instructions: [
            "Mix the sauce ingredients.",
            "Cook the glaze until thick.",
            "Sear the salmon and coat with glaze."
        ]
    },
    {
        id: 3,
        title: "Creamy Mushroom Risotto",
        category: "Italian",
        dietaryCategory: "dairy",
        cuisineCategory: "italian",
        filterCategories: ["dairy", "italian"],
        tags: ["dairy", "italian"],
        image: "Mushroom Risotto",
        description: "A luxurious, comforting Italian classic with mushrooms, butter, and Parmesan.",
        prepTime: "15 mins",
        cookTime: "30 mins",
        servings: 3,
        difficulty: "Medium",
        ingredients: [
            "1.5 cups Arborio rice",
            "300g mixed mushrooms",
            "4 cups broth",
            "1/2 cup white wine",
            "1/2 cup Parmesan",
            "2 tbsp butter"
        ],
        instructions: [
            "Cook the mushrooms.",
            "Toast the rice and add wine.",
            "Slowly add broth until creamy.",
            "Stir in Parmesan and serve."
        ]
    },
    {
    id: 4,
    title: "Garlic Butter and Cheese Pull-Apart Focaccia Rolls",
    category: "Italian",
    dietaryCategory: "dairy",
    cuisineCategory: "italian",
    filterCategories: ["dairy", "italian"],
    tags: ["dairy", "italian", "bread", "cheese", "garlic"],
    image: "garlic bread.jpeg",
    description: "Soft and fluffy focaccia rolls filled with garlic butter, melted mozzarella, and Parmesan cheese, baked until golden and perfect for pulling apart.",
    prepTime: "3 hours",
    cookTime: "30 mins",
    servings: 15,
    difficulty: "Medium",
    ingredients: [
        "1 batch focaccia dough",
        "115g garlic butter, grated and frozen",
        "125g low-moisture mozzarella cheese, grated",
        "40g Parmesan cheese, finely grated",
        "6 tbsp salted butter",
        "5-6 cloves garlic, finely minced",
        "1 tsp dried garlic granules",
        "1 1/2 tbsp fresh parsley, finely chopped",
        "2 tbsp Parmesan cheese, reserved for garnish"
    ],
    instructions: [
        "Prepare a batch of same-day focaccia dough.",
        "During the stretch and folds, add half of the frozen grated garlic butter over the dough and fold it in.",
        "Wait 15 minutes, then repeat with the remaining garlic butter while keeping it frozen between folds.",
        "Allow the dough to rest at room temperature for 1 to 1.5 hours.",
        "Melt the salted butter, minced garlic, and garlic granules in a small pan over medium heat.",
        "Simmer for 1-2 minutes, then mix in the chopped parsley to create the garlic butter sauce.",
        "Brush some of the garlic butter sauce onto the size of a 9x13 inch baking tray.",
        "Place the dough onto the buttered surface and gently stretch it into an even rectangle using buttered fingers.",
        "Cut the dough into 15 evenly sized pieces by dividing it into 3 rows and 5 rows.",
        "Coat each piece with garlic butter sauce and arrange them in a 3x5 formation in a parchment-lined baking tray.",
        "Cover and let the dough proof at room temperature for 1 to 1.5 hours.",
        "Sprinkle half of the mozzarella and Parmesan cheese over the dough and gently dimple the surface.",
        "Bake on the lowest oven rack at 220°C (430°F) for 12 minutes.",
        "Remove from the oven and add the remaining cheese, keeping some Parmesan aside for garnish.",
        "Bake for another 8-10 minutes until golden and fully cooked.",
        "Brush with the remaining garlic butter sauce and sprinkle with the reserved Parmesan.",
        "Pull apart into individual rolls and serve warm."
    ]
    },
    {
    id: 5,
    title: "Rich Creamy Orange Vegetable Soup",
    category: "Soup",
    dietaryCategory: "dairy",
    cuisineCategory: "mediterranean",
    filterCategories: ["dairy", "mediterranean"],
    tags: ["dairy", "soup", "vegetables", "sweet potato", "creamy"],
    image: "orange soup.jpeg",
    description: "A comforting and velvety orange soup made with sweet potatoes, pumpkin, carrots, and leeks, blended with cream for a rich and smooth texture.",
    prepTime: "15 mins",
    cookTime: "1.5 hours",
    servings: 12,
    difficulty: "Easy",
    ingredients: [
        "2 leeks, roughly chopped",
        "6 cloves garlic, roughly chopped",
        "2 large sweet potatoes, cubed",
        "2 pieces pumpkin, cubed",
        "2 large potatoes, cubed",
        "4 large carrots, roughly chopped",
        "4 tbsp olive oil",
        "4 tbsp butter (optional, can be omitted for a vegan/pareve version)",
        "Water, enough to almost cover the vegetables",
        "Salt, to taste",
        "1 tsp white pepper",
        "1 tsp nutmeg",
        "2 sprigs fresh thyme, leaves only",
        "500ml cooking cream or heavy cream"
    ],
    instructions: [
        "Wash, peel, and cut all the vegetables in advance.",
        "In a large pot, gently heat the olive oil and butter. Add the leeks and garlic and sauté until the leeks become slightly translucent without browning.",
        "Add the remaining vegetables and season with salt, white pepper, thyme, and nutmeg.",
        "Add water until the vegetables are almost covered. Bring to a gentle boil, cover, and cook for about 1 hour or until all vegetables are very soft.",
        "Add the cream and blend the soup with an immersion blender until completely smooth and creamy.",
        "Serve with croutons or soup almonds, and optionally garnish with black pepper, chopped chives, and a drizzle of cream."
    ]
    },
    {
        id: 6,
        title: "Honey Garlic Shrimp Noodles",
        category: "Asian",
        dietaryCategory: "meat",
        cuisineCategory: "asian",
        filterCategories: ["meat", "asian"],
        tags: ["meat", "asian"],
        image: "Shrimp Noodles",
        description: "Stir-fried noodles with shrimp, vegetables, and a sweet garlic sauce.",
        prepTime: "15 mins",
        cookTime: "10 mins",
        servings: 2,
        difficulty: "Easy",
        ingredients: [
            "250g noodles",
            "300g shrimp",
            "1 cup snap peas",
            "3 tbsp soy sauce",
            "3 tbsp honey",
            "4 cloves garlic"
        ],
        instructions: [
            "Cook the noodles.",
            "Sear the shrimp and vegetables.",
            "Toss with sauce and noodles."
        ]
    },
    {
    id: 7,
    title: 'Ditalini Pasta with Cherry Tomato Cream and Burrata',
    category: 'Italian',
    dietaryCategory: 'dairy',
    cuisineCategory: 'italian',
    filterCategories: ['dairy', 'italian'],
    image: 'pasta pic.jpeg',
    description: 'A beautiful pasta dish for a special date night.',
    prepTime: '45 mins',
    cookTime: '20 mins',
    servings: 2,
    difficulty: 'Easy',
    ingredients: [
        '450g ditalini pasta',
        '1 box cherry tomatoes (halved)',
        '4 garlic cloves (minced)',
        '1/4 cup olive oil (plus a little extra for serving)',
        '1/2 cup white wine',
        '1/2 cup tomato sauce',
        '1 cup heavy cream',
        '1/2 cup Parmesan (grated, plus more for serving)',
        'Salt and black pepper (to taste)',
        '1 burrata cheese ball (for serving)',
        'A pinch of nutmeg'
    ],
    instructions: [
        'Cook the pasta in a pot of salted water according to the package instructions until al dente. Reserve 1 cup of pasta water, drain, and set aside.',
        'Heat olive oil in a large pan over medium heat and sauté the garlic for 1 minute until fragrant.',
        'Add the cherry tomatoes and cook for 5–7 minutes, until they soften and start to burst.',
        'Add the white wine and cook for 2–3 minutes, until the liquid reduces by about half.',
        'Add the tomato sauce and cook for 2 minutes, stirring.',
        'Add the heavy cream, stir until smooth, and bring to a gentle simmer.',
        'Add a little pasta water until the sauce reaches your desired consistency.',
        'Season with salt, pepper, and nutmeg to taste.',
        'Add the Parmesan and the pasta, and cook for 2 minutes, stirring.',
        'Serve topped with burrata, a drizzle of olive oil, extra Parmesan, and fresh herbs.'
    ]
    },
    {
        id: 8,
        title: 'Creamy Sweet Potato Pasta with Parmesan',
        category: 'Italian',
        dietaryCategory: 'dairy',
        cuisineCategory: 'italian',
        filterCategories: ['dairy', 'italian'],
        image: 'sweet potato pasta.jpeg',
        description: 'A rich and cozy pasta with roasted sweet potato, silky cream, and a touch of nutmeg.',
        prepTime: '45 mins',
        cookTime: '20 mins',
        servings: 4,
        difficulty: 'Medium',
        ingredients: [
            '1 small sweet potato (cut into cubes)',
            '2 tbsp date syrup',
            '2 garlic cloves (whole)',
            '2 shallots (sliced)',
            '250ml cooking cream',
            '1 package pasta (preferably farfalle)',
            '1/2 cup white wine',
            'A pinch of nutmeg',
            'Salt',
            'Black pepper (to taste)',
            'Parmesan (to taste, preferably generous)'
        ],
        instructions: [
            'Boil the sweet potato cubes in warm water for 5 minutes after the water starts boiling.',
            'Drain the sweet potato and let it cool in the freezer for 10 minutes.',
            'Preheat the oven to 150°C.',
            'Toss the sweet potato cubes with date syrup and a little Parmesan in a bowl.',
            'Spread the sweet potato on a baking tray lined with parchment and roast until lightly browned.',
            'Cook the pasta until al dente, one minute less than the package instructions, and reserve 1 cup of the pasta water.',
            'In a pan, sauté the shallots and garlic for 1 minute, add the wine, and bring to a boil.',
            'Add the roasted sweet potato and stir together.',
            'Season with a little nutmeg, salt, and pepper.',
            'Add the cream, bring to a boil, and add the reserved pasta water.',
            'Cook for a few minutes until the sauce begins to thicken.',
            'Add Parmesan gradually while stirring until the sauce becomes creamy.',
            'Add the pasta to the pan and toss until coated in the sauce.',
            'Serve warm with extra Parmesan if desired.'
        ]
    },
    {
        id: 9,
        title: 'Slow-Braised Beef with Root Vegetables and Red Wine',
        category: 'Middle Eastern',
        dietaryCategory: 'meat',
        cuisineCategory: 'middle-eastern',
        filterCategories: ['meat', 'middle-eastern'],
        image: 'asado in oven.jpeg',
        description: 'Tender braised beef with sweet root vegetables and a rich red wine sauce.',
        prepTime: '15 mins',
        cookTime: '4 hrs 15 mins',
        servings: 4,
        difficulty: 'Medium',
        ingredients: [
            '1 parsley root (cut into small pieces)',
            '300g Jerusalem artichokes (cut into small pieces)',
            '2 carrots (cut into small pieces)',
            '1 onion (cut into small pieces)',
            '3 tbsp olive oil',
            '1kg beef chuck roast (bone-in, or a similar cut)',
            '1 tbsp black pepper (freshly ground, to taste)',
            '1 tsp coarse salt (carefully)',
            '1 cup dry red wine'
        ],
        instructions: [
            'Cut the parsley root, Jerusalem artichokes, carrots, and onion into small pieces.',
            'Drizzle olive oil in the bottom of a baking dish and spread the chopped vegetables over it.',
            'Season the beef generously with black pepper and a little coarse salt on all sides.',
            'Place the meat in the center of the dish over the vegetables.',
            'Pour the red wine around the beef in the dish.',
            'Cover the dish tightly with baking paper and then seal it well with a double layer of foil.',
            'Bake in a preheated oven at 180°C for 4 hours, until the beef is very tender.'
        ]
    },
    {
        id: 10,
        title: 'Cucumber Salad',
        category: 'Middle Eastern',
        dietaryCategory: 'parve',
        cuisineCategory: 'middle-eastern',
        filterCategories: ['parve', 'middle-eastern'],
        image: 'סלט מלפפון.jpeg',
        description: 'A crisp cucumber salad with garlic, dill, sesame, and a light soy dressing.',
        prepTime: '10 mins',
        cookTime: '0 mins',
        servings: 2,
        difficulty: 'Easy',
        ingredients: [
            '2 large cucumbers',
            '1 handful fresh dill',
            '1 garlic clove (crushed)',
            '1 1/2 tbsp soy sauce',
            '1 heaped tsp sesame seeds',
            'A pinch of salt'
        ],
        instructions: [
            'Slice the cucumbers into very thin, long diagonal slices.',
            'Place the cucumbers, dill, garlic, soy sauce, sesame seeds, and salt in a container with a lid.',
            'Mix well and let the salad rest for 5 minutes before serving.'
        ]
    },
    {
        id: 11,
        title: 'Traditional Pad Thai',
        category: 'Asian',
        dietaryCategory: 'meat',
        cuisineCategory: 'asian',
        filterCategories: ['meat', 'asian'],
        image: 'פאד תאי.jpeg',
        description: 'A classic stir-fried noodle dish with tender chicken, vegetables, and a rich savory sauce.',
        prepTime: '15 mins',
        cookTime: '15 mins',
        servings: 4,
        difficulty: 'Medium',
        ingredients: [
            '500g chicken breast',
            '2 tbsp olive oil',
            '2 tbsp soy sauce',
            '4 tbsp cornstarch',
            '3 tbsp peanut butter',
            '10 tbsp soy sauce',
            '3 tbsp rice vinegar',
            '4 tbsp brown sugar',
            '14 tbsp water',
            '4 tsp chili sauce',
            '2 carrots (cut into thin strips)',
            '4 cups shredded cabbage',
            '2 red bell peppers (cut into thin strips)',
            '2 spring onions',
            '2 cups bean sprouts',
            '2 garlic cloves',
            '2 eggs',
            '500g noodles (pre-cooked)',
            '2 chili peppers (optional)'
        ],
        instructions: [
            'Marinate the chicken with olive oil, soy sauce, cornstarch, and a little baking soda if using, then chill for 20 minutes.',
            'Mix all the sauce ingredients in a separate bowl.',
            'Pan-fry the chicken until lightly browned, then move it to the side of the pan and add the beaten eggs.',
            'Add the vegetables and stir-fry for about 2 minutes.',
            'Pour in the sauce and mix well.',
            'Add the noodles and toss until evenly coated.',
            'Finish with spring onions and serve with extra toppings if desired.'
        ]
    },
    {
        id: 12,
        title: 'Beef Stew with Red Wine, Mushrooms and Chestnuts',
        category: 'Middle Eastern',
        dietaryCategory: 'meat',
        cuisineCategory: 'middle-eastern',
        filterCategories: ['meat', 'middle-eastern'],
        image: 'צלי בקר.jpeg',
        description: 'A slow-cooked beef stew with rich red wine, mushrooms, chestnuts, and tender vegetables.',
        prepTime: '20 mins',
        cookTime: '6 hrs',
        servings: 8,
        difficulty: 'Medium',
        ingredients: [
            '2kg beef shoulder roast',
            '1 parsley root',
            '1 celery root',
            '1 white onion',
            '2 tbsp tomato paste',
            '240g concentrated tomato puree',
            '2 tbsp date syrup',
            '1 tsp turmeric',
            '1 cup red wine',
            '2 liters water',
            '2 bay leaves',
            '2 trays mushrooms',
            '200g roasted chestnuts',
            '2 red onions',
            '2 potatoes',
            '2 cups cornstarch',
            '5 garlic cloves',
            '1 1/2 cups red wine',
            '1 tsp salt',
            '1 tsp black pepper'
        ],
        instructions: [
            'Brown the beef in a hot pan with a little oil until deeply colored on all sides.',
            'Add the date syrup, tomato paste, tomato puree, bay leaves, and turmeric.',
            'Add the parsley root, celery root, and whole onion, then pour in the water and red wine.',
            'Bring to a boil, reduce the heat, and simmer for 3 to 4 hours until the beef is very tender.',
            'Cool the meat, slice it, and save the broth for later.',
            'Reheat the broth, thicken it with cornstarch, and add the mushrooms, potatoes, chestnuts, onions, garlic, salt, and pepper.',
            'Arrange the sliced beef over the vegetables, pour over the broth, and simmer until the sauce thickens.'
        ]
    },
    {
        id: 13,
        title: 'One-Pot Pasta with Tomato Sauce and Sausages',
        category: 'Italian',
        dietaryCategory: 'meat',
        cuisineCategory: 'italian',
        filterCategories: ['meat', 'italian'],
        image: 'פסטה נקניקיות.jpeg',
        description: 'A cozy one-pot pasta with sausages, tomato sauce, and plenty of flavor.',
        prepTime: '10 mins',
        cookTime: '20 mins',
        servings: 4,
        difficulty: 'Easy',
        ingredients: [
            '500g pasta',
            '3 tbsp olive oil',
            '1 white onion (chopped)',
            '4 garlic cloves (crushed)',
            '1 heaped tsp chicken stock powder',
            '2 tbsp sweet paprika',
            '1 tsp salt',
            '1/2 tsp black pepper',
            '1 tbsp sugar',
            '250g very concentrated tomato sauce',
            '2 tbsp pasta sauce',
            '1 package sausages (sliced)',
            '1 liter boiling water'
        ],
        instructions: [
            'Heat olive oil in a deep pot until very hot.',
            'Add the onion and garlic and cook gently for 1 minute.',
            'Add the sliced sausages and cook until they begin to brown.',
            'Stir in the paprika, salt, pepper, stock powder, and sugar.',
            'Add the tomato sauces and stir together.',
            'Scatter the dry pasta over the mixture, then pour in the boiling water until fully covered plus 1 cm.',
            'Cook while stirring every 2 minutes until the pasta is tender and the sauce is creamy.'
        ]
    },
    {
        id: 14,
        title: 'Classic Italian Bolognese',
        category: 'Italian',
        dietaryCategory: 'meat',
        cuisineCategory: 'italian',
        filterCategories: ['meat', 'italian'],
        image: 'בולונז איטלקי.jpeg',
        description: 'A rich and comforting classic with slow-simmered beef, vegetables, and tomato sauce.',
        prepTime: '20 mins',
        cookTime: '1 hr 50 mins',
        servings: 4,
        difficulty: 'Medium',
        ingredients: [
            '1 medium carrot (finely chopped)',
            '1 medium onion (finely chopped)',
            '1 celery stalk (finely chopped)',
            '3 garlic cloves (crushed)',
            '1/2 cup red or rosé wine',
            '400g crushed tomatoes',
            '3 tbsp tomato paste',
            '3 tbsp pasta sauce',
            '500g ground beef',
            '1/2 cup pasta water',
            'Salt (to taste)',
            'Black pepper (to taste)'
        ],
        instructions: [
            'Brown the ground beef in a pot until it develops a deep brown color.',
            'Add the chopped onion, carrot, celery, and garlic, and cook for 2 minutes while stirring.',
            'Pour in the wine and scrape up the browned bits from the bottom of the pot.',
            'Add the tomato paste, pasta sauce, crushed tomatoes, and pasta water.',
            'Simmer over low heat for 1 hour and 30 minutes, stirring every 5 minutes, until the sauce is thick and rich.'
        ]
    }
];
