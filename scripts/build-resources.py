"""Builds topics/resources.html, the Certified Resources page.

Every link is listed once in SECTIONS below. Only two kinds of source
belong here:
  * official NESA / NSW Curriculum pages for Computing Technology 7-10
  * the official sources and trusted references behind a syllabus concept
    (law, the privacy regulator, NSW Department of Education policy, the
    language and standards documentation, Indigenous data governance)
Every URL is recorded with its observed HTTP status in resources/ct-official-links.md.
Check each URL still resolves before adding it, and update CHECKED.

    python3 scripts/build-resources.py

The page shell (head, navigation, footer) comes from scripts/page_shell.py and
scripts/site-chrome.py, so it always matches the rest of the site.
"""
import html
import os
import re
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
import page_shell as shell  # noqa: E402

CHECKED = '10 October 2026'
CURR = 'https://curriculum.nsw.edu.au/learning-areas/tas/computing-technology-7-10-2022'

# Topic keys → (label, page, year) for the "Links to" chips.
# Labels match the page titles in scripts/site-chrome.py PAGES. 'ls' (the six Life Skills pages)
# has no single page, so its chip is informational. year sets the chip colour: eis, sd or core.
#   Labels are short so a chip fits inside a card at 280px; the full titles are in the page headings.
TOPICS = {
    'all':      ('Whole course', None, 'core'),
    'net':      ('Networks', 'modelling-networks.html', 'eis'),
    'ux':       ('User experience', 'user-experience.html', 'eis'),
    'data':     ('Data', 'analysing-data.html', 'eis'),
    'mech':     ('Mechatronics', 'mechatronics.html', 'sd'),
    'game':     ('Games', 'games-simulations.html', 'sd'),
    'web':      ('Apps and web', 'apps-web.html', 'sd'),
    'ls':       ('Life Skills', None, 'core'),
    'toolkit':  ('Course Toolkit', 'toolkit.html', 'core'),
    'project':  ('Project Guide', 'project-guide.html', 'core'),
    'glossary': ('Glossary', 'glossary.html', 'core'),
}

# Each entry is
#   (title, publisher, format 'Web'|'PDF'|'DOCX', url, one-line description, [topic keys])
# Every URL here returned HTTP 200 on CHECKED (see resources/ct-official-links.md for the record and
# for the links that could not be checked and were left out). Only add a URL that returns HTTP 200:
#   curl -sS -L -o /dev/null -w "%{http_code}" -A "Mozilla/5.0" <url>
# Section ids beginning "nesa-" get the NESA accent colour in css/theme.css (.res-section[id^="nesa-"]).
SECTIONS = [
    ('nesa-syllabus', 'Official NESA', 'The syllabus documents',
     'The NESA pages that define the course: the overview, outcomes, content, assessment and glossary. Start here.', [
        ('Syllabus overview', 'NSW Curriculum · NESA', 'Web',
         f'{CURR}/overview',
         'How the course is organised and the important requirements for student learning.', ['all']),
        ('Course structure and hours', 'NSW Curriculum · NESA', 'Web',
         f'{CURR}/overview/course',
         'How the course is set out, including the hours it can be taught over.', ['all']),
        ('Rationale', 'NSW Curriculum · NESA', 'Web',
         f'{CURR}/rationale',
         'Why computing technology is taught and the value it brings to students.', ['all']),
        ('Aim', 'NSW Curriculum · NESA', 'Web',
         f'{CURR}/aim',
         'The purpose of the course, in one statement.', ['all']),
        ('Outcomes', 'NSW Curriculum · NESA', 'Web',
         f'{CURR}/outcomes',
         'The course outcomes, such as CT5-SAF-01, and the Life Skills outcomes. These notes use the same codes.', ['all']),
        ('Content: all focus areas', 'NSW Curriculum · NESA', 'Web',
         f'{CURR}/content',
         'Every focus area and its dot points, with the Stage 4 and Stage 5 tags.', ['net', 'ux', 'data', 'mech', 'game', 'web']),
        ('Modelling Networks and Social Connections: dot points', 'NSW Curriculum · NESA', 'Web',
         f'{CURR}/content/stage-4/fa4eb87edb',
         'The official dot points for this focus area, with the Stage 4 tags for Years 7 and 8.', ['net']),
        ('Designing for User Experience: dot points', 'NSW Curriculum · NESA', 'Web',
         f'{CURR}/content/stage-4/fa65d7b3f5',
         'The official dot points for this focus area, with the Stage 4 tags for Years 7 and 8.', ['ux']),
        ('Analysing Data: dot points', 'NSW Curriculum · NESA', 'Web',
         f'{CURR}/content/stage-4/fa63d698d5',
         'The official dot points for this focus area, with the Stage 4 tags for Years 7 and 8.', ['data']),
        ('Building Mechatronic and Automated Systems: dot points', 'NSW Curriculum · NESA', 'Web',
         f'{CURR}/content/stage-4/fab473bd04',
         'The official dot points for this focus area, with the Stage 4 tags for Years 7 and 8.', ['mech']),
        ('Creating Games and Simulations: dot points', 'NSW Curriculum · NESA', 'Web',
         f'{CURR}/content/stage-4/fa4889157d',
         'The official dot points for this focus area, with the Stage 4 tags for Years 7 and 8.', ['game']),
        ('Developing Apps and Web Software: dot points', 'NSW Curriculum · NESA', 'Web',
         f'{CURR}/content/stage-4/fafd862437',
         'The official dot points for this focus area, with the Stage 4 tags for Years 7 and 8.', ['web']),
        ('Life Skills: dot points', 'NSW Curriculum · NESA', 'Web',
         f'{CURR}/content/life-skills',
         'The Life Skills dot points, for students who follow the Life Skills outcomes (the CTLS codes).', ['ls']),
        ('Assessment', 'NSW Curriculum · NESA', 'Web',
         f'{CURR}/assessment',
         'NESA’s assessment materials for this syllabus. Read them before you plan a task you will be marked on.', ['all', 'project']),
        ('Glossary', 'NSW Curriculum · NESA', 'Web',
         f'{CURR}/glossary',
         'NESA’s definitions of the key words in this syllabus. Terms marked NESA in these notes use this wording.', ['all', 'glossary']),
        ('Record of changes', 'NSW Curriculum · NESA', 'Web',
         'https://curriculum.nsw.edu.au/resources/record-of-changes?syllabus=computing_7_10_2022',
         'NESA’s log of changes to this syllabus, so you can check whether a dot point has changed.', ['all']),
        ('NESA website: Computing Technology 7–10 (2022)', 'NSW Government · NESA', 'Web',
         'https://www.nsw.gov.au/education-and-training/nesa/curriculum/tas/computing-technology-7-10-2022',
         'The NESA page that links to the official syllabus pages. Start here if a link below has moved.', ['all']),
    ]),
    ('nesa-teaching', 'Official NESA', 'Teaching and learning',
     'NESA’s advice and support material for teaching this syllabus, and its guidance on Aboriginal and Torres Strait Islander priorities.', [
        ('Teaching and learning support', 'NSW Curriculum · NESA', 'Web',
         f'{CURR}/teaching-and-learning',
         'The index of NESA’s support material for teaching this syllabus.', ['all']),
        ('Teaching advice', 'NSW Curriculum · NESA', 'Web',
         'https://curriculum.nsw.edu.au/resources/teaching-advice?syllabus=computing_7_10_2022',
         'NESA’s teaching advice for this syllabus, filtered to Computing Technology 7–10 on the NSW Curriculum site.', ['all']),
        ('Teaching resources', 'NSW Curriculum · NESA', 'Web',
         'https://curriculum.nsw.edu.au/resources/teaching-resources?syllabus=computing_7_10_2022',
         'The support material NESA lists for this syllabus, filtered to Computing Technology 7–10.', ['all']),
        ('Syllabus introduction videos', 'NSW Curriculum · NESA', 'Web',
         'https://curriculum.nsw.edu.au/resources/syllabus-introduction-videos',
         'NESA’s videos that introduce its syllabus support material.', ['all']),
        ('Aboriginal and Torres Strait Islander priorities', 'NSW Government · NESA', 'Web',
         'https://www.nsw.gov.au/education-and-training/nesa/aboriginal-education/aboriginal-and-torres-strait-islander-priorities',
         'How NSW syllabuses include Aboriginal and Torres Strait Islander priorities, and what teachers should consider.', ['all', 'data']),
    ]),
    ('safety', 'Official source', 'Safety, privacy and cyber security',
     'The law, the privacy regulator and NSW school rules on keeping data and people safe. Each is the authority on its own topic, not on the syllabus.', [
        ('Your privacy rights', 'Office of the Australian Information Commissioner (OAIC)', 'Web',
         'https://www.oaic.gov.au/privacy/your-privacy-rights',
         'What the Privacy Act 1988 says about your rights over your personal information.', ['net', 'data', 'web']),
        ('Australian Privacy Principles', 'Office of the Australian Information Commissioner (OAIC)', 'Web',
         'https://www.oaic.gov.au/privacy/australian-privacy-principles',
         'The rules that organisations covered by the Privacy Act must follow when they handle personal information.', ['data', 'web', 'ux']),
        ('Notifiable data breaches', 'Office of the Australian Information Commissioner (OAIC)', 'Web',
         'https://www.oaic.gov.au/privacy/notifiable-data-breaches',
         'When an organisation must tell the regulator and the people affected about a data breach that is likely to cause serious harm.', ['net', 'data']),
        ('Privacy Act 1988 (Cth)', 'Federal Register of Legislation', 'Web',
         'https://www.legislation.gov.au/C2004A03712/latest/text',
         'The Act itself, as it is in force now.', ['data', 'web']),
        ('Cybercrime Act 2001 (Cth)', 'Federal Register of Legislation', 'Web',
         'https://www.legislation.gov.au/C2004A00937/latest/text',
         'The Commonwealth law that makes unauthorised access to computer data and systems an offence.', ['net', 'web', 'game']),
        ('Copyright Act 1968 (Cth)', 'Federal Register of Legislation', 'Web',
         'https://www.legislation.gov.au/C1968A00063/latest/text',
         'The law that protects creators’ work, including software, images and music. Check it before you borrow material for a project.', ['ux', 'web', 'game']),
        ('Creative Commons licences', 'Creative Commons', 'Web',
         'https://creativecommons.org/licenses/',
         'What each standard licence lets you do with someone else’s work.', ['ux', 'game', 'web']),
        ('Digital devices and online services for students', 'NSW Department of Education policy', 'Web',
         'https://education.nsw.gov.au/policy-library/policies/pd-2020-0471',
         'The NSW public school rules on the safe, respectful and responsible use of devices and online services.', ['net', 'game', 'web']),
        ('Kids Helpline', 'Kids Helpline (yourtown)', 'Web',
         'https://kidshelpline.com.au/',
         'A free, private and confidential phone and online counselling service for young people aged 5 to 25. If something online worries you, tell a trusted adult and know that you can also reach out here.', ['net', 'ls']),
        ('Privacy at the NSW Department of Education', 'NSW Department of Education', 'Web',
         'https://education.nsw.gov.au/rights-and-accountability/privacy',
         'How the department meets its privacy obligations and what data its websites collect.', ['data']),
    ]),
    ('coding', 'Trusted reference', 'Coding and web references',
     'Documentation from the people who maintain these languages, tools and standards. Use it when you write code or build a web page.', [
        ('Learn web development', 'Mozilla Developer Network (MDN)', 'Web',
         'https://developer.mozilla.org/en-US/docs/Learn_web_development',
         'A beginner course on building web pages with HTML, CSS and JavaScript, one step at a time.', ['web']),
        ('Structuring content with HTML', 'Mozilla Developer Network (MDN)', 'Web',
         'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content',
         'How HTML marks up headings, paragraphs, links and images so that a page has a clear structure.', ['web']),
        ('CSS styling basics', 'Mozilla Developer Network (MDN)', 'Web',
         'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics',
         'How CSS changes the colours, fonts and layout of a page without changing its content.', ['web', 'ux']),
        ('Dynamic scripting with JavaScript', 'Mozilla Developer Network (MDN)', 'Web',
         'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting',
         'How JavaScript makes a page respond when someone clicks, types or waits.', ['web', 'game']),
        ('The Python Tutorial', 'Python Software Foundation (docs.python.org)', 'Web',
         'https://docs.python.org/3/tutorial/',
         'The official beginner tutorial for Python, from first steps to classes and modules.', ['toolkit', 'data', 'mech', 'game']),
        ('micro:bit', 'micro:bit Educational Foundation', 'Web',
         'https://www.microbit.org/',
         'The official micro:bit site. The micro:bit is a small programmable board with buttons, sensors and lights for physical computing.', ['mech', 'game']),
        ('Scratch', 'Scratch (scratch.mit.edu)', 'Web',
         'https://scratch.mit.edu/',
         'A free programming language and online community for making interactive stories, games and animations.', ['game', 'web']),
        ('WCAG 2 Overview', 'World Wide Web Consortium (W3C)', 'Web',
         'https://www.w3.org/WAI/standards-guidelines/wcag/',
         'The international standard for making web content usable by people with disability.', ['ux', 'web', 'game']),
        ('Introduction to Web Accessibility', 'World Wide Web Consortium (W3C)', 'Web',
         'https://www.w3.org/WAI/fundamentals/accessibility-intro/',
         'Why accessible design matters and who benefits from it.', ['ux', 'web']),
        ('Web Standards', 'World Wide Web Consortium (W3C)', 'Web',
         'https://www.w3.org/standards/',
         'A high-level introduction to the web standards that web pages follow.', ['web']),
    ]),
    ('indigenous', 'Official source', 'Indigenous cultural and intellectual property',
     'Read these before you use Aboriginal and Torres Strait Islander knowledge, stories, art, language or data in a project. NSW schools work with their local Aboriginal communities.', [
        ('Aboriginal Education', 'NSW Curriculum · NESA', 'Web',
         'https://curriculum.nsw.edu.au/aboriginal-education',
         'How NESA supports Aboriginal education, and how schools and teachers can work with their local Aboriginal communities.', ['all', 'data']),
        ('Maiam nayri Wingara', 'Maiam nayri Wingara', 'Web',
         'https://www.maiamnayriwingara.org/',
         'The national group for Aboriginal and Torres Strait Islander data sovereignty: Indigenous control over data about Indigenous peoples.', ['data', 'web', 'mech']),
    ]),
]

ICONS = {
    'PDF':  '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/><path d="M9.5 14h5M9.5 17h3"/>',
    'DOCX': '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/><path d="M9.5 12.5l1.2 5 1.3-3.5 1.3 3.5 1.2-5"/>',
    'Web':  '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18"/>',
}


def e(s):
    return html.escape(s, quote=True)


def card(title, pub, fmt, url, why, topics):
    chips = []
    for t in topics:
        label, page, year = TOPICS[t]
        chip = f'<span class="chip chip-{year}">{e(label)}</span>'
        if page:
            chip = f'<a class="chip chip-{year}" href="{page}">{e(label)}</a>'
        chips.append(chip)
    return f'''          <article class="res-card">
            <div class="res-top">
              <span class="res-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false">{ICONS[fmt]}</svg></span>
              <span class="res-fmt">{fmt}</span>
            </div>
            <h3 class="res-title"><a href="{e(url)}" target="_blank" rel="noopener">{e(title)}<span class="sr-only"> (opens in a new tab)</span></a></h3>
            <p class="res-pub">{e(pub)}</p>
            <p class="res-why">{e(why)}</p>
            <div class="res-links"><span class="res-links-label">Links to</span>{"".join(chips)}</div>
          </article>
'''


def build():
    title = 'Certified Resources'
    desc = ('Official NESA pages for the Computing Technology 7–10 syllabus, and the official sources and trusted '
            'references behind it, in one place.')
    head = shell.head(title=title, description=desc, path='topics/resources.html',
                      crumbs=[('Home', shell.SITE_URL), ('Resources', f'{shell.SITE_URL}#resources'),
                              (title, f'{shell.SITE_URL}topics/resources.html')])
    nav = shell.nav_shell('../index.html')

    toc = ''.join(f'        <li><a href="#{sid}"><span class="toc-num">{i}</span>{e(h)}</a></li>\n'
                  for i, (sid, _, h, _, _) in enumerate(SECTIONS, 1))
    total = sum(len(items) for *_, items in SECTIONS)
    nesa = sum(len(items) for sid, kind, *_, items in SECTIONS if kind == 'Official NESA')
    other = total - nesa

    body = []
    for sid, kind, heading, lead, items in SECTIONS:
        stamp = 'res-stamp-nesa' if kind == 'Official NESA' else 'res-stamp-std'
        body.append(f'''        <section id="{sid}" class="res-section">
          <div class="res-head">
            <span class="res-stamp {stamp}">{e(kind)}</span>
            <h2>{e(heading)}</h2>
            <p>{e(lead)}</p>
          </div>
          <div class="res-grid">
{"".join(card(*it) for it in items)}          </div>
        </section>
''')

    page = f'''{head}{nav}  <!-- ── Page Header ── -->
  <header class="topic-header">
    <div class="topic-header-inner">
      <nav class="topic-breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html">Home</a> <span>›</span>
        <a href="../index.html#resources">Resources</a> <span>›</span>
        <span>Certified Resources</span>
      </nav>
      <h1>Certified Resources</h1>
      <p class="text-muted-dark max-w-600 mt-2 fs-sm lh-base">
        The <strong>official NESA pages</strong> for the Computing Technology 7–10 syllabus, and the <strong>official sources and trusted references</strong> behind what the course asks you to do. Each card says which part of the course it supports. NESA&rsquo;s syllabus text is &copy; NESA.
      </p>
      <div class="topic-header-meta">
        <span class="meta-pill">Years 7–10</span>
        <span class="meta-pill">{nesa} NESA page{"s" if nesa != 1 else ""}</span>
        <span class="meta-pill">{other} other source{"s" if other != 1 else ""}</span>
        <span class="meta-pill">Links checked {CHECKED}</span>
      </div>
    </div>
  </header>

  <!-- ── Page Layout ── -->
  <div class="page-layout">
    <aside class="sidebar">
      <div class="toc-title">Contents</div>
      <ul class="toc-list">
{toc}      </ul>
    </aside>

    <main class="page-content">
      <div class="content-body res-page">
        <!-- Generated by scripts/build-resources.py: edit the data there, not this file. -->
        <div class="callout info res-note"><strong>What &ldquo;official&rdquo; means here</strong>
          Sections labelled <strong>Official NESA</strong> come from NESA or the NSW Curriculum website and define the course. The <strong>Official source</strong> sections link to the law, the privacy regulator, NSW school rules and the Indigenous organisations behind ideas the syllabus names. <strong>Trusted reference</strong> sections are documentation from the people who maintain the languages, tools and standards you may use. Links open in a new tab.
        </div>
        <div class="callout info res-note"><strong>Diagram conventions</strong>
          NESA does not publish a separate notation guide for Stages 4 and 5. These notes use standard conventions, such as flowcharts that start with START and end with END, and they say which convention they use. Follow your teacher&rsquo;s rules in class.
        </div>
        <div class="callout info res-note"><strong>Acknowledgement</strong>
          The syllabus content and glossary definitions referred to on this site are &copy; NSW Education Standards Authority (NESA), used under NESA&rsquo;s licence for NSW teachers&rsquo; non-commercial educational use. NESA is the source of this material and its websites hold the only official and up-to-date versions. CompTech Notes is a study aid and is not endorsed by NESA. Links checked {CHECKED}; if one has moved, start from the <a href="{CURR}" target="_blank" rel="noopener">NSW Curriculum syllabus page</a>.
        </div>
{"".join(body)}      </div>
    </main>
  </div>

{shell.FOOTER_SHELL}
{shell.scripts(diagrams=False, progress=False, lightbox=False)}'''
    shell.write_page('topics/resources.html', page)
    print(f'topics/resources.html: {total} resource(s) in {len(SECTIONS)} section(s)')


if __name__ == '__main__':
    build()
