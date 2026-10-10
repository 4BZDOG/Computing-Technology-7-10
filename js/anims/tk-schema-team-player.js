/* Still diagram (two linked tables): Team and Player for a sports club.
   Each table is a box with its name on top and one field per line. TeamID is the primary key
   of Team and the foreign key (FK) of Player. One team has many players.
   Course Toolkit › Data modelling › Worked example. */
HSCAnim.define('tk-schema-team-player', {
  still: true,
  title: 'Two linked tables: Team and Player',
  alt: 'Two linked tables. Team has three fields: TeamID, marked PK for primary key; TeamName; and Coach. Player has four fields: PlayerID, marked PK; PlayerName; Position; and TeamID, marked FK for foreign key. A line joins Team and Player at TeamID. The 1 is at the Team end and many is at the Player end, so one team has many players.',
  layout: { size: [540, 200], minWidth: 540 },
  layouts: { tall: { size: [300, 316], minWidth: 300 } },
  setup(s) {
    const wide = !s.compact;
    const w = wide ? 190 : 200;
    const team = s.tableBox(s.root, {
      x: 20, y: wide ? 40 : 10, w, name: 'Team', keys: 'pk',
      fields: [{ name: 'TeamID', key: 'P' }, 'TeamName', 'Coach']
    });
    const player = s.tableBox(s.root, {
      x: wide ? 330 : 20, y: wide ? 40 : 160, w, name: 'Player', keys: 'pk',
      fields: [{ name: 'PlayerID', key: 'P' }, 'PlayerName', 'Position', { name: 'TeamID', key: 'F' }]
    });
    if (wide) {
      // Team on the left, Player on the right: the line runs across the gap
      s.relation(s.root, { t: team, f: 'TeamID', side: 'right' }, { t: player, f: 'TeamID', side: 'left' }, { one: 'a', many: 'crow' });
      s.chip(s.root, 'many', 300, 146, { size: 13 });
    } else {
      // Phone: Player sits under Team, and the line runs down their right-hand edges
      s.relation(s.root, { t: team, f: 'TeamID', side: 'right' }, { t: player, f: 'TeamID', side: 'right' }, { one: 'a', many: 'crow', mid: 240 });
      s.chip(s.root, 'many', 268, 265, { size: 13 });
    }
  }
});
