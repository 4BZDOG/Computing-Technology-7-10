/* Still diagram (graph): the five-device home network from the worked example.
   Convention: circles are nodes (devices); straight lines are links (direct connections), labelled with their pair.
   Connecting people and systems › Graph theory in network models. */
HSCAnim.define('net-five-node-graph', {
  still: true,
  title: 'Graph: five devices joined by five links',
  alt: 'Graph of a home network with five nodes. Router (R) is in the centre. Phone (P) is at the top left, Laptop (L) at the top right, Printer (Pr) at the lower left and Tablet (T) at the bottom. Five straight links join them: R to P, R to L, R to Pr, L to T and P to T. Every link joins exactly two nodes.',
  layout: { size: [580, 390], minWidth: 580 },
  setup(s) {
    const n = (id, label, x, y) => ({ id, x, y, r: 40, label: `${label}\n(${id})`, tone: id === 'R' ? 'teal-t' : undefined });
    const nodes = [n('R', 'Router', 280, 190), n('P', 'Phone', 120, 80), n('L', 'Laptop', 440, 80), n('Pr', 'Printer', 100, 270), n('T', 'Tablet', 280, 320)];
    const e = (a, b, dx, dy) => ({ a, b, label: a + '–' + b, dx: dx || 0, dy: dy || 0 });
    s.graph(s.root, { nodes, edges: [e('R', 'P'), e('R', 'L'), e('R', 'Pr', 0, 8), e('L', 'T'), e('P', 'T')] });
  }
});
