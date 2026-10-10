/* Still diagram (block diagram): inputs, storage, process and outputs for the bin.
   Mechatronic systems › Inputs, storage, processes and outputs. */
HSCAnim.define('mech-ipos-bin', {
  still: true,
  title: 'Block diagram: input, storage, process and output for the bin',
  alt: 'Block diagram of the hands-free bin. Input (distance sensor) is linked to Process (microcontroller) by an elbow line labelled transmission (wire). Storage (trigger distance) sits below Process, with an arrow pointing up into Process. Output (motor and lid) sits to the right of Process, with an arrow pointing from Process to Output.',
  layout: { size: [720, 320], minWidth: 720 },
  setup(s) {
    const L = s.g(s.back);
    const inp = s.node(s.root, { x: 110, y: 84, w: 190, h: 84, shape: 'card', tone: 'sky-t', text: 'Input\n(distance sensor)', size: 14 });
    const proc = s.node(s.root, { x: 380, y: 150, w: 190, h: 84, shape: 'card', tone: 'plum-t', text: 'Process\n(microcontroller)', size: 14 });
    const stor = s.node(s.root, { x: 380, y: 270, w: 190, h: 60, shape: 'card', tone: 'mustard-t', text: 'Storage\n(trigger distance)', size: 14 });
    const out = s.node(s.root, { x: 625, y: 150, w: 160, h: 84, shape: 'card', tone: 'sage-t', text: 'Output\n(motor and lid)', size: 14 });
    s.link(L, inp, proc, { from: 'bottom', to: 'left', label: 'transmission (wire)', labelAt: [200, 150] });
    s.link(L, stor, proc, { from: 'top', to: 'bottom' });
    s.link(L, proc, out, { from: 'right', to: 'left' });
  }
});
