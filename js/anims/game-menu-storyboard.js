/* Still diagram (storyboard): three paper screens for a prototype game.
   Creating games and simulations › Building prototypes for end users. */
HSCAnim.define('game-menu-storyboard', {
  still: true,
  title: 'Storyboard: three paper screens for a prototype',
  alt: 'Storyboard of three screens side by side. Screen 1, Main menu, has buttons Play, Settings and Quit. An arrow runs from the Play button to screen 2. Screen 2, Play screen, has buttons Pause and End game and a game area. An arrow runs from End game to screen 3. Screen 3, Game over, has buttons Retry and Menu and a score panel. Arrows show the path a tester follows.',
  layout: { size: [730, 290], minWidth: 730 },
  setup(s) {
    s.storyboard(s.root, {
      screens: [
        { id: 'main', x: 12, y: 60, w: 200, h: 200, navW: 72, help: false, n: 1, caption: 'Main menu', title: 'MAIN MENU',
          nav: [{ label: 'Play', dot: 'right' }, { label: 'Settings' }, { label: 'Quit' }],
          body: [{ lines: 4 }] },
        { id: 'play', x: 264, y: 60, w: 200, h: 200, navW: 72, help: false, n: 2, caption: 'Play screen', title: 'PLAY',
          nav: [{ label: 'Pause' }, { label: 'End game', dot: 'right' }],
          body: [{ lines: 4 }, { boxes: [{ image: 'Game\narea' }], h: 70 }] },
        { id: 'over', x: 516, y: 60, w: 200, h: 200, navW: 72, help: false, n: 3, caption: 'Game over', title: 'GAME OVER',
          nav: [{ label: 'Retry' }, { label: 'Menu' }],
          body: [{ heading: 'Score' }, { lines: 3 }] }
      ],
      links: [
        { from: 'main.Play', to: [264, 115], bend: 0 },
        { from: 'play.End game', to: [516, 149], bend: 0 }
      ]
    });
  }
});
