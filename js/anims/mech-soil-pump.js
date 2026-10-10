/* Still diagram (NESA flowchart, Life Skills): a plant-watering pump.
   Mechatronic systems (Life Skills) › Programming a mechatronic system. */
(() => {
  HSCAnim.define('mech-soil-pump', {
    still: true,
    title: 'Flowchart: water the plants when the soil is dry',
    alt: 'Flowchart. START. Decision: does the soil sensor say DRY? Yes: turn the pump on, then wait 10 seconds, then turn the pump off, then END. No: go straight to END.',
    layouts: {
      wide: { size: [440, 600], minWidth: 440 },
      tall: { size: [260, 600], minWidth: 260 }
    },
    setup(s) {
      const L = s.g(s.back);
      const narrow = s.compact;           // phone width: the same flowchart in a narrower frame
      const X = narrow ? 130 : 220;
      const dw = narrow ? 220 : 320, bw = narrow ? 190 : 260, tw = narrow ? 160 : 200;
      const start = s.node(s.root, { x: X, y: 40, w: tw, h: 56, shape: 'terminator', text: 'START', size: 16 });
      const dry = s.node(s.root, { x: X, y: 170, w: dw, h: 120, shape: 'decision', text: 'Soil sensor\nsays DRY?', size: 16 });
      const on = s.node(s.root, { x: X, y: 300, w: bw, h: 56, shape: 'process', text: 'turn pump on', size: 16 });
      const wait = s.node(s.root, { x: X, y: 390, w: bw, h: 56, shape: 'process', text: 'wait 10 seconds', size: 16 });
      const off = s.node(s.root, { x: X, y: 480, w: bw, h: 56, shape: 'process', text: 'turn pump off', size: 16 });
      const end = s.node(s.root, { x: X, y: 566, w: tw, h: 52, shape: 'terminator', text: 'END', size: 16 });
      const right = X + dw / 2 + 14;      // the No route runs down the right-hand side
      s.link(L, start, dry);
      s.link(L, dry, on, { label: 'Yes', labelSize: 15, labelAt: [X + 38, 250] });
      s.link(L, on, wait);
      s.link(L, wait, off);
      s.link(L, off, end);
      s.link(L, dry, s.port(end, 'right'), { from: 'right', via: [[right, 170], [right, 566]], label: 'No', labelSize: 15, labelAt: [X + dw / 2 + 2, 146] });
    }
  });
})();
