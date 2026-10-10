/* Still diagram (block diagram): the four parts of a connected system, followed through the homework file.
   Convention: each part is a labelled block; arrows show the way the data travels; a dotted line is a network link.
   Connecting people and systems › Inputs, storage, processes and outputs. */
HSCAnim.define('net-io-block-diagram', {
  still: true,
  title: 'Block diagram: input, storage, process and output',
  alt: 'Block diagram of one homework file. Four boxes sit in a row, left to right: Input, Storage, Process and Output. Input is a laptop: a student uploads a homework file from it. A dotted network link joins the laptop to Storage, a school server that saves the file in the class folder. An arrow runs from Storage to Process, where the portal checks the file type and records the time it arrived. An arrow runs from Process to Output, the teacher’s screen, which shows the file as “Submitted”, with the time.',
  layouts: {
    wide: { size: [720, 262], minWidth: 720 },
    tall: { size: [320, 830], minWidth: 320 }
  },
  setup(s) {
    const parts = [
      { name: 'Input', tone: 'blush-t', dev: 'laptop', text: 'A student uploads\na homework file\nfrom a laptop' },
      { name: 'Storage', tone: 'mustard-t', dev: 'server', text: 'The school server\nsaves the file in\nthe class folder' },
      { name: 'Process', tone: 'teal-t', dev: null, text: 'The portal checks\nthe file type and\nrecords the time\nit arrived' },
      { name: 'Output', tone: 'blush-t', dev: 'computer', text: 'The teacher’s screen\nshows the file as\n“Submitted”, with\nthe time' }
    ];
    const tall = s.compact;
    const bw = tall ? 260 : 140, bh = tall ? 170 : 210;
    const cx = i => (tall ? 160 : 75 + i * 190);
    const top = i => (tall ? 16 + i * 210 : 30);
    const icon = i => top(i) + (tall ? 66 : 78);
    const L = s.g(s.back);

    parts.forEach((p, i) => {
      const x = cx(i), y = top(i);
      s.node(s.root, { x, y: y + bh / 2, w: bw, h: bh, shape: 'card', tone: p.tone });
      s.text(s.root, p.name, { x, y: y + 22, cls: 'pa-node-t pa-strong', size: 15 });
      if (p.dev) s.device(s.root, { type: p.dev, x, y: icon(i) });
      else s.node(s.root, { x, y: icon(i), w: 110, h: 40, shape: 'process', text: 'Check and\nrecord time', size: 13 });
      s.text(s.root, p.text, { x, y: y + (tall ? 132 : 166), cls: 'pa-t', size: 13, valign: 'middle' });
    });

    // Connectors: the network link (dotted, no arrowhead), then two arrows
    for (let i = 0; i < 3; i++) {
      const a = tall ? [cx(i), top(i) + bh + 3] : [cx(i) + bw / 2 + 3, icon(i)];
      const b = tall ? [cx(i + 1), top(i + 1) - 3] : [cx(i + 1) - bw / 2 - 3, icon(i + 1)];
      s.link(L, a, b, i === 0 ? { straight: true, head: false, cls: 'is-net' } : { straight: true });
    }
    s.chip(s.root, 'network link', tall ? 232 : 170, tall ? 206 : 16, { size: 13 });
  }
});
