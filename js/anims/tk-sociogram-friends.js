/* Still diagram (sociogram): five friends. Circles are people (nodes), straight lines are links.
   The path from Ava to Ella is highlighted: Ava, Chloe, Dev, Ella (3 links).
   Course Toolkit › Network maps and sociograms › Worked example. */
HSCAnim.define('tk-sociogram-friends', {
  still: true,
  title: 'Sociogram: five friends',
  alt: 'Sociogram of five friends, drawn as circles joined by five straight lines: Ava to Ben, Ava to Chloe, Ben to Chloe, Chloe to Dev, and Dev to Ella. The path from Ava to Ella is highlighted: Ava, Chloe, Dev, Ella. It has 3 links.',
  layout: { size: [560, 330], minWidth: 560 },
  layouts: { tall: { size: [300, 380], minWidth: 300 } },
  setup(s) {
    const P = s.compact
      ? { ava: [66, 50], ben: [66, 200], chloe: [196, 125], dev: [196, 250], ella: [246, 340] }
      : { ava: [110, 70], ben: [110, 250], chloe: [300, 160], dev: [440, 160], ella: [500, 60] };
    const N = (id, label) => ({ id, x: P[id][0], y: P[id][1], r: 32, label, size: 14 });
    const g = s.graph(s.root, {
      nodes: [N('ava', 'Ava'), N('ben', 'Ben'), N('chloe', 'Chloe'), N('dev', 'Dev'), N('ella', 'Ella')],
      edges: [
        { a: 'ava', b: 'ben' }, { a: 'ava', b: 'chloe' }, { a: 'ben', b: 'chloe' },
        { a: 'chloe', b: 'dev' }, { a: 'dev', b: 'ella' }
      ]
    });
    // Highlight the path Ava, Chloe, Dev, Ella: the 2nd, 4th and 5th links, and the four circles on it
    [1, 3, 4].forEach(i => { g.edges[i].style.stroke = 'var(--pa-plum)'; g.edges[i].style.strokeWidth = '3.4'; });
    ['ava', 'chloe', 'dev', 'ella'].forEach(id => g.nodes[id].querySelectorAll('.pa-outline').forEach(el => {
      el.style.stroke = 'var(--pa-plum)';
      el.style.strokeWidth = '3';
    }));
    if (s.compact) s.chip(s.root, 'Ava to Ella: 3 links', 200, 22, { size: 13 });
    else s.chip(s.root, 'Ava to Ella: 3 links', 420, 282, { size: 13 });
  }
});
