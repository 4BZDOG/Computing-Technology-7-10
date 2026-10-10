/* Still diagram (wireframe): a one-page sales dashboard for the canteen, with a decision formula in the stock list.
   Sample numbers are made up. Toastie 4.50, Juice 2.00, Muffin 3.00, Wrap 5.50.
   User Experience › Dashboards, predictions and decisions. */
HSCAnim.define('ux-dashboards-decisions-dashboard', {
  still: true,
  title: 'Dashboard sketch: totals, a bar chart and a stock list',
  alt: 'Dashboard sketch with four parts. Top left, a Total money box shows 297.00. Top right, a Best seller box shows Juice, 90.00. Bottom left, a bar chart titled Money made by item ($), with the value axis running from 0 to 100 and the item axis showing four bars: Toastie 81.00, Juice 90.00, Muffin 60.00 and Wrap 66.00. Bottom right, a stock list: Toastie has 8 left and says Reorder; Juice has 26 left and says OK; Muffin has 12 left and says OK; Wrap has 6 left and says Reorder. A note says Reorder when fewer than 10 are left. All numbers are made up.',
  layout: { size: [640, 372], minWidth: 640 },
  setup(s) {
    s.text(s.root, 'Canteen sales dashboard', { x: 20, y: 26, anchor: 'start', cls: 'pa-node-t pa-strong', size: 14 });

    // Two key-number boxes
    function kpi(x, label, value, sub) {
      s.el('rect', { x, y: 44, width: 176, height: 80, rx: 8, class: 'f-paper pa-outline-thin' }, s.root);
      s.text(s.root, label, { x: x + 12, y: 64, anchor: 'start', cls: 'pa-t' });
      s.text(s.root, value, { x: x + 12, y: 94, anchor: 'start', cls: 'pa-title' });
      if (sub) s.text(s.root, sub, { x: x + 12, y: 116, anchor: 'start', cls: 'pa-t pa-muted' });
    }
    kpi(20, 'Total money', '297.00', null);
    kpi(210, 'Best seller', 'Juice', '90.00 made');

    // The bar chart: a box, a zero-based value axis (0 to 100) and four bars
    s.el('rect', { x: 20, y: 140, width: 366, height: 216, rx: 8, class: 'f-paper pa-outline-thin' }, s.root);
    s.text(s.root, 'Money made by item ($)', { x: 32, y: 162, anchor: 'start', cls: 'pa-t pa-strong' });
    const AX = 76, BASE = 300, TOP = 186, AW = 300;
    const Y = v => BASE - v * (BASE - TOP) / 100;
    [0, 25, 50, 75, 100].forEach(v => {
      s.el('path', { d: `M${AX} ${Y(v)} H${AX + AW}`, class: 'pa-grid' }, s.root);
      s.text(s.root, String(v), { x: AX - 8, y: Y(v), anchor: 'end', valign: 'middle', cls: 'pa-t' });
    });
    s.el('path', { d: `M${AX} ${TOP} V${BASE} H${AX + AW}`, class: 'pa-axis' }, s.root);
    const bars = [['Toastie', 81], ['Juice', 90], ['Muffin', 60], ['Wrap', 66]];
    const slot = AW / bars.length;
    bars.forEach(([name, v], i) => {
      const cx = AX + slot * (i + .5), top = Y(v);
      s.el('rect', { x: cx - 22, y: top, width: 44, height: BASE - top, class: 'f-teal' }, s.root);
      s.text(s.root, v.toFixed(2), { x: cx, y: top - 8, cls: 'pa-t pa-strong' });
      s.text(s.root, name, { x: cx, y: 318, cls: 'pa-t' });
    });
    s.text(s.root, 'Item', { x: AX + AW / 2, y: 340, cls: 'pa-t pa-soft' });

    // The stock list: the status is an IF formula on the stock column
    s.el('rect', { x: 402, y: 140, width: 218, height: 216, rx: 8, class: 'f-paper pa-outline-thin' }, s.root);
    s.text(s.root, 'Stock left', { x: 414, y: 162, anchor: 'start', cls: 'pa-t pa-strong' });
    s.text(s.root, 'Item', { x: 414, y: 186, anchor: 'start', cls: 'pa-t pa-muted' });
    s.text(s.root, 'Left', { x: 530, y: 186, anchor: 'end', cls: 'pa-t pa-muted' });
    s.text(s.root, 'Status', { x: 578.5, y: 186, cls: 'pa-t pa-muted' });
    const stock = [['Toastie', 8], ['Juice', 26], ['Muffin', 12], ['Wrap', 6]];
    stock.forEach(([name, left], i) => {
      const cy = 208 + i * 30;
      const reorder = left < 10;
      s.text(s.root, name, { x: 414, y: cy + 4.5, anchor: 'start', cls: 'pa-t' });
      s.text(s.root, String(left), { x: 530, y: cy + 4.5, anchor: 'end', cls: 'pa-t' });
      const w = reorder ? 63 : 28;
      s.el('rect', { x: 578.5 - w / 2, y: cy - 10, width: w, height: 20, rx: 10, class: (reorder ? 'f-terra-r' : 'f-sage-r') + ' pa-outline-thin' }, s.root);
      s.text(s.root, reorder ? 'Reorder' : 'OK', { x: 578.5, y: cy, valign: 'middle', cls: 'pa-t pa-strong' });
    });
    s.text(s.root, 'Reorder when fewer\nthan 10 are left', { x: 414, y: 332, anchor: 'start', cls: 'pa-t pa-soft' });
  }
});
