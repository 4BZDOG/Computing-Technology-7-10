/* Still diagram (wireframe): three phone-screen sketches of one homework reminder app, A, B and C.
   Apps and web software › Alternative design options. */
(() => {
  const H = 330, Y = 40, W = 190;

  // One phone screen: a storyboard frame from the kit, with the sketch drawn inside it.
  function phone(s, x, title, caption, draw) {
    const g = s.screen(s.root, { x, y: Y, w: W, h: H, title, caption, help: false, navW: 1 });
    draw(s, g);
    return g;
  }

  // A: a single list, each task on its own row with a tick box, and an add button
  function listScreen(s, g) {
    s.text(g, 'Due this week', { x: 33, y: 64, anchor: 'start', valign: 'middle', cls: 'pa-t pa-strong', size: 13 });
    ['Science report', 'Maths quiz', 'Art folder', 'Read chapter 3'].forEach((t, i) => {
      const y = 80 + i * 44;
      s.el('rect', { x: 33, y, width: 137, height: 34, rx: 6, class: 'f-paper pa-outline-thin' }, g);
      s.el('rect', { x: 41, y: y + 11, width: 12, height: 12, rx: 2, class: 'f-paper pa-outline-thin' }, g);
      s.text(g, t, { x: 61, y: y + 17, anchor: 'start', valign: 'middle', cls: 'pa-t', size: 13 });
    });
    s.el('rect', { x: 33, y: 270, width: 137, height: 30, rx: 15, class: 'f-sky-t pa-outline-thin' }, g);
    s.text(g, 'Add task', { x: 101.5, y: 285, valign: 'middle', cls: 'pa-t', size: 13 });
  }

  // B: a weekly grid, seven narrow columns, one for each day (small boxes are hard to tap)
  function gridScreen(s, g) {
    const x0 = 33, cw = 137 / 7;
    'MTWTFSS'.split('').forEach((d, c) => s.text(g, d, { x: x0 + (c + .5) * cw, y: 64, cls: 'pa-t pa-strong', size: 13 }));
    for (let c = 0; c < 7; c++) s.el('rect', { x: x0 + c * cw + 1.5, y: 76, width: cw - 3, height: 232, rx: 3, class: 'f-paper pa-outline-thin' }, g);
    // [day column, top y] of each task block
    [[0, 80], [0, 112], [1, 80], [2, 80], [2, 112], [2, 144], [3, 112], [4, 80], [4, 144], [6, 80]]
      .forEach(([c, y]) => s.el('rect', { x: x0 + c * cw + 3, y, width: cw - 6, height: 24, rx: 2, class: 'f-mustard-t pa-outline-thin' }, g));
  }

  // C: one task at a time on a card, with a large Done button
  function cardScreen(s, g) {
    s.el('rect', { x: 33, y: 60, width: 137, height: 150, rx: 10, class: 'f-paper pa-outline-thin' }, g);
    s.text(g, 'Next task', { x: 43, y: 80, anchor: 'start', valign: 'middle', cls: 'pa-t', size: 13 });
    s.text(g, 'Science report', { x: 43, y: 108, anchor: 'start', valign: 'middle', cls: 'pa-t pa-strong', size: 14 });
    s.text(g, 'Due Friday', { x: 43, y: 132, anchor: 'start', valign: 'middle', cls: 'pa-t', size: 13 });
    s.el('rect', { x: 33, y: 232, width: 137, height: 60, rx: 12, class: 'f-sage-t pa-outline-thin' }, g);
    s.text(g, 'Done', { x: 101.5, y: 262, valign: 'middle', cls: 'pa-t pa-strong', size: 16 });
  }

  HSCAnim.define('web-wireframe-homework-screens', {
    still: true,
    title: 'Wireframe: three phone-screen sketches of the homework app',
    alt: 'Three rough phone-screen sketches of the same homework app, side by side. A, single list: a Homework screen titled Due this week, with four tasks in a list (Science report, Maths quiz, Art folder, Read chapter 3), each with a tick box, and an Add task button. B, weekly grid: a This week screen with seven narrow columns, one for each day, labelled M, T, W, T, F, S and S, with small task boxes that are crowded together. C, next-task card: a Homework screen showing one task on a card, Science report, due Friday, with a large Done button below it.',
    layout: { size: [630, 384], minWidth: 630 },
    setup(s) {
      phone(s, 0, 'Homework', 'A, single list', listScreen);
      phone(s, 220, 'This week', 'B, weekly grid', gridScreen);
      phone(s, 440, 'Homework', 'C, next-task card', cardScreen);
    }
  });
})();
