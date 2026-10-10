/* Still diagram (network map): one home network with wired, wireless and mobile links.
   Convention: every device is labelled; a solid line is a cable, a dotted line is a radio link,
   and the zig-zag line is the mobile network.
   Connecting people and systems › Network hardware: wired, wireless and mobile. */
HSCAnim.define('net-home-network-hardware', {
  still: true,
  title: 'Network map: a home network with wired, wireless and mobile links',
  alt: 'Network map of a home. An Internet line connects to a Modem, and the Modem connects by a cable to a Router. Inside the home, the Router connects by a cable to a Desktop computer above it and by a cable to a Switch below it. The Router also connects by radio waves to a Laptop and to a Tablet. Outside the home, a Phone connects to a Mobile tower over the mobile network.',
  layout: { size: [700, 470], minWidth: 700 },
  setup(s) {
    const back = s.g(s.back), L = s.g(s.back);
    s.el('rect', { x: 130, y: 36, width: 520, height: 336, rx: 14, class: 'pa-group' }, back);
    s.text(s.root, 'Your home', { x: 146, y: 58, anchor: 'start', cls: 'pa-group-t', size: 14 });

    // Cables (solid) and radio links (dotted)
    s.link(L, [104, 200], [150, 200], { straight: true, head: false });
    s.link(L, [251, 200], [302, 200], { straight: true, head: false });
    s.link(L, [330, 89], [330, 180], { straight: true, head: false });
    s.link(L, [330, 216], [330, 310], { straight: true, head: false });
    s.link(L, [350, 194], [506, 140], { straight: true, head: false, cls: 'is-net' });
    s.link(L, [350, 210], [506, 282], { straight: true, head: false, cls: 'is-net' });
    s.telecomLink(L, [448, 420], [584, 420], { label: 'mobile signal', labelSize: 13 });
    s.chip(s.root, 'cable', 330, 130, { size: 13 });
    s.chip(s.root, 'cable', 330, 262, { size: 13 });
    s.chip(s.root, 'radio waves', 428, 167, { size: 13 });
    s.chip(s.root, 'radio waves', 428, 246, { size: 13 });

    // Devices and their labels
    s.device(s.root, { type: 'internet', x: 80, y: 200 });
    s.text(s.root, 'Internet\nline', { x: 80, y: 246, cls: 'pa-t', size: 13, valign: 'middle' });
    s.node(s.root, { x: 200, y: 200, w: 96, h: 40, shape: 'process', text: 'Modem', tone: 'paper' });
    s.device(s.root, { type: 'router', x: 330, y: 200 });
    s.text(s.root, 'Router', { x: 300, y: 232, anchor: 'end', cls: 'pa-t', size: 13 });
    s.device(s.root, { type: 'computer', x: 330, y: 70 });
    s.text(s.root, 'Desktop\ncomputer', { x: 296, y: 70, anchor: 'end', cls: 'pa-t', size: 13, valign: 'middle' });
    s.device(s.root, { type: 'switch', x: 330, y: 320 });
    s.text(s.root, 'Switch', { x: 296, y: 320, anchor: 'end', cls: 'pa-t', size: 13, valign: 'middle' });
    s.device(s.root, { type: 'laptop', x: 530, y: 130 });
    s.text(s.root, 'Laptop', { x: 530, y: 166, cls: 'pa-t', size: 13 });
    s.device(s.root, { type: 'tablet', x: 530, y: 290 });
    s.text(s.root, 'Tablet', { x: 530, y: 326, cls: 'pa-t', size: 13 });

    // Outside the home: a phone and a mobile tower
    s.device(s.root, { type: 'phone', x: 430, y: 420 });
    s.text(s.root, 'Phone', { x: 430, y: 456, cls: 'pa-t', size: 13 });
    s.el('path', { d: 'M600 380 L588 440 M600 380 L612 440 M592 402 L608 402 M589 420 L611 420 M600 380 V372', class: 'pa-dev is-line' }, s.root);
    s.el('circle', { cx: 600, cy: 369, r: 3, class: 'f-ink' }, s.root);
    s.text(s.root, 'Mobile tower', { x: 600, y: 458, cls: 'pa-t', size: 13 });
  }
});
