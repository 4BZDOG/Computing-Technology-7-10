/* Chart: a bar chart of the made-up Year 8 quiz scores (14, 9, 17, 12, 9).
   Analysing data › Data and information. */
HSCAnim.define('data-score-bars', {
  still: true,
  title: 'Bar chart: made-up Year 8 quiz scores',
  alt: 'Bar chart of five made-up Year 8 quiz scores. The horizontal axis shows the score: 9, 12, 14 and 17. The vertical axis shows the number of students, from 0 to 2, and starts at zero. The bar for 9 is 2 students high and is highlighted, because two students scored 9, the most common score. The bars for 12, 14 and 17 are each 1 student high.',
  layouts: {
    wide: { size: [440, 330] },
    tall: { size: [260, 340] }
  },
  setup(s) {
    const wide = !s.compact;
    const W = wide ? 440 : 260, H = wide ? 330 : 340;
    const px = wide ? 72 : 56, pr = W - (wide ? 18 : 14), py = 66, pb = H - 84;
    const MAX = 2.5;
    const Y = v => pb - v / MAX * (pb - py);
    s.text(s.root, 'Made-up Year 8 quiz scores', { x: W / 2, y: 26, cls: 'pa-title', size: 15 });
    s.text(s.root, 'Number of students', { x: px, y: py - 22, anchor: 'start', cls: 'pa-t pa-soft', size: 13 });
    const grid = s.g(s.root, 'pa-grid');
    [0, 1, 2].forEach(v => {
      if (v) s.el('line', { x1: px, y1: Y(v), x2: pr, y2: Y(v) }, grid);
      s.text(s.root, String(v), { x: px - 10, y: Y(v), anchor: 'end', valign: 'middle', cls: 'pa-t', size: 13 });
    });
    s.el('path', { d: `M${px} ${py - 6} V${pb} H${pr}`, class: 'pa-axis' });
    const DATA = [[9, 2], [12, 1], [14, 1], [17, 1]];
    const slot = (pr - px) / DATA.length, bw = wide ? 58 : 36;
    DATA.forEach(([score, n], i) => {
      const cx = px + slot * (i + .5);
      const bar = s.g(s.root);
      bar.setAttribute('filter', 'url(#pa-cut)');
      s.el('rect', { x: cx - bw / 2, y: Y(n), width: bw, height: pb - Y(n), rx: 2, class: score === 9 ? 'f-mustard' : 'f-teal' }, bar);
      s.text(s.root, String(n), { x: cx, y: Y(n) - 9, cls: 'pa-t pa-strong', size: 14 });
      s.text(s.root, String(score), { x: cx, y: pb + 22, cls: 'pa-t', size: 14 });
    });
    s.text(s.root, 'Score', { x: (px + pr) / 2, y: pb + 52, cls: 'pa-t pa-soft', size: 13 });
  }
});
