/* Still diagram (block diagram): human-controlled and autonomous loops side by side.
   Mechatronic systems › Human-controlled and autonomous systems. */
HSCAnim.define('mech-control-loops', {
  still: true,
  title: 'Block diagrams: human-controlled and autonomous systems',
  alt: 'Two loop diagrams side by side. Left, Human-controlled: a person holds a controller, which sends commands to a machine. A dashed line shows the person watching the machine. Right, Autonomous: a sensor sends data to a system that decides and acts, which drives a machine. A line loops from the machine back to the sensor, so the system senses again. The words No person in the loop sit under the right-hand diagram.',
  layout: { size: [720, 340], minWidth: 720 },
  setup(s) {
    const L = s.g(s.back);
    s.text(s.root, 'Human-controlled', { x: 0, y: 22, anchor: 'start', cls: 'pa-title' });
    s.text(s.root, 'Autonomous', { x: 380, y: 22, anchor: 'start', cls: 'pa-title' });
    s.el('path', { d: 'M360 40 V322', class: 'pa-section-line' }, L);
    // Left: a person sends commands
    s.folk(s.root, { at: { x: 50, y: 150 }, tone: 'teal' });
    s.text(s.root, 'person', { x: 50, y: 84, cls: 'pa-name', size: 13.5 });
    const ctrl = s.node(s.root, { x: 170, y: 110, w: 110, h: 44, shape: 'card', tone: 'mustard-t', text: 'Controller', size: 14 });
    const mach = s.node(s.root, { x: 170, y: 250, w: 120, h: 56, shape: 'card', tone: 'sage-t', text: 'Machine', size: 14 });
    s.link(L, [82, 110], ctrl, { from: 'right', to: 'left' });
    s.link(L, ctrl, mach, { from: 'bottom', to: 'top', label: 'commands', labelAt: [226, 178] });
    s.link(L, mach, [50, 158], { from: 'left', dashed: true, label: 'watches', labelAt: [50, 206] });
    // Right: a sensor feeds a system that decides and acts, with no person
    const sens = s.node(s.root, { x: 550, y: 100, w: 120, h: 44, shape: 'card', tone: 'sky-t', text: 'Sensor', size: 14 });
    const sys = s.node(s.root, { x: 550, y: 180, w: 150, h: 56, shape: 'card', tone: 'plum-t', text: 'System\ndecides and acts', size: 14 });
    const amach = s.node(s.root, { x: 550, y: 262, w: 120, h: 50, shape: 'card', tone: 'sage-t', text: 'Machine', size: 14 });
    s.link(L, sens, sys, { from: 'bottom', to: 'top', label: 'data', labelAt: [598, 137] });
    s.link(L, sys, amach, { from: 'bottom', to: 'top', label: 'acts', labelAt: [598, 222] });
    s.link(L, amach, sens, { from: 'right', to: 'right', via: [[670, 262], [670, 100]], label: 'senses\nagain', labelAt: [672, 182] });
    s.text(s.root, 'No person in the loop', { x: 550, y: 318, cls: 'pa-name', size: 13.5 });
  }
});
