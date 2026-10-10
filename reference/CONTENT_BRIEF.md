# Content brief for page writers (shared by every content agent)

You are writing part of **CompTech Notes**, a free study-notes site for NSW **Computing Technology 7–10** (NESA Computing Technology 7–10 Syllabus, 2022). Readers are students in **Years 7–10 (ages 12 to 16)** and their teachers. The site is the junior sibling of two senior sites, *EntComp Notes* (Enterprise Computing 11–12) and *SoftEng Notes* (Software Engineering 11–12), and keeps their structure and components. Project root: `/home/user/Computing-Technology-7-10`. Read `CLAUDE.md` first.

## What is different from the senior sites
- **Reading level: Year 7 to Year 9.** Short sentences (aim for 15 words on average), short paragraphs (2 to 4 sentences), plain words. Define every technical term the first time you use it, in bold, in a sentence a 12-year-old could repeat. Use "you" and everyday contexts: school, sport, music, games, a canteen, a pet-sitting side hustle, a youth club, a local council, a family business. Use analogies (a network is like a road map; a variable is like a labelled box).
- **Depth is shorter**: about **150 to 350 words per section**, hard maximum 420 (the stretch callout and a worked example count). Cut rather than pad. Every section should leave the reader able to *do or say* something, not just read.
- **Subject cautions.** *Networks and data*: use made-up names and data; remind readers to tell a trusted adult about anything that worries them online; kinship and other Aboriginal and Torres Strait Islander content needs community guidance, so say so and use made-up practice examples. *Mechatronics*: low-voltage, battery-powered and simulated systems only; never suggest working with mains power, soldering without supervision or anything that could injure; say a teacher or adult should supervise hardware. *Games*: age classifications, in-game purchases and online chat are wellbeing topics, treat them factually. *Apps and web*: no real personal data, no copying other people's work (credit and licence matter); never include working exploits.
- **Two stages, one page.** NESA writes one set of dot points for Stage 4 (Years 7–8) and Stage 5 (Years 9–10). Write the main explanation so a Year 7 student can follow it. Then, in about half the sections, add one `stretch` callout for Years 9–10 that goes a step further (more precise vocabulary, a harder worked example, a trade-off, a judgement). Markup: `<div class="callout stretch"><strong>Years 9–10: go further</strong> …</div>`. NESA's note: in Stage 4 teachers may adjust Stage 5 outcomes for Years 7 and 8, so keep the core gentle and put difficulty in the stretch box.
- **No external exam.** `assessor` callouts become **"Show what you know"** (school-based assessment tips): `<div class="callout assessor"><strong>Show what you know</strong> …</div>`. Say what a strong response to this dot point's command word looks like (for example, "Describe: say what it is and give one detail and one example") and a common slip. At least one per part.
- **Hands-on first.** "Explore", "Create", "Design", "Develop", "Use", "Test" and "Validate" dot points deserve a small activity or worked example students can try with free everyday tools (a spreadsheet, a block or text coding tool, pen and paper, a free diagramming or design tool). Do not require a specific brand or paid product, and do not claim a tool does something unless you are sure.
- **Code** (when a dot point needs it): Python is the default text language (`<div class="code-block"><pre><code class="language-python">…</code></pre></div>`), kept to 3 to 15 lines, with comments. For web dot points use HTML, CSS and JavaScript the same way. For mechatronic dot points describe control logic in pseudocode or MicroPython-style code, and say it is an example. SQL uses only `SELECT`, `FROM`, `WHERE`, `ORDER BY`, `ASC`, `DESC`, `LIMIT`, `AND`, `OR`, `NOT`, `INSERT INTO … VALUES` and `UPDATE … SET … WHERE` unless you flag an extension.
- **Wellbeing and safety.** Treat privacy, cyber safety, respectful online behaviour and bullying with care. Never show real people's personal details, working exploits or step-by-step attack instructions. Describe attacks at the level of "what it is, how to spot it, how to protect yourself".

## Sources of truth (read before writing)
- `resources/nesa-syllabus-content.md`: NESA's focus areas, content groups, dot points (verbatim) and optional "Examples". The page scaffolding already holds the dot points; you write what follows each one.
- `resources/ct-teaching-advice.md`: NESA's teaching advice per focus area (depth and emphasis; suggested project combinations).
- `resources/ct-syllabus-glossary.md`: NESA's glossary. Use NESA's meaning for these words.
- `resources/ct-course-info.md`: rationale and aims.
- The senior sites show the house style, tone and components: `/home/user/HSC-Enterprise-Computing/topics/interactive-media.html` (read one section such as `#digital-marketing`) and `/home/user/HSC_SoftwareEngineering/topics/*.html`. They are **read-only**; never modify them and never copy their sentences: write everything originally at the Year 7–10 level.

## Hard rules
1. **Never change the syllabus scaffolding.** The part banners, each section's `<h2>` heading, outcome line, dot point (`<p class="syllabus-concept">`) and NESA Examples (`<ul class="syllabus-including">`) are generated. You write only the section *bodies*, part introductions and quizzes, as a fragment file (below).
2. **UK/Australian English** (organisation, visualise, analyse, behaviour, licence (noun), program for software). Inclusive language; use "they" for a hypothetical person.
3. **Accuracy over flourish.** No invented statistics, dates, quotes, product features, company claims or legislation. If unsure, describe the idea without the detail. Australian context first. Laws and bodies you may name (only for what they actually are): Privacy Act 1988 (Cth) and the Australian Privacy Principles; Copyright Act 1968; the eSafety Commissioner; the Office of the Australian Information Commissioner (OAIC); the Australian Signals Directorate's Australian Cyber Security Centre (ACSC). Do not state penalties, dates or figures.
4. **Indigenous content**: be respectful, accurate and specific (Aboriginal and Torres Strait Islander Peoples; Indigenous Cultural and Intellectual Property, ICIP, and data sovereignty where relevant). Do not invent protocols or describe specific cultural practices.
5. **Depth follows the NESA command verb.** *Identify/describe/outline/recognise*: precise and short, with an example. *Explain/compare/investigate/explore*: causes, effects, examples, more than one view. *Evaluate/consider/propose*: criteria and a reasoned judgement. *Apply/use/develop/design/create/implement/specify/represent/validate/test*: a worked, step-by-step example the student could reproduce. If NESA gives **Examples** under a dot point, work them in naturally (use at least two) under their own bold lead-ins or `<h3>` headings.
6. **No external JS/CSS libraries or CDNs.** Plain HTML only in fragments. Use only the site's existing components (below). No images, no inline `style=`, no `<script>`, no emoji in body text.
7. **Links**: external links only to NESA, the NSW Department of Education, eSafety, OAIC, cyber.gov.au, legislation.gov.au, W3C, ABS, AIATSIS or similar stable official sources, and only if `curl -sS -o /dev/null -w "%{http_code}" -L <url>` returns 200. Links are optional; prefer none.
8. **Only touch your own files.** Write your fragment file and nothing else (see "Workflow"). Do not edit pages, scripts, CSS or JS. Do not run `git commit`.

## Components (HTML you may use inside a section body)
- Paragraphs `<p>`, sub-headings `<h3>`, lists `<ul>`/`<ol>`. Bold a term **once** per paragraph (`<strong>term</strong>`); `scripts/check-site.py` fails a repeated bold term in one paragraph. Italic with `<em>`.
- Callouts: `<div class="callout tip|info|warning|success|stretch|assessor"><strong>Label</strong> text</div>`. Typical labels: Tip, Scenario, Watch out, Did you know, Try this, Years 9–10: go further, Show what you know. Use `warning` for a common mistake and `info` with the label **Scenario** for a short realistic story.
- Key terms (use once or twice per part, 3 to 6 terms): `<div class="key-terms"><div class="key-term-item"><strong>Term</strong><span>Definition in one sentence.</span></div>…</div>` (copy the exact markup from `/home/user/HSC-Enterprise-Computing/topics/toolkit.html`).
- Tables: `<div class="table-wrap"><table><thead><tr><th>…</th></tr></thead><tbody>…</tbody></table></div>`.
- Code: `<div class="code-block"><pre><code class="language-python">…</code></pre></div>` (escape `<`, `>` and `&`).
- Worked example box: `<div class="callout info"><strong>Worked example</strong> …</div>` with an ordered list of steps.
- **Do not draw diagrams, figures or interactive labs in this pass**: describe in words what a diagram would show where useful, and write `<p class="figure-todo"><em>Diagram: …</em></p>` on its own line where a figure should go, naming the diagram and notation (for example "network map with nodes and labelled links", "flowchart: START, input age, decision age >= 13?, END"). A later pass draws them with the shared diagram kit and replaces these lines.

## Workflow (fragments, so several writers can work on one page)
1. Read the page spec: `python3 scripts/restructure.py <slug>` lists the section ids and headings in order; each part is one NESA content group. Read the dot points in `resources/nesa-syllabus-content.md` (including NESA's Examples).
2. Write ONE fragment file per part to `/tmp/claude-0/-home-user/3f853fe7-3e97-5169-b850-8b4bfc61af56/scratchpad/frags/<slug>/part<N>.html` in exactly this format (markers alone on their own line):

```
<!--PART-INTRO-->
<p>Two or three short sentences on what this part covers and why it matters to a teenager.</p>
<p class="breakout-question">One closing question to think about?</p>
<!--SECTION section-id-one-->
<p>Body of the section…</p>
…
<!--SECTION section-id-two-->
…
<!--QUIZ-->
[
  { q: 'Question?', options: ['A', 'B', 'C', 'D'], answer: 2, why: 'One-sentence explanation of the right answer.' },
  …
]
```
   Include **every** section id of the part (the check below tells you what is missing). Section bodies hold only body HTML: no `<section>`, no heading `<h2>`, no dot point, no outcome line. Start each body with the plain explanation, not a restatement of the dot point.
3. Quiz: **5 multiple-choice questions per part** (3 for Life Skills pages), JavaScript object syntax with single-quoted strings (escape apostrophes with `\'` or use "’"), exactly 4 options, `answer` is the 0-based index of the right option, vary the position, plausible distractors, a mix of recall and "what would you do" scenario questions at the Year 7–10 level.
4. Validate: `python3 scripts/assemble-fragments.py <slug> <N> <fragment-file> --check`. It must print ✓. Then **assemble it into the page**: `python3 scripts/assemble-fragments.py <slug> <N> <fragment-file>` (the lead has made this safe for parallel writers; it touches only your part). Then run `python3 scripts/check-site.py 2>&1 | grep -i '<slug>'`: there must be no errors for your page (ignore other pages and CONTENT placeholders in other parts).
5. Reread your own fragment as a Year 8 student would. Fix jargon that is not defined, long sentences, invented facts and anything you are not sure is true.
6. Final report (under 200 words): sections written, anything you were unsure of and left out, and any diagram you want drawn in the later pass (one line each).
