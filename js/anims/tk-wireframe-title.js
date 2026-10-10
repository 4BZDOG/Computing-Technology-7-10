/* Still diagram (wireframe): the title screen of the Maths Quest app.
   Plain boxes and outlines only: a grey box for the title, a large Start button, a small Settings link.
   Course Toolkit › Storyboards and wireframes. */
HSCAnim.define('tk-wireframe-title', {
  still: true,
  title: 'Wireframe: the title screen',
  alt: 'Wireframe of a title screen, drawn as a tall phone-shaped frame. At the top, a grey box labelled Title. In the middle, a large button labelled Start. At the bottom, a small Settings link with an underline. There are no colours and no real words, only the label for each part.',
  layout: { size: [280, 300] },
  setup(s) {
    // The phone-shaped frame, with a soft cut shadow like every other paper symbol
    const art = s.g(s.root);
    art.setAttribute('filter', 'url(#pa-cut)');
    s.el('rect', { x: 40, y: 10, width: 200, height: 280, rx: 16, class: 'f-paper pa-outline' }, art);

    // A grey box for the title
    s.node(s.root, { x: 140, y: 60, w: 170, h: 46, shape: 'process', tone: 'shade', text: 'Title' });

    // A large Start button in the middle
    s.node(s.root, { x: 140, y: 150, w: 170, h: 56, shape: 'process', tone: 'paper', text: 'Start', cls: 'pa-strong' });

    // A small Settings link at the bottom, underlined
    const sw = s.measure('Settings', 14);
    s.text(s.root, 'Settings', { x: 140, y: 250, cls: 'pa-node-t', size: 14 });
    s.el('path', { d: `M${140 - sw / 2} 259 H${140 + sw / 2}`, class: 'pa-outline-line' });
  }
});
