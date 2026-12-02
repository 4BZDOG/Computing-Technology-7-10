#!/usr/bin/env python3
"""Rebuild the hero-style header on each focus-area page, tag the page with its colour, and dress the home page.

    python3 scripts/topic-header.py

There are twelve focus-area pages: six mainstream pages (Stages 4 and 5, Years 7–10) and six Life Skills
pages (ls-*). Each has its own colour (FOCUS below; the matching CSS tokens are in the "Focus-area colours"
section of css/theme.css) and its own decorative illustration. For every focus-area page this script:

  * sets data-focus="<key>" on <html>, which switches the page's accent colour,
  * loads js/topic-header.js (header motion and the slim bar),
  * rewrites <header class="topic-header"> to add the illustration, a row of figures (dot points, parts,
    years or stages, outcomes) and a strip of part cards that jump to each part. The dot points and parts
    are read from the page itself, so they cannot drift from the syllabus content.

The breadcrumb, title row (icon and h1), introduction and meta pills already on the page are kept. The
scaffold's "Curriculum aligned" callout is not kept: the figures row and the mapping link say the same thing.

For index.html it adds an illustration to the top of each mainstream topic card and writes the hero strip
of the six mainstream focus areas between the <!-- hero-topics --> markers. A missing card or missing
markers is reported and skipped, so the script still runs while the home page is being edited.

Safe to run again. Run site-chrome.py after.
"""
import html
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAPPING_URL = 'https://github.com/4BZDOG/Computing-Technology-7-10/blob/main/resources/Syllabus-Mapping.md'

# page slug -> data-focus key
FOCUS = {
    'modelling-networks': 'net', 'user-experience': 'ux', 'analysing-data': 'data',
    'mechatronics': 'mech', 'games-simulations': 'game', 'apps-web': 'web',
    'ls-networks': 'lsnet', 'ls-user-experience': 'lsux', 'ls-data': 'lsdata',
    'ls-mechatronics': 'lsmech', 'ls-games': 'lsgame', 'ls-apps-web': 'lsweb',
}
MAINSTREAM = ['modelling-networks', 'user-experience', 'analysing-data', 'mechatronics', 'games-simulations', 'apps-web']
# Life Skills pages wear the illustration and alt text of the focus area they support
PARENT = {'lsnet': 'net', 'lsux': 'ux', 'lsdata': 'data', 'lsmech': 'mech', 'lsgame': 'game', 'lsweb': 'web'}
# Home hero chips: strand label and name
HOME = {
    'modelling-networks': ('EIS', 'Modelling Networks'), 'user-experience': ('EIS', 'User Experience'),
    'analysing-data': ('EIS', 'Analysing Data'), 'mechatronics': ('Software', 'Mechatronics'),
    'games-simulations': ('Software', 'Games and Simulations'), 'apps-web': ('Software', 'Apps and Web'),
}


# ── Illustrations ────────────────────────────────────────────────────────────
def chrome(label, body):
    return (
        '<svg viewBox="0 0 560 340" role="presentation" focusable="false">'
        '<rect class="tv-panel" x=".5" y=".5" width="559" height="339" rx="10"/>'
        '<circle class="tv-dim" cx="22" cy="20" r="4"/><circle class="tv-dim" cx="36" cy="20" r="4"/><circle class="tv-dim" cx="50" cy="20" r="4"/>'
        f'<text class="tv-text" x="68" y="24">{label}</text>'
        '<circle class="tv-fill" cx="538" cy="20" r="3.5"/>'
        '<line class="tv-grid" x1="0" y1="40" x2="560" y2="40"/>'
        f'{body}</svg>')


def inset(x, y, w, h):
    return f'<rect class="tv-inset" x="{x}" y="{y}" width="{w}" height="{h}" rx="6"/>'


def art_im():
    b = inset(24, 56, 330, 272)
    b += '<rect class="tv-dim" x="40" y="72" width="300" height="14" rx="3"/><circle class="tv-fill" cx="50" cy="79" r="3"/>'
    b += '<rect class="tv-soft" x="40" y="96" width="300" height="96" rx="4"/><circle class="tv-fill" cx="190" cy="144" r="22"/>'
    b += '<polygon class="tv-ink" points="183,133 183,155 201,144"/>'
    for i in range(3):
        x = 40 + i * 104
        b += f'<rect class="tv-card" x="{x}" y="204" width="92" height="56" rx="4"/><rect class="tv-fill" x="{x}" y="204" width="92" height="3" rx="1.5"/>'
        b += f'<rect class="tv-dim" x="{x+8}" y="218" width="60" height="5" rx="2"/><rect class="tv-dim" x="{x+8}" y="230" width="44" height="5" rx="2"/>'
    b += '<rect class="tv-fill" x="40" y="274" width="84" height="26" rx="13"/><rect class="tv-dim" x="136" y="280" width="130" height="6" rx="3"/><rect class="tv-dim" x="136" y="292" width="86" height="6" rx="3"/>'
    b += '<polygon class="tv-amber a-float" points="290,238 290,270 298,263 304,276 311,273 305,260 315,260"/>'
    b += inset(370, 56, 166, 272) + '<text class="tv-text" x="386" y="77">COMPRESSION</text>'
    for i, (w, cls, lab) in enumerate([(132, 'tv-dim', 'RAW'), (92, 'tv-soft2', 'PNG'), (34, 'tv-fill', 'JPEG')]):
        y = 92 + i * 34
        b += f'<text class="tv-text" x="386" y="{y+8}">{lab}</text><rect class="{cls}" x="386" y="{y+14}" width="{w}" height="10" rx="3"/>'
    b += '<line class="tv-line" x1="386" y1="210" x2="520" y2="210"/><circle class="tv-amber" cx="466" cy="210" r="7"/><text class="tv-text" x="386" y="232">QUALITY 72%</text>'
    hs = [10, 22, 34, 18, 40, 28, 14, 36, 24, 44, 20, 30, 12, 26]
    for i, h in enumerate(hs):
        x = 388 + i * 9.6
        b += f'<line class="tv-line a-wave" style="--i:{i}" x1="{x:.1f}" y1="{290-h/2:.1f}" x2="{x:.1f}" y2="{290+h/2:.1f}" stroke-width="3"/>'
    b += '<text class="tv-text" x="386" y="320">AUDIO · 44.1 KHZ</text>'
    return chrome('user-experience / preview', b)


def art_net():
    b = inset(24, 56, 512, 272)
    cloud = (280, 96)
    hub = (280, 192)
    sw = [(120, 250), (280, 276), (440, 250)]
    leaves = [[(60, 296), (120, 304), (176, 290)], [(236, 312), (324, 312)], [(384, 290), (440, 304), (500, 296)]]
    b += f'<line class="tv-edge hot" x1="{cloud[0]}" y1="{cloud[1]+14}" x2="{hub[0]}" y2="{hub[1]}"/>'
    for (x, y), ls in zip(sw, leaves):
        b += f'<line class="tv-edge" x1="{hub[0]}" y1="{hub[1]}" x2="{x}" y2="{y}"/>'
        for lx, ly in ls:
            b += f'<line class="tv-edge" x1="{x}" y1="{y}" x2="{lx}" y2="{ly}"/><circle class="tv-node" cx="{lx}" cy="{ly}" r="6"/>'
        b += f'<circle class="tv-node b" cx="{x}" cy="{y}" r="9"/>'
    # IoT sensors
    for sx, sy in [(70, 120), (160, 140), (400, 130), (490, 110)]:
        b += f'<line class="tv-edge dash" x1="{sx}" y1="{sy}" x2="{hub[0]}" y2="{hub[1]}"/><rect class="tv-amber" x="{sx-5}" y="{sy-5}" width="10" height="10" rx="2"/>'
    b += '<circle class="tv-fill" cx="272" cy="96" r="14"/><circle class="tv-fill" cx="290" cy="90" r="17"/><circle class="tv-fill" cx="306" cy="98" r="12"/><rect class="tv-fill" x="262" y="98" width="52" height="12" rx="6"/>'
    b += f'<circle class="tv-node hubn" cx="{hub[0]}" cy="{hub[1]}" r="13"/><circle class="tv-ink" cx="{hub[0]}" cy="{hub[1]}" r="5"/>'
    b += '<text class="tv-text" x="40" y="76">NETWORK · 15 NODES</text><text class="tv-text" x="326" y="110">CLOUD</text><text class="tv-text" x="298" y="178">ROUTER</text><text class="tv-text" x="40" y="146">IOT</text><text class="tv-text" x="500" y="76" text-anchor="end">LAN · WAN</text>'
    return chrome('modelling-networks / topology', b)


def art_ds():
    b = inset(24, 56, 270, 272)
    b += '<rect class="tv-soft" x="36" y="68" width="246" height="24" rx="3"/>'
    for c, lab in enumerate(['ID', 'STATION', 'MINS', 'FARE']):
        b += f'<text class="tv-text" x="{44+c*62}" y="84">{lab}</text>'
    for r in range(8):
        y = 98 + r * 28
        b += f'<line class="tv-grid" x1="36" y1="{y+24}" x2="282" y2="{y+24}"/>'
        for c, w in enumerate([22, 38, 26, 30]):
            ww = w - (r * 3 % 9)
            b += f'<rect class="tv-dim" x="{44+c*62}" y="{y+8}" width="{ww}" height="7" rx="2"/>'
    b += '<rect class="tv-flag" x="168" y="182" width="56" height="24" rx="3"/><text class="tv-text ink" x="176" y="198">BLANK</text>'
    b += inset(310, 56, 226, 140) + '<text class="tv-text" x="326" y="77">TRIPS VS MINS</text>'
    pts = [(334, 168), (350, 156), (364, 160), (378, 142), (392, 148), (408, 130), (420, 136), (436, 118), (452, 124), (466, 104), (482, 112), (498, 96)]
    b += '<line class="tv-axis" x1="326" y1="180" x2="522" y2="180"/><line class="tv-line" x1="326" y1="176" x2="522" y2="94" stroke-dasharray="5 4" stroke-opacity=".7"/>'
    b += ''.join(f'<circle class="tv-fill a-pop" style="--i:{i}" cx="{x}" cy="{y}" r="3.5"/>' for i, (x, y) in enumerate(pts))
    b += inset(310, 208, 226, 120)
    for i, (fn, arg) in enumerate([('=SUM', '(C2:C9)'), ('=AVERAGE', '(D2:D9)'), ('=MAX', '(D2:D9)')]):
        b += f'<text class="tv-code" x="326" y="{238+i*26}"><tspan class="kw">{fn}</tspan>{html.escape(arg)}</text>'
    return chrome('analysing-data / workbench', b)


def art_mech():
    track = 'M40 250 C110 250 120 180 180 180 C240 180 250 250 320 250'
    b = inset(24, 56, 330, 272) + '<text class="tv-text" x="40" y="77">LINE-FOLLOWING BUGGY</text>'
    # the track: a dark floor with a guide line for the sensor to follow
    b += f'<path d="{track}" fill="none" stroke="#22324A" stroke-width="30" stroke-linecap="round"/>'
    b += f'<path class="tv-line" d="{track}" style="stroke-width:3"/>'
    # the buggy: body, cabin, two wheels, a motor on each axle
    b += '<rect class="tv-card" x="148" y="152" width="66" height="18" rx="5"/><rect class="tv-soft" x="162" y="136" width="30" height="16" rx="4"/>'
    b += '<circle class="tv-node" cx="164" cy="178" r="10"/><circle class="tv-node" cx="198" cy="178" r="10"/>'
    b += '<circle class="tv-amber" cx="164" cy="178" r="3.5"/><circle class="tv-amber" cx="198" cy="178" r="3.5"/>'
    # the light sensor at the front, looking down at the line
    b += '<circle class="tv-halo" cx="222" cy="178" r="9"/><circle class="tv-amber" cx="222" cy="178" r="3"/>'
    b += '<line class="tv-edge" x1="222" y1="168" x2="234" y2="130"/><text class="tv-text" x="206" y="122">SENSOR</text>'
    b += '<line class="tv-edge" x1="134" y1="146" x2="156" y2="170"/><text class="tv-text" x="92" y="150">MOTOR</text>'
    b += '<text class="tv-text" x="40" y="316">FOLLOW THE LINE</text>'
    # the signal: on the line, the sensor reads high; off it, low
    b += inset(370, 56, 166, 272) + '<text class="tv-text" x="386" y="77">SIGNAL</text>'
    b += '<line class="tv-axis" x1="390" y1="96" x2="390" y2="270"/><line class="tv-axis" x1="390" y1="270" x2="520" y2="270"/>'
    b += '<line class="tv-today" x1="390" y1="186" x2="520" y2="186"/>'
    b += '<path class="tv-line thin" d="M390 146 H416 V222 H446 V146 H470 V222 H520"/>'
    b += '<text class="tv-text" x="396" y="136">ON LINE</text><text class="tv-text" x="396" y="240">OFF</text>'
    b += '<text class="tv-text" x="390" y="292">TIME →</text><text class="tv-text" x="390" y="308">DASHED = THRESHOLD</text>'
    return chrome('mechatronics / line-following', b)


def art_game():
    b = inset(24, 56, 300, 272) + '<text class="tv-text" x="40" y="77">SCENE</text>'
    x0, y0, s = 44, 92, 40
    for c in range(7):
        b += f'<line class="tv-grid" x1="{x0+c*s}" y1="{y0}" x2="{x0+c*s}" y2="{y0+5*s}"/>'
    for r in range(6):
        b += f'<line class="tv-grid" x1="{x0}" y1="{y0+r*s}" x2="{x0+6*s}" y2="{y0+r*s}"/>'
    for c, r in [(1, 1), (2, 1), (3, 1), (4, 2), (1, 3), (4, 4)]:  # obstacles
        b += f'<rect class="tv-dim" x="{x0+c*s+4}" y="{y0+r*s+4}" width="32" height="32" rx="4"/>'
    for c, r in [(0, 0), (5, 0), (3, 3), (2, 4)]:  # coins
        b += f'<circle class="tv-amber a-pop" style="--i:{c+r}" cx="{x0+c*s+20}" cy="{y0+r*s+20}" r="6"/>'
    # the player, and the route it takes to the top-left coin
    b += f'<rect class="tv-fill" x="{x0+7}" y="{y0+2*s+7}" width="26" height="26" rx="6"/>'
    b += f'<circle class="tv-ink" cx="{x0+17}" cy="{y0+2*s+18}" r="2.5"/><circle class="tv-ink" cx="{x0+25}" cy="{y0+2*s+18}" r="2.5"/>'
    b += f'<line class="tv-edge hot dash" x1="{x0+20}" y1="{y0+2*s+4}" x2="{x0+20}" y2="{y0+s+8}"/>'
    b += f'<polygon class="tv-fill" points="{x0+16},{y0+s+12} {x0+24},{y0+s+12} {x0+20},{y0+s+4}"/>'
    # score panel
    b += inset(340, 56, 196, 128) + '<text class="tv-text" x="356" y="77">SCORE</text>'
    b += '<text class="tv-num" x="356" y="112">1250</text>'
    b += ''.join(f'<circle class="tv-fill" cx="{cx}" cy="134" r="6"/>' for cx in (364, 384, 404))
    b += '<text class="tv-text" x="424" y="138">LIVES</text>'
    # the game loop: input, update, draw, then again
    b += inset(340, 196, 196, 132) + '<text class="tv-text" x="356" y="217">GAME LOOP</text>'
    for x, lab, cls in [(350, 'INPUT', 'tv-card'), (414, 'UPDATE', 'tv-fill'), (478, 'DRAW', 'tv-card')]:
        ink = ' ink' if cls == 'tv-fill' else ''
        b += f'<rect class="{cls}" x="{x}" y="230" width="50" height="26" rx="5"/>'
        b += f'<text class="tv-text{ink}" x="{x+25}" y="247" text-anchor="middle">{lab}</text>'
    b += '<line class="tv-edge hot" x1="401" y1="243" x2="407" y2="243"/><polygon class="tv-fill" points="407,239 407,247 413,243"/>'
    b += '<line class="tv-edge hot" x1="465" y1="243" x2="471" y2="243"/><polygon class="tv-fill" points="471,239 471,247 477,243"/>'
    b += '<path class="tv-edge hot dash" d="M503 256 V286 H375 V258"/><polygon class="tv-fill" points="371,262 379,262 375,256"/>'
    b += '<text class="tv-text" x="356" y="308">REPEAT EACH FRAME</text>'
    return chrome('games-simulations / scene', b)


def art_web():
    b = inset(24, 56, 300, 272)
    # the browser window: address bar and a page layout wireframe
    b += '<rect class="tv-soft" x="36" y="68" width="276" height="20" rx="10"/><text class="tv-text" x="50" y="81">index.html</text>'
    b += '<rect class="tv-soft2" x="36" y="98" width="276" height="22" rx="4"/><circle class="tv-fill" cx="50" cy="109" r="5"/>'
    b += ''.join(f'<rect class="tv-dim" x="{x}" y="104" width="22" height="8" rx="2"/>' for x in (210, 238, 266))
    b += '<rect class="tv-soft" x="36" y="128" width="276" height="78" rx="5"/>'
    b += '<rect class="tv-fill" x="50" y="144" width="132" height="12" rx="3"/><rect class="tv-dim" x="50" y="164" width="200" height="6" rx="3"/><rect class="tv-dim" x="50" y="176" width="150" height="6" rx="3"/>'
    b += '<rect class="tv-fill" x="50" y="186" width="60" height="14" rx="7"/>'
    b += '<polygon class="tv-amber" points="96,190 96,206 100,202 104,210 107,208 103,200 109,200"/>'
    for x in (36, 182):
        b += f'<rect class="tv-card" x="{x}" y="218" width="130" height="84" rx="5"/><rect class="tv-fill" x="{x}" y="218" width="130" height="3" rx="1.5"/>'
        b += f'<rect class="tv-dim" x="{x+10}" y="232" width="96" height="6" rx="3"/><rect class="tv-dim" x="{x+10}" y="244" width="70" height="6" rx="3"/><rect class="tv-soft2" x="{x+10}" y="262" width="110" height="24" rx="3"/>'
    b += '<rect class="tv-dim" x="36" y="312" width="276" height="10" rx="3"/>'
    # the HTML behind it: tags open and close, and nest
    b += inset(340, 56, 196, 272) + '<text class="tv-text" x="356" y="77">HTML</text>'
    lines = [
        (356, 104, '<tspan class="kw">&lt;html&gt;</tspan>'),
        (368, 126, '<tspan class="kw">&lt;body&gt;</tspan>'),
        (380, 148, '<tspan class="kw">&lt;h1&gt;</tspan>Welcome<tspan class="kw">&lt;/h1&gt;</tspan>'),
        (380, 170, '<tspan class="kw">&lt;p&gt;</tspan>Tap a card<tspan class="kw">&lt;/p&gt;</tspan>'),
        (380, 192, '<tspan class="kw">&lt;a href="#"&gt;</tspan>Play<tspan class="kw">&lt;/a&gt;</tspan>'),
        (368, 214, '<tspan class="kw">&lt;/body&gt;</tspan>'),
        (356, 236, '<tspan class="kw">&lt;/html&gt;</tspan>'),
    ]
    b += ''.join(f'<text class="tv-code" x="{x}" y="{y}">{t}</text>' for x, y, t in lines)
    b += '<text class="tv-text" x="356" y="268">TAGS</text>'
    for i, tag in enumerate(['h1', 'p', 'a']):
        x = 356 + i * 52
        b += f'<rect class="tv-fill" x="{x}" y="276" width="44" height="20" rx="10"/><text class="tv-text ink" x="{x+22}" y="290" text-anchor="middle">{tag}</text>'
    return chrome('apps-web / browser', b)


ART = {'net': art_net, 'ux': art_im, 'data': art_ds, 'mech': art_mech, 'game': art_game, 'web': art_web}
ALT = {
    'net': 'A network topology: a cloud, a central router, three switches with devices and Internet of Things sensors.',
    'ux': 'A web page wireframe with a video hero, content cards and a cursor, beside file-size bars and a quality slider.',
    'data': 'A spreadsheet table with one blank cell, a scatter plot with a trend line and three spreadsheet formulas.',
    'mech': 'A line-following buggy with a light sensor and motors on a track, beside a signal graph that switches on and off.',
    'game': 'A game scene on a grid with a player, obstacles and coins, a score panel, and a loop of input, update and draw.',
    'web': 'A browser window with a page layout wireframe on the left and HTML code with tags on the right.',
}


def illustration(key):
    """The art and alt text for a focus area; Life Skills pages reuse their parent's."""
    base = PARENT.get(key, key)
    return ART[base](), ALT[base]


# ── Page parsing ─────────────────────────────────────────────────────────────
def outcome_count(text):
    """Outcomes from the meta pill, e.g. 'Outcomes: CT5 (10 outcomes)'."""
    m = re.search(r'\((\d+) outcomes\)', text)
    if not m:
        raise ValueError(f'no "(N outcomes)" in: {text[:80]!r}')
    return int(m.group(1))


def read_parts(page):
    """Parts as (name, dot points, first section id, [section ids]), and the total of dot points."""
    names = list(re.finditer(r'<span class="part-name">([^<]*)</span>', page))
    parts = []
    for i, n in enumerate(names):
        end = names[i + 1].start() if i + 1 < len(names) else len(page)
        ids = []
        for piece in page[n.end():end].split('<section')[1:]:
            m = re.match(r'[^>]*\bid="([^"]+)"', piece)
            if m and '<h2 class="syllabus-phase' in piece:
                ids.append(m.group(1))
        parts.append((n.group(1), len(ids), ids[0] if ids else '', ids))
    return parts, sum(p[1] for p in parts)


def build_header(slug, page):
    key = FOCUS[slug]
    life = slug.startswith('ls-')
    m = re.search(r'<header class="topic-header">(.*?)</header>', page, re.S)
    inner = m.group(1)
    crumb = re.search(r'<nav class="topic-breadcrumb".*?</nav>', inner, re.S).group(0)
    title = re.search(r'<div class="topic-title-row">.*?</h1></div>', inner, re.S).group(0)
    intro = re.search(r'<p class="text-muted-dark[^>]*>.*?</p>', inner, re.S).group(0)
    meta = re.search(r'<div class="topic-header-meta">.*?</div>', inner, re.S).group(0)
    outcomes = outcome_count(meta)
    parts, dots = read_parts(page)

    span_label, span_value = ('Stages', 2) if life else ('Years', 4)
    stats = (
        '<div class="topic-stats">'
        f'<div class="topic-stat"><span class="topic-stat-num">{dots}</span><span class="topic-stat-label">Dot points</span></div>'
        f'<div class="topic-stat"><span class="topic-stat-num">{len(parts)}</span><span class="topic-stat-label">Parts</span></div>'
        f'<div class="topic-stat"><span class="topic-stat-num">{span_value}</span><span class="topic-stat-label">{span_label}</span></div>'
        f'<div class="topic-stat"><span class="topic-stat-num">{outcomes}</span><span class="topic-stat-label">Outcomes</span></div>'
        '</div>')
    cards = ''
    for i, (name, n, sid, ids) in enumerate(parts, 1):
        href = f'#{sid}' if sid else '#'
        cards += (f'<a class="topic-part" href="{href}" data-sections="{",".join(ids)}"><span class="topic-part-num">Part {i}</span>'
                  f'<span class="topic-part-name">{name}</span><span class="topic-part-count">{n} dot point{"s" if n != 1 else ""} →</span></a>')
    first = parts[0][2] if parts else ''
    actions = ('<div class="topic-actions">'
               f'<a class="topic-start" data-start href="#{first}">Start learning <span aria-hidden="true">→</span></a>'
               f'<a class="topic-map-link" href="{MAPPING_URL}" target="_blank" rel="noopener">Syllabus mapping ↗</a>'
               '</div>')
    strip = f'<nav class="topic-parts" aria-label="Parts of this focus area">{cards}</nav>'
    svg, alt = illustration(key)
    viz = f'<div class="topic-viz" role="img" aria-label="{html.escape(alt)}">{svg}</div>'
    return (f'<header class="topic-header">\n    <div class="topic-header-inner">\n      {crumb}\n      {title}\n      {intro}\n      {meta}\n'
            f'      {actions}\n      {viz}\n      {stats}\n      {strip}\n    </div>\n  </header>')


# ── Home page ────────────────────────────────────────────────────────────────
def hero_chip(slug):
    with open(os.path.join(ROOT, 'topics', slug + '.html'), encoding='utf-8') as f:
        page = f.read()
    icon = re.search(r'<span class="topic-hero-icon[^"]*"[^>]*>\s*(<svg.*?</svg>)\s*</span>', page, re.S).group(1)
    _, dots = read_parts(page)
    strand, name = HOME[slug]
    return (f'<a class="hero-topic" href="topics/{slug}.html"><span class="ht-ico" aria-hidden="true">{icon}</span>'
            f'<span class="ht-text"><span class="ht-year">{strand} · {dots} dot points</span><span class="ht-name">{name}</span></span></a>')


def update_home():
    """An illustration at the top of each mainstream topic card, and the hero strip of the six mainstream focus areas."""
    path = os.path.join(ROOT, 'index.html')
    if not os.path.exists(path):
        print('index.html not found; home page not updated')
        return
    with open(path, encoding='utf-8') as f:
        page = f.read()
    for slug in MAINSTREAM:
        card = re.search(r'(<a href="topics/%s\.html" class="topic-card[^"]*">)(\s*<div class="card-art[^>]*>.*?</svg></div>)?' % re.escape(slug), page, re.S)
        if not card:
            print(f'home: no card for {slug}; card art skipped')
            continue
        svg, _ = illustration(FOCUS[slug])
        art = f'<div class="card-art topic-viz" aria-hidden="true">{svg}</div>'
        page = page[:card.start()] + card.group(1) + '\n          ' + art + page[card.end():]
    block = re.compile(r'<!-- hero-topics -->.*?<!-- /hero-topics -->', re.S)
    if block.search(page):
        links = ''.join(hero_chip(slug) for slug in MAINSTREAM)
        strip = f'<!-- hero-topics -->\n      <nav class="hero-topics" aria-label="The six focus areas">{links}</nav>\n      <!-- /hero-topics -->'
        page = block.sub(lambda _: strip, page, count=1)
    else:
        print('home: no <!-- hero-topics --> markers; hero strip not written')
    with open(path, 'w', encoding='utf-8') as f:
        f.write(page)
    print('updated index')


def main():
    for slug, key in FOCUS.items():
        path = os.path.join(ROOT, 'topics', slug + '.html')
        if not os.path.exists(path):
            print('missing', slug, '; skipped')
            continue
        with open(path, encoding='utf-8') as f:
            page = f.read()
        new = build_header(slug, page)
        page = re.sub(r'<header class="topic-header">.*?</header>', lambda _: new, page, count=1, flags=re.S)
        page = re.sub(r'<html lang="en[^"]*"[^>]*>', f'<html lang="en-AU" data-theme="light" data-focus="{key}">', page, count=1)
        if 'js/topic-header.js' not in page:
            page = re.sub(r'(<script src="\.\./js/progress\.js[^"]*" defer></script>)', r'\1\n  <script src="../js/topic-header.js" defer></script>', page, count=1)
        with open(path, 'w', encoding='utf-8') as f:
            f.write(page)
        print('updated', slug)
    update_home()


if __name__ == '__main__':
    main()
