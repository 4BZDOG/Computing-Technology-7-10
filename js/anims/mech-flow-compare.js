/* Still diagram (NESA flowchart): the bin lid before and after the bin-full check.
   Mechatronic systems › Designing and changing algorithms. */
(() => {
  const X = 335;   // left edge of the right-hand flowchart
  HSCAnim.define('mech-flow-compare', {
    still: true,
    title: 'Two flowcharts: the bin lid before and after the bin-full check',
    alt: 'Two flowcharts side by side. Left, Original: START, then read distance sensor. Decision: is distance less than trigger distance? Yes: open lid. No: close lid. Both loop back to read distance sensor. A dashed arrow leads from read distance sensor to END. Right, New version: START, then read distance and bin-full sensors. Decision: is the bin full? Yes: close lid and turn on warning light, then loop back to the read step. No: go to the decision is distance less than trigger distance? Yes: open lid. No: close lid. Each action loops back to the read step, and a dashed arrow leads from the read step to END.',
    layout: { size: [722, 490], minWidth: 722 },
    setup(s) {
      const L = s.g(s.back);
      s.el('path', { d: 'M338 10 V480', class: 'pa-section-line' }, L);
      // Left: the original flowchart
      s.text(s.root, 'Original', { x: 0, y: 16, anchor: 'start', cls: 'pa-title' });
      const sA = s.node(s.root, { x: 110, y: 64, w: 100, h: 36, shape: 'terminator', text: 'START' });
      const eA = s.node(s.root, { x: 262, y: 64, w: 90, h: 36, shape: 'terminator', text: 'END' });
      const rA = s.node(s.root, { x: 110, y: 138, w: 180, h: 46, shape: 'process', text: 'read distance sensor' });
      const dA = s.node(s.root, { x: 110, y: 230, w: 170, h: 84, shape: 'decision', text: 'distance less\nthan trigger?' });
      const oA = s.node(s.root, { x: 110, y: 334, w: 120, h: 44, shape: 'process', text: 'open lid' });
      const cA = s.node(s.root, { x: 275, y: 230, w: 100, h: 44, shape: 'process', text: 'close lid' });
      s.link(L, sA, rA);
      s.link(L, rA, dA);
      s.link(L, dA, oA, { label: 'Yes', labelAt: [134, 292] });
      s.link(L, dA, cA, { from: 'right', to: 'left', label: 'No', labelAt: [210, 214] });
      s.link(L, oA, rA, { from: 'left', to: 'left', via: [[12, 334], [12, 138]] });
      s.link(L, cA, rA, { from: 'top', to: 'right' });
      s.link(L, rA, eA, { from: 'top', fromOff: 80, to: 'left', dashed: true, via: [[190, 64]] });
      // Right: the new version with the bin-full check first
      s.text(s.root, 'New version', { x: X, y: 16, anchor: 'start', cls: 'pa-title' });
      const sB = s.node(s.root, { x: X + 130, y: 64, w: 100, h: 36, shape: 'terminator', text: 'START' });
      const eB = s.node(s.root, { x: X + 320, y: 64, w: 90, h: 36, shape: 'terminator', text: 'END' });
      const rB = s.node(s.root, { x: X + 150, y: 138, w: 220, h: 52, shape: 'process', text: 'read distance and\nbin-full sensors' });
      const full = s.node(s.root, { x: X + 150, y: 234, w: 150, h: 76, shape: 'decision', text: 'bin full?' });
      const warn = s.node(s.root, { x: X + 310, y: 234, w: 110, h: 62, shape: 'process', text: 'close lid\nturn on\nwarning light' });
      const dB = s.node(s.root, { x: X + 150, y: 344, w: 160, h: 84, shape: 'decision', text: 'distance less\nthan trigger?' });
      const oB = s.node(s.root, { x: X + 318, y: 344, w: 100, h: 44, shape: 'process', text: 'open lid' });
      const cB = s.node(s.root, { x: X + 150, y: 452, w: 110, h: 44, shape: 'process', text: 'close lid' });
      s.link(L, sB, rB);
      s.link(L, rB, full);
      s.link(L, full, warn, { from: 'right', to: 'left', label: 'Yes', labelAt: [X + 238, 218] });
      s.link(L, warn, rB, { from: 'top', to: 'right' });
      s.link(L, full, dB, { label: 'No', labelAt: [X + 172, 287] });
      s.link(L, dB, oB, { from: 'right', to: 'left', label: 'Yes', labelAt: [X + 246, 326] });
      s.link(L, dB, cB, { label: 'No', labelAt: [X + 172, 408] });
      s.link(L, oB, rB, { from: 'right', to: 'right', via: [[X + 378, 344], [X + 378, 138]] });
      s.link(L, cB, rB, { from: 'left', to: 'left', via: [[X + 25, 452], [X + 25, 138]] });
      s.link(L, rB, eB, { from: 'top', fromOff: 90, to: 'left', dashed: true, via: [[X + 240, 64]] });
    }
  });
})();
