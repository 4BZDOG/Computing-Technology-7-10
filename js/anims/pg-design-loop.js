/* Still diagram (cycle): the design and production loop, with a return arrow from testing and evaluating back to identifying and defining.
   Stage names are NESA's content group names for this course, numbered as on the project guide page. Project Guide › The design loop: a loop, not a line. */
HSCAnim.define('pg-design-loop', {
  still: true,
  title: 'Cycle diagram: the design loop with a return arrow',
  alt: 'Cycle diagram of the design loop. Four stages sit in a square loop. Top left, 1 Identifying and defining. Top right, 2 Researching and planning. Bottom right, 3 Producing and implementing. Bottom left, 4 Testing and evaluating. Solid arrows run from 1 to 2, from 2 to 3 and from 3 to 4, the usual order. A dashed return arrow runs from 4 Testing and evaluating back to 1 Identifying and defining. It is labelled with three triggers: a failed test, user feedback and a changed requirement.',
  layout: { size: [620, 300], minWidth: 620 },
  setup(s) {
    const L = s.g(s.back);
    const card = (x, y, text, tone) => s.node(s.root, { x, y, w: 196, h: 66, shape: 'card', tone, text, size: 14.5 });
    const a = card(250, 84, '1  Identifying\nand defining', 'teal-t');
    const b = card(500, 84, '2  Researching\nand planning', 'plum-t');
    const c = card(500, 240, '3  Producing and\nimplementing', 'sage-t');
    const d = card(250, 240, '4  Testing and\nevaluating', 'mustard-t');
    s.link(L, a, b, { from: 'right', to: 'left' });
    s.link(L, b, c, { from: 'bottom', to: 'top' });
    s.link(L, c, d, { from: 'left', to: 'right' });
    s.link(L, d, a, {
      from: 'left', to: 'left', via: [[118, 240], [118, 84]], dashed: true,
      labelAt: [118, 162], labelSize: 13,
      label: 'Triggers to go back:\nA failed test\nUser feedback\nA changed requirement'
    });
  }
});
