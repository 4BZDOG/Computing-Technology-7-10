/* Still diagram (concept): the netball club's entities, events and relationships.
   Convention: boxes are entities (things stored) and events; labelled lines show how they are related.
   Modelling networks › Entities, events and relationships (attributes, one-to-many). */
HSCAnim.define('net-entities-events-model', {
  still: true,
  title: 'Concept diagram: entities, events and relationships in a netball club',
  alt: 'Concept diagram of a netball club. Three entity boxes sit across the top. Team has the attributes team name and training day. Player has player ID, first name and team. Family has family ID and a made-up contact. A line from Team to Player is labelled has, and a line from Player back to Team is labelled belongs to. A line from Family to Player is labelled has. An Events box below lists Message sent (date, sender, text) and Training changed (old time, new time, date). Its line to Team is labelled changes, and its line to Player is labelled involves.',
  layout: { size: [730, 400], minWidth: 730 },
  setup(s) {
    const L = s.g(s.back);
    const team = s.node(s.root, { x: 105, y: 115, w: 160, h: 116, shape: 'card', tone: 'teal-t', size: 14, text: 'Team\nteam name\ntraining day' });
    const player = s.node(s.root, { x: 365, y: 115, w: 170, h: 116, shape: 'card', tone: 'sky-t', size: 14, text: 'Player\nplayer ID\nfirst name\nteam' });
    const family = s.node(s.root, { x: 625, y: 115, w: 160, h: 116, shape: 'card', tone: 'plum-t', size: 14, text: 'Family\nfamily ID\nmade-up contact' });
    const events = s.node(s.root, { x: 365, y: 290, w: 340, h: 116, shape: 'card', tone: 'mustard-t', size: 14, text: 'Events\nMessage sent: date, sender, text\nTraining changed: old time, new time, date' });

    s.link(L, team, player, { from: 'right', to: 'left', fromOff: -20, toOff: -20, label: 'has', labelSize: 13 });
    s.link(L, player, team, { from: 'left', to: 'right', fromOff: 20, toOff: 20, label: 'belongs to', labelSize: 13 });
    s.link(L, family, player, { from: 'left', to: 'right', label: 'has', labelSize: 13 });
    s.link(L, events, player, { from: 'top', to: 'bottom', label: 'involves', labelSize: 13 });
    s.link(L, events, team, { from: 'left', to: 'bottom', label: 'changes', labelSize: 13, labelAt: [105, 232] });
  }
});
