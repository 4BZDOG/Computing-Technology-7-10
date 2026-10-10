/* Still diagram (wireframe): a canteen order screen with four numbered parts, each with its purpose.
   Adapted from the senior sites' wireframe style (im-fidelity). User experience › Purpose of UIs and the user experience. */
HSCAnim.define('ux-canteen-order-wireframe', {
  still: true,
  title: 'Wireframe: a canteen order screen with four labelled parts',
  alt: 'Wireframe of a school canteen order screen, drawn in plain grey with no real pictures. At the top is a header reading Canteen order. Below it is a menu list with three rows: Chicken wrap, Fruit cup and Veggie roll. Under the list is a quantity box reading Quantity: 1, then an Add button and, at the bottom, an Order button. Four numbered markers point to the parts. Marker 1, the menu list, shows what can be ordered, and a tap picks an item. Marker 2, the quantity box, shows how many to order and can be changed. Marker 3, the Add button, puts the chosen item and quantity in the basket. Marker 4, the Order button, sends the basket as one order and should be easy to find.',
  layouts: { wide: { size: [720, 400], minWidth: 720 }, tall: { size: [264, 712], minWidth: 264 } },
  setup(s) {
    const tall = s.compact;
    const ox = tall ? 8 : 40, fy = 24, fw = tall ? 200 : 250, fh = 352;
    const cx = ox + fw / 2, inner = fw - 32, rowW = inner - 20;

    // The phone-sized frame
    s.el('rect', { x: ox, y: fy, width: fw, height: fh, rx: 22, class: 'f-paper pa-outline-thin' }, s.root);

    // A grey wireframe box, centred on (cx, y)
    const box = (y, h, text, tone, w = inner) => s.node(s.root, { x: cx, y, w, h, shape: 'card', tone, text, size: 13.5 });

    box(58, 28, 'Canteen order', 'sheet');

    // Menu list: a panel with three rows
    s.node(s.root, { x: cx, y: 137, w: inner, h: 130, shape: 'card', tone: 'paper', text: '' });
    s.text(s.root, 'Menu', { x: cx - inner / 2 + 10, y: 88, anchor: 'start', cls: 'pa-t pa-strong', size: 13 });
    box(116, 22, 'Chicken wrap', 'sheet', rowW);
    box(144, 22, 'Fruit cup', 'sheet', rowW);
    box(172, 22, 'Veggie roll', 'sheet', rowW);

    box(226, 28, 'Quantity: 1', 'paper');
    box(268, 30, 'Add', 'sky-t');
    box(320, 36, 'Order', 'teal');

    // Numbered markers on the parts, with a note for each
    const parts = [
      { n: 1, y: 137, title: 'Menu list', wide: 'Shows what can be ordered. A tap picks an item.', two: 'Shows what can be ordered.\nA tap picks an item.' },
      { n: 2, y: 226, title: 'Quantity box', wide: 'Shows how many to order. It can be changed.', two: 'Shows how many to order.\nIt can be changed.' },
      { n: 3, y: 268, title: 'Add button', wide: 'Puts the chosen item and quantity in the basket.', two: 'Puts the chosen item and quantity\nin the basket.' },
      { n: 4, y: 320, title: 'Order button', wide: 'Sends the basket as one order. Keep it easy to find.', two: 'Sends the basket as one order.\nKeep it easy to find.' }
    ];
    const note = (p, x, top, w, h, desc) => {
      s.node(s.root, { x: x + w / 2, y: top + h / 2, w, h, shape: 'card', tone: 'paper', text: '' });
      s.text(s.root, p.n + '  ' + p.title, { x: x + 12, y: top + 17, anchor: 'start', cls: 'pa-t pa-strong', size: 13.5 });
      s.text(s.root, desc, { x: x + 12, y: top + 34, anchor: 'start', cls: 'pa-t', size: 13, lh: 1.25 });
    };
    parts.forEach((p, i) => {
      const mx = ox + fw + 16;
      s.numberDot(s.root, mx, p.y, p.n);
      if (!tall) {
        s.el('path', { d: `M${mx + 10} ${p.y} H334`, class: 'pa-link' }, s.root);
        note(p, 334, p.y - 20, 370, 40, p.wide);
      } else {
        note(p, 8, 404 + i * 72, 248, 60, p.two);
      }
    });
  }
});
