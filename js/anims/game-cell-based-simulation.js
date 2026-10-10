/* Still diagram (grid): one step of a cell-based fire simulation.
   Creating Games and Simulations › Cell-Based 2D Environment Simulations. */
(() => {
  HSCAnim.define('game-cell-based-simulation', {
    still: true,
    title: 'Grid: one step of fire spreading through trees',
    alt: 'Two 3 by 3 grids. Before one step: top row T T full stop; middle row full stop, F, T; bottom row T, full stop, T. Arrows run from the burning cell in the centre up to the tree above it and right to the tree beside it. After one step: top row T, F, full stop; middle row full stop, full stop, F; bottom row T, full stop, T. The centre fire has burned out to empty ground, and the two trees it touched are now on fire. T is a tree, F is fire and a full stop is empty ground.',
    layout: { size: [580, 330], minWidth: 580 },
    setup(s) {
      const C = 50, GAP = 28, STEP = C + GAP;          // cell size, gap between cells, step
      const OY = 66, OX1 = 34, OX2 = 340;              // top of the grids, left edges of the two grids
      const cx = (ox, c) => ox + c * STEP + C / 2;
      const cy = r => OY + r * STEP + C / 2;
      const TONE = { T: 'sage-t', F: 'terra', '.': 'paper' };
      const before = [['T', 'T', '.'], ['.', 'F', 'T'], ['T', '.', 'T']];
      const after = [['T', 'F', '.'], ['.', '.', 'F'], ['T', '.', 'T']];
      const L = s.g(s.back);

      const draw = (grid, ox, label) => {
        s.text(s.root, label, { x: ox + (3 * C + 2 * GAP) / 2, y: 40, cls: 'pa-name', size: 14 });
        grid.forEach((row, r) => row.forEach((v, c) => {
          s.node(s.root, { x: cx(ox, c), y: cy(r), w: C, h: C, shape: 'process', tone: TONE[v], text: v, size: 18 });
        }));
      };
      draw(before, OX1, 'Before (start)');
      draw(after, OX2, 'After one step');

      // The burning cell (row 1, column 1) sets fire to the tree above it and the tree to its right
      const fireTop = OY + STEP * 1, fireRight = OX1 + STEP * 1 + C;
      s.link(L, [cx(OX1, 1), fireTop], [cx(OX1, 1), OY + C + 4], { cls: 'is-bad' });
      s.link(L, [fireRight, cy(1)], [OX1 + STEP * 2 - 4, cy(1)], { cls: 'is-bad' });

      // The step itself
      s.link(L, [OX1 + 2 * STEP + C + 12, cy(1)], [OX2 - 12, cy(1)], { label: 'one step', labelSize: 13, labelAt: [(OX1 + 2 * STEP + C + OX2) / 2, cy(1) - 22] });

      s.text(s.root, 'T = tree, F = fire, . = empty ground', { x: 290, y: 300, cls: 'pa-t', size: 13 });
    }
  });
})();
