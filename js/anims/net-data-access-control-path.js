/* Still diagram (network map): the path a student's marks take from a laptop to a school server.
   Convention: every device is labelled; a padlock on a link means the connection is encrypted.
   Modelling networks › Access control and data movement (firewalls, permissions, encryption). */
HSCAnim.define('net-data-access-control-path', {
  still: true,
  title: 'Network map: a student’s marks on the way to the school server',
  alt: 'Network map of a data path. A Student laptop connects to a Firewall at the network edge. The link between them is encrypted, shown by a padlock and labelled Encrypted link. The firewall blocks unexpected connections and passes only allowed traffic to the School server (marks portal). At the server, a permission check allows a student to view their own marks and blocks them from changing marks, which only the class teacher can do.',
  layout: { size: [730, 370], minWidth: 730 },
  setup(s) {
    const L = s.g(s.back);
    const laptop = s.device(s.root, { type: 'laptop', label: 'Student\nlaptop', x: 80, y: 150 });
    const fw = s.node(s.root, { x: 265, y: 150, w: 150, h: 100, shape: 'card', tone: 'terra-t', size: 14, text: 'Firewall\n(network edge)\nblocks unexpected\nconnections' });
    const server = s.device(s.root, { type: 'server', label: 'School server\n(marks portal)', x: 600, y: 150 });

    s.link(L, laptop, fw, { from: 'right', to: 'left' });
    s.padlock(s.root, { at: { x: 150, y: 150, s: 1.25 }, tone: 'mustard' });
    s.chip(s.root, 'Encrypted\nlink', 150, 104, { size: 13 });

    s.link(L, fw, server, { from: 'right', to: 'left', label: 'Only allowed\ntraffic gets through', labelSize: 13, labelAt: [455, 150] });

    s.node(s.root, { x: 600, y: 300, w: 240, h: 118, shape: 'card', tone: 'paper' });
    s.text(s.root, 'Permission check at the server', { x: 600, y: 266, cls: 'pa-node-t pa-strong', size: 14 });
    s.text(s.root, 'Allowed: view own marks', { x: 600, y: 296, cls: 'pa-node-t is-good', size: 14 });
    s.text(s.root, 'Blocked: change marks', { x: 600, y: 318, cls: 'pa-node-t is-bad', size: 14 });
    s.text(s.root, '(only the class teacher can)', { x: 600, y: 340, cls: 'pa-t', size: 13 });
  }
});
