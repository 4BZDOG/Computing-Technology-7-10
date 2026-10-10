/* Still diagram (flowchart, standard conventions for Years 7 to 10): the canteen_total
   function, $2.00 per item with the total capped at $10.00. Developing Apps and Web Software ›
   Test Data for Algorithms and Code. */
HSCAnim.define('web-test-data-code-canteen', {
  still: true,
  title: 'Flowchart: the canteen_total function',
  alt: 'Flowchart. START, then input items, then total = items × 2.00. Decision: total > 10.00? Yes: total = 10.00. No: keep the total. Both lead to output total, then END.',
  layout: { size: [600, 520], minWidth: 600 },
  setup(s) {
    const X = 200, L = s.g(s.back);
    const T = (s, x, y, text, w = 150) =>s.node(s.root, { x, y, w, h: 42, shape: 'terminator', text });
    const P = (x, y, text, w = 200, h = 44) => s.node(s.root, { x, y, w, h, text });
    const D = (x, y, text, w = 200) => s.node(s.root, { x, y, w, h: 72, shape: 'decision', text });
    const IO = (x, y, text, w = 200) => s.node(s.root, { x, y, w, h: 44, shape: 'io', text });
    const start = T(s, X,30, 'START');
    const inp = IO(X, 100, 'input items', 180);
    const calc = P(X, 178, 'total = items × 2.00', 220);
    const cap = D(X, 274, 'total > 10.00?', 210);
    const yes = P(470, 274, 'total = 10.00', 180);
    const out = IO(X, 380, 'output total', 180);
    const end = T(s, X,470, 'END');
    s.link(L, start, inp);
    s.link(L, inp, calc);
    s.link(L, calc, cap);
    s.link(L, cap, yes, { from: 'right', to: 'left', label: 'Yes', labelSize: 13, labelAt: [342, 256] });
    s.link(L, cap, out, { label: 'No: keep total', labelSize: 13, labelAt: [262, 336] });
    s.link(L, yes, out, { from: 'bottom', to: 'right', via: [[470, 380]] });
    s.link(L, out, end);
  }
});
