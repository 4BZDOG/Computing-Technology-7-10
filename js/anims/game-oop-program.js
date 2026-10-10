/* Still diagram (class diagram): the Enemy class and two objects made from it.
   Creating Games and Simulations › Extending Object-Oriented Programs. */
(() => {
  HSCAnim.define('game-oop-program', {
    still: true,
    title: 'Class diagram: Enemy and two objects made from it',
    alt: 'Class diagram. The class Enemy has the attributes name and health, and the methods take_hit(damage) and is_defeated(). Two objects, goblin and troll, are each made from Enemy by a dashed arrow. The goblin object holds name Goblin and health 10. The troll object holds name Troll and health 25.',
    layout: { size: [600, 380], minWidth: 600 },
    setup(s) {
      const L = s.g(s.back);
      const cls = s.classBox(s.root, { x: 300, y: 110, w: 260, name: 'Enemy', attrs: ['name', 'health'], methods: ['take_hit(damage)', 'is_defeated()'] });
      const goblin = s.node(s.root, { x: 130, y: 320, w: 200, h: 74, shape: 'process', text: 'goblin : Enemy\nname = "Goblin"\nhealth = 10' });
      const troll = s.node(s.root, { x: 470, y: 320, w: 200, h: 74, shape: 'process', text: 'troll : Enemy\nname = "Troll"\nhealth = 25' });
      // Each object is made from the class: a dashed arrow up to the class box
      s.link(L, goblin, cls, { from: 'top', to: 'bottom', toOff: -60, dashed: true, label: 'made from', labelSize: 13, labelAt: [185, 210] });
      s.link(L, troll, cls, { from: 'top', to: 'bottom', toOff: 60, dashed: true, label: 'made from', labelSize: 13, labelAt: [415, 210] });
    }
  });
})();
