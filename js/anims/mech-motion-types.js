/* Still diagram (concept diagram): linear, rotational and oscillating motion.
   Mechatronic systems › Motion needed by mechatronic systems. */
HSCAnim.define('mech-motion-types', {
  still: true,
  title: 'Three sketches: linear, rotational and oscillating motion',
  alt: 'Three small sketches side by side. Left, Linear: a block sits on a track, with an arrow above it pointing along the track in a straight line. Middle, Rotational: a lid turns around a hinge, with a curved arrow above the hinge. Right, Oscillating: a pendulum swings from a pivot through an arc, with arrowheads at both ends of the arc to show it swings back and forth.',
  layout: { size: [720, 224], minWidth: 720 },
  setup(s) {
    const L = s.g(s.back);
    // Linear: a block moves along a straight track
    s.el('rect', { x: 30, y: 112, width: 180, height: 8, rx: 3, class: 'f-sheet pa-outline' }, s.root);
    s.node(s.root, { x: 90, y: 94, w: 56, h: 36, shape: 'card', tone: 'sky-t' });
    s.el('path', { d: 'M90 72 H192', class: 'pa-link', 'marker-end': 'url(#pa-arrow)' }, s.root);
    s.text(s.root, 'Linear', { x: 120, y: 184, cls: 'pa-title' });
    s.text(s.root, 'straight line', { x: 120, y: 208, cls: 'pa-name', size: 14 });
    // Rotational: a lid turns around a hinge
    s.el('path', { d: 'M273 90 A100 100 0 0 1 447 90', class: 'pa-link', 'marker-end': 'url(#pa-arrow)' }, s.root);
    s.el('path', { d: 'M360 140 L429 100', class: 'pa-link', style: 'stroke-width: 10px; stroke: var(--pa-muted)' }, L);
    s.node(s.root, { x: 360, y: 140, w: 16, h: 16, shape: 'circle', tone: 'mustard-t' });
    s.text(s.root, 'Rotational', { x: 360, y: 184, cls: 'pa-title' });
    s.text(s.root, 'turns around a hinge', { x: 360, y: 208, cls: 'pa-name', size: 14 });
    // Oscillating: a pendulum swings back and forth through an arc
    s.el('path', { d: 'M669 118 A90 90 0 0 1 531 118', class: 'pa-link', 'marker-start': 'url(#pa-arrow)', 'marker-end': 'url(#pa-arrow)' }, s.root);
    s.el('path', { d: 'M600 60 L600 150', class: 'pa-link', style: 'stroke-width: 4px; stroke: var(--pa-muted)' }, L);
    s.node(s.root, { x: 600, y: 60, w: 14, h: 14, shape: 'circle', tone: 'mustard-t' });
    s.node(s.root, { x: 600, y: 150, w: 20, h: 20, shape: 'circle', tone: 'sky-t' });
    s.text(s.root, 'Oscillating', { x: 600, y: 184, cls: 'pa-title' });
    s.text(s.root, 'swings back and forth', { x: 600, y: 208, cls: 'pa-name', size: 14 });
  }
});
