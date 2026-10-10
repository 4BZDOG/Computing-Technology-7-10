/* Concept diagram (entity-relationship sketch): Member, Loan and Book tables for a school library.
   Analysing data › Modelling entities and attributes; Modelling relationships in data. */
HSCAnim.define('data-er-library', {
  still: true,
  title: 'Entity-relationship sketch: Member, Loan and Book',
  alt: 'Entity-relationship sketch of three tables for a school library. Member has the attributes MemberID, Name and YearLevel, with MemberID underlined as its primary key. Loan has LoanID (underlined primary key), MemberID (marked FK, a foreign key), BookID (marked FK), DateBorrowed and DateDue. Book has BookID (underlined primary key), Title, Author and ShelfCode. A line from Member to Loan is labelled 1 to many, because one member can have many loans. A line from Book to Loan is labelled 1 to many, because one book can be loaned many times.',
  layouts: {
    wide: { size: [730, 252], minWidth: 730 },
    tall: { size: [260, 664] }
  },
  setup(s) {
    const wide = !s.compact;
    // A table: a header box with the entity name, then one attribute per row.
    // A primary key is underlined; a foreign key carries an FK badge.
    function table(x, y, w, name, fields) {
      const HH = 34, RH = 26;
      const h = HH + fields.length * RH + 8;
      const g = s.g(s.root, 'pa-table', { x, y });
      const art = s.g(g);
      art.setAttribute('filter', 'url(#pa-cut)');
      s.el('rect', { width: w, height: h, rx: 4, class: 'f-paper pa-outline' }, art);
      s.el('rect', { width: w, height: HH, rx: 4, class: 'f-sheet pa-outline' }, art);
      s.text(g, name, { x: w / 2, y: HH / 2, valign: 'middle', cls: 'pa-node-t pa-strong', size: 15 });
      fields.forEach((f, i) => {
        const cy = HH + 4 + RH * (i + .5);
        const t = s.text(g, f.name, { x: 12, y: cy, anchor: 'start', valign: 'middle', cls: 'pa-node-t', size: 14 });
        if (f.pk) t.style.textDecoration = 'underline';
        if (f.fk) {
          s.el('rect', { x: w - 46, y: cy - 10, width: 38, height: 20, rx: 4, class: 'f-sky-t pa-outline-thin' }, g);
          s.text(g, 'FK', { x: w - 27, y: cy + .5, valign: 'middle', cls: 'pa-mono pa-strong', size: 13 });
        }
      });
      return { x, y, w, h, row: i => y + HH + 4 + RH * (i + .5) };
    }
    const L = s.g(s.back);
    const MEMBER = [{ name: 'MemberID', pk: true }, { name: 'Name' }, { name: 'YearLevel' }];
    const LOAN = [{ name: 'LoanID', pk: true }, { name: 'MemberID', fk: true }, { name: 'BookID', fk: true }, { name: 'DateBorrowed' }, { name: 'DateDue' }];
    const BOOK = [{ name: 'BookID', pk: true }, { name: 'Title' }, { name: 'Author' }, { name: 'ShelfCode' }];
    if (wide) {
      const m = table(0, 40, 160, 'Member', MEMBER);
      const l = table(260, 40, 200, 'Loan', LOAN);
      const b = table(560, 40, 160, 'Book', BOOK);
      // Member's MemberID joins Loan's MemberID; Book's BookID joins Loan's BookID
      s.link(L, [160, m.row(0)], [260, l.row(1)], { head: false, via: [[210, m.row(0)], [210, l.row(1)]], label: '1 to many', labelAt: [210, (m.row(0) + l.row(1)) / 2], labelSize: 13 });
      s.link(L, [560, b.row(0)], [460, l.row(2)], { head: false, via: [[510, b.row(0)], [510, l.row(2)]], label: '1 to many', labelAt: [510, (b.row(0) + l.row(2)) / 2], labelSize: 13 });
      s.text(s.root, 'Underlined: primary key (a unique ID). FK: foreign key (an ID from another table).', { x: 0, y: 240, anchor: 'start', cls: 'pa-t pa-soft', size: 13 });
    } else {
      const m = table(30, 40, 200, 'Member', MEMBER);
      const l = table(30, 200, 200, 'Loan', LOAN);
      const b = table(30, 412, 200, 'Book', BOOK);
      s.link(L, [130, m.y + m.h], [130, l.y], { head: false, label: '1 to many', labelAt: [130, (m.y + m.h + l.y) / 2], labelSize: 13 });
      s.link(L, [130, l.y + l.h], [130, b.y], { head: false, label: '1 to many', labelAt: [130, (l.y + l.h + b.y) / 2], labelSize: 13 });
      ['Underlined: primary key', '(a unique ID).', 'FK: foreign key', '(an ID from another table).'].forEach((line, i) => {
        s.text(s.root, line, { x: 12, y: 598 + i * 18, anchor: 'start', cls: 'pa-t pa-soft', size: 13 });
      });
    }
  }
});
