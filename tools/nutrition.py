"""
Nutrition per serving for every recipe on Oriya's Table.

How it works:
  1. FOODS holds standard values per 100 g of each raw ingredient
     (kcal, protein g, carbs g, fat g), rounded from common food tables (USDA-style).
  2. RECIPES lists, for each recipe id, its number of servings and the grams of each
     ingredient. Where the recipe says "to taste" or "1 package", the grams are a
     normal home amount (written in the comment next to it).
  3. per_serving(id) adds everything up and divides by the servings.

The numbers are an ESTIMATE (the site says so). Salt, spices and water count as ~0.
To change a recipe: edit its grams here, then run  python3 tools/build.py
"""

# kcal, protein, carbs, fat  per 100 g
FOODS = {
    'pasta_dry': (371, 13, 75, 1.5),
    'rice_dry': (360, 6.7, 80, 0.6),
    'lentils_dry': (352, 24.6, 63, 1.1),
    'noodles_cooked': (138, 4.5, 25, 2),
    'flour': (364, 10, 76, 1),
    'bread_crumbs': (395, 13, 72, 5),
    'bun': (270, 9, 49, 4),
    'baguette': (270, 9, 52, 3),
    'focaccia_dough': (290, 8, 57, 3),   # flour + water + a little oil, per 100 g of dough
    'cornstarch': (381, 0.3, 91, 0.1),
    'sugar': (387, 0, 100, 0),
    'honey': (304, 0.3, 82, 0),
    'date_syrup': (293, 1.5, 72, 0),
    'balsamic_glaze': (250, 0.5, 60, 0),
    'oil': (884, 0, 0, 100),
    'butter': (717, 0.9, 0.1, 81),
    'margarine': (717, 0.2, 0.7, 80),
    'heavy_cream': (340, 2.8, 2.8, 36),
    'cooking_cream': (160, 3, 4, 15),     # Israeli cooking cream, about 15% fat
    'soy_cream': (175, 2.5, 2, 17),
    'parmesan': (420, 36, 3, 28),
    'gruyere': (413, 30, 0.4, 32),
    'mozzarella': (300, 24, 3, 22),
    'burrata': (300, 17, 2, 25),
    'egg': (143, 12.6, 0.7, 9.5),
    'mayo': (680, 1, 0.6, 75),
    'peanut_butter': (588, 25, 20, 50),
    'sesame_seeds': (573, 18, 23, 50),
    'chestnuts': (245, 3.2, 53, 2.2),
    'salmon': (208, 20, 0, 13),
    'tilapia': (96, 20, 0, 1.7),
    'chicken_breast': (120, 22.5, 0, 2.6),
    'chicken_thigh': (150, 18, 0, 8),       # boneless, skinless
    'chicken_skin_on': (200, 17.5, 0, 14.5),  # thighs/drumsticks with skin, edible part
    'beef_chuck': (250, 18, 0, 20),
    'beef_shoulder': (215, 19, 0, 15),
    'ground_beef': (215, 18.6, 0, 15),
    'angus_patty': (250, 17, 0, 20),
    'sausages': (250, 11, 3, 22),
    'wine': (83, 0.1, 2.6, 0),
    'stock': (6, 0.5, 0.5, 0.2),
    'soy_sauce': (53, 8, 5, 0.6),
    'teriyaki': (100, 5, 19, 0),
    'mirin': (240, 0.2, 43, 0),
    'sweet_chili': (200, 0.4, 50, 0.3),
    'chili_sauce': (93, 2, 19, 1),
    'plum_sauce': (184, 0.9, 43, 1),
    'szechuan_sauce': (150, 1, 30, 2),
    'ketchup': (101, 1, 27, 0.1),
    'mustard': (66, 4, 6, 4),
    'vinegar': (18, 0, 0.5, 0),
    'lemon_juice': (22, 0.4, 7, 0.2),
    'tomato_paste': (82, 4.3, 19, 0.5),
    'tomato_sauce': (30, 1.5, 6, 0.2),
    'crushed_tomatoes': (32, 1.6, 7, 0.3),
    'paprika': (282, 14, 54, 13),
    'onion': (40, 1.1, 9.3, 0.1),
    'garlic': (149, 6.4, 33, 0.5),
    'shallot': (72, 2.5, 17, 0.1),
    'leek': (61, 1.5, 14, 0.3),
    'green_onion': (32, 1.8, 7, 0.2),
    'mushrooms': (22, 3.1, 3.3, 0.3),
    'potato': (77, 2, 17, 0.1),
    'sweet_potato': (86, 1.6, 20, 0.1),
    'pumpkin': (26, 1, 6.5, 0.1),
    'carrot': (41, 0.9, 10, 0.2),
    'parsley_root': (55, 2, 12, 0.5),
    'celery_root': (42, 1.5, 9, 0.3),
    'celery': (16, 0.7, 3, 0.2),
    'jerusalem_artichoke': (73, 2, 17, 0),
    'zucchini': (17, 1.2, 3.1, 0.3),
    'bell_pepper': (31, 1, 6, 0.3),
    'cabbage': (25, 1.3, 5.8, 0.1),
    'cauliflower': (25, 1.9, 5, 0.3),
    'kohlrabi': (27, 1.7, 6, 0.1),
    'cucumber': (15, 0.7, 3.6, 0.1),
    'bean_sprouts': (30, 3, 6, 0.2),
    'cherry_tomatoes': (18, 0.9, 3.9, 0.2),
    'mango': (60, 0.8, 15, 0.4),
    'herbs': (36, 3, 6, 0.8),          # parsley, dill, cilantro, thyme
    'ginger': (80, 1.8, 18, 0.8),
}

# id: (servings, [(food, grams), ...])
RECIPES = {
    1: (4, [('pasta_dry', 500), ('onion', 450), ('garlic', 24), ('flour', 42), ('wine', 30), ('stock', 120),
            ('balsamic_glaze', 15), ('heavy_cream', 120), ('parmesan', 50), ('gruyere', 50),  # cheeses "to taste"
            ('butter', 71), ('bread_crumbs', 20), ('green_onion', 15)]),
    2: (4, [('salmon', 600), ('soy_sauce', 80), ('honey', 42), ('sugar', 25), ('mirin', 30), ('garlic', 8),
            ('ginger', 6), ('oil', 13.5), ('cornstarch', 8), ('sesame_seeds', 9), ('green_onion', 30)]),
    3: (4, [('cooking_cream', 500), ('wine', 120), ('parmesan', 70), ('mushrooms', 500),  # 2 packs
            ('rice_dry', 500), ('stock', 1000), ('butter', 100), ('garlic', 16), ('oil', 27)]),
    4: (15, [('focaccia_dough', 900), ('butter', 115 + 85), ('mozzarella', 125), ('parmesan', 50),
             ('garlic', 24), ('herbs', 6)]),
    5: (12, [('leek', 400), ('garlic', 24), ('sweet_potato', 600), ('pumpkin', 600), ('potato', 600),
             ('carrot', 400), ('oil', 54), ('butter', 57), ('cooking_cream', 500)]),
    6: (4, [('egg', 50), ('teriyaki', 120), ('mustard', 10), ('mayo', 14), ('bread_crumbs', 110),
            ('cornstarch', 16), ('sesame_seeds', 9), ('salmon', 600), ('oil', 5)]),
    7: (2, [('pasta_dry', 450), ('cherry_tomatoes', 250), ('garlic', 16), ('oil', 59), ('wine', 120),
            ('tomato_sauce', 120), ('heavy_cream', 240), ('parmesan', 60), ('burrata', 125)]),
    8: (4, [('sweet_potato', 150), ('date_syrup', 40), ('garlic', 8), ('shallot', 80), ('cooking_cream', 250),
            ('pasta_dry', 500), ('wine', 120), ('parmesan', 80), ('oil', 13.5)]),  # 1 package pasta = 500 g
    9: (4, [('parsley_root', 100), ('jerusalem_artichoke', 300), ('carrot', 160), ('onion', 150), ('oil', 40),
            ('beef_chuck', 800), ('wine', 240)]),  # 1 kg bone-in = about 800 g meat
    10: (2, [('cucumber', 600), ('herbs', 15), ('garlic', 4), ('soy_sauce', 24), ('sesame_seeds', 5)]),
    11: (4, [('chicken_breast', 500), ('oil', 27), ('soy_sauce', 192), ('cornstarch', 32), ('peanut_butter', 48),
             ('vinegar', 45), ('sugar', 50), ('chili_sauce', 20), ('carrot', 160), ('cabbage', 280),
             ('bell_pepper', 300), ('green_onion', 30), ('bean_sprouts', 200), ('garlic', 8), ('egg', 100),
             ('noodles_cooked', 500)]),
    12: (8, [('beef_shoulder', 2000), ('parsley_root', 100), ('celery_root', 400), ('onion', 150 + 300),
             ('tomato_paste', 30 + 240), ('date_syrup', 40), ('wine', 600), ('mushrooms', 500),
             ('chestnuts', 200), ('potato', 340), ('cornstarch', 256), ('garlic', 20), ('oil', 15)]),
    13: (4, [('pasta_dry', 500), ('oil', 40), ('onion', 150), ('garlic', 16), ('paprika', 14), ('sugar', 12),
             ('tomato_paste', 250), ('tomato_sauce', 30), ('sausages', 400)]),  # 1 package sausages = 400 g
    14: (4, [('carrot', 80), ('onion', 150), ('celery', 50), ('garlic', 12), ('wine', 120),
             ('crushed_tomatoes', 400), ('tomato_paste', 48), ('tomato_sauce', 45), ('ground_beef', 500)]),  # sauce only
    15: (4, [('chicken_thigh', 1000), ('szechuan_sauce', 30), ('plum_sauce', 30), ('ketchup', 30),
             ('teriyaki', 30), ('onion', 250)]),
    16: (6, [('kohlrabi', 300), ('cauliflower', 300), ('bell_pepper', 300), ('celery', 100), ('cucumber', 300),
             ('carrot', 200), ('cabbage', 300), ('vinegar', 60), ('lemon_juice', 60)]),
    17: (1, [('bun', 80), ('plum_sauce', 20), ('mango', 40), ('angus_patty', 180), ('onion', 60), ('oil', 8),
             ('herbs', 5), ('egg', 50), ('chili_sauce', 10)]),  # a bun is assumed (it's a burger)
    18: (5, [('pasta_dry', 500), ('wine', 240), ('onion', 600), ('balsamic_glaze', 30), ('garlic', 24),
             ('tomato_sauce', 200), ('cooking_cream', 500), ('stock', 240), ('flour', 32), ('parmesan', 50),
             ('oil', 27)]),
    19: (6, [('chicken_thigh', 1000), ('sweet_chili', 140 + 35), ('teriyaki', 140 + 35), ('date_syrup', 170),
             ('oil', 13 + 4.5 + 27), ('herbs', 15), ('vinegar', 10), ('cornstarch', 9 + 16), ('paprika', 21),
             ('mushrooms', 250), ('onion', 150), ('wine', 60)]),
    20: (4.5, [('onion', 800), ('flour', 24), ('wine', 120), ('balsamic_glaze', 30), ('crushed_tomatoes', 200),
               ('tomato_sauce', 45), ('cooking_cream', 500), ('pasta_dry', 500), ('parmesan', 50), ('oil', 27)]),
    21: (3, [('tilapia', 360), ('butter', 50), ('herbs', 10), ('lemon_juice', 60), ('oil', 37), ('wine', 30),
             ('garlic', 8)]),
    22: (6, [('onion', 150), ('potato', 340), ('bell_pepper', 150), ('zucchini', 200), ('garlic', 8),
             ('rice_dry', 370), ('lentils_dry', 190), ('stock', 1000), ('oil', 54)]),
    23: (3, [('onion', 750), ('butter', 25), ('oil', 13.5), ('flour', 8), ('wine', 180), ('stock', 1000),
             ('gruyere', 100), ('baguette', 90)]),  # 3 baguette slices, as in the serving step
    24: (4, [('sweet_potato', 100), ('onion', 75), ('cooking_cream', 250), ('pasta_dry', 500),
             ('date_syrup', 40), ('oil', 13.5)]),
    25: (3, [('rice_dry', 185), ('oil', 27)]),
    26: (6, [('chicken_skin_on', 1400), ('mustard', 30), ('date_syrup', 60), ('crushed_tomatoes', 400),
             ('onion', 150), ('garlic', 12), ('bell_pepper', 75), ('cherry_tomatoes', 90), ('oil', 27)]),
    27: (8, [('potato', 2000), ('soy_cream', 200), ('oil', 13.5), ('margarine', 50)]),
}


def per_serving(recipe_id):
    """Returns {'calories', 'protein', 'carbs', 'fat'} per serving, or None if the recipe isn't listed."""
    if recipe_id not in RECIPES:
        return None
    servings, items = RECIPES[recipe_id]
    total = [0.0, 0.0, 0.0, 0.0]
    for food, grams in items:
        for i, value in enumerate(FOODS[food]):
            total[i] += value * grams / 100
    kcal, protein, carbs, fat = (x / servings for x in total)
    return {'calories': int(round(kcal / 10) * 10), 'protein': round(protein), 'carbs': round(carbs), 'fat': round(fat)}


if __name__ == '__main__':
    for rid in sorted(RECIPES):
        print(rid, per_serving(rid))
