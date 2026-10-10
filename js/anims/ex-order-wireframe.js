/* Still diagram (wireframe): the phone order screen for the Canteen Pre-Order example, with five numbered parts.
   Menu and prices match the price calculator and the lab on the example project page. Example Project › The wireframe, in words. */
HSCAnim.define('ex-order-wireframe', {
  still: true,
  title: 'Wireframe: the phone order screen',
  alt: 'Wireframe of a phone order screen, drawn in plain grey boxes with no colours or final look. A title bar reads Canteen pre-order. Below it are five item rows, each with the item name, its price and a small box showing quantity 0: Meat pie $4.50, Veggie wrap $6.00, Fruit cup $3.50, Bottled water $2.50 and Muesli bar $2.00. Under the rows is a total line reading Total $0.00. Next is a message area reading Messages appear here. At the bottom is a large Place order button. Five numbered markers point to the parts: 1 the title bar, 2 the item rows, 3 the total line, 4 the message area and 5 the Place order button.',
  layouts: { wide: { size: [560, 540], minWidth: 560 }, tall: { size: [250, 905], minWidth: 250 } },
  setup(s) {
    const tall = s.compact;
    const ox = tall ? 10 : 20, fy = 20, fw = tall ? 230 : 290, fh = 520;
    const ix = ox + 20, iw = fw - 40, cx = ix + iw / 2;
    const priceX = ix + (tall ? 104 : 120), qtyX = ix + iw - (tall ? 22 : 30), qtyW = tall ? 36 : 44;

    // The phone
    s.el('rect', { x: ox, y: fy, width: fw, height: fh, rx: 24, class: 'f-paper pa-outline-thin' }, s.root);

    // 1 Title bar
    s.node(s.root, { x: cx, y: 78, w: iw, h: 36, shape: 'card', tone: 'sheet', text: 'Canteen pre-order', size: 15, cls: 'pa-strong' });

    // 2 Item rows: name, price and a quantity box
    const menu = [['Meat pie', '$4.50'], ['Veggie wrap', '$6.00'], ['Fruit cup', '$3.50'], ['Bottled water', '$2.50'], ['Muesli bar', '$2.00']];
    const rowY = i => 128 + i * 50;
    menu.forEach((m, i) => {
      s.node(s.root, { x: cx, y: rowY(i), w: iw, h: 44, shape: 'card', tone: 'paper', text: '' });
      s.text(s.root, m[0], { x: ix + 10, y: rowY(i), anchor: 'start', valign: 'middle', cls: 'pa-t', size: 14 });
      s.text(s.root, m[1], { x: priceX, y: rowY(i), anchor: 'start', valign: 'middle', cls: 'pa-t', size: 14 });
      s.node(s.root, { x: qtyX, y: rowY(i), w: qtyW, h: 28, shape: 'card', tone: 'sheet', text: '0', size: 14 });
    });

    // 3 Total line
    s.node(s.root, { x: cx, y: 374, w: iw, h: 34, shape: 'card', tone: 'sheet', text: '' });
    s.text(s.root, 'Total', { x: ix + 10, y: 374, anchor: 'start', valign: 'middle', cls: 'pa-t pa-strong', size: 14 });
    s.text(s.root, '$0.00', { x: ix + iw - 10, y: 374, anchor: 'end', valign: 'middle', cls: 'pa-t pa-strong', size: 14 });

    // 4 Message area
    s.node(s.root, { x: cx, y: 426, w: iw, h: 56, shape: 'card', tone: 'paper', text: 'Messages appear here', size: 13.5 });

    // 5 Place order button
    s.node(s.root, { x: cx, y: 490, w: iw, h: 52, shape: 'card', tone: 'teal', text: 'Place order', size: 16, cls: 'pa-strong' });

    // Numbered markers and their notes: beside the phone when wide, under it when narrow
    const parts = [
      { n: 1, title: 'Title bar', lines: ['Names the screen.'], y: 78 },
      { n: 2, title: 'Item rows', lines: ['Name, price and a', 'quantity box for each item.'], y: 228 },
      { n: 3, title: 'Total line', lines: ['Changes as the quantities change.'], tallLines: ['Changes as the', 'quantities change.'], y: 374 },
      { n: 4, title: 'Message area', lines: ['Friendly messages about the order.'], tallLines: ['Friendly messages about', 'the order.'], y: 426 },
      { n: 5, title: 'Place order button', lines: ['Large, so it is easy', 'to tap with a thumb.'], y: 490 }
    ];
    parts.forEach((p, i) => {
      if (!tall) {
        s.node(s.root, { x: ox + fw + 18, y: p.y, w: 26, h: 26, shape: 'circle', tone: 'teal', text: String(p.n), size: 14 });
        s.text(s.root, p.title, { x: ox + fw + 36, y: p.y - 2, anchor: 'start', cls: 'pa-t pa-strong', size: 14 });
        s.text(s.root, p.lines.join('\n'), { x: ox + fw + 36, y: p.y + 16, anchor: 'start', cls: 'pa-t', size: 13.5, lh: 1.25 });
      } else {
        const top = 575 + i * 66;
        s.node(s.root, { x: ox + 14, y: top + 10, w: 26, h: 26, shape: 'circle', tone: 'teal', text: String(p.n), size: 14 });
        s.text(s.root, p.title, { x: ox + 36, y: top + 14, anchor: 'start', cls: 'pa-t pa-strong', size: 14 });
        s.text(s.root, (p.tallLines || p.lines).join('\n'), { x: ox + 36, y: top + 32, anchor: 'start', cls: 'pa-t', size: 13.5, lh: 1.25 });
      }
    });
  }
});
