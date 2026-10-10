/* Still diagram (network map): the garden watering model as a small IoT network.
   Convention: each box is one part of the system; each line is labelled with the data that travels along it.
   Modelling networks › Internet of Things (IoT) networks (sensors, hub, actuator, user). */
HSCAnim.define('net-iot-model-garden', {
  still: true,
  title: 'Network map: the garden watering model',
  alt: 'Network map of the garden watering model with four labelled nodes. The Soil sensor sends a dry or wet reading to the Hub. The Hub receives readings and decides what to do. It sends open or closed to the Water valve, which is an actuator and opens or closes. The Hub also sends the system status to the Phone app, which the user checks.',
  layout: { size: [730, 320], minWidth: 730 },
  setup(s) {
    const L = s.g(s.back);
    const sensor = s.node(s.root, { x: 95, y: 110, w: 160, h: 80, shape: 'card', tone: 'sky-t', size: 14, text: 'Soil sensor\nsends readings' });
    const hub = s.node(s.root, { x: 365, y: 110, w: 170, h: 80, shape: 'card', tone: 'mustard-t', size: 14, text: 'Hub\nreceives readings\ndecides what to do' });
    const valve = s.node(s.root, { x: 635, y: 110, w: 160, h: 80, shape: 'card', tone: 'teal-t', size: 14, text: 'Water valve\n(actuator)\nopens or closes' });
    const app = s.node(s.root, { x: 365, y: 260, w: 170, h: 80, shape: 'card', tone: 'plum-t', size: 14, text: 'Phone app\nuser checks\nthe system' });

    s.link(L, sensor, hub, { from: 'right', to: 'left', label: 'dry or wet\nreading', labelSize: 13 });
    s.link(L, hub, valve, { from: 'right', to: 'left', label: 'open or\nclosed', labelSize: 13 });
    s.link(L, hub, app, { from: 'bottom', to: 'top', label: 'system status', labelSize: 13 });
  }
});
