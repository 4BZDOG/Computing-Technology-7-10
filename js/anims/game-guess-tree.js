/* Still diagram (decision tree): the guessing game's choices.
   Creating games and simulations › Program-development support tools. */
HSCAnim.define('game-guess-tree', {
  still: true,
  title: 'Decision tree: the guessing game',
  alt: 'Decision tree. Question 1: Is the guess correct? Yes leads to Say Correct!. No leads to question 2: Is the guess higher? Yes leads to Say Too high. No leads to Say Too low.',
  layout: { size: [680, 310], minWidth: 680 },
  setup(s) {
    const Q = (x, y, text, w) => s.node(s.root, { x, y, w, h: 48, shape: 'process', text, tone: 'mustard-t', cls: 'pa-strong' });
    const A = (x, y, text, w, tone) => s.node(s.root, { x, y, w, h: 44, shape: 'process', text, tone, cls: 'pa-strong' });
    const root = Q(315, 40, 'Is the guess correct?', 230);
    const correct = A(150, 150, 'Say Correct!', 170, 'sage-t');
    const higher = Q(480, 150, 'Is the guess higher?', 200);
    const tooHigh = A(380, 260, 'Say Too high', 150, 'paper');
    const tooLow = A(580, 260, 'Say Too low', 150, 'paper');
    const L = s.g(s.back);
    s.link(L, root, correct, { label: 'Yes', labelAt: [232, 96], labelSize: 13 });
    s.link(L, root, higher, { label: 'No', labelAt: [398, 96], labelSize: 13 });
    s.link(L, higher, tooHigh, { label: 'Yes', labelAt: [430, 206], labelSize: 13 });
    s.link(L, higher, tooLow, { label: 'No', labelAt: [530, 206], labelSize: 13 });
  }
});
