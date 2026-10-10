/* Still diagram (NESA flowchart): the hands-free bin lid, one distance reading at a time.
   Mechatronic systems › Planning algorithms with flowcharts and pseudocode. */
(() => {
  HSCAnim.define('mech-flow-bin', {
    still: true,
    title: 'Flowchart: the hands-free bin lid',
    alt: 'Flowchart. START, then read distance sensor. Decision: is distance less than trigger distance? Yes: open lid, then back to read distance sensor. No: close lid, then back to read distance sensor. A dashed arrow from read distance sensor leads to END, labelled program stops.',
    layout: { size: [660, 290], minWidth: 660 },
    setup(s) {
      const L = s.g(s.back);
      const start = s.node(s.root, { x: 330, y: 44, w: 120, h: 40, shape: 'terminator', text: 'START' });
      const end = s.node(s.root, { x: 590, y: 44, w: 130, h: 40, shape: 'terminator', text: 'END' });
      const read = s.node(s.root, { x: 330, y: 128, w: 230, h: 46, shape: 'process', text: 'read distance sensor' });
      const dec = s.node(s.root, { x: 330, y: 240, w: 240, h: 96, shape: 'decision', text: 'distance less than\ntrigger distance?' });
      const open = s.node(s.root, { x: 90, y: 240, w: 140, h: 46, shape: 'process', text: 'open lid' });
      const close = s.node(s.root, { x: 580, y: 240, w: 150, h: 46, shape: 'process', text: 'close lid' });
      s.link(L, start, read);
      s.link(L, read, dec);
      s.link(L, dec, open, { from: 'left', to: 'right', label: 'Yes', labelAt: [185, 222] });
      s.link(L, dec, close, { from: 'right', to: 'left', label: 'No', labelAt: [474, 222] });
      s.link(L, open, read, { from: 'top', to: 'left' });
      s.link(L, close, read, { from: 'top', to: 'right' });
      s.link(L, read, end, { from: 'top', fromOff: 75, to: 'left', dashed: true, via: [[405, 44]], label: 'program stops', labelAt: [462, 20] });
    }
  });
})();
