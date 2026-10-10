#!/usr/bin/env python3
"""Shared syllabus library, and a check that scripts/page_specs.py agrees with the syllabus.

    python3 scripts/restructure.py            # check every page spec
    python3 scripts/restructure.py <slug>     # check one page spec and list its sections

resources/nesa-syllabus-content.md is the source of truth. This module:

  * parses it (load_syllabus, load_area_outcomes, load_outcomes),
  * splits a dot point into its bold leading verb(s) and the rest (dot_point_html),
  * pairs every syllabus dot point with its entry in scripts/page_specs.py
    (paired_spec) and stops with a clear message when the two disagree: a
    missing, extra or reordered dot point, a duplicate section id, or an
    outcome code that is not in the focus area's outcome list.

scripts/scaffold-page.py, scripts/check-site.py and scripts/build-mapping.py all
build on it, so a change to the syllabus file or the specs cannot slip through.

Syllabus file layout: "## <Strand> — <Focus area>" blocks (mainstream) and
"## Life Skills · <Strand> — <Focus area>" blocks, each with "### <content group>"
subheadings and "- dot point" lines. NESA's optional "Examples" sit under a dot point as
"  Examples:" then "    - example" lines. A focus area is keyed by its title ("Modelling
networks and social connections"; Life Skills areas "Life Skills: Modelling networks ...").
"""
import html
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
from page_specs import SPECS  # noqa: E402

SYLLABUS = os.path.join(ROOT, 'resources', 'nesa-syllabus-content.md')

# One <section id="…"> and its inner HTML (used by scripts/copy_audit.py).
SECTION_RE = re.compile(r'<section id="([^"]+)"[^>]*>(.*?)</section>', re.S)

# Outcome codes: CT5-xxx-nn (mainstream) and CTLS-xxx-nn (Life Skills)
OUTCOME_RE = r'(?:CT5|CTLS)-[A-Z]{3}-\d\d'

# Adverbs NESA puts before a command word ("Independently or collaboratively develop ...")
ADVERBS = ('Independently or collaboratively', 'Individually or collaboratively', 'Collaboratively', 'Independently', 'Individually')

# Command words that are more than one word. Derived from the 2022 syllabus; add to this if NESA's
# wording changes. Pairs such as "Select and use" are found by PAIR_RE; these lists are for longer ones.
VERBS = (
    'Identify, define and visually represent',
    'Represent, store and transmit',
    'Represent, store and display',
    'Test, monitor and evaluate',
    'Load, insert and update',
    'Filter, group and sort',
    'Filter, sort and limit',
)
PAIR_RE = re.compile(r'^([A-Z][a-z]+ (?:and|or) ([a-z]+))\b')
# the second word of a pair must itself be a command word (Select AND USE), not a noun (Describe inputs AND ...)
PAIR_SECOND = {'use', 'evaluate', 'implement', 'modify', 'extend', 'correct', 'justify', 'manage', 'produce', 'assess', 'develop',
               'apply', 'author', 'interpret', 'store', 'define', 'describe', 'contrast', 'validate', 'test', 'create', 'design'}


# ── Syllabus ────────────────────────────────────────────────────────────────

def _blocks():
    """[(key, strand, is_life_skills, body)] in file order."""
    src = open(SYLLABUS, encoding='utf-8').read()
    out = []
    for block in re.split(r'^## ', src, flags=re.M)[1:]:
        head, body = block.split('\n', 1)
        if ' — ' not in head:
            continue                      # the "Outcomes" tables
        life = head.startswith('Life Skills · ')
        head = head[len('Life Skills · '):] if life else head
        strand, title = head.split(' — ', 1)
        out.append((('Life Skills: ' if life else '') + title.strip(), strand.strip(), life, body))
    return out


def load_syllabus():
    """{focus area key: [(content group, [ {text, examples[]} ])]}"""
    areas = {}
    for key, _, _, body in _blocks():
        subs = []
        for sub in re.split(r'^### ', body, flags=re.M)[1:]:
            name, rest = sub.split('\n', 1)
            points = []
            for line in rest.split('\n'):
                if line.startswith('- '):
                    points.append({'text': line[2:].strip(), 'examples': []})
                elif line.startswith('    - ') and points:
                    points[-1]['examples'].append(line[6:].strip())
            subs.append((name.strip(), points))
        areas[key] = subs
    return areas


def load_strands():
    """{focus area key: strand name} ('Enterprise information systems' or 'Software development')."""
    return {key: strand for key, strand, _, _ in _blocks()}


def load_area_outcomes():
    """{focus area key: [outcome codes]} from each area's *Outcomes:* line."""
    out = {}
    for key, _, _, body in _blocks():
        m = re.search(r'^\*Outcomes:\s*(.*?)\*\s*$', body, re.M)
        out[key] = re.findall(OUTCOME_RE, m.group(1)) if m else []
    return out


def load_outcomes():
    """{'CT5-SAF-01': 'selects and applies ...'} from the two outcomes tables."""
    src = open(SYLLABUS, encoding='utf-8').read()
    table = src.split('# Mainstream content', 1)[0]
    return {m.group(1): m.group(2) for m in re.finditer(rf'\|\s*({OUTCOME_RE}|CT4-ADJ-01)\s*\|\s*([^|]+?)\s*\|', table)}


def leading_verb(text):
    """The dot point's opening command word(s), exactly as written (after any adverb)."""
    for a in ADVERBS:
        if text.startswith(a + ' '):
            return leading_verb(text[len(a) + 1:])
    for v in VERBS:
        if text.startswith(v + ' '):
            return v
    m = PAIR_RE.match(text)
    if m and m.group(2) in PAIR_SECOND:
        return m.group(1)
    return text.split(' ', 1)[0]


def dot_point_html(text):
    """The dot point with its command verb(s) in <strong>, HTML-escaped."""
    pre = ''
    for a in ADVERBS:
        if text.startswith(a + ' '):
            pre, text = a + ' ', text[len(a) + 1:]
            break
    verb = leading_verb(text)
    return f'{html.escape(pre)}<strong>{html.escape(verb)}</strong>{html.escape(text[len(verb):])}'


# ── Spec ↔ syllabus ─────────────────────────────────────────────────────────

def area_key(spec):
    return ('Life Skills: ' if spec['strand'] == 'ls' else '') + spec['focus_area']


def paired_spec(slug):
    """[(part name, [(dot point dict, section id, heading, outcomes)])] for one page.

    Raises SystemExit with a specific message if the spec and syllabus differ.
    """
    spec = SPECS[slug]
    area = area_key(spec)
    syllabus = load_syllabus()
    if area not in syllabus:
        raise SystemExit(f'{slug}: focus area "{area}" is not in {os.path.relpath(SYLLABUS, ROOT)}')
    parts = syllabus[area]
    if len(parts) != len(spec['parts']):
        raise SystemExit(f'{slug}: the spec has {len(spec["parts"])} parts, NESA has {len(parts)}')
    allowed = set(load_area_outcomes().get(area, []))
    seen = set()
    result = []
    for n, ((name, points), entries) in enumerate(zip(parts, spec['parts']), 1):
        if len(points) != len(entries):
            raise SystemExit(f'{slug}, part {n} "{name}": the spec has {len(entries)} entries, NESA has {len(points)} dot points')
        rows = []
        for k, (point, (sid, heading, outcomes, starts)) in enumerate(zip(points, entries), 1):
            if not point['text'].startswith(starts):
                raise SystemExit(f'{slug}, part {n} entry {k} ("{sid}"): NESA\'s dot point is\n'
                                 f'    "{point["text"][:90]}"\n  but the spec expects it to start "{starts}"')
            if sid in seen:
                raise SystemExit(f'{slug}: section id "{sid}" is used twice')
            seen.add(sid)
            if not re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)*', sid):
                raise SystemExit(f'{slug}: section id "{sid}" must be lower-case kebab-case')
            codes = re.findall(OUTCOME_RE, outcomes)
            if not 1 <= len(codes) <= 3 or ', '.join(codes) != outcomes:
                raise SystemExit(f'{slug}, "{sid}": outcomes must be 1-3 codes separated by ", " (got "{outcomes}")')
            bad = [c for c in codes if c not in allowed]
            if bad:
                raise SystemExit(f'{slug}, "{sid}": {", ".join(bad)} is not in the outcome list for "{area}"')
            if not 8 <= len(heading) <= 60:
                raise SystemExit(f'{slug}, "{sid}": heading "{heading}" should be 8 to 60 characters')
            rows.append((point, sid, heading, outcomes))
        result.append((name, rows))
    return result


if __name__ == '__main__':
    slugs = sys.argv[1:] or list(SPECS)
    for slug in slugs:
        pairs = paired_spec(slug)
        total = sum(len(rows) for _, rows in pairs)
        print(f'{slug}: {len(pairs)} parts, {total} dot points: spec and syllabus agree')
        if len(slugs) == 1:
            for name, rows in pairs:
                print(f'  {name}')
                for point, sid, heading, outcomes in rows:
                    print(f'    #{sid:<28} {heading}  ({outcomes})')
