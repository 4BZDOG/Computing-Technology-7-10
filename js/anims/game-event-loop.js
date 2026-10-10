/* Still diagram (flowchart): the event loop of a game.
   Creating Games and Simulations › Event Loops and Event-Driven Programming. */
(() => {
  const T = (s, x, y, text, w = 150) => s.node(s.root, { x, y, w, h: 42, shape: 'terminator', text });
  const P = (s, x, y, text, w = 220, h = 44) => s.node(s.root, { x, y, w, h, shape: 'process', text });
  const D = (s, x, y, text, w = 190) => s.node(s.root, { x, y, w, h: 72, shape: 'decision', text });

  HSCAnim.define('game-event-loop', {
    still: true,
    title: 'Flowchart: the event loop of a game',
    alt: 'Flowchart. START, then get the next event. Is it quit? Yes: END. No: run the handler for this event, which returns to get the next event.',
    layout: { size: [560, 360], minWidth: 560 },
    setup(s) {
      const X = 170, L = s.g(s.back);
      const start = T(s, X, 34, 'START');
      const get = P(s, X, 104, 'get the next event', 230);
      const quit = D(s, X, 196, 'is it quit?');
      const end = T(s, X, 300, 'END');
      const handle = P(s, 420, 196, 'run the handler\nfor this event', 200, 56);
      s.link(L, start, get);
      s.link(L, get, quit);
      s.link(L, quit, end, { label: 'Yes', labelSize: 13, labelAt: [X + 22, 258] });
      s.link(L, quit, handle, { from: 'right', to: 'left', label: 'No', labelSize: 13, labelAt: [X + 135, 180] });
      s.link(L, handle, get, { from: 'top', to: 'right' });
    }
  });
})();
