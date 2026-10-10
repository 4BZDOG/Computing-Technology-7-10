/* Still diagram (wireframe): one phone screen with four labelled areas.
   Header at the top, menu at the side, main area in the middle, footer at the bottom.
   Life Skills › Screen layout and interactive parts. */
HSCAnim.define('ls-phone-screen-areas', {
  still: true,
  title: 'A phone screen with four areas',
  alt: 'Wireframe of one phone screen, drawn as a tall rounded frame with no real pictures. At the top, a wide teal box is labelled Header. Under it, on the left side, a narrow blue box is labelled Menu. Beside the menu, on the right, a larger green box is labelled Main area. At the bottom, a wide amber box is labelled Footer. Each area has its own colour, and the labels are the only words.',
  layout: { size: [248, 400] },
  setup(s) {
    // The phone: a tall rounded frame with a soft cut shadow
    const frame = s.g(s.root);
    frame.setAttribute('filter', 'url(#pa-cut)');
    s.el('rect', { x: 6, y: 6, width: 236, height: 388, rx: 22, class: 'f-paper pa-outline-thin' }, frame);

    // One rounded box per area: its own colour, an ink outline and a big plain label
    const area = (tone, x, y, w, h, label, onTeal) => {
      const box = s.g(s.root);
      box.setAttribute('filter', 'url(#pa-cut)');
      s.el('rect', { x, y, width: w, height: h, rx: 10, class: 'f-' + tone + ' pa-outline' }, box);
      s.text(s.root, label, {
        x: x + w / 2, y: y + h / 2, valign: 'middle', size: 16,
        cls: 'pa-node-t pa-strong' + (onTeal ? ' pa-on' : '')
      });
    };

    area('teal', 24, 24, 200, 56, 'Header', true);      // top, full width
    area('sky-t', 24, 90, 60, 222, 'Menu');             // side, narrow column
    area('sage-t', 94, 90, 130, 222, 'Main area');      // middle, the rest of the row
    area('mustard-t', 24, 322, 200, 54, 'Footer');      // bottom, full width
  }
});
