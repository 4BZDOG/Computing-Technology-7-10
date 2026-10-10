/* Still diagram (concept): a stakeholder map, with the solution at the centre and the groups of stakeholders around it.
   Project Guide › Defining the problem and the users. */
HSCAnim.define('pg-stakeholder-map', {
  still: true,
  title: 'Stakeholder map: the solution and the people around it',
  alt: 'Stakeholder map. The solution is in the centre. Four labelled boxes surround it, each joined to it by a line. Top left, Users: the people who use the solution. Top right, Helpers: who support the work. Bottom left, Decision-makers: who approve the solution. Bottom right, People affected: who are not users.',
  layout: { size: [560, 340], minWidth: 560 },
  setup(s) {
    const L = s.g(s.back);
    const sol = s.node(s.root, { x: 280, y: 180, w: 180, h: 60, shape: 'card', tone: 'teal', text: 'The solution', size: 15 });
    const box = (x, y, name, desc, tone) => {
      const g = s.node(s.root, { x, y, w: 200, h: 60, shape: 'card', tone, text: '' });
      s.text(s.root, name, { x, y: y - 8, cls: 'pa-t pa-strong', size: 15 });
      s.text(s.root, desc, { x, y: y + 13, cls: 'pa-t', size: 13.5 });
      return g;
    };
    const users = box(125, 80, 'Users', 'the people who use it', 'teal-t');
    const helpers = box(435, 80, 'Helpers', 'who support the work', 'sage-t');
    const deciders = box(125, 280, 'Decision-makers', 'who approve the solution', 'plum-t');
    const affected = box(435, 280, 'People affected', 'who are not users', 'mustard-t');
    s.link(L, sol, users, { straight: true, head: false });
    s.link(L, sol, helpers, { straight: true, head: false });
    s.link(L, sol, deciders, { straight: true, head: false });
    s.link(L, sol, affected, { straight: true, head: false });
  }
});
