/* Still diagram (timeline): five ways of giving a computer input, each with a small sketch.
   User experience › How user interfaces have evolved. */
HSCAnim.define('ux-input-timeline', {
  still: true,
  title: 'Timeline: five ways people have given input to a computer',
  alt: 'Timeline of five ways of giving a computer input, in rough order from earlier to later (left to right, or top to bottom in the narrow layout). Each stop has a small sketch and a short description. 1, Punch cards: a card with rows of holes, which the machine reads. 2, Text commands: commands typed at a prompt, such as order lunch. 3, Windows and icons: a window with small icons and a mouse pointer. 4, Touch and gestures: a phone with an arrow showing a swipe. 5, Voice assistants: a speech bubble that says Order a wrap, next to a round speaker symbol.',
  layouts: { wide: { size: [740, 336], minWidth: 740 }, tall: { size: [264, 870], minWidth: 264 } },
  setup(s) {
    const tall = s.compact, L = s.g(s.back);
    const stops = [
      { name: 'Punch cards', text: 'Stiff paper cards.\nThe machine reads\nthe holes.', kind: 'punch' },
      { name: 'Text commands', text: 'Commands typed\nat a prompt, one\nline at a time.', kind: 'text' },
      { name: 'Windows and\nicons', text: 'Point and click with\na mouse on windows,\nicons and menus.', kind: 'gui' },
      { name: 'Touch and\ngestures', text: 'Tap, swipe and pinch\non a touch screen.', kind: 'touch' },
      { name: 'Voice\nassistants', text: 'Speak to a device,\nwhich answers or acts\non the request.', kind: 'voice' }
    ];

    // Draw one sketch centred on (sx, sy), about 120 x 84 px
    const sketch = (sx, sy, kind) => {
      if (kind === 'punch') {
        const g = s.g(s.root, null, { x: sx, y: sy });
        s.el('path', { d: 'M-60 -42 H46 L60 -28 V42 H-60 Z', class: 'f-paper pa-outline' }, g);
        for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) {
          s.el('circle', { cx: -46 + c * 13, cy: -22 + r * 20, r: 3.4, class: 'f-sheet pa-outline-thin' }, g);
        }
      } else if (kind === 'text') {
        s.el('rect', { x: sx - 60, y: sy - 42, width: 120, height: 84, rx: 6, class: 'f-sheet pa-outline' }, s.root);
        s.text(s.root, '> order lunch', { x: sx - 50, y: sy - 14, anchor: 'start', cls: 'pa-mono', size: 13 });
        s.text(s.root, '> _', { x: sx - 50, y: sy + 8, anchor: 'start', cls: 'pa-mono', size: 13 });
      } else if (kind === 'gui') {
        s.el('rect', { x: sx - 60, y: sy - 42, width: 120, height: 84, rx: 6, class: 'f-paper pa-outline' }, s.root);
        s.el('path', { d: `M${sx - 60} ${sy - 26} H${sx + 60} V${sy - 36} Q${sx + 60} ${sy - 42} ${sx + 54} ${sy - 42} H${sx - 54} Q${sx - 60} ${sy - 42} ${sx - 60} ${sy - 36} Z`, class: 'f-sky-t pa-outline-thin' }, s.root);
        [['f-mustard', -40], ['f-sage', -16], ['f-plum', 8]].forEach(([t, dx]) => {
          s.el('rect', { x: sx + dx, y: sy - 12, width: 18, height: 18, rx: 4, class: t + ' pa-outline-thin' }, s.root);
        });
        s.el('path', { d: `M${sx + 26} ${sy + 12} v14 l4 -4 l3 7 l3 -1 l-3 -7 h5 z`, class: 'f-ink' }, s.root);
      } else if (kind === 'touch') {
        s.el('rect', { x: sx - 28, y: sy - 42, width: 56, height: 84, rx: 9, class: 'f-paper pa-outline' }, s.root);
        s.el('rect', { x: sx - 22, y: sy - 34, width: 44, height: 64, rx: 2, class: 'f-sky-t pa-outline-thin' }, s.root);
        s.el('path', { d: `M${sx - 14} ${sy + 18} Q${sx} ${sy - 4} ${sx + 14} ${sy - 18}`, class: 'pa-link', 'marker-end': 'url(#pa-arrow)' }, s.root);
        s.el('circle', { cx: sx - 14, cy: sy + 18, r: 4.5, class: 'f-plum' }, s.root);
      } else if (kind === 'voice') {
        const bubble = s.bubble(s.root, { at: { x: sx + 8, y: sy - 4 }, text: 'Order a wrap', size: 13 });
        s.set(bubble, { o: 1 });   // bubbles start hidden for animations; a still shows them
        s.el('circle', { cx: sx - 34, cy: sy + 26, r: 14, class: 'f-teal' }, s.root);
        s.el('path', { d: `M${sx - 18} ${sy + 18} Q${sx - 14} ${sy + 26} ${sx - 18} ${sy + 34}`, class: 'pa-link' }, s.root);
        s.el('path', { d: `M${sx - 12} ${sy + 12} Q${sx - 4} ${sy + 26} ${sx - 12} ${sy + 40}`, class: 'pa-link' }, s.root);
      }
    };

    if (!tall) {
      s.el('path', { d: 'M20 196 H726', class: 'pa-link', 'marker-end': 'url(#pa-arrow)' }, L);
      s.text(s.root, 'earlier', { x: 26, y: 184, anchor: 'start', cls: 'pa-t pa-soft', size: 13 });
      s.text(s.root, 'later', { x: 716, y: 184, anchor: 'end', cls: 'pa-t pa-soft', size: 13 });
      stops.forEach((st, i) => {
        const x = 90 + i * 140;
        sketch(x, 110, st.kind);
        s.el('path', { d: `M${x} 152 V188`, class: 'pa-dep' }, L);
        s.el('circle', { cx: x, cy: 196, r: 8, class: 'f-teal pa-outline' }, s.root);
        s.text(s.root, st.name, { x, y: 226, cls: 'pa-node-t pa-strong', size: 14, lh: 1.2 });
        s.text(s.root, st.text, { x, y: 272, cls: 'pa-t', size: 13, lh: 1.25 });
      });
    } else {
      // Stacked: each stop has its sketch, then its name and description underneath
      s.el('path', { d: 'M14 16 V850', class: 'pa-link', 'marker-end': 'url(#pa-arrow)' }, L);
      s.text(s.root, 'earlier', { x: 24, y: 26, anchor: 'start', cls: 'pa-t pa-soft', size: 13 });
      stops.forEach((st, i) => {
        const y0 = 30 + i * 166, cy = y0 + 42;
        s.el('circle', { cx: 14, cy, r: 7, class: 'f-teal pa-outline' }, s.root);
        s.el('path', { d: `M22 ${cy} H80`, class: 'pa-dep' }, L);
        sketch(140, cy, st.kind);
        s.text(s.root, st.name.replace('\n', ' '), { x: 140, y: y0 + 106, cls: 'pa-node-t pa-strong', size: 14.5 });
        s.text(s.root, st.text, { x: 140, y: y0 + 126, cls: 'pa-t', size: 13, lh: 1.25 });
      });
    }
  }
});
