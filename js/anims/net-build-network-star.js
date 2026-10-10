/* Still diagram (network map): a small star network in a study room.
   Convention: every device is labelled; solid lines are cables, dashed lines are Wi-Fi.
   Modelling networks › Networks between multiple devices (nodes, links, star network). */
HSCAnim.define('net-build-network-star', {
  still: true,
  title: 'Network map: a star network in a study room',
  alt: 'Network map of a study-room star network. A Router sits in the centre and is labelled as the central node. A Laptop and a Printer are joined to the router by solid cable lines, each labelled Cable. A Tablet is joined to the router by a dashed line labelled Wi-Fi. Every device has one link, to the router, so the network is a star.',
  layout: { size: [720, 380], minWidth: 720 },
  setup(s) {
    const L = s.g(s.back);
    const D = (type, label, x, y) => s.device(s.root, { type, label, x, y });
    const rt = D('router', 'Router\n(central node)', 360, 190);
    const lap = D('laptop', 'Laptop', 130, 110);
    const pr = D('printer', 'Printer', 130, 290);
    const tb = D('tablet', 'Tablet', 590, 190);

    s.link(L, lap, rt, { straight: true, label: 'Cable', labelSize: 13 });
    s.link(L, pr, rt, { straight: true, label: 'Cable', labelSize: 13 });
    s.link(L, rt, tb, { straight: true, dashed: true, label: 'Wi-Fi', labelSize: 13 });
    s.text(s.root, 'Star network: every device links to the central router', { x: 360, y: 350, cls: 'pa-t pa-soft', size: 13 });
  }
});
