/* Timeline: the five stages of data analysis, in order. No dates are shown.
   Analysing data › How data analysis has evolved. */
HSCAnim.define('data-analysis-timeline', {
  still: true,
  title: 'Timeline: five stages in the history of data analysis',
  alt: 'Horizontal timeline of five stages, joined by arrows from left to right, which runs from earlier to later. Stage 1: paper records and tally marks. Stage 2: calculators. Stage 3: databases and networks. Stage 4: spreadsheets. Stage 5: sensors, online data and machine learning. No dates are shown. The stages overlap, and not everyone used each tool at the same time.',
  layouts: {
    wide: { size: [730, 214], minWidth: 730 },
    tall: { size: [260, 668] }
  },
  setup(s) {
    const L = s.g(s.back);
    const wide = !s.compact;
    const W = wide ? 124 : 200, CH = wide ? 120 : 100;
    const NAMES = ['Paper records\nand tally marks', 'Calculators', 'Databases and\nnetworks', 'Spreadsheets', 'Sensors, online\ndata and machine\nlearning'];
    const cards = NAMES.map((name, i) => {
      const at = wide ? { x: 62 + i * 150, y: 92 } : { x: 130, y: 84 + i * 126 };
      const c = s.node(s.root, { x: at.x, y: at.y, w: W, h: CH, shape: 'card', tone: 'sheet', text: name, size: 14, cls: 'pa-strong' });
      s.text(c, 'Stage ' + (i + 1), { x: 0, y: -CH / 2 + 18, cls: 'pa-t pa-soft', size: 13 });
      return c;
    });
    for (let i = 0; i < 4; i++) {
      if (wide) s.link(L, cards[i], cards[i + 1], { from: 'right', to: 'left' });
      else s.link(L, cards[i], cards[i + 1], { from: 'bottom', to: 'top' });
    }
    if (wide) {
      s.link(L, [62, 176], [662, 176], { head: true });
      s.text(s.root, 'Earlier', { x: 62, y: 196, anchor: 'start', cls: 'pa-t pa-soft', size: 13 });
      s.text(s.root, 'Later', { x: 662, y: 196, anchor: 'end', cls: 'pa-t pa-soft', size: 13 });
    } else {
      s.text(s.root, 'Earlier', { x: 130, y: 22, cls: 'pa-t pa-soft', size: 13 });
      s.text(s.root, 'Later', { x: 130, y: 660, cls: 'pa-t pa-soft', size: 13 });
    }
  }
});
