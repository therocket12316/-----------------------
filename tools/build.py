#!/usr/bin/env python3
"""
Builds the static pages of Oriya's Table from the recipe data, so Google and link
previews (WhatsApp, Instagram) see full content without running scripts:

  he/recipe/<id>-<slug>.html, en/recipe/<id>-<slug>.html   one page per recipe per language
  tips.html                                               cooking tips (from tips-data.js)
  accessibility.html, privacy.html, terms.html            legal pages (content in tools/legal.py)
  sitemap.xml

Run from anywhere:  python3 tools/build.py
The pages use recipe.html as their template, so design changes there carry over.
"""
import html
import json
import os
import re
import subprocess
import urllib.parse
from datetime import date

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://oriyastable.vercel.app'
TODAY = date.today().isoformat()

# The brand in both languages, and every other way people may type it, so search engines
# tie all of them to this site (structured data, keywords and visible text use these).
BRAND_EN = "Oriya's Table"
BRAND_HE = 'השולחן של אוריה'
BRAND_ALT = ['השולחן של אוריה', 'Oriyas Table', 'Oriya Table', "Oriya's Kitchen", 'שולחן של אוריה',
             'המתכונים של אוריה', 'oriyas_table', 'oriyas_kitchen']
BRAND_KEYWORDS = [BRAND_HE, BRAND_EN, 'Oriyas Table', 'שולחן של אוריה', 'המתכונים של אוריה', 'oriyas_table',
                  'oriyas_kitchen']

import sys
sys.path.insert(0, os.path.join(ROOT, 'tools'))
from legal import LEGAL_PAGES, LEGAL_UPDATED  # noqa: E402
from nutrition import per_serving  # noqa: E402


def read(path):
    with open(os.path.join(ROOT, path), encoding='utf-8') as fh:
        return fh.read()


def write(path, text):
    full = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, 'w', encoding='utf-8') as fh:
        fh.write(text)


def esc(text):
    return html.escape(str(text if text is not None else ''), quote=True)


def encode_uri(path):
    # Same characters as JavaScript's encodeURI keeps.
    return urllib.parse.quote(path, safe="/;,?:@&=+$-_.!~*'()#")


RECIPES = json.loads(subprocess.check_output(['node', os.path.join(ROOT, 'tools', 'dump-data.js')], cwd=ROOT))
I18N = {lang: json.loads(read(f'i18n/{lang}.json')) for lang in ('he', 'en')}
TIPS = json.loads(subprocess.check_output(
    ['node', '-e', "const t=require('./tips-data.js');process.stdout.write(JSON.stringify(t))"], cwd=ROOT))
TEMPLATE = read('recipe.html')
# generated pages never need the hidden "recipe not found" block (Google would read its text)
TEMPLATE, _n_err = re.subn(r'\s*<!-- Not found -->\s*<section id="error-view".*?</section>', '', TEMPLATE, count=1, flags=re.S)
assert _n_err == 1, 'error-view block not found in template'


def t(lang, key, fallback=''):
    return I18N[lang].get(key, fallback)


def absolutize(text):
    """Relative href/src -> root-relative, so pages in sub-folders load everything."""
    def fix(m):
        attr, val = m.group(1), m.group(2)
        if re.match(r'^(https?:|/|#|mailto:|tel:|data:|javascript:)', val):
            return m.group(0)
        return f'{attr}="/{val}"'
    return re.sub(r'\b(href|src)="([^"]*)"', fix, text)


def translate_ui(text, lang):
    """Fill data-i18n text and data-i18n-aria labels with the page language."""
    def fill(m):
        key = m.group(2)
        return m.group(1) + esc(I18N[lang][key]) + '<' if key in I18N[lang] else m.group(0)
    text = re.sub(r'(data-i18n="([^"]+)"[^>]*>)[^<]*<', fill, text)

    def aria(m):
        tag, key = m.group(0), m.group(1)
        if key not in I18N[lang]:
            return tag
        return re.sub(r'aria-label="[^"]*"', f'aria-label="{esc(I18N[lang][key])}"', tag)
    text = re.sub(r'<[^>]*data-i18n-aria="([^"]*)"[^>]*>', aria, text)
    return text


def head_block(title, description, canonical, image, lang, alternates=None, jsonld=None, og_type='website', keywords=None):
    lines = [
        f'<title>{esc(title)}</title>',
        f'    <meta name="description" content="{esc(description)}">',
        f'    <meta name="keywords" content="{esc(", ".join(dedupe(keywords or BRAND_KEYWORDS)))}">',
        f'    <link rel="canonical" href="{esc(canonical)}">',
    ]
    for alt_lang, href in (alternates or []):
        lines.append(f'    <link rel="alternate" hreflang="{alt_lang}" href="{esc(href)}">')
    lines += [
        '    <meta name="theme-color" content="#4a8f7a">',
        f'    <meta property="og:type" content="{og_type}">',
        '    <meta property="og:site_name" content="Oriya\'s Table">',
        f'    <meta property="og:locale" content="{"he_IL" if lang == "he" else "en_US"}">',
        f'    <meta property="og:locale:alternate" content="{"en_US" if lang == "he" else "he_IL"}">',
        f'    <meta property="og:title" content="{esc(title)}">',
        f'    <meta property="og:description" content="{esc(description)}">',
        f'    <meta property="og:image" content="{esc(image)}">',
        f'    <meta property="og:url" content="{esc(canonical)}">',
        '    <meta name="twitter:card" content="summary_large_image">',
    ]
    if jsonld:
        lines.append('    <script type="application/ld+json">' + json.dumps(jsonld, ensure_ascii=False).replace('</', '<\\/') + '</script>')
    return '\n'.join(lines)


def dedupe(items):
    seen, out = set(), []
    for item in items:
        key = item.strip().lower()
        if item.strip() and key not in seen:
            seen.add(key)
            out.append(item.strip())
    return out


def replace_head(page, block):
    new, n = re.subn(r'<title>.*?<meta name="twitter:card"[^>]*>', lambda m: block, page, count=1, flags=re.S)
    assert n == 1, 'template head changed: could not find <title> ... twitter:card'
    return new


def set_html_tag(page, lang, extra=''):
    direction = 'rtl' if lang == 'he' else 'ltr'
    new, n = re.subn(r'<html[^>]*>', f'<html lang="{lang}" dir="{direction}" data-page-lang="{lang}"{extra}>', page, count=1)
    assert n == 1
    return new


def fill_slot(page, pattern, content):
    new, n = re.subn(pattern, lambda m: m.group(1) + content + m.group(2), page, count=1, flags=re.S)
    assert n == 1, f'slot not found: {pattern}'
    return new


def is_sub(line):
    return bool(re.search(r':\s*$', line))


def iso_duration(text):
    """Turns an English time like '20 mins', '1.5 hours' or '4 hrs 15 mins' into the
    ISO 8601 form Google wants ('PT20M', 'PT1H30M', 'PT4H15M'). Returns None if unclear."""
    if not text:
        return None
    s = re.sub(r'\(.*?\)', '', str(text).lower())  # ignore notes like '(incl. 3 hrs in the fridge)'
    hours = sum(float(n) for n in re.findall(r'(\d+(?:\.\d+)?)\s*(?:hours?|hrs?)\b', s))
    mins = sum(float(n) for n in re.findall(r'(\d+(?:\.\d+)?)\s*(?:minutes?|mins?)\b', s))
    if not re.search(r'\d', s) or (hours == 0 and mins == 0 and not re.search(r'\b0\s*(?:minutes?|mins?)\b', s)):
        return None
    total = round(hours * 60 + mins)
    h, m = divmod(total, 60)
    return 'PT' + (f'{h}H' if h else '') + (f'{m}M' if m or not h else '')


def step_name(text):
    """A short summary of one step for Google ('name' in HowToStep): its first part, up to 8 words."""
    first = re.split(r'[.,;:(]|\s+(?:and|until|then)\s+', text, maxsplit=1)[0].strip()
    words = first.split()
    return ' '.join(words[:8]) + ('…' if len(words) > 8 else '')


def recipe_steps(instructions, url):
    """recipeInstructions for Google: each step with its text, a short name, and a link to it on the page."""
    steps, n = [], 0
    for line in instructions:
        if is_sub(line):
            continue
        n += 1
        steps.append({'@type': 'HowToStep', 'name': step_name(line), 'text': line, 'url': f'{url}#step-{n}'})
    return steps


def short_description(view):
    items = [l for l in view['ingredients'] if not is_sub(l)][:4]
    if view['description'] and len(view['description']) >= 70:
        text = view['description']
    elif view['description']:
        text = view['description'].rstrip(' .') + ' · ' + view['title'] + ': ' + ', '.join(items)
    else:
        items = [l for l in view['ingredients'] if not is_sub(l)][:4]
        lead = 'מתכון ביתי: ' if view['displayLang'] == 'he' else 'Home recipe: '
        text = lead + view['title'] + ' – ' + ', '.join(items)
    text = re.sub(r'\s+', ' ', text).strip()
    return text if len(text) <= 158 else text[:155].rsplit(' ', 1)[0] + '…'


def category_label(lang, value):
    key = 'filters.options.' + re.sub(r'\s+', '-', value.lower())
    return t(lang, key, value)


HOME_URL = {'he': '/', 'en': '/en/'}


# ---------------------------------------------------------------- recipe pages
def build_recipe_page(r, lang):
    view = r['views'][lang]
    shown = view['displayLang']
    other = 'en' if r['lang'] == 'he' else 'he'
    url = SITE + view['url']
    image = SITE + '/' + encode_uri(r['image']) if r['image'] else SITE + '/og-image.jpg'
    site_name = 'השולחן של אוריה' if lang == 'he' else "Oriya's Table"
    title = f"{view['title']} – {'מתכון' if lang == 'he' else 'Recipe'} | {site_name}"
    desc = short_description(view)
    alternates = [('he', SITE + r['views']['he']['url']), ('en', SITE + r['views']['en']['url']),
                  ('x-default', SITE + r['views'][r['lang']]['url'])]
    jsonld = {
        '@context': 'https://schema.org',
        '@type': 'Recipe',
        'name': view['title'],
        'image': [image],
        'author': {'@type': 'Person', 'name': 'Oriya', 'url': SITE + '/'},
        'description': desc,
        'inLanguage': shown,
        'recipeIngredient': [l for l in view['ingredients'] if not is_sub(l)],
        'recipeInstructions': recipe_steps(view['instructions'], url),
        'url': url,
    }
    # Times for Google, in ISO 8601 (PT20M = 20 minutes). The English view always has English
    # wording, so it is the one we read, whichever language this page is in.
    times = r['views']['en']
    prep, cook = iso_duration(times['prepTime']), iso_duration(times['cookTime'])
    total = iso_duration(times['totalTime'])
    if prep and cook:
        jsonld['prepTime'], jsonld['cookTime'] = prep, cook
        if not total:
            minutes = sum(int(x) * (60 if u == 'H' else 1) for d in (prep, cook) for x, u in re.findall(r'(\d+)([HM])', d))
            total = iso_duration(f'{minutes} mins')
    if total:
        jsonld['totalTime'] = total
    # Nutrition per serving, an estimate worked out from the ingredients (tools/nutrition.py)
    nutrition = per_serving(r['id'])
    if nutrition:
        jsonld['nutrition'] = {
            '@type': 'NutritionInformation',
            'servingSize': '1 serving',
            'calories': f"{nutrition['calories']} calories",
            'proteinContent': f"{nutrition['protein']} g",
            'carbohydrateContent': f"{nutrition['carbs']} g",
            'fatContent': f"{nutrition['fat']} g",
        }
    jsonld['publisher'] = {'@id': SITE + '/#organization'}
    jsonld['isPartOf'] = {'@id': SITE + '/#website'}
    other_title = r['views']['en' if lang == 'he' else 'he']['title']
    titles = dedupe([r['views']['he']['title'], r['views']['en']['title']])
    if other_title and other_title != view['title']:
        jsonld['alternateName'] = other_title
    cats = [category_label(l, v) for v in (r['cuisineCategory'], r['dietaryCategory']) if v for l in ('he', 'en')]
    keywords = dedupe(titles + [f"מתכון {x}" for x in titles[:1]] + [f"{titles[-1]} recipe"] + cats
                      + [BRAND_HE, BRAND_EN, 'מתכון', 'recipe'])
    jsonld['keywords'] = ', '.join(keywords)
    if r['cuisineCategory']:
        jsonld['recipeCuisine'] = category_label('en', r['cuisineCategory'])
    if r['dietaryCategory']:
        jsonld['recipeCategory'] = category_label('en', r['dietaryCategory'])
    if view['servings']:
        jsonld['recipeYield'] = str(view['servings'])

    page = TEMPLATE
    home = SITE + HOME_URL[lang]
    crumbs = {'@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': 1, 'name': site_name, 'item': home},
        {'@type': 'ListItem', 'position': 2, 'name': view['title'], 'item': url}]}
    graph = {'@context': 'https://schema.org', '@graph': [{k: v for k, v in jsonld.items() if k != '@context'}, crumbs]}
    page = replace_head(page, head_block(title, desc, url, image, lang, alternates, graph, 'article', keywords))
    page = set_html_tag(page, lang, f' data-recipe-id="{r["id"]}"')
    page = translate_ui(page, lang)
    page = absolutize(page)

    d = 'rtl' if shown == 'he' else 'ltr'
    page = page.replace('<div id="recipe-content-area">', f'<div id="recipe-content-area" dir="{d}" lang="{shown}">', 1)
    badges = ''.join(f'<span class="recipe-category-badge">{esc(category_label(lang, v))}</span>'
                     for v in (r['dietaryCategory'], r['cuisineCategory']) if v)
    page = fill_slot(page, r'(<div id="detail-category" class="recipe-category-badges">)(</div>)', badges)
    page = fill_slot(page, r'(<h1 id="detail-title" class="detail-title">)(</h1>)', esc(view['title']))
    if r['hasTranslation']:
        target = other if shown == r['lang'] else r['lang']
        label = 'תרגם לעברית' if target == 'he' else 'Translate to English'
        page = page.replace('<button id="translate-btn" type="button" class="filter-btn translate-btn" style="display:none;">Translate</button>',
                            f'<button id="translate-btn" type="button" class="filter-btn translate-btn" lang="{target}">{label}</button>', 1)
    if view['description']:
        page = fill_slot(page, r'(<p id="detail-description" class="detail-description">)(</p>)', esc(view['description']))
    stats = [(k, f, view[n]) for k, f, n in [('recipe.prep', 'Prep Time', 'prepTime'), ('recipe.cook', 'Cook Time', 'cookTime'),
                                               ('recipe.total', 'Total Time', 'totalTime'), ('recipe.servings', 'Servings', 'servings'),
                                               ('recipe.difficulty', 'Difficulty', 'difficulty')]
             if view[n] not in (None, '')]
    stats_html = ''.join(f'<div class="stat-card"><span class="stat-label">{esc(t(lang, k, f))}</span>'
                         f'<span class="stat-value">{esc(v)}</span></div>' for k, f, v in stats)
    page = page.replace(f'<div id="stats-grid" class="stats-grid"></div>',
                        f'<div id="stats-grid" class="stats-grid" data-count="{len(stats)}"{"" if stats else " style=\"display:none\""}>{stats_html}</div>', 1)
    if nutrition:
        cells = [('recipe.calories', 'Calories', nutrition['calories'], t(lang, 'recipe.kcal', 'kcal')),
                 ('recipe.protein', 'Protein', nutrition['protein'], t(lang, 'recipe.grams', 'g')),
                 ('recipe.carbs', 'Carbs', nutrition['carbs'], t(lang, 'recipe.grams', 'g')),
                 ('recipe.fat', 'Fat', nutrition['fat'], t(lang, 'recipe.grams', 'g'))]
        grid = ''.join(f'<div class="nutrition-item"><span class="nutrition-value">{v} {esc(unit)}</span>'
                       f'<span class="nutrition-label">{esc(t(lang, k, f))}</span></div>' for k, f, v, unit in cells)
        page = fill_slot(page, r'(<div id="nutrition-grid" class="nutrition-grid">)(</div>)', grid)
        page = page.replace('<section id="nutrition-box" class="nutrition-box" hidden>', '<section id="nutrition-box" class="nutrition-box">', 1)
    if r['image']:
        page = fill_slot(page, r'(<div id="detail-img-placeholder" class="recipe-img-placeholder">)(</div>)',
                         f'<img src="/{encode_uri(r["image"])}" alt="{esc(view["title"])}" decoding="async" />')
    ing = []
    for i, line in enumerate(view['ingredients']):
        if is_sub(line):
            ing.append(f'<li class="list-subheading">{esc(line)}</li>')
        else:
            ing.append(f'<li class="checkbox-item"><label class="checkbox-label"><input type="checkbox" id="ing-{i}">'
                       f'<span class="checkbox-custom"></span><span class="ingredient-text">{esc(line)}</span></label></li>')
    page = fill_slot(page, r'(<ul id="ingredients-list" class="checklist">)(</ul>)', ''.join(ing))
    steps, n = [], 0
    for line in view['instructions']:
        if is_sub(line):
            steps.append(f'<li class="list-subheading">{esc(line)}</li>')
        else:
            n += 1
            steps.append(f'<li class="step-item" id="step-{n}"><div class="step-num">{n}</div><div class="step-text">{esc(line)}</div></li>')
    page = fill_slot(page, r'(<ol id="instructions-list" class="steps-list">)(</ol>)', ''.join(steps))
    page = page.replace('<a id="share-wa" class="action-btn action-wa" href="#"',
                        f'<a id="share-wa" class="action-btn action-wa" href="https://wa.me/?text={urllib.parse.quote(view["title"] + " " + url)}"', 1)
    return page


# ---------------------------------------------------------------- home page ("/" in Hebrew, "/en/" in English)
HOME_TEMPLATE = read('tools/home-template.html')

# Who is behind the site, so Google can tie the name "Oriya's Table" to this site and its
# Instagram and TikTok accounts (shown on the home page as structured data).
BRAND = {
    '@type': 'Organization', '@id': SITE + '/#organization',
    'name': BRAND_EN, 'alternateName': BRAND_ALT,
    'url': SITE + '/', 'logo': SITE + '/icon-512.png',
    'description': "Oriya's Table (השולחן של אוריה) is Oriya's home-cooking recipe site, Instagram and TikTok, in Hebrew and English.",
    'sameAs': ['https://www.instagram.com/oriyas_table/', 'https://www.tiktok.com/@oriyas_kitchen'],
}


def home_card(r, lang):
    view = r['views'][lang]
    shown = view['displayLang']
    d = 'rtl' if shown == 'he' else 'ltr'
    badges = ''.join(f'<span class="recipe-category-badge">{esc(category_label(lang, v))}</span>'
                     for v in (r['dietaryCategory'], r['cuisineCategory']) if v)
    url = esc(view['url'])
    return f'''
        <article class="recipe-card">
            <a class="recipe-img-container" href="{url}" tabindex="-1" aria-hidden="true">
                <div class="recipe-img-placeholder"><img src="/{esc(encode_uri(r['image']))}" alt="{esc(view['title'])}" loading="lazy" decoding="async" /></div>
            </a>
            <div class="recipe-content">
                <div class="recipe-category-badges">{badges}</div>
                <h2 class="recipe-title" dir="{d}" lang="{shown}">{esc(view['title'])}</h2>
                <a href="{url}" class="view-btn">{esc(t(lang, 'card.view', 'View Recipe'))}</a>
            </div>
        </article>'''


def build_home(lang):
    if lang == 'he':
        title = "השולחן של אוריה (Oriya's Table) | מתכונים ביתיים בעברית ובאנגלית"
        desc = ("השולחן של אוריה (Oriya's Table) – אתר המתכונים הביתיים של אוריה: פסטות, מנות אסייתיות, "
                'אוכל מזרח תיכוני, מרקים ועוד, עם רשימת קניות וטיפים לבישול.')
    else:
        title = "Oriya's Table (השולחן של אוריה) | Home-cooked recipes in Hebrew and English"
        desc = ("Oriya's Table (השולחן של אוריה) – Oriya's home-cooking recipe site: pastas, Asian dishes, "
                'Middle Eastern classics, soups and more, with a shopping list and cooking tips.')
    keywords = BRAND_KEYWORDS + (['מתכונים', 'מתכונים ביתיים', 'מתכונים בעברית', 'מתכונים קלים', 'פסטה', 'מתכונים אסייתיים',
                                  'אוכל מזרח תיכוני', 'מרקים', 'home recipes'] if lang == 'he' else
                                 ['recipes', 'home cooking recipes', 'Israeli home cooking', 'pasta recipes', 'Asian recipes',
                                  'Middle Eastern recipes', 'soups', 'מתכונים'])
    alternates = [('he', SITE + '/'), ('en', SITE + '/en/'), ('x-default', SITE + '/')]
    jsonld = {'@context': 'https://schema.org', '@graph': [BRAND, {
        '@type': 'WebSite', '@id': SITE + '/#website', 'name': "Oriya's Table",
        'alternateName': [n for n in BRAND_ALT if '_' not in n],
        'url': SITE + '/', 'inLanguage': lang, 'publisher': {'@id': SITE + '/#organization'}}]}
    page = replace_head(HOME_TEMPLATE, head_block(title, desc, SITE + HOME_URL[lang], SITE + '/og-image.jpg', lang, alternates,
                                                  jsonld, keywords=keywords))
    page = set_html_tag(page, lang)
    page = translate_ui(page, lang)
    page = re.sub(r'(data-i18n-placeholder="([^"]+)"[^>]*?placeholder=")[^"]*"',
                  lambda m: m.group(1) + esc(t(lang, m.group(2), '')) + '"', page)
    cards = ''.join(home_card(r, lang) for r in reversed(RECIPES))  # newest first, like main.js
    page = fill_slot(page, r'(<section id="recipe-grid"[^>]*>).*?(\s*</section>)', cards)
    return absolutize(page)


def build_vercel_redirects():
    path = os.path.join(ROOT, 'vercel.json')
    with open(path, encoding='utf-8') as fh:
        config = json.load(fh)
    keep = [r for r in config.get('redirects', []) if r.get('source') != '/recipe.html']
    for r in RECIPES:
        keep.append({'source': '/recipe.html', 'has': [{'type': 'query', 'key': 'id', 'value': str(r['id'])}],
                     'destination': r['views'][r['lang']]['url'], 'permanent': True})
    config['redirects'] = keep
    with open(path, 'w', encoding='utf-8') as fh:
        fh.write(json.dumps(config, ensure_ascii=False, indent=2) + '\n')
    return len(RECIPES)


def build_redirects():
    # old address of the home page -> "/" (keeps ?section=... for old shared links)
    write('oriya table.html', '''<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="robots" content="noindex">
    <link rel="canonical" href="https://oriyastable.vercel.app/">
    <meta http-equiv="refresh" content="0; url=/">
    <title>Oriya's Table</title>
    <script src="/redirect-home.js"></script>
</head>
<body><p><a href="/">Oriya's Table</a></p></body>
</html>
''')
    page = content_shell('''        <div class="page-content">
        <div data-only="he" lang="he" dir="rtl">
        <h1>העמוד לא נמצא</h1>
        <p>אולי הקישור השתנה. אפשר לחזור <a href="/">לכל המתכונים</a> או לקרוא את <a href="/tips.html">הטיפים לבישול</a>.</p>
        </div>
        <div data-only="en" lang="en" dir="ltr">
        <h1>Page not found</h1>
        <p>The link may have changed. Go back to <a href="/">all the recipes</a> or read the <a href="/tips.html">cooking tips</a>.</p>
        </div>
        </div>''', "העמוד לא נמצא | Page not found – Oriya's Table", 'Page not found.', '404.html')
    page = page.replace('<link rel="canonical" href="https://oriyastable.vercel.app/404.html">', '<meta name="robots" content="noindex">')
    write('404.html', page)


# ---------------------------------------------------------------- content pages (tips + legal)
def content_shell(main_html, title, desc, path, image=SITE + '/og-image.jpg', default_lang='he', jsonld=None):
    page = TEMPLATE
    page = replace_head(page, head_block(title, desc, SITE + '/' + path, image, default_lang, None, jsonld))
    page = set_html_tag(page, default_lang)
    page = translate_ui(page, default_lang)
    page = re.sub(r'<main id="main-content" tabindex="-1">.*?</main>',
                  lambda m: f'<main id="main-content" tabindex="-1">\n{main_html}\n    </main>', page, count=1, flags=re.S)
    for script in ('recipes.js', 'recipe-translations.js', 'recipe.js'):
        page = page.replace(f'    <script src="{script}"></script>\n', '')
    page = re.sub(r'    <script defer src="cook-buddy\.js[^"]*"></script>\n', '', page)
    return absolutize(page)


def build_tips():
    by_id = {r['id']: r for r in RECIPES}
    parts = {'he': [], 'en': []}
    count = 0
    for topic in TIPS['tipTopics']:
        items = [t for t in TIPS['tips'] if t['topic'] == topic['key']]
        if not items:
            continue
        for lang in ('he', 'en'):
            cards = []
            for t in items:
                missing = [i for i in t['recipes'] if i not in by_id]
                assert not missing, f'tip links to missing recipes {missing}: {t[lang]["title"]}'
                assert t[lang]['title'] and t[lang]['body'], t
                links = ', '.join(f'<a href="{esc(by_id[i]["views"][lang]["url"])}">{esc(by_id[i]["views"][lang]["title"])}</a>'
                                  for i in t['recipes'])
                label = 'במתכונים:' if lang == 'he' else 'Used in:'
                cards.append(f'''            <article class="tip-card">
                <h3>{esc(t[lang]['title'])}</h3>
                <p>{esc(t[lang]['body'])}</p>
                <p class="tip-from">{label} {links}</p>
            </article>''')
            parts[lang].append(f'''        <section class="tip-group" aria-labelledby="tips-{topic['key']}-{lang}">
            <h2 id="tips-{topic['key']}-{lang}">{esc(topic[lang])}</h2>
{chr(10).join(cards)}
        </section>''')
        count += len(items)
    main = f'''        <div class="page-content">
        <div data-only="he" lang="he" dir="rtl">
        <h1>טיפים לבישול</h1>
        <p class="updated">הטכניקות שאני משתמש בהן במתכונים שלי, כל אחת מוסברת כך שתעבוד גם בלי המתכון. בכל טיפ יש קישור למתכונים שמשתמשים בו.</p>
{chr(10).join(parts['he'])}
        </div>
        <div data-only="en" lang="en" dir="ltr">
        <h1>Cooking tips</h1>
        <p class="updated">The techniques I use in my recipes, each explained so it works even without the recipe. Every tip links to the recipes that use it.</p>
{chr(10).join(parts['en'])}
        </div>
        </div>'''
    page = content_shell(main, "טיפים לבישול | Cooking tips – השולחן של אוריה · Oriya's Table",
                         'טיפים לבישול ביתי: קרמול בצל, מי פסטה לרוטב קרמי, צריבה, מרינדה, צמצום, שום קונפי ועוד. Home-cooking tips: caramelized onions, pasta water, searing, marinades and more.',
                         'tips.html')
    write('tips.html', page)
    return count


def build_legal():
    for path, page_data in LEGAL_PAGES.items():
        main = f'''        <div class="page-content">
        <div data-only="he" lang="he" dir="rtl">
        <h1>{page_data['he_title']}</h1>
        <p class="updated">עודכן לאחרונה: {LEGAL_UPDATED['he']}</p>
{page_data['he']}
        </div>
        <div data-only="en" lang="en" dir="ltr">
        <h1>{page_data['en_title']}</h1>
        <p class="updated">Last updated: {LEGAL_UPDATED['en']}</p>
{page_data['en']}
        </div>
        </div>'''
        write(path, content_shell(main, f"{page_data['he_title']} | {page_data['en_title']} – Oriya's Table",
                                  page_data['desc'], path))


def build_sitemap():
    urls = [(SITE + '/tips.html', None)]
    urls += [(SITE + '/' + p, None) for p in LEGAL_PAGES]
    out = ['<?xml version="1.0" encoding="UTF-8"?>',
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml"'
           ' xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">']
    for loc, _ in urls:
        out.append(f'  <url><loc>{loc}</loc><lastmod>{TODAY}</lastmod></url>')
    home_alts = (f'<xhtml:link rel="alternate" hreflang="he" href="{SITE}/"/><xhtml:link rel="alternate" hreflang="en" href="{SITE}/en/"/>'
                 f'<xhtml:link rel="alternate" hreflang="x-default" href="{SITE}/"/>')
    for loc in (SITE + '/', SITE + '/en/'):
        out.append(f'  <url><loc>{loc}</loc><lastmod>{TODAY}</lastmod>{home_alts}'
                   f'<image:image><image:loc>{SITE}/og-image.jpg</image:loc></image:image></url>')
    for r in RECIPES:
        alts = ''.join(f'<xhtml:link rel="alternate" hreflang="{l}" href="{SITE + r["views"][l]["url"]}"/>' for l in ('he', 'en'))
        alts += f'<xhtml:link rel="alternate" hreflang="x-default" href="{SITE + r["views"][r["lang"]]["url"]}"/>'
        img = f'<image:image><image:loc>{SITE}/{encode_uri(r["image"])}</image:loc></image:image>' if r['image'] else ''
        for l in ('he', 'en'):
            out.append(f'  <url><loc>{SITE + r["views"][l]["url"]}</loc><lastmod>{TODAY}</lastmod>{alts}{img}</url>')
    out.append('</urlset>')
    write('sitemap.xml', '\n'.join(out) + '\n')
    return len(urls) + 2 + 2 * len(RECIPES)


if __name__ == '__main__':
    for folder in ('he/recipe', 'en/recipe'):
        full = os.path.join(ROOT, folder)
        if os.path.isdir(full):
            for name in os.listdir(full):
                if name.endswith('.html'):
                    os.remove(os.path.join(full, name))
    for r in RECIPES:
        for lang in ('he', 'en'):
            write(r['views'][lang]['url'].lstrip('/'), build_recipe_page(r, lang))
    write('index.html', build_home('he'))
    write('en/index.html', build_home('en'))
    build_redirects()
    build_vercel_redirects()
    tips_count = build_tips()
    build_legal()
    n = build_sitemap()
    print(f'built {2 * len(RECIPES)} recipe pages, tips page ({tips_count} tips), {len(LEGAL_PAGES)} legal pages, sitemap ({n} urls)')
