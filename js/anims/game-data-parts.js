/* Still diagram (block diagram): the parts that move data in a game.
   Creating games and simulations › Inputs, storage and outputs in games. */
HSCAnim.define('game-data-parts', {
  still: true,
  title: 'Block diagram: the parts of a game',
  alt: 'Block diagram of five boxes in a row: Input (key press), Storage (best time), Process (checks walls), Output (screen, sound) and Leaderboard (shared online). A dotted network link runs under the row from Process to Leaderboard, labelled Transmission.',
  layout: { size: [730, 200], minWidth: 730 },
  setup(s) {
    const L = s.g(s.back);
    const Y = 84, BW = 118, BH = 96, GAP = 30, X0 = 69;
    const block = (i, text, tone) => s.node(s.root, { x: X0 + i * (BW + GAP), y: Y, w: BW, h: BH, shape: 'card', tone, text, cls: 'pa-strong' });
    block(0, 'Input\nkey press', 'blush-t');
    block(1, 'Storage\nbest time', 'mustard-t');
    const proc = block(2, 'Process\nchecks walls', 'teal-t');
    block(3, 'Output\nscreen, sound', 'blush-t');
    const board = block(4, 'Leaderboard\nshared online', 'plum-t');
    s.link(L, proc, board, {
      from: 'bottom', to: 'bottom', via: [[proc.box.x, 168], [board.box.x, 168]],
      cls: 'is-net', label: 'Transmission', labelAt: [(proc.box.x + board.box.x) / 2, 168], labelSize: 13
    });
  }
});
