/* Still diagram (flowchart symbol key): the five symbols every flowchart on this site uses.
   Convention: standard flowchart symbols (the NESA course information used here sets out no notation for Stages 4 and 5).
   Course Toolkit › Flowcharts › The shapes. */
HSCAnim.define('tk-flowchart-symbols', {
  still: true,
  title: 'The five flowchart symbols',
  alt: 'Key to the five flowchart symbols, each with its name and what it does. Terminator: a shape with rounded ends, marked START. It starts or ends the flowchart. Process: a rectangle for one action or calculation. Decision: a diamond for a yes or no question, with both exits labelled Yes or No. Input or output: a parallelogram for data going in or coming out. Subprogram: a rectangle with a line down each side, for a named task done elsewhere.',
  layout: { size: [680, 180], minWidth: 680 },
  layouts: { tall: { size: [300, 440], minWidth: 300 } },
  setup(s) {
    const KEY = [
      { name: 'Terminator', shape: 'terminator', text: 'START', w: 116, h: 40, use: 'Starts or ends\nthe flowchart' },
      { name: 'Process', shape: 'process', text: 'Add 1 to\ncount', w: 116, h: 44, use: 'One action or\na calculation' },
      { name: 'Decision', shape: 'decision', text: 'Yes or no?', w: 124, h: 72, use: 'A yes or no\nquestion' },
      { name: 'Input or output', shape: 'io', text: 'Input age', w: 124, h: 44, use: 'Data going in\nor coming out' },
      { name: 'Subprogram', shape: 'subprogram', text: 'Calculate', w: 124, h: 44, use: 'A named task\ndone elsewhere' }
    ];
    KEY.forEach((k, i) => {
      if (s.compact) {
        // Phone: one symbol per row, with its name and use beside it
        const y = 40 + i * 88, cx = 96;
        const h = k.shape === 'decision' ? 64 : k.h;
        s.node(s.root, { x: cx, y, w: 112, h, shape: k.shape, text: k.text });
        s.text(s.root, k.name, { x: 176, y: y - 14, anchor: 'start', valign: 'middle', cls: 'pa-node-t pa-strong', size: 14 });
        s.text(s.root, k.use, { x: 176, y: y + 12, anchor: 'start', valign: 'middle', cls: 'pa-t pa-soft', size: 13, lh: 1.3 });
      } else {
        // Wide: the five symbols in a row, each with its name and use underneath
        const x = 68 + i * 136, y = 62;
        s.node(s.root, { x, y, w: k.w, h: k.h, shape: k.shape, text: k.text });
        s.text(s.root, k.name, { x, y: 112, valign: 'middle', cls: 'pa-node-t pa-strong', size: 14 });
        s.text(s.root, k.use, { x, y: 138, valign: 'middle', cls: 'pa-t pa-soft', size: 13, lh: 1.25 });
      }
    });
  }
});
