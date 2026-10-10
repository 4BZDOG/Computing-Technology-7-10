/* Still diagram (class and object boxes): the Player class from the page, with three objects
   made from it. Developing Apps and Web Software › Object-Oriented Features Explained. */
HSCAnim.define('web-oop-features-explained-objects', {
  still: true,
  title: 'Class and objects: the Player class with three objects',
  alt: 'Class diagram. A class box named Class: Player has the attributes name and score and the method add_points(points). Three arrows lead from it to three object boxes. Object: Sam has name "Sam" and score 5. Object: Ali has name "Ali" and score 3. Object: Lee has name "Lee" and score 0.',
  layout: { size: [600, 330], minWidth: 600 },
  setup(s) {
    const L = s.g(s.back);
    const cls = s.classBox(s.root, { x: 300, y: 84, w: 260, size: 14, name: 'Class: Player', attrs: ['name', 'score'], methods: ['add_points(points)'] });
    [
      { x: 110, name: 'Sam', score: 5 },
      { x: 300, name: 'Ali', score: 3 },
      { x: 490, name: 'Lee', score: 0 }
    ].forEach(o => {
      const obj = s.node(s.root, { x: o.x, y: 272, w: 170, h: 84, shape: 'card', tone: 'sheet', size: 14, text: `Object: ${o.name}\nname = "${o.name}"\nscore = ${o.score}` });
      s.link(L, cls, obj, { from: 'bottom', to: 'top' });
    });
  }
});
