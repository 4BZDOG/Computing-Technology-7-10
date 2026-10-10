/* Still diagram (state diagram): the states of a game and the events that change them.
   Creating Games and Simulations › Common Game Features and State. */
(() => {
  HSCAnim.define('game-common-game-features', {
    still: true,
    title: 'State diagram: Playing, Paused and Game over',
    alt: 'State diagram with three states, Playing, Paused and Game over. Playing changes to Paused when the pause key is pressed. Paused changes back to Playing when the pause key is pressed again. Playing changes to Game over when the lives reach 0. Each arrow is labelled with the event that causes it.',
    layout: { size: [600, 340], minWidth: 600 },
    setup(s) {
      const L = s.g(s.back);
      const st = (x, y, text, tone) => s.node(s.root, { x, y, w: 150, h: 64, shape: 'card', tone, text, size: 14, cls: 'pa-strong' });
      const playing = st(130, 150, 'Playing', 'sage-t');
      const paused = st(470, 150, 'Paused', 'mustard-t');
      const over = st(130, 280, 'Game over', 'terra-t');

      // Playing and Paused: one arrow each way, one over the top
      s.link(L, playing, paused, { from: 'right', to: 'left', label: 'pause key pressed', labelSize: 13, labelAt: [300, 128] });
      s.link(L, paused, playing, { from: 'top', to: 'top', via: [[470, 62], [130, 62]], label: 'pause key pressed again', labelSize: 13, labelAt: [300, 62] });

      // Playing to Game over when the lives reach 0
      s.link(L, playing, over, { from: 'bottom', to: 'top', label: 'lives reach 0', labelSize: 13, labelAt: [198, 215] });
    }
  });
})();
