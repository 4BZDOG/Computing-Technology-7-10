/* Still diagram (flowchart, standard conventions for Years 7 to 10): the find-the-highest
   algorithm for the scores 12, 7, 15 and 9. Developing Apps and Web Software ›
   Algorithms and Data Structures in Apps. */
HSCAnim.define('web-algorithms-data-structures-highest', {
  still: true,
  title: 'Flowchart: find the highest score in a list',
  alt: 'Flowchart. START, then highest = first score. Decision: more scores? Yes: decision score bigger than highest? Yes: highest = score. Both the Yes and No answers lead back to more scores?. When more scores? is No: print highest, then END.',
  layout: { size: [680, 420], minWidth: 680 },
  setup(s) {
    const X = 180, L = s.g(s.back);
    const T = (s, x, y, text, w = 150) =>s.node(s.root, { x, y, w, h: 42, shape: 'terminator', text });
    const P = (x, y, text, w = 200, h = 44) => s.node(s.root, { x, y, w, h, text });
    const D = (x, y, text, w = 200) => s.node(s.root, { x, y, w, h: 72, shape: 'decision', text });
    const IO = (x, y, text, w = 200) => s.node(s.root, { x, y, w, h: 44, shape: 'io', text });
    const start = T(s, X,30, 'START');
    const first = P(X, 100, 'highest = first score');
    const more = D(X, 200, 'more scores?', 190);
    const bigger = D(460, 200, 'score bigger\nthan highest?', 250);
    const set = P(460, 320, 'highest = score', 180);
    const print = IO(X, 310, 'print highest');
    const end = T(s, X,390, 'END');
    s.link(L, start, first);
    s.link(L, first, more);
    s.link(L, more, bigger, { from: 'right', to: 'left', label: 'Yes', labelSize: 13, labelAt: [305, 184] });
    s.link(L, more, print, { label: 'No', labelSize: 13, labelAt: [204, 262] });
    s.link(L, bigger, set, { label: 'Yes', labelSize: 13, labelAt: [482, 266] });
    s.link(L, bigger, [650, 200], { from: 'right', label: 'No', labelSize: 13, labelAt: [616, 184] });
    s.link(L, set, [X, 140], { from: 'right', via: [[650, 320], [650, 140]] });
    s.link(L, print, end);
    s.text(s.root, 'next score', { x: 420, y: 128, cls: 'pa-soft', size: 13 });
  }
});
