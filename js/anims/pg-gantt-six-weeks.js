/* Still diagram (Gantt chart): a made-up six-week project, five tasks and one milestone.
   The bars follow the week table on the project guide page (Researching and planning › Planning). */
HSCAnim.define('pg-gantt-six-weeks', {
  still: true,
  title: 'Gantt chart: five tasks over six weeks, with a milestone',
  alt: 'Gantt chart of a made-up six-week project, with a week scale from Week 1 to Week 6. Interview canteen staff runs across weeks 1 and 2. Sketch prototype screens runs across weeks 2 and 3, and an arrow joins it from the interview task. Build order screen runs across weeks 3 and 4. Test with five volunteers runs across weeks 4 and 5. Fix faults and write evaluation runs across weeks 5 and 6. A milestone diamond marks the end of week 2, where the interview task ends. Each arrow joins a task to the task that follows it.',
  layout: { size: [640, 280], minWidth: 640 },
  setup(s) {
    const G = s.gantt(s.root, {
      x: 0, y: 4, w: 640, days: 42, labelW: 250, rowH: 34, tick: 7, tickLabel: () => '',
      sections: [{ name: 'Made-up six-week project', rows: [
        { id: 'int', label: 'Interview canteen staff', start: 0, dur: 14, tone: 'teal' },
        { id: 'ske', label: 'Sketch prototype screens', start: 7, dur: 14, tone: 'teal', after: 'int' },
        { id: 'bui', label: 'Build order screen', start: 14, dur: 14, tone: 'teal', after: 'ske' },
        { id: 'tes', label: 'Test with five volunteers', start: 21, dur: 14, tone: 'teal', after: 'bui' },
        { id: 'fix', label: 'Fix faults and write evaluation', start: 28, dur: 14, tone: 'teal', after: 'tes' },
        { id: 'mil', label: 'Milestone: end of week 2', start: 14, milestone: true, tone: 'terra', strong: true }
      ] }]
    });
    // Labels in the kit are 11.5px; raise them to the 13px minimum
    G.querySelectorAll('.pa-t-sm').forEach(t => { t.style.fontSize = '13.5px'; });
    // Week names sit in the middle of each week column
    for (let w = 1; w <= 6; w++) {
      s.text(s.root, 'Week ' + w, { x: G.X(7 * (w - 1) + 3.5), y: 22, cls: 'pa-t pa-soft', size: 13 });
    }
  }
});
