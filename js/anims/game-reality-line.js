/* Still diagram (concept diagram): the line from the real world to the virtual world.
   Creating games and simulations › AR, MR and VR immersive experiences. */
HSCAnim.define('game-reality-line', {
  still: true,
  title: 'Concept diagram: from the real world to the virtual world',
  alt: 'Concept diagram. A line runs from Real world on the left to Virtual world on the right, with an arrow at the Virtual world end. In the middle section, labelled Middle: real and virtual mixed, are AR (augmented reality), which adds computer-made images to the real world, and MR (mixed reality), which mixes real and virtual objects that respond to real surfaces. VR (virtual reality) sits at the right end and places you inside a computer-made world, usually seen through a headset.',
  layout: { size: [730, 245], minWidth: 730 },
  setup(s) {
    const L = s.g(s.back);
    s.el('rect', { x: 140, y: 60, width: 300, height: 92, rx: 10, class: 'pa-group' }, L);
    s.link(L, [125, 110], [590, 110]);
    s.text(s.root, 'Middle: real and virtual mixed', { x: 152, y: 80, anchor: 'start', cls: 'pa-group-t' });
    s.node(s.root, { x: 70, y: 110, w: 110, h: 48, shape: 'card', tone: 'sheet', text: 'Real world', cls: 'pa-strong' });
    s.node(s.root, { x: 220, y: 110, w: 120, h: 48, shape: 'card', tone: 'teal-t', text: 'AR\n(augmented)', cls: 'pa-strong' });
    s.node(s.root, { x: 360, y: 110, w: 120, h: 48, shape: 'card', tone: 'teal-t', text: 'MR\n(mixed)', cls: 'pa-strong' });
    s.node(s.root, { x: 510, y: 110, w: 110, h: 48, shape: 'card', tone: 'plum-t', text: 'VR\n(virtual)', cls: 'pa-strong' });
    s.node(s.root, { x: 650, y: 110, w: 120, h: 48, shape: 'card', tone: 'sheet', text: 'Virtual world', cls: 'pa-strong' });
    s.text(s.root, 'adds computer-\nmade images to\nthe real world', { x: 220, y: 182, size: 13, lh: 1.25 });
    s.text(s.root, 'mixes real and\nvirtual objects,\nwhich respond to\nreal surfaces', { x: 360, y: 182, size: 13, lh: 1.25 });
    s.text(s.root, 'puts you inside a\ncomputer-made\nworld, usually\nthrough a headset', { x: 510, y: 182, size: 13, lh: 1.25 });
  }
});
