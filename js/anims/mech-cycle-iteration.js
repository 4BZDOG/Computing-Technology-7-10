/* Still diagram (cycle): one iteration of an iterative project, repeated.
   Mechatronic systems › Managing an iterative project. */
HSCAnim.define('mech-cycle-iteration', {
  still: true,
  title: 'Cycle: Plan, Build, Test and Review, repeated as iterations',
  alt: 'A cycle of four boxes joined by clockwise arrows. Starting at the top: Plan, then Build on the right, then Test at the bottom, then Review on the left. An arrow runs from Review back to Plan. The centre of the cycle is labelled Iteration.',
  layout: { size: [660, 300], minWidth: 660 },
  setup(s) {
    const cx = 330, cy = 150, rx = 200, ry = 105;
    const P = a => [cx + rx * Math.cos(a * Math.PI / 180), cy + ry * Math.sin(a * Math.PI / 180)];
    const arc = (a, b) => {
      const p = P(a), q = P(b);
      return `M${p[0].toFixed(1)} ${p[1].toFixed(1)} A${rx} ${ry} 0 0 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}`;
    };
    // The arrows run clockwise between the four boxes, each one starting and ending just outside a box
    s.el('path', { d: arc(300, 340), class: 'pa-link', 'marker-end': 'url(#pa-arrow)' }, s.root);
    s.el('path', { d: arc(20, 66), class: 'pa-link', 'marker-end': 'url(#pa-arrow)' }, s.root);
    s.el('path', { d: arc(114, 160), class: 'pa-link', 'marker-end': 'url(#pa-arrow)' }, s.root);
    s.el('path', { d: arc(200, 244), class: 'pa-link', 'marker-end': 'url(#pa-arrow)' }, s.root);
    s.node(s.root, { x: 330, y: 45, w: 130, h: 46, shape: 'card', tone: 'mustard-t', text: 'Plan', size: 14 });
    s.node(s.root, { x: 530, y: 150, w: 130, h: 46, shape: 'card', tone: 'sky-t', text: 'Build', size: 14 });
    s.node(s.root, { x: 330, y: 255, w: 130, h: 46, shape: 'card', tone: 'sage-t', text: 'Test', size: 14 });
    s.node(s.root, { x: 130, y: 150, w: 130, h: 46, shape: 'card', tone: 'plum-t', text: 'Review', size: 14 });
    s.text(s.root, 'Iteration', { x: 330, y: 150, cls: 'pa-title' });
  }
});
