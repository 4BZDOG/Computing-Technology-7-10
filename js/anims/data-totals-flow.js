/* Concept diagram: a four-step flow from a data table to an information sentence (bake-sale example).
   Analysing data › Digital solutions from data. Colours: data (amber), processes (white), output (pink). */
HSCAnim.define('data-totals-flow', {
  still: true,
  title: 'Four-step flow: from a data table to an information sentence',
  alt: 'Four boxes joined by arrows, in order. Step 1, Data table: the bake-sale table of items, prices, Friday sales and Saturday sales. Step 2, Calculate totals: Friday plus Saturday for each item. Step 3, Column chart: one bar per item, with labelled axes. Step 4, Information sentence: Lemonade sold the most, with 120 across both days.',
  layouts: {
    wide: { size: [736, 182], minWidth: 736 },
    tall: { size: [260, 560] }
  },
  setup(s) {
    const L = s.g(s.back);
    const wide = !s.compact;
    const W = wide ? 160 : 220, H = wide ? 150 : 112;
    const STEPS = [
      { name: 'Data table', tone: 'mustard-t', text: 'The bake-sale table\nof prices and sales' },
      { name: 'Calculate totals', tone: 'paper', text: 'Friday plus Saturday\nfor each item' },
      { name: 'Column chart', tone: 'paper', text: 'One bar per item,\nwith labelled axes' },
      { name: 'Information\nsentence', tone: 'blush-t', text: 'Lemonade sold the\nmost, with 120 across\nboth days.' }
    ];
    const boxes = STEPS.map((st, i) => {
      const at = wide ? { x: 80 + i * 190, y: 91 } : { x: 130, y: 70 + i * 140 };
      const n = s.node(s.root, { x: at.x, y: at.y, w: W, h: H, shape: 'card', tone: st.tone });
      s.text(n, 'Step ' + (i + 1), { x: 0, y: -H / 2 + 20, cls: 'pa-t pa-soft', size: 13 });
      const nameY = -H / 2 + 42, lines = st.name.split('\n').length;
      s.text(n, st.name, { x: 0, y: nameY, cls: 'pa-node-t pa-strong', size: 15, lh: 1.2 });
      s.text(n, st.text, { x: 0, y: nameY + (lines - 1) * 18 + 26, cls: 'pa-t', size: 13 });
      return n;
    });
    for (let i = 0; i < 3; i++) {
      if (wide) s.link(L, boxes[i], boxes[i + 1], { from: 'right', to: 'left' });
      else s.link(L, boxes[i], boxes[i + 1], { from: 'bottom', to: 'top' });
    }
  }
});
