/* Still diagram (timeline): a ball falling in fixed time steps.
   Creating Games and Simulations › Simulating a 2D or 3D Physical World. */
(() => {
  HSCAnim.define('game-physical-world-sim', {
    still: true,
    title: 'Timeline: a ball falling in fixed time steps',
    alt: 'Timeline of a ball falling. Four balls sit at evenly spaced points along a time line. Start, 0 seconds: 20.0 metres high. Step 1, 0.5 seconds: 17.5 metres. Step 2, 1.0 seconds: 12.5 metres. Step 3, 1.5 seconds: 5.0 metres. The gaps between the balls are the same because the time step is fixed at 0.5 seconds. A height scale on the left runs from 0 to 20 metres.',
    layout: { size: [580, 360], minWidth: 580 },
    setup(s) {
      const L = s.g(s.back);
      const GROUND = 268, PX = 11;                       // y of 0 metres, and pixels per metre
      const Y = m => GROUND - m * PX;
      const steps = [
        { x: 170, m: 20, when: 'Start\n0 s', h: '20.0 m' },
        { x: 270, m: 17.5, when: 'Step 1\n0.5 s', h: '17.5 m' },
        { x: 370, m: 12.5, when: 'Step 2\n1.0 s', h: '12.5 m' },
        { x: 470, m: 5, when: 'Step 3\n1.5 s', h: '5.0 m' }
      ];

      // Height scale on the left
      s.el('path', { d: `M70 ${Y(20)} V${GROUND}`, class: 'pa-axis' }, L);
      [0, 5, 10, 15, 20].forEach(m => {
        s.el('path', { d: `M64 ${Y(m)} H70`, class: 'pa-axis' }, L);
        s.text(s.root, `${m} m`, { x: 58, y: Y(m), anchor: 'end', valign: 'middle', cls: 'pa-t pa-muted' });
      });
      // The ground (0 metres)
      s.el('path', { d: `M70 ${GROUND} H520`, class: 'pa-axis' }, L);

      // Time line: evenly spaced ticks, one per step
      s.arrow(L, 'M150 300 H532');
      s.text(s.root, 'time', { x: 546, y: 300, anchor: 'start', valign: 'middle', cls: 'pa-t pa-muted' });
      steps.forEach(st => {
        s.el('path', { d: `M${st.x} 295 V305`, class: 'pa-axis' }, L);
        s.text(s.root, st.when, { x: st.x, y: 318, cls: 'pa-node-t', size: 13, lh: 1.25 });
      });

      // The ball at each step: a dot at its height, with the height written beside it
      steps.forEach(st => {
        s.el('circle', { cx: st.x, cy: Y(st.m), r: 9, class: 'f-teal pa-outline' }, s.root);
        s.text(s.root, st.h, { x: st.x + 18, y: Y(st.m), anchor: 'start', valign: 'middle', cls: 'pa-node-t pa-strong', size: 14 });
      });
    }
  });
})();
