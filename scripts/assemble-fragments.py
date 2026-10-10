#!/usr/bin/env python3
"""Merge written content fragments into a scaffolded focus-area page and its quiz bank.

    python3 scripts/assemble-fragments.py <slug> <part> <fragment-file>
    python3 scripts/assemble-fragments.py <slug> <part> <fragment-file> --check     # validate only, change nothing

Several writers can work on one page at the same time without touching the same file: each writes a
fragment for one part (one NESA content group) and this script puts it in place. A fragment is plain text
with three kinds of marker, each on its own line:

    <!--PART-INTRO-->
    <p>Two short sentences on what this part covers.</p>
    <p class="breakout-question">One closing question?</p>

    <!--SECTION section-id-->
    ...the section body: everything that follows the dot point (and its Examples list)...

    <!--SECTION next-id-->
    ...

    <!--QUIZ-->
    [ { q: '...', options: ['a', 'b', 'c', 'd'], answer: 1, why: '...' }, ... ]

The part's sections must all be present, each with the id from scripts/specs/<slug>.py, in any order. The
script replaces each section's "<!-- CONTENT: ... -->" placeholder and placeholder paragraph with the body,
the part introduction's placeholder with the intro, and the quiz entry "<prefix>-<part>" in
js/quizzes/<slug>.js with the questions. Sections that already hold content are replaced again, so a
writer can re-run it after fixing a fragment. It never touches the syllabus scaffolding (part names, the
dot point, its Examples, the outcome codes) or any section outside the part.
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
from page_specs import SPECS  # noqa: E402
from restructure import paired_spec  # noqa: E402


def indent_outside_pre(text, pad):
    """Indent every non-blank line by pad, except lines inside <pre>…</pre> (code must keep its own indentation)."""
    out, in_pre = [], False
    for line in text.split('\n'):
        out.append(line if in_pre or not line.strip() else pad + line)
        if '<pre' in line and '</pre>' not in line.split('<pre', 1)[1]:
            in_pre = True
        if '</pre>' in line:
            in_pre = False
    return '\n'.join(out)

args = [a for a in sys.argv[1:] if not a.startswith('--')]
CHECK = '--check' in sys.argv
if len(args) != 3:
    sys.exit(__doc__)
slug, part_no, frag_path = args[0], int(args[1]), args[2]
spec = SPECS[slug]
pairs = paired_spec(slug)
part_name, rows = pairs[part_no - 1]
ids = [sid for _, sid, _, _ in rows]

frag = open(frag_path, encoding='utf-8').read()
pieces = re.split(r'^<!--(PART-INTRO|SECTION [a-z0-9-]+|QUIZ)-->[ \t]*\n', frag, flags=re.M)
blocks = {}
for marker, body in zip(pieces[1::2], pieces[2::2]):
    blocks[marker] = body.strip('\n')
errors = []
if 'PART-INTRO' not in blocks:
    errors.append('missing <!--PART-INTRO-->')
if 'QUIZ' not in blocks:
    errors.append('missing <!--QUIZ-->')
got = [m.split(' ', 1)[1] for m in blocks if m.startswith('SECTION ')]
for sid in ids:
    if sid not in got:
        errors.append(f'missing section {sid}')
for sid in got:
    if sid not in ids:
        errors.append(f'section {sid} is not in part {part_no} ({part_name}) of {slug}')
for marker, body in blocks.items():
    if 'CONTENT:' in body or 'content-placeholder' in body:
        errors.append(f'{marker}: still holds a placeholder')
    if marker.startswith('SECTION ') and len(re.sub(r'<[^>]+>', ' ', body).split()) < 40:
        errors.append(f'{marker}: fewer than 40 words')
    if marker.startswith('SECTION ') and ('<section' in body or '</section>' in body or 'syllabus-concept' in body or 'outcome-subtitle' in body):
        errors.append(f'{marker}: must not include <section>, the dot point or the outcome line (the scaffold supplies them)')
if errors:
    print('✗ ' + '\n✗ '.join(errors))
    sys.exit(1)
if CHECK:
    print(f'✓ fragment for {slug} part {part_no} is complete ({len(ids)} sections)')
    sys.exit(0)

# Writers for different parts of one page may assemble at the same moment: take a lock per page so
# read-modify-write cycles never interleave.
import fcntl  # noqa: E402
_lock = open(os.path.join(os.environ.get('TMPDIR', '/tmp'), f'assemble-{slug}.lock'), 'w')
fcntl.flock(_lock, fcntl.LOCK_EX)

path = os.path.join(ROOT, 'topics', f'{slug}.html')
page = open(path, encoding='utf-8').read()
for sid in ids:
    sec = re.search(r'<section id="%s">(.*?)\n        </section>' % re.escape(sid), page, re.S)
    if not sec:
        sys.exit(f'✗ {sid}: section not found in topics/{slug}.html')
    inner = sec.group(1)
    # keep everything up to and including the dot point (and its Examples list); replace the rest
    keep = re.match(r'(.*?<p class="syllabus-concept">.*?</p>(?:\n\s*<ul class="syllabus-including"[^\n]*</ul>)?)', inner, re.S)
    if not keep:
        sys.exit(f'✗ {sid}: scaffolding not recognised')
    body = indent_outside_pre(blocks['SECTION ' + sid], '          ')
    new = f'<section id="{sid}">{keep.group(1)}\n\n{body}'
    page = page[:sec.start()] + new + '\n        </section>' + page[sec.end():]

# part introduction
pb = [m.start() for m in re.finditer(r'<div class="part-block">', page)][part_no - 1]
aside = re.compile(r'(<aside class="[^"]*subtopic-breakout" aria-label="Part \d+ introduction">).*?(</aside>)', re.S)
m = aside.search(page, pb)
intro = '\n'.join('          ' + l for l in blocks['PART-INTRO'].split('\n'))
page = page[:m.start()] + m.group(1) + '\n' + intro + '\n        ' + m.group(2) + page[m.end():]
open(path, 'w', encoding='utf-8').write(page)

# quiz bank
qpath = os.path.join(ROOT, 'js', 'quizzes', f'{slug}.js')
bank = open(qpath, encoding='utf-8').read()
key = f"{spec['quiz']}-{part_no}"
entry = re.compile(r"(  // CONTENT:[^\n]*\n)?  '%s': \[.*?\n  \],\n" % re.escape(key), re.S)
qs = blocks['QUIZ'].strip()
qs = re.sub(r'^\[|\]$', '', qs).strip().rstrip(',')
new_entry = f"  '{key}': [\n" + '\n'.join('    ' + l for l in qs.split('\n')) + '\n  ],\n'
if entry.search(bank):
    bank = entry.sub(lambda _: new_entry, bank, count=1)
else:
    bank = bank.replace('\n});', '\n' + new_entry + '});')
open(qpath, 'w', encoding='utf-8').write(bank)
print(f'✓ {slug} part {part_no}: {len(ids)} sections, intro and quiz "{key}" written')
