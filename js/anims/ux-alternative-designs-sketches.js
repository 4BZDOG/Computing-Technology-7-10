/* Still diagram (wireframe): three small sketches of the same canteen order screen, one per design.
   Design A: a long text list with tick boxes. Design B: a grid of pictures, with the name and price under each.
   Design C: voice ordering, where the student says the item.
   User Experience › Choosing between alternative designs. */
HSCAnim.define('ux-alternative-designs-sketches', {
  still: true,
  title: 'Three designs for the canteen order screen',
  alt: 'Three wireframe sketches of the same canteen order screen, labelled Design A, Design B and Design C. Design A is a long text list of four items, Toastie 4.50, Wrap 5.50, Juice 2.00 and Muffin 3.00, each with a tick box; the first box is ticked. Its main feature: a long text list with tick boxes. Design B is a grid of four pictures, two across and two down, each with its name and price under it. Its main feature: a grid of pictures, with the name and price under each. Design C shows a microphone and a speech bubble that says One toastie, please. Its main feature: voice ordering, where the student says the item.',
  layout: { size: [740, 300], minWidth: 740 },
  layouts: { tall: { size: [260, 900] } },
  setup(s) {
    const W = 220, H = 220;
    const items = [['Toastie', '4.50'], ['Wrap', '5.50'], ['Juice', '2.00'], ['Muffin', '3.00']];

    // The screen: a paper panel with a title and a rule under it.
    function screen(g, title) {
      const art = s.g(g);
      art.setAttribute('filter', 'url(#pa-cut)');
      s.el('rect', { width: W, height: H, rx: 10, class: 'f-paper pa-outline' }, art);
      s.text(g, title, { x: W / 2, y: 24, cls: 'pa-node-t pa-strong', size: 14 });
      s.el('path', { d: `M14 34 H${W - 14}`, class: 'pa-outline-line' }, g);
    }

    function drawA(g) {
      screen(g, 'Canteen order');
      items.forEach(([name, price], r) => {
        const y = 60 + r * 36;
        s.el('rect', { x: 16, y: y - 8, width: 16, height: 16, rx: 3, class: 'f-paper pa-outline-thin' }, g);
        if (r === 0) s.el('path', { d: `M19 ${y} L22.5 ${y + 3.5} L29 ${y - 4}`, class: 'pa-outline-line' }, g);
        s.text(g, name, { x: 42, y: y + 4.5, anchor: 'start', cls: 'pa-t' });
        s.text(g, price, { x: W - 16, y: y + 4.5, anchor: 'end', cls: 'pa-t' });
      });
    }

    function drawB(g) {
      screen(g, 'Canteen order');
      items.forEach(([name, price], i) => {
        const x = 16 + (i % 2) * 100, y = 46 + Math.floor(i / 2) * 88;
        s.el('rect', { x, y, width: 88, height: 42, rx: 6, class: 'f-sheet pa-outline-thin' }, g);
        // a small picture: a hill and a sun
        s.el('path', { d: `M${x + 6} ${y + 36} L${x + 28} ${y + 16} L${x + 42} ${y + 28} L${x + 52} ${y + 20} L${x + 82} ${y + 36} Z`, class: 'f-sage-t pa-outline-thin' }, g);
        s.el('circle', { cx: x + 68, cy: y + 12, r: 4.5, class: 'f-mustard' }, g);
        s.text(g, name, { x: x + 2, y: y + 60, anchor: 'start', cls: 'pa-t' });
        s.text(g, price, { x: x + 2, y: y + 76, anchor: 'start', cls: 'pa-t pa-muted' });
      });
    }

    function drawC(g) {
      screen(g, 'Canteen order');
      const cx = W / 2;
      s.el('rect', { x: cx - 14, y: 56, width: 28, height: 44, rx: 14, class: 'f-teal' }, g);
      s.el('path', { d: `M${cx - 28} 84 Q${cx - 28} 116 ${cx} 116 Q${cx + 28} 116 ${cx + 28} 84`, class: 'pa-outline-line' }, g);
      s.el('path', { d: `M${cx} 116 V134 M${cx - 16} 134 H${cx + 16}`, class: 'pa-outline-line' }, g);
      s.el('rect', { x: 24, y: 160, width: W - 48, height: 34, rx: 17, class: 'f-paper pa-outline-thin' }, g);
      s.text(g, 'One toastie, please', { x: cx, y: 177, valign: 'middle', cls: 'pa-t' });
    }

    const designs = [
      { name: 'Design A', note: 'A long text list,\nwith tick boxes', draw: drawA },
      { name: 'Design B', note: 'A grid of pictures, with\nthe name and price under each', draw: drawB },
      { name: 'Design C', note: 'Voice ordering: the\nstudent says the item', draw: drawC }
    ];
    designs.forEach((d, i) => {
      const x = s.compact ? 0 : i * 260;
      const y = s.compact ? i * 300 : 0;
      s.text(s.root, d.name, { x, y: y + 16, anchor: 'start', cls: 'pa-node-t pa-strong', size: 14 });
      d.draw(s.g(s.root, null, { x, y: y + 28 }));
      s.text(s.root, d.note, { x, y: y + 268, anchor: 'start', cls: 'pa-t' });
    });
  }
});
