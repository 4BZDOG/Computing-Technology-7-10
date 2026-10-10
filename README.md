# Computing Technology 7–10 Notes (CompTech Notes)

> Study notes for NSW Computing Technology 7–10 (Years 7 to 10), following the NESA Computing Technology 7–10 Syllabus (2022) dot point by dot point.

**Live:** https://4bzdog.github.io/Computing-Technology-7-10/

---

## Overview

CompTech Notes is a free, static website for students and teachers of the **NSW Computing Technology 7–10** course, for students aged 12 to 16. Every page follows the syllabus in NESA's own order: one page per focus area, one part per NESA content group and one section per dot point. Each section quotes the dot point verbatim, includes NESA's optional "Examples", lists the outcome codes it addresses, and gives notes written at the depth its command verb asks for.

Stage 4 (Years 7 and 8) and Stage 5 (Years 9 and 10) share one set of dot points, so each page teaches the main idea first, in plain language. A "Years 9–10: go further" box adds depth for older students. A switch above the notes hides those boxes for students who only want the core.

The site is plain HTML, CSS and JavaScript. There is no framework, no external JavaScript library and no build step for readers. Python scripts (standard library only) generate the shared navigation and footer, the glossary data and the syllabus mapping, and check that the pages still match the syllabus.

CompTech Notes is the junior sibling of two senior sites, [HSC Enterprise Computing Notes](https://4bzdog.github.io/HSC-Enterprise-Computing/) and [HSC Software Engineering Notes](https://4bzdog.github.io/HSC_SoftwareEngineering/). The three sites share one navigation bar, footer and home-page order. The three sites also share an origin, so every browser-storage key here starts with `ct-`.

---

## Course coverage

| Strand | Page | Dot points |
|---|---|---|
| **Enterprise information systems** (Stages 4 and 5) | Modelling Networks and Social Connections | 40 |
| | Designing for User Experience | 37 |
| | Analysing Data | 41 |
| **Software development** (Stages 4 and 5) | Building Mechatronic and Automated Systems | 37 |
| | Creating Games and Simulations | 48 |
| | Developing Apps and Web Software | 43 |
| **Life Skills** (Stages 4 and 5) | Life Skills: Networks and Social Connections | 27 |
| | Life Skills: User Experience | 32 |
| | Life Skills: Data | 38 |
| | Life Skills: Mechatronic Systems | 24 |
| | Life Skills: Games and Simulations | 41 |
| | Life Skills: Apps and Web Software | 39 |
| **Resources** | Course Toolkit | |
| | Project Guide | |
| | Example Project | |
| | Glossary | |
| | Certified Resources | |

- The six mainstream focus areas hold all **246 dot points**. Each focus area lists the course's ten mainstream outcomes (**CT5-** codes), and each section names the outcome codes that fit it.
- The six Life Skills pages hold **201 dot points** and address the ten **CTLS-** Life Skills outcomes. NESA does not allow Life Skills outcomes to be taught together with the mainstream outcomes of the same subject, so a student follows one set or the other.
- **Course Toolkit**: the planning and design tools the syllabus asks students to use, including flowcharts, pseudocode, IPO charts, decision trees, storyboards, spreadsheets, simple SQL and testing tools.
- **Project Guide**: how to run a computing project, from defining the problem and planning with an iterative approach to building, testing, evaluating and keeping a project record.
- **Example Project**: a worked project from problem definition to evaluation, with a working demo students can try in the browser.
- **Glossary**: syllabus keywords with NESA's definitions where NESA gives one, and plain-language definitions elsewhere, with inline popovers on the topic pages.
- **Certified Resources**: a link list of official NESA and NSW Curriculum documents and the standards bodies behind syllabus concepts.

Pages still being written show `<!-- CONTENT: … -->` placeholders (see [Checks](#checks)). The syllabus scaffolding on each page is already complete and checked. The glossary page (`topics/glossary.html`) and the Certified Resources page (`topics/resources.html`) are not in the repository yet. Their build scripts are in `scripts/`.

---

## Project structure

```
computing-technology-7-10/
├── index.html                  # Home page
├── 404.html                    # Not-found page (site-absolute paths)
├── robots.txt                  # Crawl directives
├── sitemap.xml                 # All page URLs (edited by hand)
├── og-image.png                # Social preview image (1200×630)
├── package.json                # Build tools for diagrams only (npm run diagrams)
├── README.md  CONTRIBUTING.md  CLAUDE.md
│
├── topics/                     # One page per topic
│   ├── modelling-networks.html  user-experience.html  analysing-data.html   (Enterprise information systems)
│   ├── mechatronics.html  games-simulations.html  apps-web.html             (Software development)
│   ├── ls-networks.html  ls-user-experience.html  ls-data.html               (Life Skills)
│   ├── ls-mechatronics.html  ls-games.html  ls-apps-web.html                 (Life Skills)
│   ├── toolkit.html  project-guide.html  example-project.html                (Resources)
│   └── glossary.html  resources.html   (Resources: not yet in the repository)
│
├── css/
│   ├── styles.css              # Base design system
│   ├── theme.css               # Theme and focus-area colours (loaded after styles.css)
│   ├── anim.css                # Diagram kit styles
│   ├── labs.css                # Lab kit for the "Try it" tools
│   ├── minisql.css             # SQL practice styles
│   ├── pages/<slug>.css        # Optional styles for one page
│   └── fonts/                  # Self-hosted WOFF2 fonts (licences in its README.md)
│
├── js/
│   ├── main.js                 # Navigation, theme toggle, lightbox, glossary popovers
│   ├── progress.js             # "Sections read" progress (localStorage, ct- keys)
│   ├── stage.js                # Years 7–8 or Years 7–10 switch (ct-stage)
│   ├── quiz.js                 # Quiz renderer
│   ├── quizzes/<slug>.js       # One quiz bank per focus-area and Life Skills page
│   ├── glossary.js             # Glossary search and filters
│   ├── glossary-data.js        # Generated by scripts/build-glossary.py
│   ├── hero.js                 # Home page illustration
│   ├── topic-header.js         # Header motion and the slim bar on focus-area pages
│   ├── nesa-diagrams.js        # Draws structure charts and data flow diagrams from data
│   ├── nesa-diagram-data.js    # Data for those diagrams
│   ├── anim.js                 # Diagram kit engine (still and animated scenes)
│   ├── anims/                  # One file per diagram scene
│   ├── labs.js                 # Lab kit (Labs.shell, Labs.table, Labs.sorter, Labs.fit)
│   ├── minisql.js              # SQL practice engine
│   └── pages/<slug>.js         # Hands-on tools for one page
│
├── scripts/                    # Python and shell tooling (see Checks)
│   ├── site-chrome.py          # Navigation, mobile menu, footer, icons, ?v= hashes, pager
│   ├── topic-header.py         # Focus-area headers, colours and home-page art
│   ├── scaffold-page.py        # Generates a topic page skeleton from the syllabus
│   ├── assemble-fragments.py   # Puts one writer's fragment for one part into a page and its quiz bank
│   ├── page_specs.py           # Loads the page specs in scripts/specs/
│   ├── specs/                  # One spec per page: section ids, headings and outcome codes
│   ├── page_shell.py           # Shared page head, script tags and shells
│   ├── restructure.py          # Syllabus parser and spec/syllabus consistency check
│   ├── extract-nesa-ct.py      # Rebuilds resources/ from saved NSW Curriculum pages (only when NESA changes the syllabus)
│   ├── check-site.py           # Structure, link, markup and generated-file checks
│   ├── check-layout.mjs        # Sideways-scroll and page-frame check (needs Playwright; run by hand)
│   ├── validate-alignment.sh   # Syllabus alignment report
│   ├── build-glossary.py       # topics/glossary.html → js/glossary-data.js
│   ├── add-glossary-terms.py   # scripts/glossary_new_terms.py → topics/glossary.html
│   ├── glossary_new_terms.py   # New glossary terms to add
│   ├── glossary_examples.py    # Fallback examples for glossary terms
│   ├── build-mapping.py        # resources/Syllabus-Mapping.md
│   ├── build-resources.py      # topics/resources.html (Certified Resources)
│   ├── copy_audit.py           # Section length against NESA verb scope
│   ├── render-diagrams.mjs     # Pre-renders Mermaid diagrams to SVG
│   └── diagram-theme.js        # Mermaid palette
│
├── resources/                  # Source material for writers (not published)
│   ├── nesa-syllabus-content.md    # Syllabus text, verbatim: source of truth
│   ├── ct-syllabus-glossary.md     # NESA's glossary for Computing Technology 7–10
│   ├── ct-teaching-advice.md       # NESA's teaching advice by focus area
│   ├── ct-course-info.md           # Overview, rationale and aim
│   └── Syllabus-Mapping.md         # Generated: dot point → section
│
├── reference/                  # Writer support (not published)
│   ├── CONTENT_BRIEF.md        # Brief for page writers, including the fragments workflow
│   └── diagram-gallery.html    # Hidden review page for diagram scenes (not linked, not deployed)
│
├── .claude/skills/             # Guides for Claude Code sessions (add-topic, diagram kit)
└── .github/                    # Workflows, issue and PR templates, code of conduct
```

Local-only files that git ignores (see `.gitignore`): `node_modules/`, `_site/`, `scripts/__pycache__/` and `reference/screens/` (working screenshots). `resources/*.pdf` and `resources/spec-pages/` are also ignored, in case a PDF is saved locally. NESA publishes no Course Specifications for Stages 4 and 5, and the deploy workflow never publishes PDFs.

---

## Features

**Content**
- Every syllabus dot point in NESA's order, with the verbatim wording and NESA's optional Examples. A script fails the build if any of it drifts.
- Written for Years 7 to 9. Where a section needs Stage 5 depth, a "Years 9–10: go further" box adds it, and a switch hides those boxes.
- Depth follows the NESA command verb: brief for *identify*, *describe* and *recognise*; causes and examples for *explain* and *explore*; criteria and a judgement for *evaluate*; a worked, reproducible example for *create*, *design*, *develop*, *use* and *test*.
- "Show what you know" boxes give school-based assessment tips. There is no HSC exam for Years 7 to 10.
- Australian context first: privacy and cyber safety, respectful online behaviour, and Indigenous Cultural and Intellectual Property (ICIP) and data sovereignty where they are relevant.
- Life Skills pages use plainer language, concrete examples and short "Try this" activities for students who follow the CTLS outcomes.
- A syllabus mapping (`resources/Syllabus-Mapping.md`) from every dot point to the section that covers it.

**Study tools**
- Multiple-choice quizzes at the end of each part, with explanations: five questions per part, three on each Life Skills page.
- A searchable, filterable glossary, and inline definition popovers on first mention of a keyword in each section.
- Hands-on "Try it" tools built on a shared lab kit (`js/labs.js`), and SQL practice in `js/minisql.js`.
- Reading progress remembered in the browser only (`ct-progress-v1`); nothing is sent anywhere.

**Diagrams**
- Still and animated diagrams drawn with the shared diagram kit (`js/anim.js`, scenes in `js/anims/`).
- Structure charts and data flow diagrams drawn by `js/nesa-diagrams.js` from `js/nesa-diagram-data.js`.
- Mermaid diagrams pre-rendered to inline SVG (`npm run diagrams`), so pages load no diagram library.
- Each page states the diagram convention it uses. The conventions are standard ones (flowcharts with START and END, decision trees, storyboards, network maps, graphs, Gantt charts), because NESA publishes no Course Specification notation for Stages 4 and 5.

**Design and accessibility**
- Light and dark modes (preference saved as `ct-theme`; follows the system setting until a choice is made).
- Responsive from phone width (375 px); semantic HTML, ARIA labels, keyboard-navigable menus and reduced-motion support.
- SEO metadata on every page: canonical URL, Open Graph and Twitter cards, JSON-LD breadcrumbs, `sitemap.xml` and `robots.txt`.

---

## Local preview

The site is static, so any file server works. From the repository root:

```bash
python3 -m http.server 8000
# then open http://localhost:8000/
```

Use a server rather than opening `index.html` directly, so that the theme, storage and relative links behave as they do on GitHub Pages. Requirements: Python 3. Node.js is needed only for `npm run diagrams` (run `npm install` once first).

---

## Checks

Run these before opening a pull request:

```bash
python3 scripts/topic-header.py         # focus-area headers, colours and home-page art
python3 scripts/site-chrome.py          # apply the shared navigation, footer, icons and ?v= hashes
python3 scripts/build-glossary.py       # regenerate js/glossary-data.js from topics/glossary.html
python3 scripts/build-mapping.py        # regenerate resources/Syllabus-Mapping.md
python3 scripts/check-site.py           # syllabus text and order, outcomes, quizzes, links, ids, markup, figures, generated files
bash scripts/validate-alignment.sh      # syllabus alignment report
```

`check-site.py` fails on real problems and lists unfinished `<!-- CONTENT: … -->` placeholders and `figure-todo` notes as warnings. Add `--strict` for the final pre-release check, which also fails while any of them remain. `check-site.py` and `validate-alignment.sh` run on every pull request and every push to `main` through `.github/workflows/checks.yml`. `scripts/check-layout.mjs` checks for sideways scrolling at phone, tablet and desktop widths. It needs Playwright and is not run in CI, so run it before a change to layout or styling.

---

## Deployment

The site is hosted on **GitHub Pages** at https://4bzdog.github.io/Computing-Technology-7-10/.

- `.github/workflows/deploy.yml` runs on every push to `main` that changes a public file (`index.html`, `404.html`, `topics/**`, `css/**`, `js/**`, `robots.txt`, `sitemap.xml`, `og-image.png`), or manually from the Actions tab.
- It checks that each page opens with `<!DOCTYPE html>`, then copies **only the public files** into a `_site/` folder and uploads that. `reference/`, `resources/`, `scripts/` and `.github/` are never published, and the workflow fails if a PDF or a NESA page image would be published.
- In the repository settings, set **Pages → Source** to **GitHub Actions**.

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the workflow, style rules, how to add or edit a page, quizzes, glossary terms and diagrams. Claude Code sessions should read [CLAUDE.md](CLAUDE.md) first.

---

## Acknowledgement and copyright

The syllabus content reproduced on this site (outcomes, focus areas, content groups, dot points, NESA's optional Examples and the glossary definitions NESA supplies) is © NSW Education Standards Authority (NESA). NESA is the source of this material. It is used under NESA's licence for NSW teachers, for non-commercial educational use only. The NESA website holds the only official and up-to-date version. This site is a study aid and is not endorsed by NESA.

Please use the official documents for anything that matters:

- Computing Technology 7–10 Syllabus (2022): https://curriculum.nsw.edu.au/learning-areas/tas/computing-technology-7-10-2022

The site links to NESA's official copy rather than publishing NESA documents. Notes, examples, quizzes and diagrams are original work for this project.
