/* Still diagram (comparison): the same canteen order screen, cluttered and simple, side by side.
   User experience › Design principles and issues. */
HSCAnim.define('ux-clutter-comparison', {
  still: true,
  title: 'Comparison: a cluttered screen and a simple screen',
  alt: 'Two sketches of the same canteen order screen, side by side, each with a short note below. Screen 1, Cluttered, has a header reading Canteen order and nine small buttons in a grid, in mixed colours, labelled Wrap, Roll, Salad, Fruit, Juice, Water, Chips, Cake and Muffin. Its note says nine buttons compete for attention, and a student must read every label first. Screen 2, Simple, has a header reading Canteen order and three large buttons: Chicken wrap, Add and Order. Its note says three buttons each have one job, and the next step is easy to see.',
  layouts: { wide: { size: [740, 384], minWidth: 740 }, tall: { size: [264, 746], minWidth: 264 } },
  setup(s) {
    const tall = s.compact;
    const sh = 240;
    const sw = tall ? 240 : 260;

    // A screen sketch with its header, drawn at top left (x, y)
    const frame = (x, y, header) => {
      s.el('rect', { x, y, width: sw, height: sh, rx: 16, class: 'f-paper pa-outline-thin' }, s.root);
      s.node(s.root, { x: x + sw / 2, y: y + 24, w: sw - 32, h: 28, shape: 'card', tone: 'sheet', text: header, size: 13.5 });
    };

    const cluttered = (x, y) => {
      frame(x, y, 'Canteen order');
      const items = [['Wrap', 'sky-t'], ['Roll', 'mustard-t'], ['Salad', 'sage-t'], ['Fruit', 'plum-t'], ['Juice', 'blush-t'],
        ['Water', 'teal-t'], ['Chips', 'mustard-t'], ['Cake', 'sky-t'], ['Muffin', 'sage-t']];
      const step = tall ? 76 : 78, cellW = tall ? 68 : 72;
      items.forEach(([t, tone], i) => {
        const c = i % 3, r = Math.floor(i / 3);
        const bx = x + sw / 2 + (c - 1) * step, by = y + 64 + r * 54 + 20;
        s.node(s.root, { x: bx, y: by, w: cellW, h: 40, shape: 'card', tone, text: t, size: 13 });
      });
    };

    const simple = (x, y) => {
      frame(x, y, 'Canteen order');
      [['Chicken wrap', 'sky-t'], ['Add', 'sheet'], ['Order', 'teal']].forEach(([t, tone], i) => {
        s.node(s.root, { x: x + sw / 2, y: y + 84 + i * 62, w: sw - 34, h: 48, shape: 'card', tone, text: t, size: 14.5, cls: 'pa-strong' });
      });
    };

    const block = (x, y, n, name, screen, note) => {
      s.node(s.root, { x: x + sw / 2, y: y - 26, w: 200, h: 30, shape: 'card', tone: 'paper', text: n + '  ' + name, size: 14, cls: 'pa-strong' });
      screen(x, y);
      note.forEach((line, i) => s.text(s.root, line, { x: x + sw / 2, y: y + sh + 26 + i * 18, cls: 'pa-t', size: 13 }));
    };

    const noteA = ['Nine buttons compete for attention.', 'A student must read every label.'];
    const noteB = ['Three buttons, each with one job.', 'The next step is easy to see.'];
    if (!tall) {
      block(40, 66, 1, 'Cluttered', cluttered, noteA);
      block(440, 66, 2, 'Simple', simple, noteB);
    } else {
      block(12, 66, 1, 'Cluttered', cluttered, noteA);
      block(12, 430, 2, 'Simple', simple, noteB);
    }
  }
});
