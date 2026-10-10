/* Still diagram (concept diagram): a manipulator with two joints, two links and an end effector.
   Mechatronic systems › Choosing end effectors and manipulators. */
HSCAnim.define('mech-robot-arm', {
  still: true,
  title: 'Diagram: a robot arm with two joints, two links and a gripper',
  alt: 'A simple robot arm drawn on a base. A dashed box labelled Manipulator (the arm) surrounds the arm. The arm has two joints, one where it meets the base and one at the elbow, both labelled Joint. Two thick links join the joints: the first runs from the base to the elbow, and the second runs from the elbow to the gripper, both labelled Link. At the end is a two-finger gripper, labelled End effector (the gripper).',
  layout: { size: [700, 330], minWidth: 700 },
  setup(s) {
    const L = s.g(s.back);
    s.el('rect', { x: 28, y: 42, width: 644, height: 276, rx: 10, class: 'pa-group' }, L);
    s.text(s.root, 'Manipulator (the arm)', { x: 48, y: 62, anchor: 'start', cls: 'pa-group-t', size: 14 });
    // Links (thick, drawn first so the joints sit on top)
    s.el('path', { d: 'M150 282 L340 118', class: 'pa-link', style: 'stroke-width: 12px; stroke: var(--pa-muted)' }, L);
    s.el('path', { d: 'M340 118 L500 230', class: 'pa-link', style: 'stroke-width: 12px; stroke: var(--pa-muted)' }, L);
    // Base, joints, wrist and fingers
    s.node(s.root, { x: 150, y: 300, w: 130, h: 36, shape: 'card', tone: 'sheet' });
    s.node(s.root, { x: 150, y: 282, w: 26, h: 26, shape: 'circle', tone: 'mustard-t' });
    s.node(s.root, { x: 340, y: 118, w: 26, h: 26, shape: 'circle', tone: 'mustard-t' });
    s.node(s.root, { x: 500, y: 240, w: 64, h: 22, shape: 'card', tone: 'sage-t' });
    s.el('path', { d: 'M484 251 V284', class: 'pa-link', style: 'stroke-width: 9px; stroke: var(--pa-soft)' }, s.root);
    s.el('path', { d: 'M516 251 V284', class: 'pa-link', style: 'stroke-width: 9px; stroke: var(--pa-soft)' }, s.root);
    // Labels
    s.text(s.root, 'Joint', { x: 124, y: 260, anchor: 'end', cls: 'pa-name', size: 14 });
    s.text(s.root, 'Joint', { x: 340, y: 90, cls: 'pa-name', size: 14 });
    s.text(s.root, 'Link', { x: 214, y: 210, anchor: 'end', cls: 'pa-name', size: 14 });
    s.text(s.root, 'Link', { x: 420, y: 142, cls: 'pa-name', size: 14 });
    s.text(s.root, 'End effector\n(the gripper)', { x: 552, y: 266, anchor: 'start', cls: 'pa-name', size: 14 });
  }
});
