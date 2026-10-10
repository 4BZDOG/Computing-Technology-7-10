/* Still diagram (flowchart): the canteen order calculator, in the same order as the Python code on the example project page.
   Rules: every item on the menu and every quantity a whole number 0 to 10; at least one quantity above 0; $1.00 off only when the subtotal is over $10.00.
   Example Project › The flowchart. */
HSCAnim.define('ex-order-flowchart', {
  still: true,
  title: 'Flowchart: the canteen order calculator',
  alt: 'Flowchart of the canteen order calculator. START, then INPUT quantities. Decision: valid items and quantities? If No, show a message about what to fix, then go back to INPUT quantities. If Yes, decision: any quantity above 0? If No, show the message Choose at least one item, then go back to INPUT quantities. If Yes, process: work out each line total and the subtotal. Decision: subtotal over $10.00? If Yes, take off $1.00. If No, keep the subtotal. Both paths lead to OUTPUT total, then END.',
  layout: { size: [640, 810], minWidth: 640 },
  setup(s) {
    const L = s.g(s.back);
    const N = o => s.node(s.root, o);
    const start = N({ x: 250, y: 34, w: 150, h: 40, shape: 'terminator', text: 'START' });
    const inp = N({ x: 250, y: 104, w: 200, h: 40, shape: 'io', text: 'INPUT quantities' });
    const d1 = N({ x: 250, y: 196, w: 230, h: 100, shape: 'decision', text: 'Valid items and\nquantities?' });
    const m1 = N({ x: 480, y: 196, w: 170, h: 48, shape: 'io', text: 'Show a message:\nwhat to fix' });
    const d2 = N({ x: 250, y: 326, w: 200, h: 92, shape: 'decision', text: 'Any quantity\nabove 0?' });
    const m2 = N({ x: 490, y: 326, w: 190, h: 48, shape: 'io', text: 'Show “Choose at\nleast one item.”' });
    const p1 = N({ x: 250, y: 424, w: 230, h: 52, shape: 'process', text: 'Work out each line\ntotal and the subtotal' });
    const d3 = N({ x: 250, y: 524, w: 220, h: 96, shape: 'decision', text: 'Subtotal over\n$10.00?' });
    const off = N({ x: 490, y: 524, w: 160, h: 44, shape: 'process', text: 'Take off $1.00' });
    const keep = N({ x: 250, y: 626, w: 180, h: 40, shape: 'process', text: 'Keep the subtotal' });
    const out = N({ x: 250, y: 706, w: 200, h: 40, shape: 'io', text: 'OUTPUT total' });
    const end = N({ x: 250, y: 770, w: 150, h: 40, shape: 'terminator', text: 'END' });

    s.link(L, start, inp);
    s.link(L, inp, d1);
    s.link(L, d1, d2, { label: 'Yes', labelAt: [268, 263], labelSize: 13 });
    s.link(L, d1, m1, { from: 'right', to: 'left', label: 'No', labelAt: [372, 180], labelSize: 13 });
    s.link(L, m1, inp, { from: 'right', to: 'right', via: [[600, 196], [600, 104]] });
    s.link(L, d2, p1, { label: 'Yes', labelAt: [268, 385], labelSize: 13 });
    s.link(L, d2, m2, { from: 'right', to: 'left', label: 'No', labelAt: [372, 318], labelSize: 13 });
    s.link(L, m2, inp, { from: 'right', to: 'right', via: [[600, 326], [600, 104]] });
    s.link(L, p1, d3);
    s.link(L, d3, off, { from: 'right', to: 'left', label: 'Yes', labelAt: [385, 514], labelSize: 13 });
    s.link(L, off, out, { from: 'bottom', to: 'right' });
    s.link(L, d3, keep, { label: 'No', labelAt: [270, 589], labelSize: 13 });
    s.link(L, keep, out);
    s.link(L, out, end);
  }
});
