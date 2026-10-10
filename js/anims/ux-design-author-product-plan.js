/* Still diagram (storyboard): the plan of three linked screens for a school library guide.
   Each Home button has an arrow to its screen, and each screen has an arrow back to Home.
   Interactive media and user experience › Designing and authoring a product. */
HSCAnim.define('ux-design-author-product-plan', {
  still: true,
  title: 'Storyboard: three linked screens for a library guide',
  alt: 'Storyboard of three linked screens for a school library guide. Screen 1, Home, is titled Library guide and has Home, Opening hours and Borrowing rules buttons and an Exit button. The current screen, Home, is highlighted. An arrow runs from the Opening hours button to screen 2, and an arrow runs from the Borrowing rules button to screen 3. Screen 2, Opening hours, shows a table of days and times and has a Home button with an arrow back to Home. Screen 3, Borrowing rules, shows three short points and has a Home button with an arrow back to Home.',
  layout: { size: [752, 660], minWidth: 752 },
  setup(s) {
    s.storyboard(s.root, {
      screens: [
        { id: 'home', x: 12, y: 40, w: 320, h: 262, n: 1, caption: 'Home', title: 'Library guide', navW: 120,
          nav: [{ label: 'Home', active: true }, { label: 'Opening hours', dot: 'right' }, { label: 'Borrowing rules', dot: 'left' }, { label: 'Exit' }],
          body: [{ heading: 'Welcome' }, { lines: 4 }] },
        { id: 'hours', x: 412, y: 40, w: 320, h: 262, n: 2, caption: 'Opening hours', title: 'Opening hours', navW: 120,
          nav: [{ label: 'Home', dot: 'left' }, { label: 'Opening hours', active: true }, { label: 'Borrowing rules' }, { label: 'Exit' }],
          body: [{ heading: 'Days and times' }, { table: [4, 2], rowH: 40 }] },
        { id: 'rules', x: 412, y: 372, w: 320, h: 262, n: 3, caption: 'Borrowing rules', title: 'Borrowing rules', navW: 120,
          nav: [{ label: 'Home', dot: 'right' }, { label: 'Opening hours' }, { label: 'Borrowing rules', active: true }, { label: 'Exit' }],
          body: [{ heading: 'Three short points' }, { lines: 3 }] }
      ],
      links: [
        { from: 'home.Opening hours', to: [412, 120], bend: -22 },
        { from: 'home.Borrowing rules', to: [412, 470], bend: 22 },
        { from: 'hours.Home', to: [334, 200], bend: 34 },
        { from: 'rules.Home', to: [300, 302], bend: 34 }
      ]
    });
  }
});
