/* Still diagram (flowchart): the club check. Members must be 13 or older.
   Convention: terminator (START, END), input or output (parallelogram), decision (diamond), process (rectangle).
   Course Toolkit › Flowcharts › Worked example. */
HSCAnim.define('tk-flowchart-club-check', {
  still: true,
  title: 'Flowchart: the club check',
  alt: 'Flowchart for the club check. START, then Input age. Decision: Age 13 or more? The Yes exit goes to an output parallelogram that says Show “You can join the club”. The No exit goes to an output parallelogram that says Show “Sorry, you need to be 13 or older”. Both outputs lead to END.',
  layout: { size: [560, 460], minWidth: 560 },
  layouts: { tall: { size: [300, 430], minWidth: 300 } },
  setup(s) {
    const L = s.g(s.back);                       // connectors sit behind the shapes
    if (s.compact) {
      // Phone: the two answers sit side by side under the decision, and both lead down to END
      const start = s.node(s.root, { x: 150, y: 30, w: 130, h: 40, shape: 'terminator', text: 'START' });
      const input = s.node(s.root, { x: 150, y: 100, w: 150, h: 44, shape: 'io', text: 'Input age' });
      const ask = s.node(s.root, { x: 150, y: 192, w: 150, h: 76, shape: 'decision', text: 'Age 13\nor more?' });
      const yes = s.node(s.root, { x: 75, y: 290, w: 130, h: 72, shape: 'io', text: 'Show “You can\njoin the club”' });
      const no = s.node(s.root, { x: 225, y: 290, w: 130, h: 72, shape: 'io', text: 'Show “Sorry,\nyou need to\nbe 13 or older”' });
      const end = s.node(s.root, { x: 150, y: 380, w: 120, h: 40, shape: 'terminator', text: 'END' });
      s.link(L, start, input);
      s.link(L, input, ask);
      s.link(L, ask, yes, { from: 'left', to: 'top', label: 'Yes', labelSize: 13, labelAt: [75, 223] });
      s.link(L, ask, no, { from: 'right', to: 'top', label: 'No', labelSize: 13, labelAt: [225, 223] });
      s.link(L, yes, end);
      s.link(L, no, end);
      return;
    }
    const start = s.node(s.root, { x: 280, y: 30, w: 130, h: 40, shape: 'terminator', text: 'START' });
    const input = s.node(s.root, { x: 280, y: 104, w: 190, h: 44, shape: 'io', text: 'Input age' });
    const ask = s.node(s.root, { x: 280, y: 196, w: 230, h: 76, shape: 'decision', text: 'Age 13 or more?' });
    const yes = s.node(s.root, { x: 130, y: 316, w: 230, h: 56, shape: 'io', text: 'Show “You can join\nthe club”' });
    const no = s.node(s.root, { x: 430, y: 316, w: 230, h: 56, shape: 'io', text: 'Show “Sorry, you need\nto be 13 or older”' });
    const end = s.node(s.root, { x: 280, y: 420, w: 130, h: 40, shape: 'terminator', text: 'END' });
    s.link(L, start, input);
    s.link(L, input, ask);
    s.link(L, ask, yes, { from: 'left', to: 'top', label: 'Yes', labelSize: 13, labelAt: [130, 240] });
    s.link(L, ask, no, { from: 'right', to: 'top', label: 'No', labelSize: 13, labelAt: [430, 240] });
    s.link(L, yes, end, { from: 'bottom', to: 'left' });
    s.link(L, no, end, { from: 'bottom', to: 'right' });
  }
});
