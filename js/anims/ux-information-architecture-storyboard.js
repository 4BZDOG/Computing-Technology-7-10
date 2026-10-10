/* Still diagram (storyboard): six numbered frames of a bottle being recycled.
   Frame 3 is the drop frame added after testing the flow; it sits between frames 2 and 4.
   User Experience › Information architecture in practice (storyboards). */
HSCAnim.define('ux-information-architecture-storyboard', {
  still: true,
  title: 'Storyboard: a bottle being recycled, with the added drop frame',
  alt: 'Storyboard strip of six numbered frames showing a bottle being recycled. Frame 1: the student picks up an empty bottle. Frame 2: the student holds the bottle above the bin. Frame 3, shown with a dashed border and marked as added: the bottle drops into the bin. Frame 4: the bottle is inside the bin, with its top showing above the lid. Frame 5: the lid closes. Frame 6: done, the bottle is recycled, with a tick.',
  layout: { size: [720, 160], minWidth: 720 },
  layouts: { tall: { size: [360, 330], minWidth: 360 } },
  setup(s) {
    const FW = 112, FH = 110;
    const frames = [
      { caption: 'Picks up an\nempty bottle', draw: f1 },
      { caption: 'Holds the bottle\nabove the bin', draw: f2 },
      { caption: 'Added: the\nbottle drops in', draw: f3, added: true },
      { caption: 'The bottle is\ninside the bin', draw: f4 },
      { caption: 'The lid\ncloses', draw: f5 },
      { caption: 'Done: the bottle\nis recycled', draw: f6 }
    ];

    // Shared parts: the bin (a lid and a tapering body) and the bottle
    function bin(g, lidY) {
      s.el('rect', { x: 28, y: lidY, width: 64, height: 7, rx: 2, class: 'f-teal pa-outline-thin' }, g);
      s.el('path', { d: `M34 ${lidY + 7} H86 L80 104 H40 Z`, class: 'f-sheet pa-outline' }, g);
    }
    function bottle(g, cx, top) {
      s.el('rect', { x: cx - 9, y: top, width: 18, height: 44, rx: 7, class: 'f-sky pa-outline-thin' }, g);
    }
    function desk(g) {
      s.el('path', { d: 'M10 90 H110', class: 'pa-outline-line' }, g);
    }
    function f1(g) {
      desk(g);
      bottle(g, 40, 46);
    }
    function f2(g) {
      bottle(g, 60, 14);
      s.arrow(g, 'M60 62 V68');
      bin(g, 74);
    }
    function f3(g) {
      // the bottle is tilted and falling, with two motion strokes
      const b = s.g(g, null, { x: 60, y: 34 });
      s.set(b, { r: 35 });
      bottle(b, 0, -22);
      s.el('path', { d: 'M34 16 L28 10 M86 16 L92 10', class: 'pa-outline-line' }, g);
      bin(g, 74);
    }
    function f4(g) {
      // the bottle is drawn first, so the bin's lid and body hide the rest of it
      bottle(g, 60, 56);
      bin(g, 74);
    }
    function f5(g) {
      bin(g, 74);
      s.arrow(g, 'M60 40 V62');
    }
    function f6(g) {
      bin(g, 74);
      s.mark(g, true, { at: { x: 96, y: 22 } });
    }

    frames.forEach((fr, i) => {
      const x = s.compact ? (i % 3) * (FW + 8) : i * (FW + 8);
      const y = s.compact ? Math.floor(i / 3) * 170 : 0;
      const g = s.g(s.root, null, { x, y });
      const art = s.g(g);
      art.setAttribute('filter', 'url(#pa-cut)');
      s.el('rect', {
        width: FW, height: FH, rx: 8,
        class: (fr.added ? 'f-sage-t' : 'f-paper') + ' pa-outline-thin',
        'stroke-dasharray': fr.added ? '5 4' : null
      }, art);
      // the drawings were laid out for a 120 px frame, so shift them to the centre of this one
      fr.draw(s.g(g, null, { x: (FW - 120) / 2, y: 0 }));
      // the frame number, in the top left corner
      const nd = s.g(g, 'pa-num', { x: 14, y: 14 });
      s.el('circle', { r: 11, class: fr.added ? 'f-sage' : 'f-terra' }, nd);
      s.text(nd, String(i + 1), { y: 0, valign: 'middle', cls: 'pa-num-t', size: 13 });
      s.text(s.root, fr.caption, { x: x + FW / 2, y: y + FH + 18, cls: fr.added ? 'pa-t pa-strong' : 'pa-t' });
    });
  }
});
