/* Still diagram (cycle): one loop of app development, repeated for each new version.
   Developing Apps and Web Software › Iterative Development Records. */
HSCAnim.define('web-iterative-dev-records-cycle', {
  still: true,
  title: 'Cycle: one loop of app development',
  alt: 'Cycle of four boxes, numbered 1 to 4, with arrows running clockwise: Design, then Build, then Test, then Evaluate. A return arrow runs from Evaluate back to Design and is labelled change the design. The centre reads: each loop makes a new version.',
  layout: { size: [600, 320], minWidth: 600 },
  setup(s) {
    const L = s.g(s.back);
    const box = (x, y, text) => s.node(s.root, { x, y, w: 160, h: 60, shape: 'card', tone: 'teal-t', text, size: 15 });
    const design = box(260, 110, 'Design');
    const build = box(480, 110, 'Build');
    const test = box(480, 260, 'Test');
    const evaluate = box(260, 260, 'Evaluate');
    s.link(L, design, build, { from: 'right', to: 'left' });
    s.link(L, build, test, { from: 'bottom', to: 'top' });
    s.link(L, test, evaluate, { from: 'left', to: 'right' });
    s.link(L, evaluate, design, { from: 'left', to: 'left', via: [[140, 260], [140, 110]], label: 'change\nthe design', labelSize: 13, labelAt: [80, 185] });
    s.text(s.root, 'each loop makes\na new version', { x: 370, y: 178, cls: 'pa-muted', size: 13, lh: 1.3 });
    [design, build, test, evaluate].forEach((n, i) => {
      const badge = s.g(s.root, null, { x: n.box.x - 80, y: n.box.y - 30 });
      s.el('circle', { r: 11, class: 'f-terra' }, badge);
      s.text(badge, String(i + 1), { y: 0, valign: 'middle', cls: 'pa-num-t', size: 13 });
    });
  }
});
