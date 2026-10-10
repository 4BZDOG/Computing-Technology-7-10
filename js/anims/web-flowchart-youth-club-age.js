/* Still diagram (flowchart): sort members into a teen or junior group by age.
   Apps and web software › Algorithm flowcharts and pseudocode. */
(() => {
  const T = (s, x, y, text, w = 150) => s.node(s.root, { x, y, w, h: 42, shape: 'terminator', text });
  const IO = (s, x, y, text, w = 200) => s.node(s.root, { x, y, w, h: 44, shape: 'io', text });
  const D = (s, x, y, text, w = 180) => s.node(s.root, { x, y, w, h: 72, shape: 'decision', text });

  HSCAnim.define('web-flowchart-youth-club-age', {
    still: true,
    title: 'Flowchart: sort members into groups by age',
    alt: 'Flowchart. START. INPUT age. Decision: is age >= 13? Yes: OUTPUT "Teen group". No: OUTPUT "Junior group". Both outputs lead to END.',
    layout: { size: [520, 440], minWidth: 520 },
    setup(s) {
      const X = 150, L = s.g(s.back);
      const st = T(s, X, 34, 'START');
      const inp = IO(s, X, 112, 'INPUT age', 170);
      const d = D(s, X, 200, 'age >= 13?', 190);
      const yes = IO(s, X, 302, 'OUTPUT "Teen group"', 220);
      const no = IO(s, 400, 200, 'OUTPUT "Junior group"', 220);
      const end = T(s, X, 396, 'END');
      s.link(L, st, inp);
      s.link(L, inp, d);
      s.link(L, d, yes, { label: 'Yes', labelSize: 13, labelAt: [X + 40, 258] });
      s.link(L, d, no, { from: 'right', to: 'left', label: 'No', labelSize: 13, labelAt: [272, 182] });
      s.link(L, yes, end);
      s.link(L, no, s.port(end, 'right'), { from: 'bottom', via: [[400, 396]] });
    }
  });
})();
