---
name: paper-diagrams
description: >
  Draw a static ("still") diagram with the diagram kit in js/anim.js: flowcharts,
  structure charts, data flow diagrams, decision trees, storyboards, network maps,
  graphs, Gantt charts, plus sequence, state, class and concept diagrams. Covers the
  notation conventions for Years 7 to 10, colour coding, text sizes, layout, the
  reference scenes, and wiring a diagram into a page. Use it for any new or redrawn
  static figure.
category: content
---

# Skill: paper-diagrams

Static figures are drawn at runtime by the same engine as the animated diagrams, so the two look like one family: soft fills, a subtle cut shadow, the site's own heading and body faces (Bricolage Grotesque and Lexend on this site), and the site's palette in light and dark mode. A still diagram is a scene with `still: true` and no beats. It has no player, gets an **Enlarge** button, and scrolls sideways inside its figure on phones when it is wide.

This engine is the one the two senior sites (HSC Enterprise Computing and HSC Software Engineering) use, so a scene written for one of them can be copied here. Some helpers were written for the senior notation (system flowchart symbols, storyboards, schemas, graphs, network devices and Gantt tables). They are marked "senior notation" below. They work the same here, and a Years 7 to 10 page may use one where it needs that shape.

Use a still diagram for structure and reference; use an animated diagram (`.claude/skills/add-animation.md`) when the idea is a process that unfolds over time. Structure charts and data flow diagrams stay in `js/nesa-diagrams.js` (they have their own data file, `js/nesa-diagram-data.js`) and take the same fills from `css/theme.css`.

**Before drawing anything, look at the gallery.** `reference/diagram-gallery.html` (open it with `python3 -m http.server 8000`) is meant to show every scene in the standard figure markup, in light and dark mode. It is a hidden review page and is empty until scenes are added to `js/anims/`. Until then, copy a scene from the senior sites (see Reference scenes).

---

## Notation conventions (Years 7 to 10)

NESA publishes no Course Specification notation for Stages 4 and 5, so these are standard conventions. Name the convention on the page, in the figure's lead or its "What to notice" list. `scripts/check-site.py` checks flowcharts, and decision trees by their figure kind.

| Diagram | Symbols (kit `shape` or helper) | Rules |
|---|---|---|
| Flowchart | `terminator`, `process`, `decision`, `io` (parallelogram); `subprogram` for a named module | Read top to bottom and left to right. Starts with a terminator reading `START` (or `BEGIN`) and ends with `END`. Every arrow leaving a decision is labelled Yes/No (or True/False). Arrows show the direction of flow. Use only these five symbols; `check-site.py` rejects any other in a figure labelled Flowchart. |
| Data flow diagram | `js/nesa-diagrams.js`: circle process, open-ended data store (open on the right), closed near-square external entity, labelled curved data flow | Every flow has an arrowhead and a label. Two flows between the same pair curve to opposite sides. A **Level 0** (context) diagram has one process, the external entities and no data stores. |
| Structure chart | `js/nesa-diagrams.js` (data in `js/nesa-diagram-data.js`) | A main module at the top, its sub-modules below, joined by lines. Read top to bottom. |
| Decision tree | `process` (question), `process` with `sage-t`/`terra-t` (final action) | Rectangles, not diamonds, joined by labelled branches. Every branch is labelled. Each path ends in another question or a final action. `check-site.py` rejects diamonds, terminators, I/O and circle shapes in a figure labelled Decision tree. |
| IPO chart | **An HTML table, not a diagram** | Three columns: Input, Process, Output. Use `<table>` in the page. |
| Storyboard | `s.storyboard()` / `s.screen()` (senior notation) | Screens with a title, the navigation buttons (the current screen highlighted) and a content panel; a dot on a button with an arrow means "this button opens that screen". Number and caption each screen. |
| Network map | `s.device()` (senior notation): internet, router, hub, switch, server, computer, laptop, tablet, phone, wireless, printer; dotted links with `cls: 'is-net'` | **Label every device.** Different packages draw devices differently, so the icons are free; the labels and connections are not. |
| Graph (sociogram) | `s.graph()` (senior notation): circle nodes (vertices) and straight edges | Node size may show size or importance; edge labels give the relationship; `weight` puts a number on an edge, `directed` adds arrowheads. Examples: `spec-graph-weighted`, `graph-weights` (numbers on edges). |
| Gantt chart | `s.ganttTable()` (senior notation) for the table style; `s.gantt()` for the simple week chart | Self-explanatory task names, a clear dated time scale, dependencies as elbow arrows, milestones as hollow diamonds. Resources and percentage complete: solid part of the bar is work done. Examples: `spec-gantt-requirements`, `gantt-project`. |
| Table and relationship diagram (schema), if a page needs one | `s.tableBox()` + `s.relation()` (senior notation) | A table is a rectangle with the bold table name in a header box, then one field per line. **(P)** marks a primary key and **(F)** a foreign key; relationship lines join the key fields with **1** at the one end and **∞** at the many end. Other notations are acceptable (`keys: 'pk'`, `many: 'crow'`: `schema-alt`). |
| Sequence diagram | `s.sequence()` | Actors across the top, solid arrows for requests, dashed for replies, numbered steps. |
| Class / state diagram | `s.classBox()`, `card` states + `s.link()` | Not a Years 7 to 10 convention; use only if a dot point needs it. |
| Concept, process, architecture, cycle | `card`, `s.link`, cast from the kit | Free form, but keep to the colour code below. |

Anything not in the table above is free-form. Do not use the **System flowchart** figure kind on this site: the system flowchart symbols (`sf-*`) remain in the kit, but the junior site does not teach them.

## Colour code

Every symbol has its own fill by default, so readers learn the notation by colour too. Only override a tone when the colour carries meaning. The tone names are the ones the kit has always used; in this theme they are:

| Tone | Theme colour | Default use |
|---|---|---|
| `teal` (solid) | theme teal | Terminators; the user/client actor; "done" work in a Gantt bar |
| `mustard-t` | theme amber tint | Decisions and questions; data stores |
| `blush-t` | soft coral-pink tint | Input/output (flowchart parallelogram) |
| `sky-t` | soft blue tint | **All system flowchart symbols** except the plain `process` |
| `paper` | white / navy | Processes |
| `sheet` | pale slate | Subprograms, external entities, table headers |
| `sage-t` / `sage` | green | Good outcomes, "pass", working, approved |
| `terra-t` / `terra` | red-coral | Bad outcomes, "fail", errors, rejected, risk |
| `teal-t`, `plum-t` (violet) | tints | Neutral groupings (client side, external systems); DFD processes are `teal-t` |

Tints (`-t`) are soft versions for large shapes; text on them uses the theme ink. Solid `teal`, `terra`, `sage`, `plum` get light text automatically (dark text in dark mode); `mustard`, `blush` and `sky` keep dark text in both modes. The tokens behind the tones are the `--pc-*` custom properties in `css/theme.css` (section 11b): change a colour there, never inside a scene.

## Clear text, always

- Node text 14px (13px minimum in dense diagrams); connector labels 13px (`labelSize: 13`). Never smaller.
- A still is never drawn bigger than its natural size (`maxWidth = W`), so design at the size you want it read. For a wide diagram set `minWidth` equal to the width (the figure then scrolls sideways on a phone instead of shrinking the text below 13px).
- Break labels with `\n` rather than letting them run: 2-3 short lines.
- Keep labels on connectors short (`Yes`, `No`, `Pass`). Place them with `labelAt` or `labelNear: 'start'` so they never sit on a shape or in a narrow gap. On a DFD, `at: [x, y]` (and `anchor`) places a flow's label.
- Prefer **vertical** layouts (flowcharts and trees read top to bottom and fit a phone), or give a `tall` layout.
- Write out every word in the `alt` text: it is the screen-reader version.
- No emoji inside a diagram. Australian English (organisation, colour).

---

## Steps

### 1  Write `js/anims/<name>.js`

```js
/* Still diagram (flowchart): <what it shows>.
   <Topic> › <section>. */
HSCAnim.define('fc-example', {
  still: true,
  title: 'Flowchart: check a user’s age',
  alt: 'Flowchart. START, INPUT age. If age is 18 or more, OUTPUT Welcome; otherwise OUTPUT Too young. END.',
  layout: { size: [560, 460], minWidth: 560 },   // or layouts: { wide, tall }
  setup(s) {
    const X = 200, L = s.g(s.back);        // connectors go behind the shapes
    const begin = s.node(s.root, { x: X, y: 34, w: 180, h: 42, shape: 'terminator', text: 'START' });
    const input = s.node(s.root, { x: X, y: 104, w: 170, h: 44, shape: 'io', text: 'INPUT age' });
    const old = s.node(s.root, { x: X, y: 190, w: 170, h: 72, shape: 'decision', text: 'age ≥ 18?' });
    const yes = s.node(s.root, { x: X, y: 290, w: 190, h: 44, shape: 'io', text: "OUTPUT 'Welcome'" });
    const no = s.node(s.root, { x: 420, y: 190, w: 200, h: 44, shape: 'io', text: "OUTPUT 'Too young'" });
    const end = s.node(s.root, { x: X, y: 380, w: 180, h: 42, shape: 'terminator', text: 'END' });
    s.link(L, begin, input);
    s.link(L, input, old);
    s.link(L, old, yes, { label: 'Yes', labelSize: 13, labelAt: [X + 40, 245] });
    s.link(L, old, no, { from: 'right', to: 'left', label: 'No', labelSize: 13, labelNear: 'start', dy: -12 });
    s.link(L, yes, end);
    s.link(L, no, s.port(end, 'right'), { from: 'bottom', via: [[420, 380]] });
  }
});
```

One scene per file: the engine loads `js/anims/<name>.js` for `data-anim="<name>"`, so a file must define exactly the scene it is named after. Small shared helpers (for example `T()`, `IO()`, `D()` for flowchart symbols) are copied into each file. Give a scene a new name only if its content differs from the file it was copied from.

### 2  Put it in the page

```html
<figure class="figure">
<figcaption class="figure-head">
  <p class="figure-kicker"><span class="figure-kind">Flowchart</span></p>
  <h4 class="figure-title">Check a user's age</h4>
  <p class="figure-lead">One sentence on what the diagram shows.</p>
</figcaption>
<div class="figure-canvas figure-canvas--still">
  <div class="anim" data-anim="fc-example"></div>
</div>
<div class="figure-notes">
  <div><h5>What to notice</h5><ul><li>…</li></ul></div>
  <p class="figure-try"><strong>Try this</strong>…</p>
</div>
</figure>
```

`figure-kind` matters: the checker applies the flowchart rules to `Flowchart`, the system-flowchart symbol rule to `System flowchart` (not used on this site) and the rectangle rule to `Decision tree`. A data flow diagram is `<div class="nesa-diagram" data-diagram="key"></div>` in a plain `.figure-canvas`, with the data in `js/nesa-diagram-data.js`.

A page with a `data-anim` diagram must link `../css/anim.css` and load `../js/anim.js` (see `add-animation.md`); `python3 scripts/site-chrome.py` sets their `?v=`, and it changes when any scene file changes.

### 3  Check it

```bash
python3 -m http.server 8000     # open the page; check light, dark and a 375 px wide window
python3 scripts/site-chrome.py
python3 scripts/check-site.py
```

---

## Reference scenes (copy the nearest one)

`js/anims/` is empty in this repository, so copy from the senior sites, which hold a library of scenes in their own `js/anims/` folders (read-only; never edit them). Their comments, alt text and wording refer to the senior courses, so rewrite those for Years 7 to 10 before use, and rename the scene with this site's prefix.

| Senior-site scene | Shows | Possible use on this site |
|---|---|---|
| `spec-flowchart-delivery` | Flowchart with three decisions and a merge | Flowcharts for a decision-making task |
| `spec-dt-smart-house`, `spec-dt-buy-car` | Horizontal and vertical decision trees | Decision trees |
| `spec-storyboard` | Three linked screens | Storyboards |
| `spec-network` | Router, hubs and devices | Network maps |
| `spec-graph-weighted`, `graph-weights` | Social network graph with labelled and numbered links | Sociograms and graphs |
| `spec-gantt-requirements`, `gantt-project` | Gantt charts with dependencies and milestones | Project planning |
| `seq-http` | Sequence diagram of a web request | Sequence and request steps |

The senior sites also hold symbol keys (`spec-flowchart-symbols`, `spec-dfd-symbols`), a schema example (`spec-schema-games`, `schema-alt`) and animated scenes. Look at the scene before copying: many are drawn for senior content.

## Kit reference

Helpers marked *senior notation* were added for the senior sites' diagrams. They are kept here so the engine stays the same on all three sites.

| Call | What it draws |
|---|---|
| `s.node(parent, { x, y, w, h, shape, text, tone, size, id })` | A symbol centred on (x, y). `shape`: `process`, `terminator`, `decision`, `io`, `subprogram`, `card`, `circle`, `entity`, `store` (`id` adds the store's ID box); senior notation: `sf-document`, `sf-storage`, `sf-display`, `sf-manual`, `sf-input`, `sf-tape` (w = h), `sf-cloud`, `sf-telecom`. |
| `s.port(node, side, offset)` | The point on a node's edge (`top`, `bottom`, `left`, `right`). |
| `s.rim(node, [x, y])` | Senior notation: where a straight line from the node's centre towards a point crosses its outline. |
| `s.link(parent, a, b, { from, to, via, mid, curve, straight, both, label, labelAt, labelNear, labelSize, dashed, head, cls })` | A connector with an arrowhead. Right-angled by default; `via` points route around shapes; `curve` bends it (DFD style). Two options come from the senior notation: `straight` joins the outlines with a diagonal, `both` adds a second arrowhead. `cls: 'is-good'` / `'is-bad'` / `'is-net'` colour or dot it. |
| `s.telecomLink(parent, a, b, { amp, label })` | Senior notation: a line with a zig-zag break and an arrow (the telecommunications link). |
| `s.graph(parent, { nodes: [{ id, x, y, r, label, tone }], edges: [{ a, b, label, weight, directed, curve }], directed })` | Senior notation: graph theory. Returns `{ nodes, edges }`. |
| `s.screen(parent, { x, y, w, h, title, nav: [{ label, active, dot }], body, n, caption })` | Senior notation: one storyboard screen, top left at (x, y). `body` blocks: `{ heading }`, `{ lines }`, `{ boxes: [{ lines } \| { image }] }`, `{ table: [rows, cols] }`. `.btn[label]` is the button's dot. |
| `s.storyboard(parent, { screens, links: [{ from: 'home.Prices', to: 'prices' \| 'prices.Home' \| [x, y], bend, both }] })` | Senior notation: screens plus navigation arrows. |
| `s.tableBox(parent, { x, y, w, name, fields, keys })` and `s.relation(parent, { t, f, side }, { t, f, side }, { one, many, mid })` | Senior notation: schema tables (top left) and one-to-many lines. Fields: `'Name'` or `{ name, key: 'P' \| 'F' \| 'PF' }`; `keys: 'nesa'` or `'pk'`; `many: '∞'` or `'crow'`. |
| `s.device(parent, { type, label, x, y })` | Senior notation: line-art network device with a label below. |
| `s.ganttTable(parent, { x, y, cols, days, dayW, head, shade, rows })` | Senior notation: a Gantt table in the senior style. Rows: `{ id, label, date, start, dur, tone, pct, text, who, summary, indent, milestone, mdate, after }`. |
| `s.classBox(parent, { x, y, w, name, attrs, methods, tone })` | A UML class; works with `port()` and `link()`. |
| `s.chip(parent, text, x, y)` | A small paper label. |
| `s.sequence(parent, { x, y, w, actors, steps })` | Sequence diagram. Steps: `{ from, to, text, reply }`, `{ section }`, `{ note, over: [a, b] }`. Returns the bottom y. |
| `s.gantt(parent, { x, y, w, days, labelW, tick, tickLabel, sections })` | Simple week Gantt. Rows: `{ id, label, start, dur, tone, milestone, after, tag }`. |
| `s.plot(...)`, `s.folk(...)`, `s.building(...)`, `s.padlock(...)`, `s.key(...)` … | Anything from the animation kit, drawn still. |

Groups (a dashed box around related shapes) are a `rect` with class `pa-group` in `s.back`, titled with class `pa-group-t`.

## Checklist

- [ ] Symbols match the table above; flowcharts start with START (or BEGIN) and end with END
- [ ] Flowcharts use only the five flowchart symbols; decision trees use rectangles; no system flowchart figure kind
- [ ] Every decision branch is labelled; no label sits on a shape
- [ ] No text under 13px; nothing clipped at the edges; wide diagrams scroll inside the figure at 375 px
- [ ] Light and dark mode both read clearly
- [ ] `alt` describes the whole diagram in words
- [ ] Figure has a kind, title, lead, What to notice and Try this; the diagram convention is named on the page
- [ ] `python3 scripts/site-chrome.py` then `python3 scripts/check-site.py` pass
