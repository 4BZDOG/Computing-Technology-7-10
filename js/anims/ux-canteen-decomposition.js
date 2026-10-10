/* Still diagram (concept): a decomposition tree that breaks the canteen problem into three parts, each with its user.
   User experience › Defining the problem and its users. */
HSCAnim.define('ux-canteen-decomposition', {
  still: true,
  title: 'Decomposition tree: the canteen problem in three parts',
  alt: 'A decomposition tree. At the top is the problem: Students queue for too long at lunch. Three parts branch from it. Ordering: students cannot choose their food before they reach the counter. User: students. Paying: paying at the counter is slow. Users: students and canteen staff. Collecting: students cannot tell when their order is ready. User: students.',
  layouts: { wide: { size: [740, 330], minWidth: 740 }, tall: { size: [264, 630], minWidth: 264 } },
  setup(s) {
    const tall = s.compact, L = s.g(s.back);
    const parts = [
      { name: 'Ordering', tone: 'sky-t', body: 'Students cannot choose\ntheir food before they\nreach the counter.', user: 'User: students' },
      { name: 'Paying', tone: 'mustard-t', body: 'Paying at the counter\nis slow.', user: 'User: students\nand canteen staff' },
      { name: 'Collecting', tone: 'sage-t', body: 'Students cannot tell\nwhen their order is\nready.', user: 'User: students' }
    ];
    const ch = 150;

    const part = (p, cx, cy, cw) => {
      s.node(s.root, { x: cx, y: cy, w: cw, h: ch, shape: 'card', tone: p.tone, text: '' });
      s.text(s.root, p.name, { x: cx, y: cy - ch / 2 + 26, cls: 'pa-node-t pa-strong', size: 15 });
      s.text(s.root, p.body, { x: cx, y: cy - ch / 2 + 50, cls: 'pa-t', size: 13, lh: 1.25 });
      s.chip(s.root, p.user, cx, cy + ch / 2 - 28, { size: 13 });
    };

    if (!tall) {
      // The problem at the top
      s.node(s.root, { x: 370, y: 46, w: 340, h: 52, shape: 'card', tone: 'teal-t', text: 'Students queue for too long at lunch', size: 15, cls: 'pa-strong' });
      // Branches: down from the problem, across a bus, then down into each part
      s.el('path', { d: 'M370 72 V112 M130 112 H610 M130 112 V155 M370 112 V155 M610 112 V155', class: 'pa-link' }, L);
      parts.forEach((p, i) => part(p, 130 + i * 240, 230, 200));
    } else {
      s.node(s.root, { x: 132, y: 40, w: 240, h: 56, shape: 'card', tone: 'teal-t', text: 'Students queue for\ntoo long at lunch', size: 14, cls: 'pa-strong' });
      // A spine down the left, with a short branch into each part
      const ys = [170, 340, 510];
      s.el('path', { d: `M132 68 V88 H24 V${ys[2]} M24 ${ys[0]} H40 M24 ${ys[1]} H40 M24 ${ys[2]} H40`, class: 'pa-link' }, L);
      parts.forEach((p, i) => part(p, 150, ys[i], 220));
    }
  }
});
