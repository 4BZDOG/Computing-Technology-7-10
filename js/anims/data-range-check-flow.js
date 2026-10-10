/* Flowchart: a range check on the number of sports played (a whole number from 0 to 10).
   Analysing data › Collecting and validating data. Symbols: terminator, I/O, decision, process. */
HSCAnim.define('data-range-check-flow', {
  still: true,
  title: 'Flowchart: range check on the number of sports played',
  alt: 'Flowchart. START, then input: enter number of sports played. Then the decision: whole number from 0 to 10? If No, show error and ask again, which loops back up to the input. If Yes, save answer, then END. The wrong value is never saved.',
  layouts: {
    wide: { size: [440, 384] },
    tall: { size: [260, 384] }
  },
  setup(s) {
    const L = s.g(s.back);
    const wide = !s.compact;
    const X = wide ? 150 : 80, BW = wide ? 200 : 140, TW = wide ? 170 : 120;
    const XL = wide ? 350 : 218, LW = wide ? 124 : 76;
    const HS = [38, 46, 84, 46, 38], GAP = 26;
    let y = 14;
    const c = HS.map(h => { const m = y + h / 2; y += h + GAP; return m; });
    const [cS, cI, cD, cSave, cE] = c;
    const start = s.node(s.root, { x: X, y: cS, w: TW, h: 38, shape: 'terminator', text: 'START' });
    const input = s.node(s.root, { x: X, y: cI, w: BW, h: 46, shape: 'io', text: 'Enter number of\nsports played' });
    const dec = s.node(s.root, { x: X, y: cD, w: BW, h: 84, shape: 'decision', text: 'Whole number\nfrom 0 to 10?' });
    const save = s.node(s.root, { x: X, y: cSave, w: BW, h: 46, text: 'Save answer' });
    const end = s.node(s.root, { x: X, y: cE, w: TW, h: 38, shape: 'terminator', text: 'END' });
    const err = s.node(s.root, { x: XL, y: cD, w: LW, h: 60, text: wide ? 'Show error\nand ask again' : 'Show\nerror and\nask again' });
    s.link(L, start, input);
    s.link(L, input, dec);
    s.link(L, dec, save, { label: 'Yes', labelAt: [X + 26, (cD + 42 + cSave - 23) / 2], labelSize: 13 });
    s.link(L, save, end);
    s.link(L, [X + BW / 2, cD], [XL - LW / 2, cD], { label: 'No', labelAt: [(X + BW / 2 + XL - LW / 2) / 2, cD - 14], labelSize: 13 });
    // The loop back: up from the error box to the input, then into the input's right edge (the I/O slant)
    s.link(L, [XL, cD - 30], [X + BW / 2 - 8, cI], { via: [[XL, cI]] });
  }
});
