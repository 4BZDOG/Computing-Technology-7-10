/* Still diagram (flowchart): the lives check from the tracing example.
   Creating Games and Simulations › Tracing Code and Using Test Cases. */
(() => {
  const T = (s, x, y, text, w = 150) => s.node(s.root, { x, y, w, h: 42, shape: 'terminator', text });
  const P = (s, x, y, text, w = 220, h = 44) => s.node(s.root, { x, y, w, h, shape: 'process', text });
  const IO = (s, x, y, text, w = 200) => s.node(s.root, { x, y, w, h: 44, shape: 'io', text });
  const D = (s, x, y, text, w = 200) => s.node(s.root, { x, y, w, h: 72, shape: 'decision', text });

  HSCAnim.define('game-tracing-test-cases', {
    still: true,
    title: 'Flowchart: the lives check',
    alt: 'Flowchart. START, then lives = 3, hits = 2, lives = lives minus hits. Decision: lives less than or equal to 0? Yes: OUTPUT Game over. No: OUTPUT Lives left and lives. Both paths end at END.',
    layout: { size: [560, 520], minWidth: 560 },
    setup(s) {
      const X = 170, L = s.g(s.back);
      const start = T(s, X, 34, 'START');
      const lives = P(s, X, 102, 'lives = 3', 170);
      const hits = P(s, X, 170, 'hits = 2', 170);
      const take = P(s, X, 238, 'lives = lives − hits', 230);
      const dec = D(s, X, 326, 'lives ≤ 0?');
      const over = IO(s, 440, 326, 'OUTPUT “Game over”', 200);
      const left = IO(s, X, 436, 'OUTPUT “Lives left:”, lives', 250);
      const end = T(s, X, 510, 'END');

      s.link(L, start, lives);
      s.link(L, lives, hits);
      s.link(L, hits, take);
      s.link(L, take, dec);
      s.link(L, dec, over, { from: 'right', to: 'left', label: 'Yes', labelSize: 13, labelAt: [305, 308] });
      s.link(L, dec, left, { label: 'No', labelSize: 13, labelAt: [X + 22, 398] });
      s.link(L, left, end);
      s.link(L, over, s.port(end, 'right'), { from: 'bottom', via: [[440, 510]] });
    }
  });
})();
