/* Still diagram (network map): a home network behind a firewall drawn as a gate.
   Convention: every device is labelled; a tick marks traffic that is allowed through; a cross marks traffic that is blocked.
   Connecting people and systems › Changing expectations of security and privacy (firewall settings). */
HSCAnim.define('net-firewall-gate', {
  still: true,
  title: 'Network map: a firewall as a gate between the internet and a home network',
  alt: 'Network map of a home with a firewall drawn as a gate between the internet and the home network. The internet is on the left. The firewall is a wall with a gap in it. A green arrow marked with a tick, Allowed: a page you asked for, passes through the gap to a laptop inside the home network. A red arrow marked with a cross, Blocked: an unasked-for request, starts at the internet, goes down and along, and stops at the solid part of the wall. Inside the home network are the laptop and a phone.',
  layout: { size: [640, 300], minWidth: 640 },
  setup(s) {
    const back = s.g(s.back), L = s.g(s.back);
    s.el('rect', { x: 350, y: 40, width: 280, height: 240, rx: 14, class: 'pa-group' }, back);
    s.text(s.root, 'Home network', { x: 366, y: 62, anchor: 'start', cls: 'pa-group-t', size: 14 });

    // The firewall: a wall with a gap (the gate) between y 120 and y 190
    s.node(s.root, { x: 304, y: 80, w: 18, h: 80, shape: 'process', tone: 'mustard' });
    s.node(s.root, { x: 304, y: 235, w: 18, h: 90, shape: 'process', tone: 'mustard' });
    s.text(s.root, 'Firewall', { x: 304, y: 24, cls: 'pa-node-t pa-strong', size: 14 });

    // The internet and the devices inside
    s.device(s.root, { type: 'internet', x: 70, y: 150 });
    s.text(s.root, 'Internet', { x: 70, y: 108, cls: 'pa-t', size: 13 });
    s.device(s.root, { type: 'laptop', x: 470, y: 160 });
    s.text(s.root, 'Laptop', { x: 470, y: 196, cls: 'pa-t', size: 13 });
    s.device(s.root, { type: 'phone', x: 580, y: 160 });
    s.text(s.root, 'Phone', { x: 580, y: 196, cls: 'pa-t', size: 13 });

    // Allowed traffic goes through the gate; blocked traffic stops at the wall
    s.link(L, [96, 150], [444, 150], { straight: true, cls: 'is-good' });
    s.mark(s.root, true, { at: { x: 220, y: 150 }, r: 12 });
    s.chip(s.root, 'Allowed:\na page you asked for', 190, 104, { size: 13 });
    s.link(L, [70, 172], [290, 236], { via: [[70, 236]], cls: 'is-bad' });
    s.mark(s.root, false, { at: { x: 200, y: 236 }, r: 12 });
    s.chip(s.root, 'Blocked:\nan unasked-for request', 190, 274, { size: 13 });
  }
});
