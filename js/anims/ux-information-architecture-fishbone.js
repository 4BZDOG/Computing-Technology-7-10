/* Still diagram (concept diagram): a fishbone (cause-and-effect) diagram for a sign-up form that does not send.
   The head is the problem; each bone is a group of possible causes; a cause that is ruled out is crossed off.
   User Experience › Information architecture in practice. */
HSCAnim.define('ux-information-architecture-fishbone', {
  still: true,
  title: 'Fishbone diagram: the form does not send',
  alt: 'Fishbone diagram. The head, on the right, is the problem: Form does not send. A spine runs left to right into the head. Four bones join the spine, two above and two below. Top left, Form input has the causes Name box left empty and Year level not picked. Top right, Code has the causes Send not linked and Save step missing. Bottom left, Connection has the causes No internet, which is crossed off and marked ruled out, and Server is down. Bottom right, Device has the causes Old browser and Button too small.',
  layout: { size: [730, 340], minWidth: 730 },
  setup(s) {
    const SPINE_Y = 180;
    const bones = [
      { xj: 240, top: true, name: 'Form input', causes: [[0.3, 'Name box left empty'], [0.68, 'Year level not picked']] },
      { xj: 470, top: true, name: 'Code', causes: [[0.3, 'Send not linked'], [0.68, 'Save step missing']] },
      { xj: 240, top: false, name: 'Connection', causes: [[0.3, 'No internet', 'struck'], [0.68, 'Server is down']] },
      { xj: 470, top: false, name: 'Device', causes: [[0.3, 'Old browser'], [0.68, 'Button too small']] }
    ];

    // The spine, with an arrow into the head
    s.link(s.root, [20, SPINE_Y], [544, SPINE_Y], { straight: true });
    s.node(s.root, { x: 628, y: SPINE_Y, w: 164, h: 62, shape: 'process', tone: 'terra-t', text: 'Form does\nnot send' });

    bones.forEach(b => {
      // A bone runs from its category box to the spine
      const A = [b.xj - 90, b.top ? 72 : 288], B = [b.xj, SPINE_Y];
      s.el('path', { d: `M${A[0]} ${A[1]} L${B[0]} ${B[1]}`, class: 'pa-outline-line' }, s.root);
      s.node(s.root, { x: b.xj - 90, y: b.top ? 56 : 304, w: 136, h: 30, shape: 'process', tone: 'teal-t', text: b.name });

      // Each cause: a short tick off the bone, with its words above the tick
      b.causes.forEach(([t, text, mark]) => {
        const px = A[0] + t * (B[0] - A[0]), py = A[1] + t * (B[1] - A[1]);
        const w = s.measure(text, 13);
        const start = px - 6 - w, tickStart = start - 6;
        s.el('path', { d: `M${tickStart} ${py} H${px}`, class: 'pa-outline-thin', fill: 'none' }, s.root);
        s.text(s.root, text, { x: px - 6, y: py - 6, anchor: 'end', cls: mark ? 'pa-t pa-muted' : 'pa-t' });
        if (mark === 'struck') {
          // Crossed off: a line through the words, and a chip to the left to say it is ruled out
          s.el('path', { d: `M${start} ${py - 10.5} H${px - 6}`, class: 'pa-link is-bad' }, s.root);
          s.chip(s.root, 'ruled out', tickStart - 42, py, { size: 13 });
        }
      });
    });
  }
});
