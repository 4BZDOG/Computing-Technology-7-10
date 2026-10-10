/* Concept diagram: the parts of a four-line Python greeting program, each joined to its line of code.
   Apps and web software › Features of existing code. */
(() => {
  const CHAR = 8.4, X0 = 22;            // monospace character width and the code's left edge, in px
  const CODE = [
    { y: 28, text: '# A tiny greeting program.', soft: true },
    { y: 84, text: 'name = input("What is your name? ")' },
    { y: 196, text: 'greeting = "Hello, " + name' },
    { y: 280, text: 'print(greeting)' },
  ];
  // Each element names the line of code it sits on (CODE index). Boxes are 56 px apart.
  const ELEMENTS = [
    { y: 56, text: 'input()\nInput, line 2', tone: 'blush-t', line: 1 },
    { y: 112, text: 'name\nVariable, line 2', tone: 'mustard-t', line: 1 },
    { y: 168, text: '+\nJoin, line 3', tone: 'sky-t', line: 2 },
    { y: 224, text: 'greeting\nVariable, line 3', tone: 'mustard-t', line: 2 },
    { y: 280, text: 'print()\nOutput, line 4', tone: 'blush-t', line: 3 },
  ];

  HSCAnim.define('web-greeting-elements', {
    still: true,
    title: 'Concept diagram: the parts of the greeting program',
    alt: 'Annotated four-line Python program. Line 1 is a comment: # A tiny greeting program. Line 2: name = input("What is your name? "). Line 3: greeting = "Hello, " + name. Line 4: print(greeting). Five labelled boxes are joined by lines to the code. input() is an Input on line 2. name is a Variable on line 2. + is a Join on line 3. greeting is a Variable on line 3. print() is an Output on line 4.',
    layout: { size: [560, 316], minWidth: 560 },
    setup(s) {
      const L = s.g(s.back);
      CODE.forEach(c => s.text(s.root, c.text, {
        x: X0, y: c.y, anchor: 'start', valign: 'middle', size: 14,
        cls: c.soft ? 'pa-mono pa-soft' : 'pa-mono'
      }));
      ELEMENTS.forEach(e => {
        const box = s.node(s.root, { x: 440, y: e.y, w: 180, h: 44, shape: 'card', tone: e.tone, text: e.text, size: 14 });
        const c = CODE[e.line];
        // The line ends just after the code it names; a dot marks the spot
        const ex = X0 + c.text.length * CHAR + 10;
        s.link(L, box, [ex, c.y], { straight: true, head: false });
        s.el('circle', { cx: ex, cy: c.y, r: 3.5, class: 'f-ink' }, L);
      });
    }
  });
})();
