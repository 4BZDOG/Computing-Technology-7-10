/* Still diagram (block diagram): the five stages data moves through, shown with one canteen order.
   User experience › How data moves through a UI. */
HSCAnim.define('ux-data-stages-block', {
  still: true,
  title: 'Block diagram: five stages of one canteen order',
  alt: 'Block diagram of five stages in order, joined by arrows that run from left to right (top to bottom in the narrow layout). Input: Mia taps a chicken wrap, then taps Order. Transmission: the order travels over Wi-Fi to the canteen server. Storage: the server saves the order with its time and an order number. Process: the system checks that a wrap is in stock and works out the price. Output: Mia’s screen says Order received, and a ticket with the order number prints in the canteen.',
  layouts: { wide: { size: [740, 236], minWidth: 740 }, tall: { size: [264, 744], minWidth: 264 } },
  setup(s) {
    const tall = s.compact, L = s.g(s.back);
    const stages = [
      ['Input', 'sky-t', 'Mia taps a\nchicken wrap,\nthen taps Order.'],
      ['Transmission', 'plum-t', 'The order travels\nover Wi-Fi to the\ncanteen’s server.'],
      ['Storage', 'mustard-t', 'The server saves\nthe order with\nits time and\nan order number.'],
      ['Process', 'teal-t', 'The system checks\nthe wrap is in\nstock and works\nout the price.'],
      ['Output', 'sage-t', 'Mia’s screen says\n“Order received”;\na ticket prints\nin the canteen.']
    ];
    const w = tall ? 240 : 130, h = tall ? 124 : 150;
    const boxes = stages.map(([name, tone, body], i) => {
      const cx = tall ? 132 : 65 + i * 152;
      const cy = tall ? 70 + i * 150 : 118;
      const b = s.node(s.root, { x: cx, y: cy, w, h, shape: 'card', tone, text: '' });
      s.text(s.root, name, { x: cx, y: cy - h / 2 + 26, cls: 'pa-node-t pa-strong', size: 15 });
      s.text(s.root, body, { x: cx, y: cy - h / 2 + 50, cls: 'pa-t', size: 13, lh: 1.25 });
      return b;
    });
    for (let i = 0; i < 4; i++) {
      if (tall) s.link(L, boxes[i], boxes[i + 1], { from: 'bottom', to: 'top' });
      else s.link(L, boxes[i], boxes[i + 1], { from: 'right', to: 'left' });
    }
  }
});
