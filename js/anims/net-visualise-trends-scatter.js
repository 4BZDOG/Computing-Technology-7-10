/* Still diagram (chart): a scatter plot of five made-up players, sessions across and goals up.
   Convention: each point is one player, labelled by name; both axes labelled.
   Modelling networks › Data visuals: trends, patterns and outliers (scatter plot, relationships). */
HSCAnim.define('net-visualise-trends-scatter', {
  still: true,
  title: 'Scatter plot: sessions and goals for five players',
  alt: 'Scatter plot of five made-up netball players. Training sessions attended run across from 0 to 12 and goals scored run up from 0 to 30. Each point is labelled with a name: Eli at 4 sessions and 3 goals, Ben at 6 sessions and 7 goals, Dev at 8 sessions and 12 goals, Ava at 9 sessions and 18 goals, and Chloe at 10 sessions and 25 goals. Players with more sessions tend to have more goals. The chart does not prove that attending more sessions causes more goals.',
  layout: { size: [730, 380], minWidth: 730 },
  setup(s) {
    const PLAYERS = [['Eli', 4, 3], ['Ben', 6, 7], ['Dev', 8, 12], ['Ava', 9, 18], ['Chloe', 10, 25]];
    const p = s.plot(s.root, { x: 90, y: 56, w: 560, h: 250, xr: [0, 12], yr: [0, 30], xTicks: [0, 2, 4, 6, 8, 10, 12], yTicks: [0, 10, 20, 30], xLabel: 'Training sessions attended', yLabel: 'Goals scored', yLabelGap: 46 });
    s.text(s.root, 'Sessions and goals for five made-up players', { x: 90, y: 30, anchor: 'start', cls: 'pa-title', size: 15 });

    const dots = s.g(s.root);
    dots.setAttribute('filter', 'url(#pa-cut)');
    PLAYERS.forEach(([name, x, y]) => {
      s.el('circle', { cx: p.X(x), cy: p.Y(y), r: 7, class: 'f-teal' }, dots);
      s.text(s.root, name, { x: p.X(x) + 12, y: p.Y(y), anchor: 'start', valign: 'middle', cls: 'pa-t', size: 13 });
    });
  }
});
