/* Still diagram (wireframe): the sign-up form for a school games club, drawn as a layout only.
   Labels sit above their boxes; the Send button sits below them.
   User Experience › Building a UI that is usable and accessible. */
HSCAnim.define('ux-implement-ui-wireframe', {
  still: true,
  title: 'Wireframe: a sign-up form for a games club',
  alt: 'Wireframe of a sign-up form for a school games club. The title is Games club sign-up. The label Name sits above an empty text box. The label Year level sits above a drop-down box that shows Choose a year and has a down arrow. A Send button sits below both boxes. Each label is above its box, and Send is below the boxes.',
  layout: { size: [360, 310], minWidth: 360 },
  setup(s) {
    const ox = 20, oy = 20, W = 320, H = 270;
    const g = s.g(s.root, 'ux-form', { x: ox, y: oy });
    const art = s.g(g);
    art.setAttribute('filter', 'url(#pa-cut)');
    s.el('rect', { width: W, height: H, rx: 10, class: 'f-paper pa-outline' }, art);
    s.text(g, 'Games club sign-up', { x: W / 2, y: 30, cls: 'pa-node-t pa-strong', size: 14 });
    s.el('path', { d: 'M16 42 H304', class: 'pa-outline-line' }, g);

    s.text(g, 'Name', { x: 28, y: 74, anchor: 'start', cls: 'pa-t pa-strong' });
    s.el('rect', { x: 28, y: 82, width: 264, height: 36, rx: 4, class: 'f-paper pa-outline-thin' }, g);

    s.text(g, 'Year level', { x: 28, y: 144, anchor: 'start', cls: 'pa-t pa-strong' });
    s.el('rect', { x: 28, y: 152, width: 264, height: 36, rx: 4, class: 'f-paper pa-outline-thin' }, g);
    s.text(g, 'Choose a year', { x: 40, y: 174, anchor: 'start', cls: 'pa-t pa-muted' });
    s.el('path', { d: 'M270 166 L278 174 L286 166', class: 'pa-outline-line' }, g);

    s.el('rect', { x: 28, y: 214, width: 120, height: 38, rx: 19, class: 'f-teal' }, g);
    s.text(g, 'Send', { x: 88, y: 233, valign: 'middle', cls: 'pa-node-t pa-on pa-strong' });
  }
});
