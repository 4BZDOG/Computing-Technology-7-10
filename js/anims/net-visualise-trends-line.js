/* Still diagram (chart): a line chart of the made-up netball attendance table, weeks 1 to 6.
   Convention: both axes labelled with units; the vertical axis starts at zero.
   Modelling networks › Data visuals: trends, patterns and outliers (line chart, outlier). */
HSCAnim.define('net-visualise-trends-line', {
  still: true,
  title: 'Line chart: players at netball training, weeks 1 to 6',
  alt: 'Line chart of made-up netball training attendance over six weeks. The vertical axis shows players at training from 0 to 12, and the horizontal axis shows weeks 1 to 6. The points are 9, 10, 8, 11, 3 and 10 players. A shaded band marks the usual range of 8 to 11 players. Apart from week 5, the line stays inside that band. The week 5 point, with 3 players, is marked in red as an outlier and sits far below the rest.',
  layout: { size: [730, 380], minWidth: 730 },
  setup(s) {
    const WEEKS = [9, 10, 8, 11, 3, 10];
    const p = s.plot(s.root, { x: 90, y: 56, w: 520, h: 250, xr: [0.5, 6.5], yr: [0, 12], xTicks: [1, 2, 3, 4, 5, 6], yTicks: [0, 3, 6, 9, 12], xLabel: 'Week', yLabel: 'Players at training', yLabelGap: 46 });
    s.text(s.root, 'Players at training, weeks 1 to 6 (made-up data)', { x: 90, y: 30, anchor: 'start', cls: 'pa-title', size: 15 });

    s.el('rect', { x: p.X(0.5), y: p.Y(11), width: p.X(6.5) - p.X(0.5), height: p.Y(8) - p.Y(11), class: 'f-sage-t' }, s.root);
    s.text(s.root, 'usual range\n8 to 11', { x: p.X(6.5) + 10, y: (p.Y(11) + p.Y(8)) / 2, anchor: 'start', valign: 'middle', cls: 'pa-t', size: 13 });

    const d = WEEKS.map((v, i) => `${i ? 'L' : 'M'}${p.X(i + 1)} ${p.Y(v)}`).join(' ');
    s.el('path', { d, class: 'pa-loss' }, s.root);

    WEEKS.forEach((v, i) => {
      const out = i === 4;
      s.el('circle', { cx: p.X(i + 1), cy: p.Y(v), r: out ? 8 : 6.5, class: out ? 'f-terra' : 'f-plum' }, s.root);
      if (out) s.text(s.root, '3 players: outlier', { x: p.X(i + 1) + 14, y: p.Y(v) + 5, anchor: 'start', cls: 'pa-t is-bad pa-strong', size: 13 });
      else s.text(s.root, String(v), { x: p.X(i + 1), y: p.Y(v) - 14, cls: 'pa-t pa-strong', size: 13 });
    });
  }
});
