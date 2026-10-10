/* Still diagram (flowchart): the turn loop with lives, traps and safe turns.
   Creating games and simulations › Branching and iteration in code. */
HSCAnim.define('game-turn-loop', {
  still: true,
  title: 'Flowchart: the turn loop',
  alt: 'Flowchart. START. Process: set turn to 0 and lives to 3. Decision: lives greater than 0? No leads to END. Yes leads to the process add 1 to turn, then to the decision: does turn divide evenly by 3? Yes leads to the process take 1 life, then the output trap. No leads to the output safe. The trap and safe paths both return to the lives decision.',
  layout: { size: [660, 660], minWidth: 660 },
  setup(s) {
    const X = 300, L = s.g(s.back);
    const begin = s.node(s.root, { x: X, y: 30, w: 160, h: 42, shape: 'terminator', text: 'START' });
    const init = s.node(s.root, { x: X, y: 104, w: 250, h: 56, shape: 'process', text: 'SET turn TO 0\nSET lives TO 3' });
    const lives = s.node(s.root, { x: X, y: 200, w: 260, h: 84, shape: 'decision', text: 'lives greater than 0?' });
    const add = s.node(s.root, { x: X, y: 312, w: 180, h: 44, shape: 'process', text: 'add 1 to turn' });
    const div = s.node(s.root, { x: X, y: 412, w: 230, h: 92, shape: 'decision', text: 'does turn divide\nevenly by 3?' });
    const take = s.node(s.root, { x: 110, y: 520, w: 150, h: 44, shape: 'process', text: 'take 1 life' });
    const trap = s.node(s.root, { x: 110, y: 620, w: 150, h: 44, shape: 'io', text: "OUTPUT 'trap'" });
    const safe = s.node(s.root, { x: 540, y: 412, w: 130, h: 44, shape: 'io', text: "OUTPUT 'safe'" });
    const end = s.node(s.root, { x: 95, y: 300, w: 110, h: 42, shape: 'terminator', text: 'END' });
    s.link(L, begin, init);
    s.link(L, init, lives);
    s.link(L, lives, add, { label: 'Yes', labelAt: [326, 266], labelSize: 13 });
    s.link(L, add, div);
    s.link(L, div, take, { from: 'left', to: 'top', label: 'Yes', labelAt: [147, 412], labelSize: 13 });
    s.link(L, div, safe, { from: 'right', to: 'left', label: 'No', labelAt: [445, 412], labelSize: 13 });
    s.link(L, take, trap);
    s.link(L, lives, end, { from: 'left', to: 'top', label: 'No', labelAt: [132, 200], labelSize: 13 });
    s.link(L, trap, lives, { from: 'right', to: 'right', via: [[625, 620], [625, 200]] });
    s.link(L, safe, lives, { from: 'right', to: 'right', via: [[625, 412], [625, 200]] });
  }
});
