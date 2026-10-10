/* Still diagram (sociogram): six classmates, with an arrow from each person to the person they chose.
   Convention: circles are people (nodes); an arrow runs from the person who chose to the person chosen.
   Connecting people and systems › Sociograms: mapping who connects to whom. */
HSCAnim.define('net-sociogram-choices', {
  still: true,
  title: 'Sociogram: who chose whom in a class of six',
  alt: 'Sociogram of six classmates, A to F, drawn as circles with arrows showing who chose whom. A chose B and B chose A, so two curved arrows run between them. C chose B. D chose C. E chose D, and E also chose B. No arrow points to E from anyone. F has no arrows in or out, so F is labelled isolated.',
  layout: { size: [640, 340], minWidth: 640 },
  setup(s) {
    const n = (id, x, y) => ({ id, x, y, r: 32, label: id });
    const nodes = [n('A', 140, 110), n('B', 320, 70), n('C', 500, 110), n('D', 500, 260), n('E', 320, 290), n('F', 140, 260)];
    const e = (a, b, curve) => ({ a, b, curve: curve || 0 });
    // a → b means a chose b. The two curved edges (A and B) bend to opposite sides.
    s.graph(s.root, { directed: true, nodes, edges: [e('A', 'B', 26), e('B', 'A', 26), e('C', 'B'), e('D', 'C'), e('E', 'D'), e('E', 'B')] });
    s.chip(s.root, 'isolated', 140, 318, { size: 13 });
  }
});
