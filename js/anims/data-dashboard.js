/* Wireframe: a bake-sale dashboard with three number tiles above a column chart of the totals.
   Analysing data › Dashboards, predictions and decisions. Figures are the page's made-up totals. */
HSCAnim.define('data-dashboard', {
  still: true,
  title: 'Dashboard: three number tiles above a column chart',
  alt: 'Dashboard mock-up titled Bake sale: Friday and Saturday. Three number tiles across the top: Total sales 365; Average per item 73; Best seller Lemonade. Below them, a column chart titled Items sold, both days. The horizontal axis lists the items and the vertical axis runs from 0 to 120. The columns are Cookies 105, Muffins 55, Lemonade 120 (highlighted, the best seller), Brownies 60 and Fruit cups 25.',
  layouts: {
    wide: { size: [560, 440], minWidth: 560 },
    tall: { size: [260, 600] }
  },
  setup(s) {
    const wide = !s.compact;
    const W = wide ? 560 : 260, H = wide ? 440 : 600;
    const frame = s.g(s.root);
    frame.setAttribute('filter', 'url(#pa-cut)');
    s.el('rect', { x: 6, y: 6, width: W - 12, height: H - 12, rx: 8, class: 'f-sheet pa-card-edge' }, frame);
    const DATA = [['Cookies', 105], ['Muffins', 55], ['Lemonade', 120], ['Brownies', 60], ['Fruit cups', 25]];
    const TILES = [['Total sales', '365', 'Total\nsales'], ['Average per item', '73', 'Average\nper item'], ['Best seller', 'Lemonade', 'Best\nseller']];
    if (wide) {
      s.text(s.root, 'Bake sale: Friday and Saturday', { x: 26, y: 38, anchor: 'start', cls: 'pa-title', size: 16 });
      TILES.forEach(([label, value], i) => {
        const x = 26 + i * 174, cx = x + 80;
        s.el('rect', { x, y: 56, width: 160, height: 76, rx: 8, class: 'f-teal-t' }, s.root);
        s.text(s.root, label, { x: cx, y: 78, cls: 'pa-t', size: 13 });
        s.text(s.root, value, { x: cx, y: 112, cls: 'pa-t pa-strong', size: 22 });
      });
      s.el('rect', { x: 26, y: 148, width: 508, height: 272, rx: 6, class: 'f-paper pa-card-edge' }, s.root);
      s.text(s.root, 'Items sold, both days', { x: 42, y: 170, anchor: 'start', cls: 'pa-t pa-strong', size: 13 });
      const px = 86, pr = 520, py = 192, pb = 370, Y = v => pb - v / 120 * (pb - py);
      const grid = s.g(s.root, 'pa-grid');
      [0, 40, 80, 120].forEach(v => {
        if (v) s.el('line', { x1: px, y1: Y(v), x2: pr, y2: Y(v) }, grid);
        s.text(s.root, String(v), { x: px - 8, y: Y(v), anchor: 'end', valign: 'middle', cls: 'pa-t', size: 13 });
      });
      s.el('path', { d: `M${px} ${py - 4} V${pb} H${pr}`, class: 'pa-axis' });
      const slot = (pr - px) / DATA.length, bw = 50;
      DATA.forEach(([name, v], i) => {
        const cx = px + slot * (i + .5), best = name === 'Lemonade';
        s.el('rect', { x: cx - bw / 2, y: Y(v), width: bw, height: pb - Y(v), rx: 2, class: best ? 'f-mustard' : 'f-teal' }, s.root);
        s.text(s.root, String(v), { x: cx, y: Y(v) - 8, cls: 'pa-t pa-strong', size: 13 });
        s.text(s.root, name, { x: cx, y: pb + 20, cls: 'pa-t', size: 13 });
      });
      s.text(s.root, 'Item', { x: (px + pr) / 2, y: pb + 42, cls: 'pa-t pa-soft', size: 13 });
    } else {
      s.text(s.root, 'Bake sale: Friday and Saturday', { x: 16, y: 34, anchor: 'start', cls: 'pa-title', size: 14 });
      TILES.forEach(([label, value, two], i) => {
        const x = 12 + i * 82, cx = x + 38;
        s.el('rect', { x, y: 46, width: 76, height: 72, rx: 8, class: 'f-teal-t' }, s.root);
        s.text(s.root, two, { x: cx, y: 64, cls: 'pa-t', size: 13, lh: 1.2 });
        s.text(s.root, value, { x: cx, y: 106, cls: 'pa-t pa-strong', size: 13 });
      });
      s.el('rect', { x: 14, y: 132, width: 232, height: 452, rx: 6, class: 'f-paper pa-card-edge' }, s.root);
      s.text(s.root, 'Items sold, both days', { x: 26, y: 154, anchor: 'start', cls: 'pa-t pa-strong', size: 13 });
      const px = 56, pr = 236, py = 176, pb = 456, Y = v => pb - v / 120 * (pb - py);
      const grid = s.g(s.root, 'pa-grid');
      [0, 40, 80, 120].forEach(v => {
        if (v) s.el('line', { x1: px, y1: Y(v), x2: pr, y2: Y(v) }, grid);
        s.text(s.root, String(v), { x: px - 6, y: Y(v), anchor: 'end', valign: 'middle', cls: 'pa-t', size: 13 });
      });
      s.el('path', { d: `M${px} ${py - 4} V${pb} H${pr}`, class: 'pa-axis' });
      const slot = (pr - px) / DATA.length, bw = 22;
      DATA.forEach(([name, v], i) => {
        const cx = px + slot * (i + .5), best = name === 'Lemonade';
        s.el('rect', { x: cx - bw / 2, y: Y(v), width: bw, height: pb - Y(v), rx: 2, class: best ? 'f-mustard' : 'f-teal' }, s.root);
        s.text(s.root, String(v), { x: cx, y: Y(v) - 7, cls: 'pa-t pa-strong', size: 13 });
        const t = s.text(s.root, name, { x: cx + 6, y: pb + 14, anchor: 'end', cls: 'pa-t', size: 13 });
        t.setAttribute('transform', `rotate(-35 ${cx + 6} ${pb + 14})`);
      });
      s.text(s.root, 'Item', { x: (px + pr) / 2, y: pb + 66, cls: 'pa-t pa-soft', size: 13 });
    }
  }
});
