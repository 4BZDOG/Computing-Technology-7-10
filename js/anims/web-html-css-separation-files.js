/* Still diagram (concept diagram): two linked files, content in index.html and presentation
   in style.css. Developing Apps and Web Software › Content and Presentation with HTML and CSS. */
HSCAnim.define('web-html-css-separation-files', {
  still: true,
  title: 'Two linked files: content in HTML, presentation in CSS',
  alt: 'Two file icons side by side. The left file is index.html, labelled Content: headings, paragraphs, links. The right file is style.css, labelled Presentation: colours, fonts, spacing. An arrow runs from index.html to style.css and is marked link.',
  layout: { size: [580, 200], minWidth: 580 },
  setup(s) {
    const L = s.g(s.back), CY = 116, W = 200, H = 128;
    const file = (cx, name, lines) => {
      const top = CY - H / 2;
      const card = s.node(s.root, { x: cx, y: CY, w: W, h: H, shape: 'card', tone: 'sheet' });
      s.el('path', { d: `M${cx + 74} ${top} V${top + 26} H${cx + 100} M${cx + 74} ${top} L${cx + 100} ${top + 26}`, class: 'pa-fold' }, s.root);
      s.text(s.root, name, { x: cx, y: top + 26, cls: 'pa-node-t pa-strong', size: 15 });
      s.text(s.root, lines, { x: cx, y: top + 60, cls: 'pa-node-t', size: 13, lh: 1.3 });
      return card;
    };
    const html = file(150, 'index.html', 'Content:\nheadings, paragraphs,\nlinks');
    const css = file(430, 'style.css', 'Presentation:\ncolours, fonts,\nspacing');
    s.link(L, html, css, { from: 'right', to: 'left', label: 'link', labelSize: 13, labelAt: [290, 96] });
  }
});
