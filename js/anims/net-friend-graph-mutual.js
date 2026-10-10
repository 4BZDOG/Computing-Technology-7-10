/* Still diagram (graph): a friend group of six people, with mutual friends highlighted.
   Convention: circles are people (nodes); straight lines are friendships (links).
   Connecting people and systems › Social networks as graphs (friends of friends). */
HSCAnim.define('net-friend-graph-mutual', {
  still: true,
  title: 'Graph: a friend group with two mutual friends highlighted',
  alt: 'Graph of six people, A to F, joined by six links: A to B, A to C, B to D, C to D, D to E and E to F. A and D are shaded teal. A and D have no link between them, but they share two friends, B and C, which are shaded amber and labelled as mutual friends. E and F sit to the right of D, with E linked to D and F linked to E.',
  layout: { size: [640, 330], minWidth: 640 },
  setup(s) {
    const n = (id, x, y, tone) => ({ id, x, y, r: 34, label: id, tone });
    const nodes = [n('A', 110, 170, 'teal'), n('B', 250, 90, 'mustard-t'), n('C', 250, 250, 'mustard-t'), n('D', 400, 170, 'teal'), n('E', 520, 250), n('F', 600, 110)];
    const e = (a, b) => ({ a, b });
    s.graph(s.root, { nodes, edges: [e('A', 'B'), e('A', 'C'), e('B', 'D'), e('C', 'D'), e('D', 'E'), e('E', 'F')] });
    s.chip(s.root, 'mutual friend', 250, 34, { size: 13 });
    s.chip(s.root, 'mutual friend', 250, 300, { size: 13 });
    s.chip(s.root, 'not direct friends', 250, 170, { size: 13 });
  }
});
