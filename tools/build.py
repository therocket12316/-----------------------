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
SITE = 'https://oriyastablekitchen.vercel.app'
TODAY = date.today().isoformat()

import sys
sys.path.insert(0, os.path.join(ROOT, 'tools'))
from legal import LEGAL_PAGES, LEGAL_UPDATED  # noqa: E402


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


def head_block(title, description, canonical, image, lang, alternates=None, jsonld=None, og_type='website'):
    lines = [
        f'<title>{esc(title)}</title>',
        f'    <meta name="description" content="{esc(description)}">',
        f'    <link rel="canonical" href="{esc(canonical)}">',
    ]
    for alt_lang, href in (alternates or []):
        lines.append(f'    <link rel="alternate" hreflang="{alt_lang}" href="{esc(href)}">')
    lines += [
        '    <meta name="theme-color" content="#4a8f7a">',
        f'    <meta property="og:type" content="{og_type}">',
        '    <meta property="og:site_name" content="Oriya\'s Table">',
        f'    <meta property="og:locale" content="{"he_IL" if lang == "he" else "en_US"}">',
        f'    <meta property="og:title" content="{esc(title)}">',
        f'    <meta property="og:description" content="{esc(description)}">',
        f'    <meta property="og:image" content="{esc(image)}">',
        f'    <meta property="og:url" content="{esc(canonical)}">',
        '    <meta name="twitter:card" content="summary_large_image">',
    ]
    if jsonld:
        lines.append('    <script type="application/ld+json">' + json.dumps(jsonld, ensure_ascii=False).replace('</', '<\\/') + '</script>')
    return '\n'.join(lines)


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
        'author': {'@type': 'Person', 'name': 'Oriya', 'url': SITE + '/oriya%20table.html'},
        'description': desc,
        'inLanguage': shown,
        'recipeIngredient': [l for l in view['ingredients'] if not is_sub(l)],
        'recipeInstructions': [{'@type': 'HowToStep', 'text': l} for l in view['instructions'] if not is_sub(l)],
        'url': url,
    }
    if r['cuisineCategory']:
        jsonld['recipeCuisine'] = category_label('en', r['cuisineCategory'])
    if r['dietaryCategory']:
        jsonld['recipeCategory'] = category_label('en', r['dietaryCategory'])
    if view['servings']:
        jsonld['recipeYield'] = str(view['servings'])

    page = TEMPLATE
    page = replace_head(page, head_block(title, desc, url, image, lang, alternates, jsonld, 'article'))
    page = set_html_tag(page, lang, f' data-recipe-id="{r["id"]}"')
    # the static page always has its recipe, so drop the hidden "not found" block (Google would read its text)
    page, n_err = re.subn(r'\s*<!-- Not found -->\s*<section id="error-view".*?</section>', '', page, count=1, flags=re.S)
    assert n_err == 1, 'error-view block not found in template'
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
            steps.append(f'<li class="step-item"><div class="step-num">{n}</div><div class="step-text">{esc(line)}</div></li>')
    page = fill_slot(page, r'(<ol id="instructions-list" class="steps-list">)(</ol>)', ''.join(steps))
    page = page.replace('<a id="share-wa" class="action-btn action-wa" href="#"',
                        f'<a id="share-wa" class="action-btn action-wa" href="https://wa.me/?text={urllib.parse.quote(view["title"] + " " + url)}"', 1)
    return page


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
    return absolutize(page)


def tip_line(recipe, ref, lang):
    view = recipe['views'][lang]
    arr = [view['description']] if ref['field'] == 'description' else view[ref['field']]
    return arr[ref['line']] if ref['line'] < len(arr) else ''


def build_tips():
    by_id = {r['id']: r for r in RECIPES}
    parts = {'he': [], 'en': []}
    count = 0
    for topic in TIPS['tipTopics']:
        refs = [x for x in TIPS['tips'] if x['topic'] == topic['key'] and x['recipe'] in by_id]
        if not refs:
            continue
        for lang in ('he', 'en'):
            cards = []
            for ref in refs:
                r = by_id[ref['recipe']]
                text = tip_line(r, ref, lang)
                assert text, f'tip points to an empty line: {ref}'
                shown = r['views'][lang]['displayLang']
                d = 'rtl' if shown == 'he' else 'ltr'
                from_label = 'מתוך:' if lang == 'he' else 'From:'
                cards.append(f'''            <article class="tip-card">
                <blockquote lang="{shown}" dir="{d}">{esc(text)}</blockquote>
                <p class="tip-from">{from_label} <a href="{esc(r['views'][lang]['url'])}">{esc(r['views'][lang]['title'])}</a></p>
            </article>''')
            parts[lang].append(f'''        <section class="tip-group" aria-labelledby="tips-{topic['key']}-{lang}">
            <h2 id="tips-{topic['key']}-{lang}">{esc(topic[lang])}</h2>
{chr(10).join(cards)}
        </section>''')
        count += len(refs)
    main = f'''        <div class="page-content">
        <div data-only="he" lang="he" dir="rtl">
        <h1>טיפים לבישול</h1>
        <p class="updated">כל הטיפים שכתבתי בתוך המתכונים בקבוצת הוואטסאפ, במקום אחד. לחצו על שם המתכון כדי לראות אותו במלואו.</p>
{chr(10).join(parts['he'])}
        </div>
        <div data-only="en" lang="en" dir="ltr">
        <h1>Cooking tips</h1>
        <p class="updated">Every tip I wrote inside my recipes in the WhatsApp group, in one place. Tap a recipe name to see it in full.</p>
{chr(10).join(parts['en'])}
        </div>
        </div>'''
    page = content_shell(main, "טיפים לבישול | Cooking tips – השולחן של אוריה · Oriya's Table",
                         'טיפים לבישול ביתי מתוך המתכונים של אוריה: פסטה, בצל מקורמל, ציר, דגים, סלטים ועוד. Home-cooking tips from Oriya\'s recipes.',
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
    urls = [(SITE + '/', None), (SITE + '/oriya%20table.html', None), (SITE + '/tips.html', None)]
    urls += [(SITE + '/' + p, None) for p in LEGAL_PAGES]
    out = ['<?xml version="1.0" encoding="UTF-8"?>',
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    for loc, _ in urls:
        out.append(f'  <url><loc>{loc}</loc><lastmod>{TODAY}</lastmod></url>')
    for r in RECIPES:
        alts = ''.join(f'<xhtml:link rel="alternate" hreflang="{l}" href="{SITE + r["views"][l]["url"]}"/>' for l in ('he', 'en'))
        alts += f'<xhtml:link rel="alternate" hreflang="x-default" href="{SITE + r["views"][r["lang"]]["url"]}"/>'
        for l in ('he', 'en'):
            out.append(f'  <url><loc>{SITE + r["views"][l]["url"]}</loc><lastmod>{TODAY}</lastmod>{alts}</url>')
    out.append('</urlset>')
    write('sitemap.xml', '\n'.join(out) + '\n')
    return len(urls) + 2 * len(RECIPES)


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
    tips_count = build_tips()
    build_legal()
    n = build_sitemap()
    print(f'built {2 * len(RECIPES)} recipe pages, tips page ({tips_count} tips), {len(LEGAL_PAGES)} legal pages, sitemap ({n} urls)')
