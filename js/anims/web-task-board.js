/* Concept diagram: a task board with To Do, Doing and Done columns, one card moving on.
   Apps and web software › Agile tools for project work. */
(() => {
  const COLS = [{ x: 91, name: 'To Do' }, { x: 301, name: 'Doing' }, { x: 511, name: 'Done' }];
  const CW = 130, CH = 56, ROW = [110, 188];

  HSCAnim.define('web-task-board', {
    still: true,
    title: 'Concept diagram: a task board with To Do, Doing and Done',
    alt: 'Task board with three columns: To Do, Doing and Done. To Do has two cards, Add a homework task and Show this week’s tasks. Doing has two cards, Save the task list and Tick a task as done. An arrow moves the Tick a task as done card from Doing into the Done column, which is empty apart from a dashed outline showing where the card will go.',
    layout: { size: [602, 256], minWidth: 602 },
    setup(s) {
      const L = s.g(s.back);
      COLS.forEach(c => {
        s.el('rect', { x: c.x - 75, y: 12, width: 150, height: 232, rx: 10, class: 'pa-group' }, L);
        s.text(s.root, c.name, { x: c.x, y: 30, cls: 'pa-group-t', size: 14 });
      });
      const card = (x, y, text) => s.node(s.root, { x, y, w: CW, h: CH, shape: 'card', text, size: 14 });
      card(COLS[0].x, ROW[0], 'Add a\nhomework task');
      card(COLS[0].x, ROW[1], 'Show this\nweek’s tasks');
      card(COLS[1].x, ROW[0], 'Save the\ntask list');
      const moving = card(COLS[1].x, ROW[1], 'Tick a task\nas done');

      // The empty place in Done, then the arrow that moves the card into it
      const slotX = COLS[2].x - CW / 2;
      s.el('rect', { x: slotX, y: ROW[1] - CH / 2, width: CW, height: CH, rx: 10, class: 'pa-link is-dashed' }, L);
      s.link(L, moving, [slotX, ROW[1]], { straight: true, label: 'finished', labelSize: 13, labelAt: [406, ROW[1]] });
    }
  });
})();
