/* Still diagram (wireframe): a plain sketch of a phone screen for a netball message app.
   Developing Apps and Web Software › UI, UX and Event-Driven Programming. */
HSCAnim.define('web-ui-ux-event-driven-wireframe', {
  still: true,
  title: 'Wireframe: a phone screen for a netball message app',
  alt: 'Wireframe of a phone screen. At the top is the title Netball messages. Below it is a large empty box labelled Message area. At the bottom is a text box labelled Type your message, with a Send button to its right. An arrow runs from the Send button up to the message area.',
  layout: { size: [272, 346], minWidth: 272 },
  setup(s) {
    const L = s.g(s.back);
    const art = s.g(s.root);
    art.setAttribute('filter', 'url(#pa-cut)');
    s.el('rect', { x: 16, y: 16, width: 240, height: 314, rx: 26, class: 'f-paper pa-outline' }, art);
    s.text(s.root, 'Netball messages', { x: 136, y: 46, cls: 'pa-node-t pa-strong', size: 15 });
    s.el('rect', { x: 36, y: 62, width: 200, height: 164, rx: 10, class: 'f-paper pa-outline-thin' }, s.root);
    s.text(s.root, 'Message area', { x: 48, y: 80, anchor: 'start', cls: 'pa-muted', size: 13 });
    s.node(s.root, { x: 100, y: 290, w: 128, h: 48, shape: 'card', tone: 'paper', text: 'Type your\nmessage', size: 14 });
    const send = s.node(s.root, { x: 206, y: 290, w: 60, h: 48, shape: 'card', tone: 'teal', text: 'Send', size: 14 });
    s.link(L, send, [206, 226], { from: 'top' });
  }
});
