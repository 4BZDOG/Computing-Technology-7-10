/* Still diagram (concept diagram): three small tables joined by their TeamID columns.
   The path from player P01 to team T1 to training event E01 is highlighted.
   User Experience › Modelling entities and attributes (the netball club example). */
HSCAnim.define('ux-model-entities-tables', {
  still: true,
  title: 'Three linked tables: finding the venue for player P01',
  alt: 'Three small tables joined by their TeamID columns. Top left, Training events: EventID E01, Venue Court 2, TeamID T1. Bottom left, Players: PlayerID P01, Position Goal shooter, TeamID T1; and PlayerID P02, Position Centre, TeamID T2. Right, Teams: TeamID T1, Team name Under 14 Blue, Training day Tuesday; and TeamID T2, Team name Under 16 Red, Training day Thursday. Lines join the TeamID column of each table to the matching team. The path from P01 to T1 to E01 is highlighted in green, showing that player P01 trains at Court 2.',
  layout: { size: [720, 290], minWidth: 720 },
  setup(s) {
    const RH = 28, HH = 26;

    // One table: a name bar, a header row (the TeamID column is tinted), then the rows.
    // Rows listed in `hl` are tinted green. Returns the y of each row's centre line.
    function table(o) {
      const W = o.cols.reduce((a, c) => a + c.w, 0);
      s.el('rect', { x: o.x, y: o.y, width: W, height: 28, class: 'f-sheet pa-outline' }, s.root);
      s.text(s.root, o.name, { x: o.x + 10, y: o.y + 14, anchor: 'start', valign: 'middle', cls: 'pa-node-t pa-strong', size: 14 });
      const top = o.y + 28;
      let cx = o.x;
      o.cols.forEach((c, i) => {
        s.el('rect', { x: cx, y: top, width: c.w, height: HH, class: (i === o.key ? 'f-mustard-t' : 'f-paper') + ' pa-outline-thin' }, s.root);
        s.text(s.root, c.head, { x: cx + c.w / 2, y: top + HH / 2, valign: 'middle', cls: 'pa-t pa-strong' });
        cx += c.w;
      });
      o.rows.forEach((row, r) => {
        const ry = top + HH + r * RH;
        const hl = !!(o.hl && o.hl.includes(r));
        let rx = o.x;
        o.cols.forEach((c, i) => {
          s.el('rect', { x: rx, y: ry, width: c.w, height: RH, class: (hl ? 'f-sage-t' : 'f-paper') + ' pa-outline-thin' }, s.root);
          s.text(s.root, row[i], { x: rx + c.w / 2, y: ry + RH / 2, valign: 'middle', cls: 'pa-t' });
          rx += c.w;
        });
      });
      return { W, mid: r => top + HH + r * RH + RH / 2 };
    }

    // Training events (top left): its TeamID is the right-hand column
    const ev = table({
      x: 20, y: 24, name: 'Training events', key: 2, hl: [0],
      cols: [{ head: 'EventID', w: 84 }, { head: 'Venue', w: 92 }, { head: 'TeamID', w: 72 }],
      rows: [['E01', 'Court 2', 'T1']]
    });
    // Players (bottom left): its TeamID is the right-hand column
    const pl = table({
      x: 20, y: 150, name: 'Players', key: 2, hl: [0],
      cols: [{ head: 'PlayerID', w: 84 }, { head: 'Position', w: 116 }, { head: 'TeamID', w: 72 }],
      rows: [['P01', 'Goal shooter', 'T1'], ['P02', 'Centre', 'T2']]
    });
    // Teams (right): its TeamID is the left-hand column, so the lines arrive on its left edge
    const tm = table({
      x: 380, y: 110, name: 'Teams', key: 0, hl: [0],
      cols: [{ head: 'TeamID', w: 72 }, { head: 'Team name', w: 138 }, { head: 'Training day', w: 112 }],
      rows: [['T1', 'Under 14 Blue', 'Tuesday'], ['T2', 'Under 16 Red', 'Thursday']]
    });

    const evW = 248, plW = 272, tmX = 380;
    // Lines join each TeamID column to the matching team. The path P01, T1, E01 is green.
    s.link(s.root, [20 + evW, ev.mid(0)], [tmX, tm.mid(0)], { from: 'right', to: 'left', mid: 330, cls: 'is-good', head: false });
    s.link(s.root, [20 + plW, pl.mid(0)], [tmX, tm.mid(0)], { from: 'right', to: 'left', mid: 318, cls: 'is-good', head: false });
    s.link(s.root, [20 + plW, pl.mid(1)], [tmX, tm.mid(1)], { from: 'right', to: 'left', mid: 340, head: false });

    s.text(s.root, 'Highlighted path: P01, then T1, then E01', { x: tmX, y: 266, anchor: 'start', cls: 'pa-t pa-strong' });
  }
});
