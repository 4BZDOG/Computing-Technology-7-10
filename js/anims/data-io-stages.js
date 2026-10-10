/* Block diagram: the five stages of a data analysis, with a sports-day example for each.
   Analysing data › Inputs, storage, transmission, processes and outputs. */
HSCAnim.define('data-io-stages', {
  still: true,
  title: 'Block diagram: the five stages of a data analysis',
  alt: 'Block diagram of a sports day survey, with five boxes joined by arrows from left to right, in this order. Input: a student answers a short form on a phone. Storage: the answers are saved to a spreadsheet on the shared drive. Transmission: each answer travels over the school Wi-Fi to the shared drive. A dashed line labelled network leaves the Transmission box. Process: a formula counts how many students chose each activity. Output: a bar chart shows the most popular activity. On a narrow screen the five boxes stack from top to bottom.',
  layouts: {
    wide: { size: [728, 270], minWidth: 728 },
    tall: { size: [260, 650] }
  },
  setup(s) {
    const L = s.g(s.back);
    const wide = !s.compact;
    const W = wide ? 128 : 196, BH = wide ? 150 : 104;
    const STAGES = [
      { name: 'Input', tone: 'blush-t', text: 'A student answers\na short form\non a phone.' },
      { name: 'Storage', tone: 'mustard-t', text: 'The answers are\nsaved to a\nspreadsheet on\nthe shared drive.' },
      { name: 'Transmission', tone: 'teal-t', text: 'Each answer\ntravels over the\nschool Wi-Fi to\nthe shared drive.' },
      { name: 'Process', tone: 'paper', text: 'A formula counts\nhow many\nstudents chose\neach activity.' },
      { name: 'Output', tone: 'blush-t', text: 'A bar chart shows\nthe most popular\nactivity.' }
    ];
    const boxes = STAGES.map((st, i) => {
      const at = wide ? { x: 64 + i * 150, y: 95 } : { x: 98, y: 66 + i * 128 };
      const n = s.node(s.root, { x: at.x, y: at.y, w: W, h: BH, shape: 'process', tone: st.tone });
      s.text(n, st.name, { x: 0, y: -BH / 2 + 22, cls: 'pa-node-t pa-strong', size: 15 });
      s.text(n, st.text, { x: 0, y: -BH / 2 + 46, cls: 'pa-t', size: 13 });
      return n;
    });
    for (let i = 0; i < 4; i++) {
      if (wide) s.link(L, boxes[i], boxes[i + 1], { from: 'right', to: 'left' });
      else s.link(L, boxes[i], boxes[i + 1], { from: 'bottom', to: 'top' });
    }
    // The network: a dashed line leaving the Transmission box, labelled "network"
    const T = boxes[2].box;
    if (wide) {
      const y0 = T.y + BH / 2;
      s.link(L, [T.x, y0], [T.x, y0 + 78], { head: false, dashed: true, label: 'network', labelAt: [T.x, y0 + 40], labelSize: 13 });
    } else {
      const x0 = T.x + W / 2;
      s.link(L, [x0, T.y], [x0 + 60, T.y], { head: false, dashed: true, label: 'network', labelAt: [x0 + 32, T.y - 17], labelSize: 13 });
    }
  }
});
