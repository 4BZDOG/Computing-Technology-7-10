/* Still diagram (cycle): one iteration of an iterative project, which loops back to Plan.
   User experience › Planning an iterative project. */
HSCAnim.define('ux-iteration-cycle', {
  still: true,
  title: 'Cycle diagram: one iteration, Plan, Build, Test, Review',
  alt: 'A cycle of four cards joined by arrows that run clockwise. Plan, set the goal for this iteration. Arrow to Build, make a small working version. Arrow to Test, try it with users or test cases. Arrow to Review, note what worked and what to change, and an arrow that loops back to Plan. In the centre of the loop are the words one iteration.',
  layouts: { wide: { size: [740, 396], minWidth: 740 }, tall: { size: [264, 430], minWidth: 264 } },
  setup(s) {
    const tall = s.compact;
    const card = (x, y, w, h, title, body, tone) => {
      const c = s.node(s.root, { x, y, w, h, shape: 'card', tone, text: '' });
      s.text(s.root, title, { x, y: y - h / 2 + 24, cls: 'pa-node-t pa-strong', size: 15 });
      s.text(s.root, body, { x, y: y - h / 2 + 46, cls: 'pa-t', size: 13, lh: 1.25 });
      return c;
    };
    const L = s.g(s.back);
    if (!tall) {
      const w = 220, h = 84;
      const plan = card(370, 62, w, h, 'Plan', 'Set the goal for\nthis iteration.', 'teal-t');
      const build = card(620, 200, w, h, 'Build', 'Make a small working\nversion.', 'mustard-t');
      const test = card(370, 338, w, h, 'Test', 'Try it with users\nor with test cases.', 'sky-t');
      const review = card(120, 200, w, h, 'Review', 'Note what worked and\nwhat to change next.', 'sage-t');
      s.link(L, plan, build, { from: 'right', to: 'top' });
      s.link(L, build, test, { from: 'bottom', to: 'right' });
      s.link(L, test, review, { from: 'left', to: 'bottom' });
      s.link(L, review, plan, { from: 'top', to: 'left' });
      s.text(s.root, 'one iteration', { x: 370, y: 196, cls: 'pa-name', size: 16 });
      s.text(s.root, 'then start the next one', { x: 370, y: 218, cls: 'pa-t pa-soft', size: 13 });
    } else {
      const w = 108, h = 96;
      const plan = card(68, 100, w, h, 'Plan', 'Set the goal\nfor this\niteration.', 'teal-t');
      const build = card(196, 100, w, h, 'Build', 'Make a small\nworking\nversion.', 'mustard-t');
      const test = card(196, 300, w, h, 'Test', 'Try it with\nusers or test\ncases.', 'sky-t');
      const review = card(68, 300, w, h, 'Review', 'Note what\nworked, and\nwhat to change.', 'sage-t');
      s.link(L, plan, build, { from: 'right', to: 'left' });
      s.link(L, build, test, { from: 'bottom', to: 'top' });
      s.link(L, test, review, { from: 'left', to: 'right' });
      s.link(L, review, plan, { from: 'top', to: 'bottom' });
      s.text(s.root, 'one iteration', { x: 132, y: 196, cls: 'pa-name', size: 16 });
      s.text(s.root, 'then repeat', { x: 132, y: 218, cls: 'pa-t pa-soft', size: 13 });
    }
  }
});
