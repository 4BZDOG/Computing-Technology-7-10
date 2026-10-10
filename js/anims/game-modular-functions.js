/* Still diagram (structure chart): the modules of a small game and the values passed between them.
   Creating Games and Simulations › Modular Programs with Functions. */
(() => {
  HSCAnim.define('game-modular-functions', {
    still: true,
    title: 'Structure chart: Play game and its two modules',
    alt: 'Structure chart. Play game is the main part of the program, at the top. Two modules sit below it, joined by lines: Calculate damage and Show status. Small arrows show the values passed in and returned. attack and defence go into Calculate damage, which returns damage. name and health go into Show status, which only displays them.',
    layout: { size: [600, 290], minWidth: 600 },
    setup(s) {
      const L = s.g(s.back);
      const main = s.node(s.root, { x: 300, y: 44, w: 180, h: 46, shape: 'process', tone: 'teal-t', text: 'Play game' });
      const mods = [
        { x: 190, name: 'Calculate damage', ins: 'attack,\ndefence', outs: 'damage' },
        { x: 410, name: 'Show status', ins: 'name,\nhealth' }
      ];
      mods.forEach(m => {
        const box = s.node(s.root, { x: m.x, y: 220, w: 150, h: 56, shape: 'process', text: m.name });
        s.link(L, main, box);
        // Values passed in (down, to the left of the line) and returned (up, to the right)
        s.link(L, [m.x - 18, 138], [m.x - 18, 188]);
        s.text(s.root, m.ins, { x: m.x - 26, y: 163, anchor: 'end', valign: 'middle', cls: 'pa-t', size: 13 });
        if (m.outs) {
          s.link(L, [m.x + 18, 188], [m.x + 18, 138]);
          s.text(s.root, m.outs, { x: m.x + 26, y: 163, anchor: 'start', valign: 'middle', cls: 'pa-t', size: 13 });
        }
      });
    }
  });
})();
