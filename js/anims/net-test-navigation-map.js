/* Still diagram (graph): the club app's navigation map, seven screens and their links.
   Convention: each screen is a node (a box); each link is a line labelled with the taps it takes.
   Modelling networks › Navigation maps and their efficiency (paths, steps, a proposed shortcut). */
HSCAnim.define('net-test-navigation-map', {
  still: true,
  title: 'Graph: the club app’s navigation map',
  alt: 'Navigation map of the club app, drawn as a graph with seven labelled screens: Home, Schedule, Training, Messages, Settings, Profile and Contact. Every link is labelled 1 tap. Home links directly to Schedule, Training, Messages and Settings. Settings links to Profile, and Profile links to Contact. These three links from Home to Contact are coloured green, which makes three taps. A dashed line runs over the top of the map from Home straight to Contact, labelled Proposed shortcut: 1 tap.',
  layout: { size: [730, 400], minWidth: 730 },
  setup(s) {
    const L = s.g(s.back);
    const scr = (label, x, y, tone) => s.node(s.root, { x, y, w: 110, h: 46, shape: 'card', tone, size: 14, text: label });
    const home = scr('Home', 85, 200, 'teal-t');
    const sched = scr('Schedule', 300, 60);
    const train = scr('Training', 300, 140);
    const msgs = scr('Messages', 300, 220);
    const sets = scr('Settings', 300, 300);
    const prof = scr('Profile', 480, 300);
    const cont = scr('Contact', 660, 300, 'sage-t');

    const tap = (a, b, o) => s.link(L, a, b, Object.assign({ label: '1 tap', labelSize: 13, from: 'right', to: 'left' }, o));
    tap(home, sched, { labelAt: [220, 60] });
    tap(home, train, { labelAt: [220, 140] });
    tap(home, msgs, { labelAt: [220, 220] });
    const hi = [
      s.link(L, home, sets, { from: 'bottom', to: 'left', via: [[85, 300]], cls: 'is-good', label: '1 tap', labelSize: 13, labelAt: [165, 300] }),
      s.link(L, sets, prof, { from: 'right', to: 'left', cls: 'is-good', label: '1 tap', labelSize: 13 }),
      s.link(L, prof, cont, { from: 'right', to: 'left', cls: 'is-good', label: '1 tap', labelSize: 13 })
    ];
    hi.forEach(el => { el.style.strokeWidth = '3.2'; });
    s.link(L, home, cont, { from: 'top', to: 'top', via: [[85, 22], [660, 22]], dashed: true, label: 'Proposed shortcut: 1 tap', labelSize: 13, labelAt: [380, 22] });
    s.text(s.root, 'Green: today’s path, three taps. Dashed: the proposed shortcut.', { x: 365, y: 378, cls: 'pa-t pa-soft', size: 13 });
  }
});
