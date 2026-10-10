/* Build and test a sociogram: six made-up people (A to F) and the friendships between them.
   The starting group is the six-person friend group that the page describes in "Social networks as graphs":
   A and B, A and C, B and D, C and D, D and E, E and F.
   The tool counts each person's links (their degree), finds one shortest path with breadth-first search,
   and gives a one-line reading. Everything shown is written with textContent or SVG attributes, never innerHTML.
   It stores nothing and sends nothing.
   Needs js/labs.js (window.Labs) to be loaded first. */
(() => {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';
  const PEOPLE = ['A', 'B', 'C', 'D', 'E', 'F'];
  const START = [['A', 'B'], ['A', 'C'], ['B', 'D'], ['C', 'D'], ['D', 'E'], ['E', 'F']];
  /* Where each person sits in the drawing (the picture's viewBox is 24 24 452 222). Same shape as the friend-group figure on the page. */
  const POS = { A: [70, 135], B: [180, 70], C: [180, 200], D: [300, 135], E: [395, 200], F: [430, 70] };
  const R = 34;      // radius of a person's circle
  const RING = 44;   // radius of the keyboard focus ring

  /* A link is stored as its two letters in alphabetical order, so AB and BA are the same link */
  const key = (a, b) => [a, b].sort().join('');
  const pairs = [];  // all 15 possible pairs of people
  PEOPLE.forEach((a, i) => PEOPLE.slice(i + 1).forEach(b => pairs.push([a, b])));

  /* "E and F", "D, E and F" */
  const joinNames = list => list.length < 2 ? list.join('') : list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1];

  let seq = 0;

  function svgEl(tag, attrs, text) {
    const n = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(k => n.setAttribute(k, String(attrs[k])));
    if (text != null) n.textContent = text;
    return n;
  }

  function build(host) {
    const { el, shell, table, fit } = window.Labs;
    const uid = ++seq;
    shell(host, 'lab-sociogram', 'Build and test a sociogram',
      'Six made-up people, A to F, start with the same six friendships as the friends of friends example in the next section. Click two people to add or remove a link between them. The table counts each person’s links, and the path finder shows one shortest route between two people.');

    /* The state: which links exist, and which person is picked first */
    const links = new Set(START.map(([a, b]) => key(a, b)));
    let picked = null;

    const neighbours = p => PEOPLE.filter(q => q !== p && links.has(key(p, q)));
    const degree = p => neighbours(p).length;

    /* Breadth-first search. It tries everyone one link away, then two links away, and so on, so the first route
       it reaches uses the fewest links. Neighbours are tried in alphabetical order, so the answer never changes.
       Returns the people on the route, or null when no route exists. */
    function shortest(from, to) {
      if (from === to) return [from];
      const came = new Map([[from, null]]);
      const queue = [from];
      while (queue.length) {
        const here = queue.shift();
        for (const next of neighbours(here)) {
          if (came.has(next)) continue;
          came.set(next, here);
          if (next === to) {
            const route = [to];
            let p = came.get(to);
            while (p !== null) { route.unshift(p); p = came.get(p); }
            return route;
          }
          queue.push(next);
        }
      }
      return null;
    }

    /* The network picture. Lines are drawn first so the circles sit on top of them. */
    const svg = svgEl('svg', {
      class: 'soc-svg', viewBox: '24 24 452 222', role: 'group',
      'aria-label': 'Network of six made-up people, A to F. A line means the two people are friends.'
    });
    const linkEls = {};
    pairs.forEach(([a, b]) => {
      const line = svgEl('line', { class: 'soc-link', x1: POS[a][0], y1: POS[a][1], x2: POS[b][0], y2: POS[b][1] });
      linkEls[key(a, b)] = line;
      svg.append(line);
    });

    const nodeEls = {}, degEls = {};
    PEOPLE.forEach(p => {
      const [x, y] = POS[p];
      const g = svgEl('g', { class: 'soc-node', role: 'button', tabindex: '0' });
      /* The letter and the degree are nudged apart in screen pixels by the CSS (see css/pages/modelling-networks.css) */
      const degText = svgEl('text', { class: 'soc-deg', x, y, 'text-anchor': 'middle', 'aria-hidden': 'true', 'pointer-events': 'none' }, '0');
      g.append(
        svgEl('circle', { class: 'soc-focus', cx: x, cy: y, r: RING }),
        svgEl('circle', { class: 'soc-disc', cx: x, cy: y, r: R }),
        svgEl('text', { class: 'soc-name', x, y, 'text-anchor': 'middle', 'aria-hidden': 'true' }, p)
      );
      g.addEventListener('click', () => choose(p));
      g.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(p); }
      });
      nodeEls[p] = g;
      degEls[p] = degText;
      svg.append(g, degText); /* the count sits outside the button so its accessible name matches the letter shown */
    });

    /* Controls: the start and end pickers, and a reset */
    const pick = (label, value) => {
      const id = 'soc-' + uid + '-' + label.toLowerCase();
      const wrap = el('div', 'lab-field');
      const name = el('label', null, label);
      name.setAttribute('for', id);
      const sel = el('select');
      sel.id = id;
      PEOPLE.forEach(p => { const o = el('option', null, 'Person ' + p); o.value = p; sel.append(o); });
      sel.value = value;
      sel.addEventListener('change', redraw);
      wrap.append(name, sel);
      return { wrap, sel };
    };
    const start = pick('Start', 'A'), end = pick('End', 'F');

    const reset = el('button', 'lab-btn', 'Reset to the starting group');
    reset.type = 'button';
    reset.addEventListener('click', () => {
      links.clear();
      START.forEach(([a, b]) => links.add(key(a, b)));
      picked = null;
      say('Back to the starting group: six friendships.');
      redraw();
    });

    /* The live message for actions (what just happened). The path readout below is the visible state. */
    const status = el('p', 'lab-note');
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    status.textContent = 'Ready. Click a person to select them.';
    const say = message => { status.textContent = message; };

    /* The degree table and the reading */
    const people = table(['Person', 'Degree', 'Linked to'], { num: [1], stack: true });
    people.tbl.setAttribute('aria-label', 'Degree of each person: the number of links that touch them');
    const check = el('p', 'lab-note');
    const reading = el('p', 'lab-readout');

    /* The path finder's readout */
    const pathOut = el('p', 'lab-readout');
    pathOut.setAttribute('aria-live', 'off');

    function pathSentence() {
      const a = start.sel.value, b = end.sel.value;
      if (a === b) return 'Choose two different people to find a path.';
      const route = shortest(a, b);
      if (!route) return 'No path from ' + a + ' to ' + b + ': no chain of links joins them.';
      const n = route.length - 1;
      return 'Shortest path from ' + a + ' to ' + b + ': ' + route.join(' – ') + '. Length ' + n + (n === 1 ? ' link.' : ' links.');
    }

    /* One line that reads the whole network in plain English */
    function readingText(deg) {
      const none = PEOPLE.filter(p => deg[p] === 0);
      if (none.length === PEOPLE.length) return 'Nobody has any links yet. Click two people to join them.';
      if (none.length === 1) return none[0] + ' has 0 links: nobody is connected to ' + none[0] + '.';
      if (none.length > 1) return joinNames(none) + ' have 0 links each: nobody is connected to any of them.';
      const top = Math.max(...PEOPLE.map(p => deg[p]));
      const most = PEOPLE.filter(p => deg[p] === top);
      return most.length === 1
        ? most[0] + ' has the most links: ' + top + '.'
        : joinNames(most) + ' have the most links: ' + top + ' each.';
    }

    /* Redraw everything that depends on the links or the two pickers */
    function redraw() {
      const a = start.sel.value, b = end.sel.value;
      const route = a === b ? null : shortest(a, b);
      const onRoute = new Set(route || []);
      const onEdges = new Set();
      if (route) for (let i = 0; i + 1 < route.length; i++) onEdges.add(key(route[i], route[i + 1]));

      pairs.forEach(([x, y]) => {
        const k = key(x, y);
        linkEls[k].classList.toggle('is-on', links.has(k));
        linkEls[k].classList.toggle('is-path', onEdges.has(k));
      });

      const deg = {};
      PEOPLE.forEach(p => { deg[p] = degree(p); });
      PEOPLE.forEach(p => {
        const g = nodeEls[p];
        g.classList.toggle('is-isolated', deg[p] === 0);
        g.classList.toggle('is-on-path', onRoute.has(p));
        g.classList.toggle('is-picked', picked === p);
        g.setAttribute('aria-pressed', String(picked === p));
        g.setAttribute('aria-label', p + ' ' + deg[p] + (deg[p] === 1 ? ' link' : ' links')
          + (deg[p] ? ', linked to ' + joinNames(neighbours(p)) : ', linked to nobody'));
        degEls[p].textContent = String(deg[p]);
      });

      people.clear();
      PEOPLE.forEach(p => {
        const rowClass = picked === p ? 'is-sel' : deg[p] === 0 ? 'is-warn' : onRoute.has(p) ? 'is-hit' : null;
        people.add([p, String(deg[p]), deg[p] ? neighbours(p).join(', ') : 'Nobody'], rowClass);
      });

      const total = PEOPLE.reduce((sum, p) => sum + deg[p], 0);
      check.textContent = 'Check: the degrees add up to ' + total + '. That is 2 × ' + (total / 2)
        + ' links, because each link has two ends.';
      reading.textContent = readingText(deg);
      pathOut.textContent = pathSentence();
    }

    /* A click (or Enter or Space) on a person: the first pick selects, the second adds or removes a link */
    function choose(p) {
      if (picked === null) {
        picked = p;
        say('Selected ' + p + '. Click a second person to add or remove a link between them.');
      } else if (picked === p) {
        picked = null;
        say('Selection cleared.');
      } else {
        const first = picked;
        picked = null;
        const k = key(first, p);
        if (links.has(k)) {
          links.delete(k);
          say('Removed the link between ' + first + ' and ' + p + '.');
        } else {
          links.add(k);
          say('Added a link between ' + first + ' and ' + p + '.');
        }
      }
      redraw();
    }

    /* Layout: the network and the count side by side on a wide screen, stacked on a phone */
    const left = el('div', 'lab-panel');
    const actions = el('div', 'lab-actions');
    actions.append(reset);
    left.append(
      el('h5', null, '1 · Click two people'),
      svg,
      el('p', 'lab-note', 'Click a person, then a second person, to add or remove a link between them. On a keyboard, Tab to a person and press Enter or Space.'),
      actions,
      status
    );

    const right = el('div', 'lab-panel');
    right.append(el('h5', null, '2 · Count the links'), people.wrap, check, reading);

    const grid = el('div', 'lab-split lab-split--wide-left');
    grid.append(left, right);

    const path = el('div', 'lab-panel');
    const row = el('div', 'lab-row');
    row.append(start.wrap, end.wrap);
    path.append(
      el('h5', null, '3 · Find a shortest path'),
      row,
      pathOut,
      el('p', 'lab-note', 'The tool shows one shortest path. If another route has the same number of links, that route is a shortest path too. No path means the two people are in separate groups.')
    );

    host.append(grid, path);
    fit(svg);
    redraw();
  }

  function init() {
    if (!window.Labs) return;
    document.querySelectorAll('[data-lab="sociogram"]').forEach(build);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
