/* Still diagram (class diagram): the Player class and two objects made from it.
   Apps and web software › Object-oriented language features. */
(() => {
  HSCAnim.define('web-class-sam-priya', {
    still: true,
    title: 'Class diagram: the Player class and two objects',
    alt: 'Class diagram. A class box named Player has three parts: the name Player, the attributes name and score, and the method add_points(points). Two object boxes sit below it. Each is joined to the class by a dashed line labelled made from. The Sam object has name = "Sam" and score = 5. The Priya object has name = "Priya" and score = 3.',
    layout: { size: [560, 336], minWidth: 560 },
    setup(s) {
      const L = s.g(s.back);
      const cls = s.classBox(s.root, { x: 280, y: 74, w: 240, size: 14, name: 'Player', attrs: ['name', 'score'], methods: ['add_points(points)'] });
      const sam = s.node(s.root, { x: 130, y: 262, w: 210, h: 84, shape: 'card', tone: 'sheet', text: 'Sam : Player\nname = "Sam"\nscore = 5', size: 14 });
      const priya = s.node(s.root, { x: 430, y: 262, w: 210, h: 84, shape: 'card', tone: 'sheet', text: 'Priya : Player\nname = "Priya"\nscore = 3', size: 14 });
      // Each object is made from the class: the dashed arrow points up to the blueprint
      s.link(L, sam, cls, { from: 'top', to: 'bottom', dashed: true, label: 'made from', labelSize: 13, labelAt: [205, 176] });
      s.link(L, priya, cls, { from: 'top', to: 'bottom', dashed: true, label: 'made from', labelSize: 13, labelAt: [355, 176] });
    }
  });
})();
