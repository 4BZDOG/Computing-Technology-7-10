/* Still diagram (flowchart): the lives check from the branching code.
   Creating games and simulations › Logic: sequences, branching and iteration. */
HSCAnim.define('game-lives-branch', {
  still: true,
  title: 'Flowchart: branching on lives',
  alt: 'Flowchart. START. Decision: lives > 0? Yes leads to the process Keep playing. No leads to the process Game over. Both paths lead to END.',
  layout: { size: [520, 400], minWidth: 520 },
  setup(s) {
    const X = 260, L = s.g(s.back);
    const begin = s.node(s.root, { x: X, y: 34, w: 160, h: 42, shape: 'terminator', text: 'START' });
    const dec = s.node(s.root, { x: X, y: 130, w: 200, h: 76, shape: 'decision', text: 'lives > 0?' });
    const keep = s.node(s.root, { x: 110, y: 250, w: 170, h: 44, shape: 'process', text: 'Keep playing' });
    const over = s.node(s.root, { x: 410, y: 250, w: 170, h: 44, shape: 'process', text: 'Game over' });
    const end = s.node(s.root, { x: X, y: 340, w: 160, h: 42, shape: 'terminator', text: 'END' });
    s.link(L, begin, dec);
    s.link(L, dec, keep, { from: 'left', to: 'top', label: 'Yes', labelAt: [135, 130], labelSize: 13 });
    s.link(L, dec, over, { from: 'right', to: 'top', label: 'No', labelAt: [385, 130], labelSize: 13 });
    s.link(L, keep, end, { from: 'bottom', to: 'left' });
    s.link(L, over, end, { from: 'bottom', to: 'right' });
  }
});
