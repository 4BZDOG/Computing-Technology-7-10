/* Still diagram (flowchart, standard conventions for Years 7 to 10): build, test and fix
   one feature at a time. Developing Apps and Web Software › From Design to a Working App. */
HSCAnim.define('web-build-app-flow', {
  still: true,
  title: 'Flowchart: build, test and fix one feature at a time',
  alt: 'Flowchart. START, then Build one small feature, then Test the feature, then the decision Does it work? No: Fix the code, then back to Test the feature. Yes: the decision Features left? Yes: back to Build one small feature. No: END.',
  layout: { size: [640, 530], minWidth: 640 },
  setup(s) {
    const X = 200, L = s.g(s.back);
    const T = (s, x, y, text, w = 150) =>s.node(s.root, { x, y, w, h: 42, shape: 'terminator', text });
    const P = (x, y, text, w = 200, h = 44) => s.node(s.root, { x, y, w, h, text });
    const D = (x, y, text, w = 200) => s.node(s.root, { x, y, w, h: 72, shape: 'decision', text });
    const start = T(s, X,30, 'START');
    const build = P(X, 100, 'Build one small feature', 220);
    const test = P(X, 178, 'Test the feature');
    const works = D(X, 274, 'Does it work?');
    const left = D(X, 384, 'Features left?');
    const fix = P(440, 274, 'Fix the code', 160);
    const end = T(s, X,490, 'END');
    s.link(L, start, build);
    s.link(L, build, test);
    s.link(L, test, works);
    s.link(L, works, left, { label: 'Yes', labelSize: 13, labelAt: [226, 329] });
    s.link(L, works, fix, { from: 'right', to: 'left', label: 'No', labelSize: 13, labelAt: [330, 256] });
    s.link(L, fix, test, { from: 'top', to: 'right', via: [[440, 178]] });
    s.link(L, left, end, { label: 'No', labelSize: 13, labelAt: [226, 444] });
    s.link(L, left, build, { from: 'right', to: 'right', via: [[590, 384], [590, 100]], label: 'Yes', labelSize: 13, labelAt: [330, 368] });
    s.text(s.root, 'next feature', { x: 450, y: 92, cls: 'pa-soft', size: 13 });
  }
});
