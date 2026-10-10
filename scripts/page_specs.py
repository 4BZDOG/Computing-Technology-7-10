"""Page specifications: one entry per NESA dot point, in NESA's order.

resources/nesa-syllabus-content.md is the source of truth for the dot points.
This package adds what NESA does not supply: a short section id, a student-friendly
heading and the most relevant outcome codes for each dot point.

Each page's spec lives in scripts/specs/<slug>.py as a dict named SPEC:

    SPEC = {
        'strand': 'eis' | 'sd' | 'ls',      # Enterprise information systems, Software development, Life Skills
        'focus_area': 'Modelling networks and social connections',   # exactly as in the syllabus file
        'title': 'Modelling Networks and Social Connections',        # page title
        'quiz': 'net',                       # quiz key prefix (data-quiz="<prefix>-<part>")
        'parts': [ [ (section id, heading, outcome codes, start of the dot point's text), ... ], ... ],
    }

Each part is the list of one NESA content group, in order, one tuple per dot point. The last item is
checked against the syllabus (the dot point must begin with that text), so scripts/scaffold-page.py and
scripts/restructure.py stop with a clear error if the syllabus or a spec has drifted: a reordered, missing
or extra dot point cannot go unnoticed.

Section ids are unique within a page. Outcomes come from the focus area's own outcome list in the
syllabus file (its *Outcomes:* line): CT5-xxx-nn for mainstream pages, CTLS-xxx-nn for Life Skills.
"""
import glob
import importlib.util
import os

_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'specs')

# Page order: the six mainstream focus areas in NESA's order, then the six Life Skills pages.
ORDER = ['modelling-networks', 'user-experience', 'analysing-data', 'mechatronics', 'games-simulations', 'apps-web',
         'ls-networks', 'ls-user-experience', 'ls-data', 'ls-mechatronics', 'ls-games', 'ls-apps-web']

SPECS = {}
for _slug in ORDER:
    _path = os.path.join(_DIR, _slug.replace('-', '_') + '.py')
    if not os.path.exists(_path):
        continue
    _spec = importlib.util.spec_from_file_location('spec_' + _slug.replace('-', '_'), _path)
    _mod = importlib.util.module_from_spec(_spec)
    _spec.loader.exec_module(_mod)
    SPECS[_slug] = _mod.SPEC
