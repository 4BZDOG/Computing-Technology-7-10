/* Still diagram (decision tree): borrowing a laptop from the school library.
   Three questions (boxes), four outcomes. Yes runs down the tree, No runs across.
   Path for one student highlighted: Enrolled Yes, Returned Yes, Is a laptop free No.
   Course Toolkit › Decision trees › Worked example. */
HSCAnim.define('tk-dt-library', {
  still: true,
  title: 'Decision tree: borrowing a laptop',
  alt: 'Decision tree for borrowing a laptop, read from top to bottom. Question 1: Enrolled at this school? No leads to Not allowed to borrow a laptop. Yes leads to Question 2: Returned the last laptop on time? No leads to Return the old laptop first. Yes leads to Question 3: Is a laptop free? No leads to Join the waiting list. Yes leads to Borrow a laptop. The highlighted path follows one student who answers Yes, Yes, No, so the outcome is Join the waiting list.',
  layout: { size: [560, 448], minWidth: 560 },
  setup(s) {
    const L = s.g(s.back);
    const Q = (y, text) => s.node(s.root, { x: 170, y, w: 220, h: 56, shape: 'process', tone: 'mustard-t', text, cls: 'pa-strong' });
    const O = (y, text, tone, h = 56) => s.node(s.root, { x: 460, y, w: 200, h, shape: 'process', tone, text });
    const q1 = Q(46, 'Enrolled at this school?');
    const q2 = Q(166, 'Returned the last\nlaptop on time?');
    const q3 = Q(286, 'Is a laptop free?');
    const o1 = O(46, 'Not allowed to\nborrow a laptop', 'terra-t');
    const o2 = O(166, 'Return the old\nlaptop first', 'sheet');
    const o3 = O(286, 'Join the waiting\nlist', 'sheet');
    const o4 = O(386, 'Borrow a laptop', 'sage-t', 48);

    // Branches: No runs across to an outcome, Yes runs down to the next question
    const no = (a, b, labelY) => s.link(L, a, b, { from: 'right', to: 'left', head: false, label: 'No', labelSize: 13, labelAt: [320, labelY] });
    const yes = (a, b, labelY, to = 'top') => s.link(L, a, b, { to, head: false, label: 'Yes', labelSize: 13, labelAt: [196, labelY] });
    const b1 = no(q1, o1, 28);
    const b2 = yes(q1, q2, 106);
    const b3 = no(q2, o2, 148);
    const b4 = yes(q2, q3, 226);
    const b5 = no(q3, o3, 268);
    const b6 = yes(q3, o4, 350, 'left');

    // Highlight the path for one student: Enrolled Yes, Returned Yes, Is a laptop free No
    [b2, b4, b5].forEach(p => { p.style.stroke = 'var(--pa-plum)'; p.style.strokeWidth = '3.2'; });
    [q1, q2, q3, o3].forEach(n => n.querySelectorAll('.pa-outline').forEach(el => {
      el.style.stroke = 'var(--pa-plum)';
      el.style.strokeWidth = '3';
    }));
    s.chip(s.root, 'Highlighted: one student’s path', 460, 428, { size: 13 });
  }
});
