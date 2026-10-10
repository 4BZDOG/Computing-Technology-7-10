/* Still diagram (concept diagram): a decomposition tree for the hands-free bin problem.
   Mechatronic systems › Identifying a real-world problem to solve. */
HSCAnim.define('mech-decomp-tree', {
  still: true,
  title: 'Decomposition tree: the hands-free bin problem',
  alt: 'Decomposition tree. The top box says Bin lid touched all lunchtime. Four boxes sit below it, joined to the top box by lines: Notice a hand, Open the lid, Close again when the hand leaves, and Do not close on a hand or bag.',
  layout: { size: [700, 240], minWidth: 700 },
  setup(s) {
    const L = s.g(s.back);
    const top = s.node(s.root, { x: 345, y: 50, w: 300, h: 50, shape: 'card', tone: 'teal', text: 'Bin lid touched all lunchtime', size: 14 });
    const kids = [
      s.node(s.root, { x: 90, y: 180, w: 150, h: 60, shape: 'card', tone: 'teal-t', text: 'Notice a hand', size: 14 }),
      s.node(s.root, { x: 260, y: 180, w: 150, h: 60, shape: 'card', tone: 'teal-t', text: 'Open the lid', size: 14 }),
      s.node(s.root, { x: 430, y: 180, w: 150, h: 60, shape: 'card', tone: 'teal-t', text: 'Close again when\nthe hand leaves', size: 14 }),
      s.node(s.root, { x: 600, y: 180, w: 150, h: 60, shape: 'card', tone: 'teal-t', text: 'Do not close on\na hand or bag', size: 14 })
    ];
    kids.forEach(k => s.link(L, top, k, { from: 'bottom', to: 'top' }));
  }
});
