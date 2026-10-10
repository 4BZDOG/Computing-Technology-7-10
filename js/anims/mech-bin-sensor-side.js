/* Still diagram (concept diagram): side view of the bin, the sensor on the rim and the proposed position.
   Mechatronic systems › Proposing improvements to systems. */
HSCAnim.define('mech-bin-sensor-side', {
  still: true,
  title: 'Side view of the bin: the sensor on the rim and its proposed position',
  alt: 'Side view of the bin. The bin is an open-topped box. In the first design, a lid sensor sits on the rim, at the top edge, with a solid arrow pointing across the top of the bin. A dashed second sensor, labelled proposed position, sits above the bin opening, with a dashed arrow pointing down into the opening.',
  layout: { size: [640, 270], minWidth: 640 },
  setup(s) {
    const L = s.g(s.back);
    s.el('rect', { x: 200, y: 122, width: 240, height: 130, class: 'f-sheet' }, L);
    s.el('path', { d: 'M200 122 V252 H440 V122', class: 'pa-outline-line' }, L);
    s.text(s.root, 'Bin', { x: 320, y: 192, cls: 'pa-title' });
    // First design: the sensor sits on the rim and points across it
    s.node(s.root, { x: 232, y: 112, w: 52, h: 20, shape: 'card', tone: 'sky-t' });
    s.link(L, [262, 112], [350, 112], { from: 'right', to: 'left', head: true });
    s.text(s.root, 'First design:\nsensor on the rim', { x: 196, y: 98, anchor: 'end', cls: 'pa-name', size: 13.5 });
    // Proposed: a second sensor, dashed, points down into the opening
    s.el('rect', { x: 290, y: 56, width: 60, height: 22, rx: 4, class: 'f-paper pa-outline', 'stroke-dasharray': '4 3' }, s.root);
    s.link(L, [320, 78], [320, 108], { dashed: true, from: 'bottom', to: 'top' });
    s.text(s.root, 'Proposed position', { x: 366, y: 67, anchor: 'start', cls: 'pa-name', size: 13.5 });
  }
});
