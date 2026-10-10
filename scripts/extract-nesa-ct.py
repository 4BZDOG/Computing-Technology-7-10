#!/usr/bin/env python3
"""Rebuild resources/ from NESA's published Computing Technology 7-10 (2022) syllabus pages.

    python3 scripts/extract-nesa-ct.py <html-dir>

<html-dir> holds the saved syllabus pages (they are not kept in the repository). Fetch them with, for example:

    B=https://curriculum.nsw.edu.au/learning-areas/tas/computing-technology-7-10-2022
    curl -sSL --cacert "$SSL_CERT_FILE" -A "Mozilla/5.0" -o <dir>/s4-fa4eb87edb.html  $B/content/stage-4/fa4eb87edb
    ...one file per focus-area page, named s4-<id>.html (Stage 4), s5-<id>.html (Stage 5) and
    ls-<id>.html (Life Skills), plus p-outcomes.html, p-glossary.html, p-overview.html,
    p-rationale.html, p-aim.html and p-assessment.html.

The NSW Curriculum site is a Next.js app: each page carries its full content as JSON in
<script id="__NEXT_DATA__">, including glossary-linked words that the visible HTML only shows as
"Loading". This script reads that JSON, so dot points come out verbatim and in NESA's order.

Writes:
  resources/nesa-syllabus-content.md   outcomes, focus areas, dot points (verbatim), Life Skills
  resources/ct-teaching-advice.md      NESA's teaching advice for each focus area
  resources/ct-syllabus-glossary.md    NESA's glossary entries for Computing Technology 7-10
  resources/ct-course-info.md          overview, rationale, aim and assessment notes
"""
import glob
import html
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else sys.exit(__doc__)
OUT = os.path.join(ROOT, 'resources')

# NESA's order of focus areas (the overview figure): Enterprise information systems, then Software development
ORDER = ['fa4eb87edb', 'fa65d7b3f5', 'fa63d698d5', 'fab473bd04', 'fa4889157d', 'fafd862437']
LS_ORDER = ['fa375d41e0', 'fa727c498b', 'fa449346a2', 'fa47328d90', 'fa31a91bf9', 'fab17244c1']


def load(name):
    t = open(os.path.join(SRC, name), encoding='utf-8').read()
    return json.loads(re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', t, re.S).group(1))['props']['pageProps']['data']


def clean(s):
    if not s:
        return ''
    s = s.replace('\xa0', ' ')
    s = re.sub(r'<br\s*/?>', '\n', s)
    s = re.sub(r'<li[^>]*>', '\n- ', s)
    s = re.sub(r'</(p|ul|ol|div|h\d)>', '\n', s)
    s = re.sub(r'<[^>]+>', '', s)
    s = html.unescape(s)
    out = []
    for line in (re.sub(r'[ \t]+', ' ', l).strip() for l in s.split('\n')):
        if line == '' and (not out or out[-1] == ''):
            continue
        out.append(line)
    return '\n'.join(out).strip()


def vals(item):
    return {k: (v.get('value') if isinstance(v, dict) else v) for k, v in item['elements'].items()}


def focus_area(name):
    fa = load(name)['focusArea']
    el, li = fa['item']['elements'], fa['linkedItems']
    groups = []
    for gcode in el['contentgroups']['value']:
        g = vals(li[gcode])
        items = []
        for icode in g['content_items']:
            iv = vals(li[icode])
            items.append({'text': clean(iv['title']), 'examples': clean(iv.get('examples')), 'code': iv['code']})
        groups.append((clean(g['title']), items))
    advice = [(clean(vals(li[a])['title']), [x['codename'] for x in vals(li[a])['stages__stages']], clean(vals(li[a])['content']))
              for a in el['teachingadvice']['value']]
    return {'title': el['title']['value'], 'groups': groups, 'advice': advice, 'intro': clean(el['content']['value'])}


def write(name, text):
    with open(os.path.join(OUT, name), 'w', encoding='utf-8') as f:
        f.write(text.rstrip() + '\n')
    print('wrote resources/' + name)


# ── Outcomes ────────────────────────────────────────────────────────────────
d = load('p-outcomes.html')
sel = d['syllabus']['item']['elements']
outcomes = [vals(d['syllabus']['linkedItems'][c]) for c in sel['outcomes']['value']]
main = [o for o in outcomes if o['code'].startswith('CT5-')]
adj = [o for o in outcomes if o['code'].startswith('CT4-')]
life = [o for o in outcomes if o['code'].startswith('CTLS-')]
BASE = 'https://curriculum.nsw.edu.au/learning-areas/tas/computing-technology-7-10-2022'

md = ['# NESA Computing Technology 7–10 Syllabus (2022): content reference', '',
      f'Copied from the official syllabus at <{BASE}/content> and <{BASE}/outcomes> (retrieved from the NSW Curriculum website).',
      'Focus areas, content groups and dot points are verbatim and in NESA\'s order. NESA writes one set of dot points for',
      'Stage 4 (Years 7–8) and Stage 5 (Years 9–10): every dot point is tagged to both stages and all four years.',
      'Use this file as the source of truth for page structure: strand → focus area → content group → dot point.', '',
      '## Outcomes', '',
      'NESA lists these outcomes for the whole course. They are not tied to individual focus areas or dot points.', '',
      '| Code | Outcome: a student |', '|---|---|']
for o in main:
    md.append(f"| {o['code']} | {clean(o['description'])} |")
for o in adj:
    md.append(f"| {o['code']} | {clean(o['description'])} (Stage 4 adjustment) |")
md += ['', '## Life Skills outcomes', '', '| Code | Outcome: a student |', '|---|---|']
for o in life:
    md.append(f"| {o['code']} | {clean(o['description'])} |")

STRAND = lambda t: t.split(':', 1)[0].strip()
SHORT = lambda t: t.split(':', 1)[1].strip()
allcodes = ', '.join(o['code'] for o in main)
md += ['', '# Mainstream content (Stage 4 and Stage 5)']
for faid in ORDER:
    fa = focus_area(f's4-{faid}.html')
    md += ['', f"## {STRAND(fa['title'])} — {SHORT(fa['title'])}", f'*Outcomes: {allcodes}*']
    for gtitle, items in fa['groups']:
        md += ['', f'### {gtitle}', '']
        for it in items:
            md.append('- ' + it['text'])
            if it['examples']:
                md.append('  Examples:')
                md.extend('    - ' + e.lstrip('- ') for e in it['examples'].split('\n') if e.strip())
md += ['', '# Life Skills content (Stage 4 and Stage 5)']
for faid in LS_ORDER:
    fa = focus_area(f'ls-{faid}.html')
    md += ['', f"## Life Skills · {STRAND(fa['title'])} — {SHORT(fa['title'])}", f"*Outcomes: {', '.join(o['code'] for o in life)}*"]
    for gtitle, items in fa['groups']:
        md += ['', f'### {gtitle}', '']
        for it in items:
            md.append('- ' + it['text'])
write('nesa-syllabus-content.md', '\n'.join(md))

# ── Teaching advice ─────────────────────────────────────────────────────────
adv = ['# NESA teaching advice for Computing Technology 7–10', '',
       f'From {BASE}/content. NESA gives the same advice for Stage 4 and Stage 5 in every focus area; it is shown once.', '']
for faid in ORDER:
    fa = focus_area(f's4-{faid}.html')
    adv += [f"## {fa['title']}", '']
    seen = []
    for title, stages, text in fa['advice']:
        if text not in seen:
            seen.append(text)
            adv += [text, '']
adv += ['# Life Skills teaching advice', '']
for faid in LS_ORDER:
    fa = focus_area(f'ls-{faid}.html')
    adv += [f"## {fa['title']} (Life Skills)", '']
    seen = []
    for title, stages, text in fa['advice']:
        if text not in seen:
            seen.append(text)
            adv += [text, '']
write('ct-teaching-advice.md', '\n'.join(adv))

# ── Glossary ────────────────────────────────────────────────────────────────
g = load('p-glossary.html')['glossaries']['items']
rows = []
for it in g:
    e = vals(it)
    if 'computing_7_10_2022' in [s['codename'] for s in e['syllabus']]:
        rows.append((e['title'].strip(), clean(e['description'])))
rows.sort(key=lambda r: r[0].lower())
gl = ['# NESA glossary: Computing Technology 7–10 (2022)', '', f'From <{BASE}/glossary>. {len(rows)} entries. Definitions are NESA\'s.', '']
for t, dsc in rows:
    gl += [f'## {t}', '', dsc, '']
write('ct-syllabus-glossary.md', '\n'.join(gl))

# ── Course information ──────────────────────────────────────────────────────
def page_text(name):
    t = open(os.path.join(SRC, name), encoding='utf-8').read()
    t = re.sub(r'<script.*?</script>|<style.*?</style>', '', t, flags=re.S)
    t = t[t.find('<main'):]
    t = re.sub(r'<li[^>]*>', '\n- ', t)
    t = re.sub(r'</(p|div|h\d|ul|section)>', '\n', t)
    t = html.unescape(re.sub(r'<[^>]+>', '', t)).replace('\xa0', ' ')
    t = re.sub(r'\n\s*\n+', '\n', t)
    lines = t[:t.find('NESA\nLoading')].split('\n')
    # drop the site header and tab bar: the body starts after the page title line, or (overview) at the "Organisation of ..." heading
    marker = 'Organisation of Computing Technology 7–10'
    if marker in lines:
        start = lines.index(marker)
    else:
        start = max(i for i, l in enumerate(lines[:8]) if l.strip() in ('Rationale', 'Aim')) + 1
    return '\n'.join(l for l in lines[start:] if l.strip()).strip()


info = ['# Computing Technology 7–10 (2022): course information', '', f'From <{BASE}>.', '']
for title, fname in (('Overview', 'p-overview.html'), ('Rationale', 'p-rationale.html'), ('Aim', 'p-aim.html')):
    info += [f'## {title}', '', page_text(fname), '']
ov = load('p-overview.html')['syllabus']['linkedItems']
info += ['## Course hours and enrolment', '',
         '- Computing Technology is an elective in Stages 4 and 5, available as a 100-hour or a 200-hour course (course codes 1612 and 1611).',
         '- Life Skills versions (100 or 200 hours, codes 1614 and 1613) are for some students with intellectual disability; a student cannot study Life Skills outcomes and other outcomes of the same subject together.', '']
write('ct-course-info.md', '\n'.join(info))
