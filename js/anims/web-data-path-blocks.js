/* Still diagram (block diagram): the five parts of the data path in an app.
   Apps and web software › Inputs, storage, transmission and outputs. */
(() => {
  // A block is a card. Its tone shows its role: blush for input and output, sky for
  // transmission, mustard for storage (a data store), paper for process.
  const BLOCK = (s, x, y, text, tone) => s.node(s.root, { x, y, w: 112, h: 52, shape: 'card', tone, text, size: 14 });
  const CAP = (s, x, text) => s.text(s.root, text, { x, y: 112, size: 13, cls: 'pa-t', valign: 'middle', lh: 1.3 });

  HSCAnim.define('web-data-path-blocks', {
    still: true,
    title: 'Block diagram: the data path in the Homework Tracker app',
    alt: 'Block diagram of one task in an app. Five blocks run left to right, joined by arrows. Input: Maya types a task and taps Save. Transmission: the task travels from the phone to the server. Storage: the server saves the task in a database. Process: the app works out how many days are left before Friday. Output: the screen shows “Science report, due in 3 days”. A phone sits under Input and a server sits under Storage, joined by a two-way link labelled the internet.',
    layout: { size: [716, 264], minWidth: 716 },
    setup(s) {
      const L = s.g(s.back);
      const X = [70, 214, 358, 502, 646];
      const blocks = [
        BLOCK(s, X[0], 44, 'Input', 'blush-t'),
        BLOCK(s, X[1], 44, 'Transmission', 'sky-t'),
        BLOCK(s, X[2], 44, 'Storage', 'mustard-t'),
        BLOCK(s, X[3], 44, 'Process', 'paper'),
        BLOCK(s, X[4], 44, 'Output', 'blush-t'),
      ];
      // Arrows show the path the data takes, left to right
      for (let i = 0; i < blocks.length - 1; i++) s.link(L, blocks[i], blocks[i + 1], { from: 'right', to: 'left' });

      CAP(s, X[0], 'Maya types a task\nand taps Save.');
      CAP(s, X[1], 'The task travels\nfrom the phone\nto the server.');
      CAP(s, X[2], 'The server saves\nthe task in a\ndatabase.');
      CAP(s, X[3], 'The app works out\nhow many days are\nleft before Friday.');
      CAP(s, X[4], 'The screen shows\n“Science report,\ndue in 3 days”.');

      // The phone and the server, joined by a link that carries the data
      const phone = s.device(s.root, { type: 'phone', label: 'Maya’s phone', x: X[0], y: 196, w: 20, h: 42 });
      const server = s.device(s.root, { type: 'server', label: 'Server', x: X[2], y: 196, w: 40, h: 40 });
      s.link(L, phone, server, { from: 'right', to: 'left', both: true, label: 'the internet', labelSize: 13, labelAt: [X[1], 196] });
    }
  });
})();
