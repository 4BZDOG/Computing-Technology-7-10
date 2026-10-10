/* Still diagram (concept): three panels, AR, MR and VR, each with one person and what they can see.
   User experience › Immersive experiences: AR, MR and VR. */
HSCAnim.define('ux-ar-mr-vr-panels', {
  still: true,
  title: 'Concept diagram: AR, MR and VR, what each person can see',
  alt: 'Three panels, each with one person. In each panel the real world is drawn in grey and the computer-made content is blue. AR, augmented reality: a person stands in a real street, with a Turn left label and a dashed arrow added by a computer. Under it: the real street stays in view, and directions appear on top of it, seen through a phone camera. MR, mixed reality: a person stands beside a real grey table, and a dashed blue cube sits on the table. Under it: a virtual object sits on a real table and reacts to it, so it seems to belong in the room. VR, virtual reality: a person wears a headset that covers the eyes, in a blue sky and green ground scene with mountains. Under it: a headset blocks out the room, and the person moves through a simulated world.',
  layouts: { wide: { size: [740, 320], minWidth: 740 }, tall: { size: [264, 940], minWidth: 264 } },
  setup(s) {
    const tall = s.compact;
    const pw = tall ? 252 : 236, ph = tall ? 290 : 300;
    const gap = 12;
    const panels = [
      { tag: 'AR', name: 'Augmented reality', desc: ['The real street stays in view.', 'Directions appear on top of it,', 'seen through a phone camera.'] },
      { tag: 'MR', name: 'Mixed reality', desc: ['A virtual object sits on a', 'real table and reacts to it.', 'It seems to belong in the room.'] },
      { tag: 'VR', name: 'Virtual reality', desc: ['A headset blocks out the room.', 'The person looks around and', 'moves through a simulated world.'] }
    ];

    // Each panel: top left (px, py)
    panels.forEach((p, i) => {
      const px = tall ? 6 : 4 + i * (pw + gap), py = tall ? 12 + i * (ph + 14) : 10;
      s.el('rect', { x: px, y: py, width: pw, height: ph, rx: 16, class: 'f-paper pa-outline-thin' }, s.root);
      s.text(s.root, p.tag, { x: px + 18, y: py + 36, anchor: 'start', cls: 'pa-group-t', size: 22 });
      s.text(s.root, p.name, { x: px + 18, y: py + 56, anchor: 'start', cls: 'pa-t pa-soft', size: 13 });

      // The scene: 216 x 140, centred in the panel
      const sx = px + (pw - 216) / 2, sy = py + 70;
      if (i === 0) {
        // AR: a real street (grey), with computer-made content (blue) on top
        s.el('rect', { x: sx, y: sy, width: 216, height: 140, rx: 10, class: 'f-sheet pa-outline-thin' }, s.root);
        s.el('rect', { x: sx, y: sy + 110, width: 216, height: 30, rx: 0, class: 'f-kraft pa-outline-thin' }, s.root);
        s.folk(s.root, { at: { x: sx + 62, y: sy + 132 }, tone: 'teal' });
        s.node(s.root, { x: sx + 150, y: sy + 26, w: 96, h: 28, shape: 'card', tone: 'sky-t', text: 'Turn left', size: 13 });
        s.link(s.root, [sx + 84, sy + 84], [sx + 110, sy + 40], { dashed: true, via: [[sx + 96, sy + 60]] });
      } else if (i === 1) {
        // MR: a real table (grey) with a virtual cube (blue, dashed) on it
        s.el('rect', { x: sx, y: sy, width: 216, height: 140, rx: 10, class: 'f-paper pa-outline-thin' }, s.root);
        s.el('rect', { x: sx + 74, y: sy + 92, width: 136, height: 12, rx: 3, class: 'f-sheet pa-outline-thin' }, s.root);
        s.el('rect', { x: sx + 82, y: sy + 104, width: 8, height: 26, class: 'f-sheet pa-outline-thin' }, s.root);
        s.el('rect', { x: sx + 194, y: sy + 104, width: 8, height: 26, class: 'f-sheet pa-outline-thin' }, s.root);
        const dash = 'stroke-dasharray: 4 3; stroke-width: 1.4; stroke: var(--pa-soft);';
        s.el('path', { d: `M${sx + 116} ${sy + 60} L${sx + 128} ${sy + 50} L${sx + 164} ${sy + 50} L${sx + 152} ${sy + 60} Z`, class: 'f-sky-t', style: dash }, s.root);
        s.el('path', { d: `M${sx + 152} ${sy + 60} L${sx + 164} ${sy + 50} L${sx + 164} ${sy + 80} L${sx + 152} ${sy + 92} Z`, class: 'f-sky-t', style: dash }, s.root);
        s.el('rect', { x: sx + 116, y: sy + 60, width: 36, height: 32, class: 'f-sky-t', style: dash }, s.root);
        s.folk(s.root, { at: { x: sx + 40, y: sy + 134 }, tone: 'teal' });
      } else {
        // VR: a whole computer-made world (blue sky, green ground, mountains) and a headset
        s.el('rect', { x: sx, y: sy, width: 216, height: 140, rx: 10, class: 'f-sky-t pa-outline-thin' }, s.root);
        s.el('path', { d: `M${sx} ${sy + 96} H${sx + 216} V${sy + 130} Q${sx + 216} ${sy + 140} ${sx + 206} ${sy + 140} H${sx + 10} Q${sx} ${sy + 140} ${sx} ${sy + 130} Z`, class: 'f-sage-t' }, s.root);
        s.el('path', { d: `M${sx} ${sy + 96} L${sx + 46} ${sy + 52} L${sx + 80} ${sy + 96} Z`, class: 'f-plum-t' }, s.root);
        s.el('path', { d: `M${sx + 70} ${sy + 96} L${sx + 128} ${sy + 40} L${sx + 176} ${sy + 96} Z`, class: 'f-plum-t' }, s.root);
        s.el('circle', { cx: sx + 184, cy: sy + 24, r: 9, class: 'f-mustard' }, s.root);
        const f = s.folk(s.root, { at: { x: sx + 108, y: sy + 134 }, tone: 'teal' });
        s.el('rect', { x: -18, y: -44, width: 36, height: 14, rx: 6, class: 'f-ink-fixed' }, f.body);
      }

      // What the person can see
      p.desc.forEach((line, j) => s.text(s.root, line, { x: px + 18, y: py + 232 + j * 17, anchor: 'start', cls: 'pa-t', size: 13 }));
    });
  }
});
