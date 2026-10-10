/* Still diagram (chart): a line chart of six weeks of juice sales, with week 5 marked as an outlier.
   The dashed trend line is a straight line fitted to the other five weeks. The value axis starts at zero.
   Sample numbers are made up. User Experience › Visualising trends and outliers. */
HSCAnim.define('ux-visualise-trends-line-chart', {
  still: true,
  title: 'Line chart: juice sales for six weeks, with a week 5 outlier',
  alt: 'Line chart of juice sales for six weeks. The horizontal axis is labelled Week and runs from 1 to 6. The vertical axis is labelled Juice sales (number sold) and runs from 0 to 70. The points are 20, 22, 21, 24, 60 and 26. The points rise slowly from 20 to 26, so the line shows a slow upward trend. The week 5 point, at 60, is far above the rest and is labelled Outlier: week 5. A dashed straight trend line runs through the other five points, from about 20 at week 1 to about 26 at week 6, and is labelled Trend line.',
  layout: { size: [640, 340], minWidth: 640 },
  layouts: { tall: { size: [360, 340], minWidth: 360 } },
  setup(s) {
    const compact = !!s.compact;
    const AX = compact ? 64 : 84, AX1 = compact ? 340 : 620;   // the value axis, and the right-hand end of the week axis
    const BASE = 286, TOP = 46, MAXV = 70;
    const X = v => AX + (v - .5) / 6 * (AX1 - AX);           // weeks 1 to 6 sit between the axes
    const Y = v => BASE - v / MAXV * (BASE - TOP);
    const data = [20, 22, 21, 24, 60, 26];

    // Grid, axes and tick labels
    for (let v = 0; v <= MAXV; v += 10) {
      s.el('path', { d: `M${AX} ${Y(v)} H${AX1}`, class: 'pa-grid' }, s.root);
      s.text(s.root, String(v), { x: AX - 8, y: Y(v), anchor: 'end', valign: 'middle', cls: 'pa-t' });
    }
    s.el('path', { d: `M${AX} ${TOP} V${BASE} H${AX1}`, class: 'pa-axis' }, s.root);
    [1, 2, 3, 4, 5, 6].forEach(w => s.text(s.root, String(w), { x: X(w), y: BASE + 20, cls: 'pa-t' }));
    s.text(s.root, 'Week', { x: (AX + AX1) / 2, y: BASE + 42, cls: 'pa-t pa-soft' });
    const yl = s.text(s.root, 'Juice sales (number sold)', { x: 0, y: 0, cls: 'pa-t pa-soft' });
    yl.setAttribute('transform', `translate(${compact ? 18 : 22} ${(TOP + BASE) / 2}) rotate(-90)`);

    // The data line through the six points
    const P = data.map((v, i) => [X(i + 1), Y(v)]);
    s.link(s.root, P[0], P[5], { straight: true, via: P.slice(1, 5), head: false });

    // The trend line: a least-squares straight line through weeks 1 to 4 and 6 (week 5 left out)
    const others = [[1, 20], [2, 22], [3, 21], [4, 24], [6, 26]];
    const n = others.length, mx = others.reduce((a, p) => a + p[0], 0) / n, my = others.reduce((a, p) => a + p[1], 0) / n;
    const slope = others.reduce((a, p) => a + (p[0] - mx) * (p[1] - my), 0) / others.reduce((a, p) => a + (p[0] - mx) ** 2, 0);
    const icept = my - slope * mx;
    s.link(s.root, [X(1), Y(icept + slope)], [X(6), Y(icept + slope * 6)], { straight: true, dashed: true, head: false });
    s.chip(s.root, 'Trend line', X(3.5), Y(icept + slope * 3.5) - 26, { size: 13 });

    // The points, with values under them; week 5 is the outlier
    P.forEach((p, i) => {
      if (i === 4) return;
      s.el('circle', { cx: p[0], cy: p[1], r: 5, class: 'f-teal' }, s.root);
      s.text(s.root, String(data[i]), { x: p[0], y: p[1] + 24, cls: 'pa-t' });
    });
    const o = P[4];
    s.el('circle', { cx: o[0], cy: o[1], r: 7, class: 'f-terra' }, s.root);
    s.text(s.root, '60', { x: o[0] + 14, y: o[1], anchor: 'start', valign: 'middle', cls: 'pa-t pa-strong' });
    s.chip(s.root, 'Outlier: week 5', o[0] - 14 - 60, o[1], { size: 13 });
  }
});
