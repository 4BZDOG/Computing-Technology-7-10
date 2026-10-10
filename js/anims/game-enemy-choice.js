/* Still diagram (flowchart): the enemy rule from the AI code.
   Creating games and simulations › How algorithms and AI control components. */
HSCAnim.define('game-enemy-choice', {
  still: true,
  title: 'Flowchart: an enemy chases or wanders',
  alt: 'Flowchart. START. Process: player_distance = 4. Decision: player_distance < 5? Yes leads to the process enemy_action = chase. No leads to the process enemy_action = wander. Both paths lead to the output OUTPUT "Enemy will", enemy_action, then END.',
  layout: { size: [600, 520], minWidth: 600 },
  setup(s) {
    const X = 300, L = s.g(s.back);
    const begin = s.node(s.root, { x: X, y: 32, w: 160, h: 42, shape: 'terminator', text: 'START' });
    const set = s.node(s.root, { x: X, y: 110, w: 220, h: 44, shape: 'process', text: 'player_distance = 4' });
    const dec = s.node(s.root, { x: X, y: 205, w: 230, h: 76, shape: 'decision', text: 'player_distance < 5?' });
    const chase = s.node(s.root, { x: 130, y: 320, w: 196, h: 44, shape: 'process', text: 'enemy_action = chase' });
    const wander = s.node(s.root, { x: 470, y: 320, w: 196, h: 44, shape: 'process', text: 'enemy_action = wander' });
    const out = s.node(s.root, { x: X, y: 410, w: 300, h: 44, shape: 'io', text: 'OUTPUT "Enemy will", enemy_action' });
    const end = s.node(s.root, { x: X, y: 480, w: 160, h: 42, shape: 'terminator', text: 'END' });
    s.link(L, begin, set);
    s.link(L, set, dec);
    s.link(L, dec, chase, { from: 'left', to: 'top', label: 'Yes', labelAt: [158, 205], labelSize: 13 });
    s.link(L, dec, wander, { from: 'right', to: 'top', label: 'No', labelAt: [443, 205], labelSize: 13 });
    s.link(L, chase, out, { from: 'bottom', to: 'top', toOff: -90 });
    s.link(L, wander, out, { from: 'bottom', to: 'top', toOff: 90 });
    s.link(L, out, end);
  }
});
