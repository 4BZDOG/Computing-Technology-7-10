/* Still diagram (spreadsheet grid): the made-up sports day list, with cell C6 highlighted.
   Columns are lettered across the top, rows are numbered down the side.
   Course Toolkit › Spreadsheets. */
HSCAnim.define('tk-spreadsheet-grid', {
  still: true,
  title: 'Spreadsheet grid with cell C6 highlighted',
  alt: 'Spreadsheet grid. Column letters A, B and C run across the top, and row numbers 1 to 6 run down the side. Row 1 holds the headings Name, Team and Score. Row 2: Ava, Red, 14. Row 3: Ben, Blue, 9. Row 4: Chloe, Red, 17. Row 5: Dev, Green, 11. Row 6: Ella, Blue, 20. Cell C6, which holds 20, is highlighted.',
  layout: { size: [300, 262], minWidth: 300 },
  setup(s) {
    const RH = 32, HH = 28, RW = 40, CW = 84;
    const X = c => RW + c * CW;                 // left edge of column c (0 = A)
    const Y = r => HH + (r - 1) * RH;           // top edge of row r (1 to 6)
    const rows = [
      ['Name', 'Team', 'Score'],
      ['Ava', 'Red', '14'],
      ['Ben', 'Blue', '9'],
      ['Chloe', 'Red', '17'],
      ['Dev', 'Green', '11'],
      ['Ella', 'Blue', '20']
    ];
    const grid = s.g(s.root);

    // Corner, column letters and row numbers (the headers are shaded)
    s.el('rect', { x: 0, y: 0, width: RW, height: HH, class: 'f-sheet pa-grow' }, grid);
    ['A', 'B', 'C'].forEach((letter, c) => {
      s.el('rect', { x: X(c), y: 0, width: CW, height: HH, class: (c === 2 ? 'f-mustard-t' : 'f-sheet') + ' pa-grow' }, grid);
      s.text(grid, letter, { x: X(c) + CW / 2, y: HH / 2, valign: 'middle', cls: 'pa-node-t pa-strong', size: 14 });
    });

    rows.forEach((cells, i) => {
      const r = i + 1, y = Y(r);
      s.el('rect', { x: 0, y, width: RW, height: RH, class: (r === 6 ? 'f-mustard-t' : 'f-sheet') + ' pa-grow' }, grid);
      s.text(grid, String(r), { x: RW / 2, y: y + RH / 2, valign: 'middle', cls: 'pa-node-t pa-strong', size: 14 });
      cells.forEach((value, c) => {
        const hi = r === 6 && c === 2;          // cell C6
        const cell = s.el('rect', { x: X(c), y, width: CW, height: RH, class: (hi ? 'f-mustard-t' : 'f-paper') + ' pa-grow' }, grid);
        if (hi) { cell.style.stroke = 'var(--pa-ink)'; cell.style.strokeWidth = '2.8'; }
        const numbers = c === 2;                // numbers sit on the right, as in a spreadsheet
        s.text(grid, value, {
          x: numbers ? X(c) + CW - 8 : X(c) + 8,
          y: y + RH / 2, anchor: numbers ? 'end' : 'start', valign: 'middle',
          cls: 'pa-node-t' + (r === 1 || hi ? ' pa-strong' : ''), size: 14
        });
      });
    });

    s.chip(s.root, 'C6 holds 20: Ella’s score', 150, 244, { size: 13 });
  }
});
