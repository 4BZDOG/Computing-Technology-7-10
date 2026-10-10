/* Still diagram (flowchart): the jump check from the worked example.
   Creating games and simulations › Algorithms: flowcharts and pseudocode. */
HSCAnim.define('game-jump-check', {
  still: true,
  title: 'Flowchart: the jump check',
  alt: 'Flowchart. START. INPUT jump_pressed. INPUT on_ground. Decision: jump_pressed AND on_ground? Yes leads to the process SET speed TO 10. No leads to the process SET speed TO 0. Both paths lead to OUTPUT speed, then END.',
  layout: { size: [600, 590], minWidth: 600 },
  setup(s) {
    const X = 300, L = s.g(s.back);
    const begin = s.node(s.root, { x: X, y: 32, w: 160, h: 42, shape: 'terminator', text: 'START' });
    const in1 = s.node(s.root, { x: X, y: 104, w: 230, h: 44, shape: 'io', text: 'INPUT jump_pressed' });
    const in2 = s.node(s.root, { x: X, y: 176, w: 210, h: 44, shape: 'io', text: 'INPUT on_ground' });
    const dec = s.node(s.root, { x: X, y: 272, w: 220, h: 92, shape: 'decision', text: 'jump_pressed AND\non_ground?' });
    const yes = s.node(s.root, { x: 130, y: 390, w: 180, h: 44, shape: 'process', text: 'SET speed TO 10' });
    const no = s.node(s.root, { x: 470, y: 390, w: 180, h: 44, shape: 'process', text: 'SET speed TO 0' });
    const out = s.node(s.root, { x: X, y: 480, w: 200, h: 44, shape: 'io', text: 'OUTPUT speed' });
    const end = s.node(s.root, { x: X, y: 548, w: 160, h: 42, shape: 'terminator', text: 'END' });
    s.link(L, begin, in1);
    s.link(L, in1, in2);
    s.link(L, in2, dec);
    s.link(L, dec, yes, { from: 'left', to: 'top', label: 'Yes', labelAt: [160, 272], labelSize: 13 });
    s.link(L, dec, no, { from: 'right', to: 'top', label: 'No', labelAt: [440, 272], labelSize: 13 });
    s.link(L, yes, out, { from: 'bottom', to: 'left' });
    s.link(L, no, out, { from: 'bottom', to: 'right' });
    s.link(L, out, end);
  }
});
