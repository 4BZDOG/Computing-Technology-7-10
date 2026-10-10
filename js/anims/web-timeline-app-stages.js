/* Still diagram (timeline): four stages in the change of apps and web software, with no dates.
   Apps and web software › Evolution of apps and web applications. */
(() => {
  const STAGES = [
    { title: 'One computer', note: 'Need: a program that did a job on one machine.\nPeople used it one at a time.' },
    { title: 'Web pages', note: 'Opportunity: the web let people read pages\non different computers.' },
    { title: 'Web applications', note: 'Need: to do more in a browser, such as editing a\nshared document, with no program to install.' },
    { title: 'Mobile apps', note: 'Opportunity: phones and tablets with touch\nscreens, cameras and location features.' },
  ];
  const X = 36, Y0 = 50, GAP = 120;

  HSCAnim.define('web-timeline-app-stages', {
    still: true,
    title: 'Timeline: four stages of apps and web software',
    alt: 'Timeline with no dates, read from top to bottom, in four stages joined by an arrow. 1, One computer. Need: a program that did a job on one machine; people used it one at a time. 2, Web pages. Opportunity: the web let people read pages on different computers. 3, Web applications. Need: to do more in a browser, such as editing a shared document, with no program to install. 4, Mobile apps. Opportunity: phones and tablets with touch screens, cameras and location features.',
    layout: { size: [480, 462], minWidth: 480 },
    setup(s) {
      const L = s.g(s.back);
      s.link(L, [X, 22], [X, 438]);
      STAGES.forEach((st, i) => {
        const y = Y0 + i * GAP;
        s.node(s.root, { x: X, y, w: 30, h: 30, shape: 'circle', tone: 'teal', text: String(i + 1) });
        s.text(s.root, st.title, { x: 70, y, anchor: 'start', valign: 'middle', cls: 'pa-node-t pa-strong', size: 15 });
        s.text(s.root, st.note, { x: 70, y: y + 28, anchor: 'start', valign: 'middle', cls: 'pa-t', size: 13, lh: 1.3 });
      });
    }
  });
})();
