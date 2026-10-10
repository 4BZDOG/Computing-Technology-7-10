/* Still diagram (block diagram): the layout of a project poster, five numbered panels in reading order.
   Project Guide › Presenting and communicating your project. */
HSCAnim.define('pg-poster-layout', {
  still: true,
  title: 'Poster layout: five panels in reading order',
  alt: 'Poster layout with five numbered panels, read left to right and then top to bottom. Panel 1, Title and problem: the project name, Canteen pre-order, and the problem, that students queue too long at recess and lose part of their break. Panel 2, Design: the decision table result for the chosen design and one sketch of the screen. Panel 3, Solution (screenshot): a screenshot of the working solution. Panel 4, Testing results: a small table with three checks: Total adds up the prices, Pass; Stock count goes down after an order, Pass; Order under one minute, Not met. Panel 5, Reflection and next steps: what the student learned, one change made and why, and what would be done next.',
  layouts: { wide: { size: [600, 466], minWidth: 600 }, tall: { size: [250, 940], minWidth: 250 } },
  setup(s) {
    const tall = s.compact;
    const W = tall ? 250 : 600, H = tall ? 940 : 466;
    s.el('rect', { x: tall ? 2 : 8, y: tall ? 2 : 8, width: W - (tall ? 4 : 16), height: H - (tall ? 4 : 16), rx: 10, class: 'f-sheet pa-outline-thin' }, s.back);
    const lab = tall ? 13 : 13.5;           // panel text size
    const chipW = tall ? 64 : 76;           // result chip width

    // Each panel: x, y, w, h. Reading order is the panel number.
    const P = tall ? [
      { x: 8, y: 22, w: 234, h: 150 }, { x: 8, y: 186, w: 234, h: 150 }, { x: 8, y: 350, w: 234, h: 200 },
      { x: 8, y: 564, w: 234, h: 196 }, { x: 8, y: 774, w: 234, h: 150 }
    ] : [
      { x: 24, y: 22, w: 173, h: 196 }, { x: 213, y: 22, w: 173, h: 196 }, { x: 402, y: 22, w: 173, h: 196 },
      { x: 24, y: 234, w: 338, h: 206 }, { x: 378, y: 234, w: 197, h: 206 }
    ];

    const panel = (n, p, heading) => {
      s.node(s.root, { x: p.x + p.w / 2, y: p.y + p.h / 2, w: p.w, h: p.h, shape: 'card', tone: 'paper', text: '' });
      s.node(s.root, { x: p.x + 22, y: p.y + 22, w: 28, h: 28, shape: 'circle', tone: 'teal', text: String(n), size: 14 });
      s.text(s.root, heading, { x: p.x + 42, y: p.y + 20, anchor: 'start', cls: 'pa-t pa-strong', size: 14.5, lh: 1.2 });
    };
    const body = (p, text, dy = 62) => s.text(s.root, text, { x: p.x + 14, y: p.y + dy, anchor: 'start', cls: 'pa-t', size: lab, lh: 1.3 });

    // 1 Title and problem
    let p = P[0];
    panel(1, p, 'Title and problem');
    s.text(s.root, 'Canteen pre-order', { x: p.x + 14, y: p.y + 62, anchor: 'start', cls: 'pa-t pa-strong', size: 15 });
    body(p, 'Students queue too\nlong at recess and\nlose part of their\nbreak.', 88);

    // 2 Design
    p = P[1];
    panel(2, p, 'Design');
    body(p, 'Decision table:\nthe chosen design\nscored highest.\nOne sketch of the\nchosen screen.');

    // 3 Solution (screenshot)
    p = P[2];
    panel(3, p, 'Solution\n(screenshot)');
    s.node(s.root, { x: p.x + p.w / 2, y: p.y + 62 + (p.h - 76) / 2, w: p.w - 28, h: p.h - 76, shape: 'card', tone: 'sheet', text: 'Screenshot of\nthe working\nsolution', size: 13.5 });

    // 4 Testing results: a small table with a result chip on each row
    p = P[3];
    panel(4, p, 'Testing results');
    const rowY = i => p.y + 84 + i * 34;
    const chipX = p.x + p.w - 14 - chipW / 2;
    const rows = tall ? [
      ['Total adds up', 'Pass', 'sage-t'],
      ['Stock count goes down', 'Pass', 'sage-t'],
      ['Order under 1 minute', 'Not met', 'terra-t']
    ] : [
      ['Total adds up', 'Pass', 'sage-t'],
      ['Stock count goes down', 'Pass', 'sage-t'],
      ['Order under one minute', 'Not met', 'terra-t']
    ];
    s.text(s.root, 'Check', { x: p.x + 14, y: p.y + 62, anchor: 'start', cls: 'pa-t pa-soft', size: 13 });
    s.text(s.root, 'Result', { x: chipX, y: p.y + 62, anchor: 'middle', cls: 'pa-t pa-soft', size: 13 });
    rows.forEach((r, i) => {
      s.text(s.root, r[0], { x: p.x + 14, y: rowY(i), anchor: 'start', valign: 'middle', cls: 'pa-t', size: lab });
      s.node(s.root, { x: chipX, y: rowY(i), w: chipW, h: 24, shape: 'card', tone: r[2], text: r[1], size: 13 });
    });

    // 5 Reflection and next steps
    p = P[4];
    panel(5, p, 'Reflection and\nnext steps');
    body(p, 'What I learned.\nOne change I made\nand why.\nWhat I would do next.');
  }
});
