/* Still diagram (block diagram): the three parts of a mechatronic system.
   Mechatronic systems › What mechatronic systems are. */
HSCAnim.define('mech-sense-decide-act', {
  still: true,
  title: 'Block diagram: sensor, microcontroller and actuator',
  alt: 'Block diagram of the hands-free bin. Three boxes sit in a row from left to right: Sensor (distance), then Microcontroller (program), then Actuator (motor and lid). Arrows point from the sensor to the microcontroller and from the microcontroller to the actuator. Above the boxes the words Sense, Decide and Act name each job. A Power (battery) box sits below, with dashed lines to all three parts.',
  layout: { size: [700, 300], minWidth: 700 },
  setup(s) {
    const L = s.g(s.back);
    const sensor = s.node(s.root, { x: 105, y: 130, w: 180, h: 96, shape: 'card', tone: 'sky-t', text: 'Sensor\n(distance)', size: 14 });
    const mcu = s.node(s.root, { x: 350, y: 130, w: 200, h: 96, shape: 'card', tone: 'plum-t', text: 'Microcontroller\n(program)', size: 14 });
    const act = s.node(s.root, { x: 595, y: 130, w: 180, h: 96, shape: 'card', tone: 'sage-t', text: 'Actuator\n(motor and lid)', size: 14 });
    const pow = s.node(s.root, { x: 350, y: 258, w: 240, h: 54, shape: 'card', tone: 'teal-t', text: 'Power (battery)', size: 14 });
    s.link(L, sensor, mcu, { from: 'right', to: 'left' });
    s.link(L, mcu, act, { from: 'right', to: 'left' });
    s.link(L, pow, sensor, { from: 'left', to: 'bottom', dashed: true });
    s.link(L, pow, mcu, { from: 'top', to: 'bottom', dashed: true });
    s.link(L, pow, act, { from: 'right', to: 'bottom', dashed: true });
    s.text(s.root, 'Sense', { x: 105, y: 80, cls: 'pa-name', size: 14 });
    s.text(s.root, 'Decide', { x: 350, y: 80, cls: 'pa-name', size: 14 });
    s.text(s.root, 'Act', { x: 595, y: 80, cls: 'pa-name', size: 14 });
  }
});
