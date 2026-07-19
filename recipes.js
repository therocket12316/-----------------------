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
        { value: 'Middle Eastern', label: 'Middle Eastern' }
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
    dietaryCategory: "fish",
    cuisineCategory: "asian",
    filterCategories: ["fish", "asian"],
    tags: ["fish", "salmon", "asian", "teriyaki"],
    image: "Teriyaki Glazed Salmon.jpeg",
    description: "A tender salmon fillet coated in a sweet and savory teriyaki glaze, creating a perfectly caramelized and flavorful dish.",
    prepTime: "10 mins",
    cookTime: "15 mins",
    servings: 4,
    difficulty: "Easy",
    ingredients: [
        "4 salmon fillets",
        "1/3 cup soy sauce",
        "2 tbsp honey",
        "2 tbsp brown sugar",
        "2 tbsp mirin or rice vinegar",
        "2 cloves garlic, minced",
        "1 tsp fresh ginger, grated",
        "1 tbsp sesame oil",
        "1 tbsp cornstarch mixed with 2 tbsp water",
        "1 tbsp sesame seeds, for garnish",
        "2 green onions, sliced, for garnish"
    ],
    instructions: [
        "Pat the salmon fillets dry and season lightly with black pepper.",
        "In a bowl, mix together soy sauce, honey, brown sugar, mirin, garlic, ginger, and sesame oil to create the teriyaki sauce.",
        "Place the salmon in the sauce and marinate for 15-30 minutes if desired.",
        "Heat a pan over medium-high heat and sear the salmon fillets for 3-4 minutes on each side until golden.",
        "Pour the remaining teriyaki sauce into the pan and simmer until slightly reduced.",
        "Add the cornstarch slurry and stir until the glaze becomes thick and glossy.",
        "Coat the salmon with the teriyaki glaze and cook until the salmon is tender and flakes easily.",
        "Garnish with sesame seeds and sliced green onions before serving."
    ]
    },
    {
    id: 3,
    title: "Creamy Mushroom Risotto",
    category: "Italian",
    dietaryCategory: "dairy",
    cuisineCategory: "italian",
    filterCategories: ["dairy", "italian"],
    tags: ["dairy", "italian", "risotto", "mushrooms"],
    image: "mushroom risotto.jpeg",
    description: "A rich and creamy Italian risotto made with a blend of mushrooms, white wine, Parmesan, and butter, creating a luxurious and comforting dish.",
    prepTime: "10 mins",
    cookTime: "35 mins",
    servings: 4,
    difficulty: "Medium",
    ingredients: [
        "500ml cooking cream",
        "1/2 cup white wine",
        "1/2 cup Grana Padano or Parmesan cheese, grated",
        "2 packs mushrooms, thinly sliced (preferably a mix of champignon and portobello)",
        "500g risotto rice",
        "1 liter vegetable stock (warm) or water with 1 heaped tsp pareve chicken soup powder",
        "100g cold butter, cut into cubes",
        "4 cloves garlic, crushed",
        "1/8 tsp nutmeg",
        "Black pepper, to taste",
        "Salt, to taste",
        "Olive oil for cooking"
    ],
    instructions: [
        "Heat a large pot over high heat with a little olive oil until the oil is slightly steaming.",
        "Add the mushrooms and sauté until they reduce slightly, about 2 minutes.",
        "Add the garlic and spices and stir well.",
        "Pour in the white wine and cook until the mushrooms soften and the wine evaporates, about 30-60 seconds.",
        "Add the risotto rice and stir continuously for about 2 minutes to lightly toast the grains.",
        "Add enough warm stock to cover the rice, stir, cover the pot, and reduce the heat to medium.",
        "Continue adding stock gradually each time the liquid is absorbed, stirring occasionally, until the rice is fully cooked and creamy.",
        "When the stock is finished, add the Parmesan cheese, adjust seasoning, and then mix in the cooking cream.",
        "Stir well until the risotto becomes rich, smooth, and creamy.",
        "Remove from heat, add the cold butter and additional Parmesan cheese, and stir until the butter melts completely."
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
    title: "Tender Crispy Salmon",
    category: "Seafood",
    dietaryCategory: "fish",
    cuisineCategory: "mediterranean",
    filterCategories: ["fish", "mediterranean"],
    tags: ["fish", "salmon", "crispy", "air fryer"],
    image: "crispy air fried salmon.jpeg",
    description: "A juicy and tender salmon schnitzel with a crispy golden coating, combining a flavorful teriyaki mustard marinade with a crunchy seasoned crust.",
    prepTime: "5 mins",
    cookTime: "15 mins",
    servings: 4,
    difficulty: "Easy",
    ingredients: [
        "1 egg",
        "1/2 cup teriyaki sauce",
        "1 tsp Dijon mustard",
        "1 tsp whole grain mustard",
        "1 tbsp mayonnaise",
        "1/2 cup golden breadcrumbs",
        "1/2 cup white breadcrumbs",
        "2 tbsp cornstarch",
        "1 tsp baking powder",
        "1/2 tsp paprika",
        "A pinch of salt",
        "A pinch of black pepper",
        "1/2 tsp garlic seasoning",
        "1 tbsp sesame seeds",
        "4 salmon fillet slices"
    ],
    instructions: [
        "In a bowl, whisk the egg and gradually add the remaining wet coating ingredients while mixing until smooth and combined.",
        "In a separate bowl, mix all the dry coating ingredients together.",
        "Dip each salmon fillet slice into the wet coating, then coat thoroughly with the dry breadcrumb mixture.",
        "Place the coated salmon in an air fryer and lightly spray both sides with oil to help the coating stick and crisp.",
        "Cook in the air fryer for 12-15 minutes, flipping the salmon near the end of cooking until golden and cooked through."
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
        cuisineCategory: 'Middle Eastern',
        filterCategories: ['meat', 'Middle Eastern'],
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
        cuisineCategory: 'Middle Eastern',
        filterCategories: ['parve', 'Middle Eastern'],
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
        cuisineCategory: 'Middle Eastern',
        filterCategories: ['meat', 'Middle Eastern'],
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
    },
    {
    id: 15,
    title: "Grilled Chicken Thighs",
    category: "Israeli",
    dietaryCategory: "meat",
    cuisineCategory: "Middle Eastern",
    filterCategories: ["meat", "Middle Eastern"],
    tags: ["meat", "chicken", "grilled", "bbq", "israeli"],
    image: "Grilled Chicken Thighs.jpeg",
    description: "Juicy grilled chicken thighs marinated in a flavorful sweet and savory sauce with Szechuan sauce, plum sauce, teriyaki, and spices, perfect for a barbecue meal.",
    prepTime: "1 hour 15 mins",
    cookTime: "25 mins",
    servings: 4,
    difficulty: "Easy",
    ingredients: [
        "1 kg chicken thighs (boneless, skinless)",
        "2 tbsp Szechuan sauce",
        "2 tbsp plum sauce",
        "1 tsp black pepper",
        "1 tsp coarse salt",
        "1 tsp paprika",
        "1 tbsp chicken thigh seasoning blend",
        "1 large onion, cut into wedges",
        "2 tbsp ketchup",
        "2 tbsp teriyaki sauce"
    ],
    instructions: [
        "Mix all marinade ingredients together in a large bowl.",
        "Add the chicken thighs to the marinade and mix well until fully coated.",
        "Cover and refrigerate for at least 1-2 hours to allow the flavors to absorb.",
        "Remove the chicken from the refrigerator and place on a hot grill.",
        "Grill over medium heat until fully cooked and nicely charred.",
        "For extra juicy results, cook slowly over lower heat or raise the grill rack to allow a longer cooking process.",
        "Serve hot with your favorite side dishes."
    ]
    }
];
