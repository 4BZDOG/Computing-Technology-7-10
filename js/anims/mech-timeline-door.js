/* Still diagram (timeline): three stages in how a device such as an automatic door changed.
   Mechatronic systems › How mechatronic systems have evolved. */
HSCAnim.define('mech-timeline-door', {
  still: true,
  title: 'Timeline: how an automatic door changed over time',
  alt: 'Three-stage timeline for an everyday device such as an automatic door, running from earlier on the left to later on the right. Stage 1, Mechanical (levers and timers), leads to Stage 2, Electronic (a sensor starts a motor), which leads to Stage 3, Computer-controlled (a microcontroller runs a program). Under each stage is the need or opportunity that the change met. Stage 1 met the need to save effort on routine tasks. Stage 2 met the need to respond to people without touching anything. Stage 3 gave the opportunity to change the job by changing the program. This is a simplified model of how automatic doors developed, not a precise history.',
  layout: { size: [720, 350], minWidth: 720 },
  setup(s) {
    const L = s.g(s.back);
    s.el('path', { d: 'M40 40 H680', class: 'pa-link', 'marker-end': 'url(#pa-arrow)' }, L);
    s.text(s.root, 'earlier', { x: 40, y: 24, anchor: 'start', cls: 'pa-name', size: 13.5 });
    s.text(s.root, 'later', { x: 680, y: 24, anchor: 'end', cls: 'pa-name', size: 13.5 });
    const b1 = s.node(s.root, { x: 135, y: 130, w: 180, h: 96, shape: 'card', tone: 'sheet', text: 'Mechanical\n(levers and timers)', size: 14 });
    const b2 = s.node(s.root, { x: 360, y: 130, w: 180, h: 96, shape: 'card', tone: 'sky-t', text: 'Electronic\n(a sensor starts\na motor)', size: 14 });
    const b3 = s.node(s.root, { x: 585, y: 130, w: 180, h: 96, shape: 'card', tone: 'teal-t', text: 'Computer-controlled\n(a microcontroller\nruns a program)', size: 14 });
    s.link(L, b1, b2, { from: 'right', to: 'left' });
    s.link(L, b2, b3, { from: 'right', to: 'left' });
    const c1 = s.node(s.root, { x: 135, y: 260, w: 200, h: 84, shape: 'card', tone: 'paper', text: 'Need met:\nsave effort on\nroutine tasks', size: 14 });
    const c2 = s.node(s.root, { x: 360, y: 260, w: 200, h: 84, shape: 'card', tone: 'paper', text: 'Need met:\nrespond to people\nwithout touching anything', size: 14 });
    const c3 = s.node(s.root, { x: 585, y: 260, w: 200, h: 84, shape: 'card', tone: 'paper', text: 'Opportunity:\nchange the job\nby changing the program', size: 14 });
    s.link(L, b1, c1, { dashed: true, head: false });
    s.link(L, b2, c2, { dashed: true, head: false });
    s.link(L, b3, c3, { dashed: true, head: false });
    s.text(s.root, 'Example device: an automatic door', { x: 360, y: 336, cls: 'pa-name', size: 13.5 });
  }
});
