/* Concept diagram: how a bake-sale chart reaches a viewer, with the interactive hover note.
   Analysing data › Interactive online data sharing. */
HSCAnim.define('data-viewer-flow', {
  still: true,
  title: 'Four boxes: from a data table to a viewer of an interactive chart',
  alt: 'Four boxes in a row joined by arrows, in order. Data table: the bake-sale totals. Visualisation library: ready-made chart tools. Chart page: a title and labelled axes. Viewer: the people who see the chart. A note hangs below the Viewer box: the viewer hovers over a bar and sees its total.',
  layouts: {
    wide: { size: [720, 246], minWidth: 720 },
    tall: { size: [260, 596] }
  },
  setup(s) {
    const L = s.g(s.back);
    const wide = !s.compact;
    const W = wide ? 146 : 220, H = wide ? 118 : 100;
    const STEPS = [
      { name: 'Data table', text: 'the bake-sale\ntotals' },
      { name: 'Visualisation\nlibrary', text: 'ready-made\nchart tools' },
      { name: 'Chart page', text: 'a title and\nlabelled axes' },
      { name: 'Viewer', text: 'the people who\nsee the chart' }
    ];
    const boxes = STEPS.map((st, i) => {
      const at = wide ? { x: 73 + i * 190, y: 72 } : { x: 130, y: 64 + i * 126 };
      const n = s.node(s.root, { x: at.x, y: at.y, w: W, h: H, shape: 'card', tone: i === 3 ? 'teal-t' : 'paper' });
      const lines = st.name.split('\n').length, nameY = -H / 2 + 26;
      s.text(n, st.name, { x: 0, y: nameY, cls: 'pa-node-t pa-strong', size: 15, lh: 1.2 });
      s.text(n, st.text, { x: 0, y: nameY + (lines - 1) * 18 + 26, cls: 'pa-t', size: 13 });
      return n;
    });
    for (let i = 0; i < 3; i++) {
      if (wide) s.link(L, boxes[i], boxes[i + 1], { from: 'right', to: 'left' });
      else s.link(L, boxes[i], boxes[i + 1], { from: 'bottom', to: 'top' });
    }
    // The note under the Viewer box: what a viewer can do with the chart
    const v = boxes[3].box;
    const NW = wide ? 146 : 180, NH = wide ? 70 : 62;
    const ny = v.y + H / 2 + (wide ? 28 : 26) + NH / 2;
    const note = s.node(s.root, { x: v.x, y: ny, w: NW, h: NH, shape: 'card', tone: 'mustard-t', text: 'hovers over a bar\nand sees its total', size: 13 });
    s.link(L, [v.x, v.y + H / 2], [v.x, ny - NH / 2], { head: false, dashed: true });
  }
});
