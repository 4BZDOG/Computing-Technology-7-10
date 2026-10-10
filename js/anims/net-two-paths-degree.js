/* Still diagram (graph): two paths from the printer to the tablet, with each node's degree written beside it.
   Convention: circles are nodes; straight lines are links; degree = the number of links that touch a node.
   Connecting people and systems › Node degree and paths between nodes. */
HSCAnim.define('net-two-paths-degree', {
  still: true,
  title: 'Graph: two paths from the printer to the tablet, with node degrees',
  alt: 'Graph of the same five devices with the two paths from the printer (Pr) to the tablet (T) in two colours. Route 1, in green, goes Printer to Router to Laptop to Tablet and uses three links. Route 2, in purple, goes Printer to Router to Phone to Tablet and also uses three links. Both routes start with the printer to router link, which is drawn in grey. The degree of each node is written beside it: Router 3, Phone 2, Laptop 2, Printer 1 and Tablet 2.',
  layout: { size: [580, 452], minWidth: 580 },
  setup(s) {
    const n = (id, label, x, y) => ({ id, x, y, r: 40, label: `${label}\n(${id})`, tone: id === 'R' ? 'teal-t' : undefined });
    const nodes = [n('R', 'Router', 280, 190), n('P', 'Phone', 120, 80), n('L', 'Laptop', 440, 80), n('Pr', 'Printer', 100, 270), n('T', 'Tablet', 280, 320)];
    const e = (a, b, cls) => ({ a, b, cls });
    // Edge order: R-P, R-L, R-Pr, L-T, P-T
    const g = s.graph(s.root, { nodes, edges: [e('R', 'P'), e('R', 'L', 'is-good'), e('R', 'Pr'), e('L', 'T', 'is-good'), e('P', 'T')] });
    // Route 2 (Printer, Router, Phone, Tablet) is drawn in the purple token; route 1 is green (is-good)
    [0, 4].forEach(i => { g.edges[i].style.stroke = 'var(--pa-plum)'; g.edges[i].style.strokeWidth = '3.2'; });
    [1, 3].forEach(i => { g.edges[i].style.strokeWidth = '3.2'; });

    const deg = [['P', 2, 'end', 72, 80], ['L', 2, 'start', 488, 80], ['Pr', 1, 'middle', 100, 332], ['T', 2, 'middle', 280, 380], ['R', 3, 'middle', 280, 250]];
    deg.forEach(([, d, anchor, x, y]) => s.text(s.root, `degree ${d}`, { x, y, anchor, cls: 'pa-t pa-strong', size: 13 }));

    s.text(s.root, 'Route 1 (green): Printer, Router, Laptop, Tablet. Three links.', { x: 20, y: 400, anchor: 'start', cls: 'pa-t', size: 13 });
    s.text(s.root, 'Route 2 (purple): Printer, Router, Phone, Tablet. Three links.', { x: 20, y: 420, anchor: 'start', cls: 'pa-t', size: 13 });
    s.text(s.root, 'Grey: the printer to router link, which both routes share.', { x: 20, y: 440, anchor: 'start', cls: 'pa-t', size: 13 });
  }
});
