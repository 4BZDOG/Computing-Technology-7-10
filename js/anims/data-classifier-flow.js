/* Flowchart: how a classifier is built and checked (collect, train, test, then decide).
   Analysing data › Classifiers and machine learning. Symbols: terminator, process, decision. */
HSCAnim.define('data-classifier-flow', {
  still: true,
  title: 'Flowchart: building and checking a classifier',
  alt: 'Flowchart. START, then collect labelled examples, then train, then test. Then the decision: accurate enough? If Yes, use and check, then END. If No, collect more examples, which loops back up to train. The loop arrow runs from the collect more examples box back to train, so the model is trained again on the extra examples.',
  layouts: {
    wide: { size: [440, 528] },
    tall: { size: [260, 528] }
  },
  setup(s) {
    const L = s.g(s.back);
    const wide = !s.compact;
    const X = wide ? 150 : 80, BW = wide ? 200 : 140, TW = wide ? 170 : 120;
    const XL = wide ? 350 : 218, LW = wide ? 124 : 76;
    // Stack the symbols top to bottom with an even gap between them
    const HS = [38, 46, 46, 46, 84, 46, 38], GAP = 26;
    let y = 14;
    const c = HS.map(h => { const m = y + h / 2; y += h + GAP; return m; });
    const [cS, cC, cT, cX, cD, cU, cE] = c;
    const start = s.node(s.root, { x: X, y: cS, w: TW, h: 38, shape: 'terminator', text: 'START' });
    const collect = s.node(s.root, { x: X, y: cC, w: BW, h: 46, text: 'collect labelled\nexamples' });
    const train = s.node(s.root, { x: X, y: cT, w: BW, h: 46, text: 'train' });
    const test = s.node(s.root, { x: X, y: cX, w: BW, h: 46, text: 'test' });
    const dec = s.node(s.root, { x: X, y: cD, w: BW, h: 84, shape: 'decision', text: 'accurate\nenough?' });
    const use = s.node(s.root, { x: X, y: cU, w: BW, h: 46, text: 'use and check' });
    const end = s.node(s.root, { x: X, y: cE, w: TW, h: 38, shape: 'terminator', text: 'END' });
    const loop = s.node(s.root, { x: XL, y: cD, w: LW, h: 60, text: wide ? 'collect more\nexamples' : 'collect\nmore\nexamples' });
    s.link(L, start, collect);
    s.link(L, collect, train);
    s.link(L, train, test);
    s.link(L, test, dec);
    s.link(L, dec, use, { label: 'Yes', labelAt: [X + 26, (cD + 42 + cU - 23) / 2], labelSize: 13 });
    s.link(L, use, end);
    // No: out of the right corner, into "collect more examples", then back up to "train"
    s.link(L, [X + BW / 2, cD], [XL - LW / 2, cD], { label: 'No', labelAt: [(X + BW / 2 + XL - LW / 2) / 2, cD - 14], labelSize: 13 });
    s.link(L, [XL, cD - 30], [X + BW / 2, cT], { via: [[XL, cT]] });
  }
});
