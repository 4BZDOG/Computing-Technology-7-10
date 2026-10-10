/* Still diagram (NESA flowchart): the lid rule from the modular program.
   Mechatronic systems › Building modular programs with functions. */
(() => {
  HSCAnim.define('mech-flow-lid-rule', {
    still: true,
    title: 'Flowchart: the lid rule',
    alt: 'Flowchart of the lid rule. START, then read distance. Decision: is distance less than 30? Yes: open the lid, then END. No: keep the lid closed, then END.',
    layout: { size: [640, 470], minWidth: 640 },
    setup(s) {
      const L = s.g(s.back);
      const start = s.node(s.root, { x: 250, y: 34, w: 120, h: 40, shape: 'terminator', text: 'START' });
      const read = s.node(s.root, { x: 250, y: 110, w: 200, h: 46, shape: 'process', text: 'read distance' });
      const dec = s.node(s.root, { x: 250, y: 212, w: 240, h: 96, shape: 'decision', text: 'distance less\nthan 30?' });
      const open = s.node(s.root, { x: 250, y: 320, w: 170, h: 46, shape: 'process', text: 'open the lid' });
      const keep = s.node(s.root, { x: 500, y: 212, w: 190, h: 46, shape: 'process', text: 'keep the lid closed' });
      const end = s.node(s.root, { x: 250, y: 430, w: 150, h: 42, shape: 'terminator', text: 'END' });
      s.link(L, start, read);
      s.link(L, read, dec);
      s.link(L, dec, open, { label: 'Yes', labelAt: [280, 280] });
      s.link(L, dec, keep, { from: 'right', to: 'left', label: 'No', labelAt: [388, 194] });
      s.link(L, open, end);
      s.link(L, keep, s.port(end, 'right'), { from: 'bottom', via: [[500, 430]] });
    }
  });
})();
