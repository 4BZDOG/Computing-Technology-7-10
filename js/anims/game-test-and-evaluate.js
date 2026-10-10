/* Still diagram (flowchart): the test cycle used to test a game against its requirements.
   Creating Games and Simulations › Testing Performance Against Requirements. */
(() => {
  const T = (s, x, y, text, w = 150) => s.node(s.root, { x, y, w, h: 42, shape: 'terminator', text });
  const P = (s, x, y, text, w = 220, h = 44) => s.node(s.root, { x, y, w, h, shape: 'process', text });

  HSCAnim.define('game-test-and-evaluate', {
    still: true,
    title: 'Flowchart: the test cycle',
    alt: 'Flowchart. START, then run a test. Decision: actual result equals expected result? Yes: record a pass, then END. No: fix the fault, then run the test again, which goes back to the decision.',
    layout: { size: [600, 420], minWidth: 600 },
    setup(s) {
      const X = 250, L = s.g(s.back);
      const start = T(s, X, 32, 'START');
      const run = P(s, X, 104, 'run a test', 190);
      const dec = s.node(s.root, { x: X, y: 200, w: 250, h: 84, shape: 'decision', text: 'actual result =\nexpected result?' });
      const pass = P(s, 500, 200, 'record a pass', 160);
      const end = T(s, 500, 300, 'END');
      const fix = P(s, X, 300, 'fix the fault', 170);
      const again = P(s, X, 372, 'run the test again', 190);

      s.link(L, start, run);
      s.link(L, run, dec);
      s.link(L, dec, pass, { from: 'right', to: 'left', label: 'Yes', labelSize: 13, labelAt: [397, 180] });
      s.link(L, pass, end);
      s.link(L, dec, fix, { label: 'No', labelSize: 13, labelAt: [272, 260] });
      s.link(L, fix, again);
      // Back to the decision: round the left side and into its left point
      s.link(L, again, dec, { from: 'left', to: 'left', via: [[60, 372], [60, 200]] });
    }
  });
})();
