/* Chart: a clustered column chart of Friday and Saturday sales for each bake-sale item.
   Analysing data › Data visualisation: trends and outliers. Values are the page's made-up sales. */
HSCAnim.define('data-clustered-chart', {
  still: true,
  title: 'Clustered column chart: Friday and Saturday sales by item',
  alt: 'Clustered column chart of made-up bake-sale sales, with five items along the horizontal axis and the number of items sold on the vertical axis, from 0 to 80. Each item has a Friday column and a Saturday column, labelled with their values. Cookies: Friday 45, Saturday 60. Muffins: Friday 30, Saturday 25. Lemonade: Friday 50, Saturday 70, the tallest pair. Brownies: Friday 25, Saturday 35. Fruit cups: Friday 15, Saturday 10. The vertical axis starts at zero.',
  layouts: {
    wide: { size: [560, 350], minWidth: 560 },
    tall: { size: [260, 384] }
  },
  setup(s) {
    const wide = !s.compact;
    const W = wide ? 560 : 260, H = wide ? 350 : 384;
    const px = wide ? 64 : 44, pr = W - (wide ? 16 : 10), py = wide ? 66 : 70, pb = wide ? 290 : 300;
    const Y = v => pb - v / 80 * (pb - py);
    const DATA = [['Cookies', 45, 60], ['Muffins', 30, 25], ['Lemonade', 50, 70], ['Brownies', 25, 35], ['Fruit cups', 15, 10]];
    // Legend
    const lx = wide ? W - 170 : px, ly = wide ? 22 : 26;
    s.el('rect', { x: lx, y: ly - 7, width: 14, height: 14, rx: 2, class: 'f-teal' }, s.root);
    s.text(s.root, 'Friday', { x: lx + 20, y: ly, anchor: 'start', valign: 'middle', cls: 'pa-t', size: 13 });
    s.el('rect', { x: lx + 84, y: ly - 7, width: 14, height: 14, rx: 2, class: 'f-mustard' }, s.root);
    s.text(s.root, 'Saturday', { x: lx + 104, y: ly, anchor: 'start', valign: 'middle', cls: 'pa-t', size: 13 });
    // Axes and gridlines
    const grid = s.g(s.root, 'pa-grid');
    [0, 20, 40, 60, 80].forEach(v => {
      if (v) s.el('line', { x1: px, y1: Y(v), x2: pr, y2: Y(v) }, grid);
      s.text(s.root, String(v), { x: px - 8, y: Y(v), anchor: 'end', valign: 'middle', cls: 'pa-t', size: 13 });
    });
    s.text(s.root, 'Items sold', { x: px, y: py - 22, anchor: 'start', cls: 'pa-t pa-soft', size: 13 });
    s.el('path', { d: `M${px} ${py - 6} V${pb} H${pr}`, class: 'pa-axis' });
    const slot = (pr - px) / DATA.length, bw = wide ? 30 : 14, gap = 2;
    DATA.forEach(([name, fri, sat], i) => {
      const cx = px + slot * (i + .5);
      [[cx - bw - gap, fri, 'f-teal'], [cx + gap, sat, 'f-mustard']].forEach(([x, v, cls]) => {
        s.el('rect', { x, y: Y(v), width: bw, height: pb - Y(v), rx: 2, class: cls }, s.root);
        s.text(s.root, String(v), { x: x + bw / 2, y: Y(v) - 8, cls: 'pa-t pa-strong', size: 13 });
      });
      if (wide) {
        s.text(s.root, name, { x: cx, y: pb + 22, cls: 'pa-t', size: 14 });
      } else {
        const t = s.text(s.root, name, { x: cx + 6, y: pb + 14, anchor: 'end', cls: 'pa-t', size: 13 });
        t.setAttribute('transform', `rotate(-35 ${cx + 6} ${pb + 14})`);
      }
    });
    s.text(s.root, 'Item', { x: (px + pr) / 2, y: wide ? pb + 50 : pb + 74, cls: 'pa-t pa-soft', size: 13 });
  }
});
