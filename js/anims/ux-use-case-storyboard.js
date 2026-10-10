/* Still diagram (storyboard): four screens for the chicken wrap use case, one line under each.
   User experience › Functional requirements and test cases. */
HSCAnim.define('ux-use-case-storyboard', {
  still: true,
  title: 'Storyboard: four screens for ordering a chicken wrap',
  alt: 'Storyboard of four numbered screens for ordering a chicken wrap in a canteen app, with an arrow from each screen to the next. Screen 1, Log in, has Username and Password boxes and a Log in button. Under it: the student logs in with a username and password. Screen 2, Choose, shows a menu with Chicken wrap (ringed, because the student taps it), Fruit cup and Veggie roll. Under it: the student taps Chicken wrap to add it. Screen 3, Basket, shows Chicken wrap and an Order button (ringed, because the student taps it). Under it: the student taps Order to send the order. Screen 4, Confirmation, shows the words Order received and a Back to menu button. Under it: the screen shows Order received.',
  layouts: { wide: { size: [740, 300], minWidth: 740 }, tall: { size: [264, 1140], minWidth: 264 } },
  setup(s) {
    const tall = s.compact, L = s.g(s.back);
    const w = tall ? 200 : 160, h = 196;
    const pitch = 272;
    const frames = [
      { cap: 'Log in', body: [{ heading: 'Log in' }, { boxes: [{ image: 'Username' }], h: 24 }, { boxes: [{ image: 'Password' }], h: 24 }, { boxes: [{ image: 'Log in' }], h: 24 }],
        line: 'The student logs in with\na username and password.' },
      { cap: 'Choose', body: [{ heading: 'Menu' }, { boxes: [{ image: 'Chicken wrap' }], h: 24 }, { boxes: [{ image: 'Fruit cup' }], h: 24 }, { boxes: [{ image: 'Veggie roll' }], h: 24 }],
        line: 'The student taps Chicken\nwrap to add it.', ring: { top: 76, h: 24 } },
      { cap: 'Order', body: [{ heading: 'Basket' }, { boxes: [{ image: 'Chicken wrap' }], h: 24 }, { boxes: [{ image: 'Order' }], h: 26 }],
        line: 'The student taps Order\nto send the order.', ring: { top: 108, h: 26 } },
      { cap: 'Confirm', body: [{ heading: 'Order received' }, { lines: 3 }, { boxes: [{ image: 'Back to menu' }], h: 24 }],
        line: 'The screen shows\nOrder received.' }
    ];
    const screens = frames.map((f, i) => {
      const x = tall ? 28 : 5 + i * 190, y = tall ? 44 + i * pitch : 44;
      const sc = s.screen(s.root, {
        x, y, w, h, title: 'Canteen app', help: false, navW: 12,
        body: f.body, n: i + 1, caption: f.cap
      });
      // a ring around the box the student taps: the box sits 44 px in from the screen's left edge
      if (f.ring) {
        s.el('rect', { x: x + 41, y: y + f.ring.top - 3, width: w - 58, height: f.ring.h + 6, rx: 9, class: 'pa-ring' }, s.front);
      }
      s.text(s.root, f.line, { x: x + w / 2, y: y + h + 26, cls: 'pa-t', size: 13, lh: 1.25 });
      return { sc, x, y };
    });
    for (let i = 0; i < 3; i++) {
      const a = screens[i], b = screens[i + 1];
      if (tall) {
        // the arrow runs down the right-hand side, so it never crosses the text under each screen
        const ax = a.x + w + 12;
        s.link(L, [a.x + w, a.y + h / 2], [b.x + w, b.y + h / 2], { via: [[ax, a.y + h / 2], [ax, b.y + h / 2]] });
      } else {
        s.link(L, a.sc, b.sc, { from: 'right', to: 'left' });
      }
    }
  }
});
