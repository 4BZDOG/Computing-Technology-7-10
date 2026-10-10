/* Test the bin lid: a simulation of the hands-free bin in "Testing Programs and Debugging Errors". No hardware is used.
   The rule is the page's rule: the lid opens when the sensor reads less than the trigger distance (30 cm), otherwise it closes.
   Two extras can be switched on: a 2 cm buffer (hysteresis) and the fault check that fixes PT5.
   The five test cases are the page's own. They run the rule as it is set up here, each one from a closed lid.
   Everything the tool shows is written with textContent or SVG attributes, never innerHTML. It stores nothing and sends nothing.
   Needs js/labs.js (window.Labs) to be loaded first. */
(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const START = 80;      // cm: the first reading, a hand well away from the bin
  const TRIGGER = 30;    // cm: the page's trigger distance
  const BUFFER = 2;      // cm: with the buffer on, an open lid closes only above trigger + BUFFER
  const LOG_MAX = 6;     // how many readings the log keeps
  let labCount = 0;

  /* Drawing scale: 0 cm sits at X0, and each cm moves the hand PX units along the ruler */
  const X0 = 34, PX = 2.1;
  const xAt = cm => X0 + cm * PX;

  /* The page's five test cases. expect is what the page says should happen: 'open', 'closed' or 'fault'. */
  const TESTS = [
    { id: 'PT1', input: 80, expect: 'closed', expectText: 'Keep closed' },
    { id: 'PT2', input: 25, expect: 'open', expectText: 'Open' },
    { id: 'PT3', input: 30, expect: 'closed', expectText: 'Keep closed (30 is not less than 30)' },
    { id: 'PT4', input: 29, expect: 'open', expectText: 'Open' },
    { id: 'PT5', input: -5, expect: 'fault', expectText: 'Keep closed and report a fault' }
  ];

  /* The rule. With the buffer on, an open lid stays open until the reading goes above trigger + BUFFER. */
  function decide(reading, trigger, buffer, wasOpen) {
    const less = reading < trigger;
    const open = buffer && wasOpen ? reading <= trigger + BUFFER : less;
    return { less, open };
  }

  /* The output step of the strip. Without the buffer the rule is simply open or close. */
  function outputWords(open, wasOpen, buffer) {
    if (!buffer) return open ? 'Lid opens' : 'Lid closes';
    if (open) return wasOpen ? 'Lid stays open' : 'Lid opens';
    return wasOpen ? 'Lid closes' : 'Lid stays closed';
  }

  /* The rule result in the log */
  function ruleWord(less, open, buffer) {
    if (less) return 'Yes';
    return buffer && open ? 'No, the buffer holds it open' : 'No';
  }

  /* What one test sees: the program run from a closed lid, with the settings as they are set up here */
  function actualFor(input, s) {
    if (input < 0 && s.faultCheck) return { code: 'fault', text: 'Keep closed and report a fault' };
    return decide(input, s.trigger, s.buffer, false).open
      ? { code: 'open', text: 'Open' }
      : { code: 'closed', text: 'Keep closed' };
  }

  /* SVG helpers: elements are made with createElementNS and their text is set with textContent */
  function sv(tag, attrs, cls) {
    const n = document.createElementNS(SVG_NS, tag);
    if (cls) n.setAttribute('class', cls);
    Object.keys(attrs || {}).forEach(k => n.setAttribute(k, String(attrs[k])));
    return n;
  }
  function svText(attrs, text) {
    const t = sv('text', attrs);
    t.textContent = text;
    return t;
  }

  /* The drawing: a sensor on the left, a hand whose distance follows the slider, a ruler, the trigger line,
     the buffer's close line and a bin on the right with a lid that lifts when it is open. */
  function drawScene() {
    const svg = sv('svg', { viewBox: '0 0 360 210', role: 'img', focusable: 'false' }, 'binlid-svg');
    const ground = sv('line', { x1: 8, y1: 190, x2: 352, y2: 190 }, 'bl-ground');
    const ruler = sv('line', { x1: xAt(0), y1: 112, x2: xAt(100), y2: 112 }, 'bl-ruler');
    const ticks = [0, 50, 100].map(cm => sv('line', { x1: xAt(cm), y1: 108, x2: xAt(cm), y2: 116 }, 'bl-ruler'));
    const scale = [
      svText({ x: xAt(0), y: 130, 'text-anchor': 'start' }, '0 cm'),
      svText({ x: xAt(50), y: 130, 'text-anchor': 'middle' }, '50 cm'),
      svText({ x: xAt(100), y: 130, 'text-anchor': 'end' }, '100 cm')
    ];
    const trig = sv('line', { y1: 28, y2: 112 }, 'bl-trigger');
    const trigLabel = svText({ y: 22, 'text-anchor': 'end' }, '');
    const closeLine = sv('line', { y1: 28, y2: 112 }, 'bl-close');
    const closeLabel = svText({ y: 22, 'text-anchor': 'start' }, '');
    const closeGroup = sv('g', { visibility: 'hidden' });
    closeGroup.append(closeLine, closeLabel);
    const sensor = sv('rect', { x: 10, y: 62, width: 24, height: 36, rx: 4 }, 'bl-sensor');
    const sensorLabel = svText({ x: 10, y: 52, 'text-anchor': 'start' }, 'Sensor');
    const beam = sv('line', { x1: X0, y1: 80, y2: 80 }, 'bl-beam');
    const hand = sv('rect', { y: 62, width: 18, height: 36, rx: 9 }, 'bl-hand');
    const body = sv('rect', { x: 272, y: 130, width: 72, height: 60, rx: 4 }, 'bl-body');
    const binName = svText({ x: 308, y: 166, 'text-anchor': 'middle' }, 'Bin');
    const lid = sv('rect', { x: 268, y: 118, width: 80, height: 12, rx: 3 }, 'bl-lid');
    const lidWord = svText({ x: 350, y: 206, 'text-anchor': 'end' }, '');
    svg.append(ground, ruler, ...ticks, ...scale, trig, trigLabel, closeGroup, beam, sensor, sensorLabel, hand, body, binName, lid, lidWord);
    return { svg, trig, trigLabel, closeLine, closeLabel, closeGroup, beam, hand, lid, lidWord };
  }

  function build(host) {
    const { el, shell, table, fit } = window.Labs;
    const id = 'binlid' + (++labCount) + '-';
    shell(host, 'lab-binlid', 'Test the bin lid',
      'A made-up hands-free bin. Move the hand, change the trigger distance, then run the five test cases from this section.');

    const s = { reading: START, trigger: TRIGGER, buffer: false, faultCheck: false, lid: false, prev: false, less: false, log: [], ran: false };

    /* Small builders */
    const field = (fid, labelText, min, max, value) => {
      const wrap = el('div', 'lab-field');
      const label = el('label', 'lab-label', labelText);
      label.setAttribute('for', fid);
      const input = el('input');
      input.type = 'range';
      input.id = fid;
      input.min = String(min);
      input.max = String(max);
      input.step = '1';
      input.value = String(value);
      const out = el('output', null, value + ' cm');
      out.setAttribute('for', fid);
      wrap.append(label, input, out);
      return { wrap, input, out };
    };
    const check = (cid, text) => {
      const box = el('input');
      box.type = 'checkbox';
      box.id = cid;
      const label = el('label', 'lab-check');
      label.setAttribute('for', cid);
      label.append(box, document.createTextNode(text));
      return { box, label };
    };
    const stepBox = (label, value) => {
      const box = el('div', 'lab-stat');
      box.append(el('span', null, label), value);
      return box;
    };
    const arrow = () => {
      const a = el('span', 'lab-arrow', '↓');
      a.setAttribute('aria-hidden', 'true');
      return a;
    };

    /* 0. A warning that this is a simulation */
    const warn = el('p', 'lab-feedback is-warn', 'This is a simulation. No sensor, motor or bin is used here. Real hardware needs adult supervision.');

    /* 1. The drawing, the two sliders and the buffer */
    const scene = drawScene();
    const dist = field(id + 'dist', 'Distance from sensor (cm)', 0, 100, START);
    const trig = field(id + 'trig', 'Trigger distance (cm)', 10, 60, TRIGGER);
    trig.wrap.append(el('p', 'lab-note', 'The page uses 30 cm. Change it to see which tests break.'));
    const buf = check(id + 'buf', 'Add a 2 cm buffer so the lid does not flutter');
    const bufNote = el('p', 'lab-note');
    bufNote.hidden = true;
    const key = el('p', 'lab-note', 'Dashed line: the trigger. The lid opens for readings below it. Dotted line: the buffer’s close point, shown when the buffer is on.');
    const left = el('div', 'lab-panel');
    left.append(el('h5', null, '1 · The sensor and the bin'), scene.svg, key, dist.wrap, trig.wrap, buf.label, bufNote);

    /* 2. The input, decision and output strip, the status line and the log of readings */
    const flowIn = el('b'), flowDec = el('b'), flowOut = el('b');
    const flow = el('div', 'lab-flow');
    flow.append(stepBox('Input', flowIn), arrow(), stepBox('Decision', flowDec), arrow(), stepBox('Output', flowOut));
    const readout = el('div', 'lab-readout');
    readout.setAttribute('role', 'status');
    const logTable = table(['Reading', 'Rule result', 'Lid'], { stack: true });
    logTable.tbl.setAttribute('aria-label', 'Recent readings, newest first');
    const right = el('div', 'lab-panel');
    right.append(
      el('h5', null, '2 · Input → decision → output'), flow, readout,
      el('h5', null, 'Recent readings'), logTable.wrap,
      el('p', 'lab-note', 'Newest first. A row is added when you finish moving the distance slider.')
    );

    /* 3. The tests: the page's five cases, run against the rule as it is set up here */
    const fault = check(id + 'fault', 'Add the fault check for PT5 (a negative distance keeps the lid closed)');
    const run = el('button', 'lab-btn lab-btn--primary', 'Run the test cases');
    run.type = 'button';
    const runRow = el('div', 'lab-actions');
    runRow.append(run);
    const results = table(['Test', 'Input (cm)', 'Expected output', 'Actual output', 'Result'], { num: [1], stack: true });
    results.tbl.setAttribute('aria-label', 'Test results: expected and actual output');
    const summary = el('div', 'lab-readout', 'Nothing has been run yet. Press the button to run the five tests.');
    summary.setAttribute('role', 'status');
    const testPanel = el('div', 'lab-panel');
    testPanel.append(el('h5', null, '3 · Run the test cases'), fault.label, runRow, results.wrap, summary);
    TESTS.forEach(t => results.add([t.id, String(t.input), t.expectText, 'Not run yet', '—']));

    /* Years 9–10 note */
    const note = el('p', 'lab-note');
    note.append(
      el('strong', null, 'Years 9–10: go further. '),
      document.createTextNode('Set the distance to 31 cm, then 30 cm, then 29 cm, and note the reading where the lid first opens. Turn on the buffer and try 31 cm again. Why does a boundary test need values on both sides of the limit?')
    );

    const split = el('div', 'lab-split');
    split.append(left, right);
    host.append(warn, split, testPanel, note);

    /* Work out the lid for the current reading, from the lid as it was before this reading */
    function apply() {
      s.prev = s.lid;
      const d = decide(s.reading, s.trigger, s.buffer, s.prev);
      s.lid = d.open;
      s.less = d.less;
    }

    function logEntry() {
      return { reading: s.reading + ' cm', rule: ruleWord(s.less, s.lid, s.buffer), lid: s.lid ? 'Open' : 'Closed' };
    }

    function renderLog() {
      logTable.clear();
      s.log.forEach(e => logTable.add([e.reading, e.rule, e.lid]));
    }

    function statusText() {
      const r = s.reading, T = s.trigger;
      const head = 'The sensor reads ' + r + ' cm. ' + r + ' is ' + (s.less ? 'less' : 'not less') + ' than ' + T;
      if (s.buffer && s.lid && !s.less) {
        return head + ', but the buffer keeps the lid open until the reading goes above ' + (T + BUFFER) + ' cm. The lid is open.';
      }
      return head + ', so the lid is ' + (s.lid ? 'open' : 'closed') + '.';
    }

    function render() {
      const r = s.reading, T = s.trigger, C = T + BUFFER, open = s.lid, word = open ? 'open' : 'closed';
      dist.out.textContent = r + ' cm';
      trig.out.textContent = T + ' cm';
      scene.hand.setAttribute('x', String(xAt(r)));
      scene.beam.setAttribute('x2', String(xAt(r)));
      scene.trig.setAttribute('x1', String(xAt(T)));
      scene.trig.setAttribute('x2', String(xAt(T)));
      scene.trigLabel.setAttribute('x', String(xAt(T) - 4));
      scene.trigLabel.textContent = T + ' cm';
      scene.closeLine.setAttribute('x1', String(xAt(C)));
      scene.closeLine.setAttribute('x2', String(xAt(C)));
      scene.closeLabel.setAttribute('x', String(xAt(C) + 4));
      scene.closeLabel.textContent = C + ' cm';
      scene.closeGroup.setAttribute('visibility', s.buffer ? 'visible' : 'hidden');
      if (open) scene.lid.setAttribute('transform', 'rotate(-70 268 118)');
      else scene.lid.removeAttribute('transform');
      scene.lidWord.textContent = 'Lid ' + word;
      scene.svg.setAttribute('aria-label', 'Bin drawing. The sensor reads ' + r + ' cm, the trigger is ' + T + ' cm and the lid is ' + word + '.');

      flowIn.textContent = 'Sensor reads ' + r + ' cm';
      flowDec.textContent = 'Is ' + r + ' < ' + T + '? ' + (s.less ? 'Yes' : 'No');
      flowOut.textContent = outputWords(open, s.prev, s.buffer);
      readout.textContent = statusText();

      bufNote.hidden = !s.buffer;
      bufNote.replaceChildren(
        el('strong', null, 'Hysteresis: '),
        document.createTextNode('the lid opens below ' + T + ' cm but closes only above ' + C + ' cm, so a hand wobbling near ' + T + ' cm does not make the lid flutter open and shut.')
      );
    }

    function runTests() {
      results.clear();
      let passed = 0;
      const failed = [];
      TESTS.forEach(t => {
        const got = actualFor(t.input, s);
        const ok = got.code === t.expect;
        if (ok) passed++; else failed.push(t.id);
        results.add([t.id, String(t.input), t.expectText, got.text, ok ? 'Pass' : 'Fail'], ok ? 'is-hit' : 'is-miss');
      });
      let advice;
      if (passed === TESTS.length) advice = 'The program agrees with every expected output.';
      else if (s.trigger !== TRIGGER) advice = 'The tests were written for a 30 cm trigger. Put the trigger back to 30 cm, or change the expected outputs and give a reason.';
      else if (failed.length === 1 && failed[0] === 'PT5') advice = 'PT5 fails: the program opens the lid for -5 cm, but a distance cannot be negative. Tick the fault check, then run the tests again.';
      else advice = 'Look at each failing test. Decide whether the program or the expected output is wrong, then fix only that.';
      summary.textContent = passed + ' of ' + TESTS.length + ' pass. ' + advice;
    }

    /* Events. The slider's input event updates the drawing live; its change event (a finished move, or an arrow key) adds a log row. */
    dist.input.addEventListener('input', () => {
      s.reading = Number(dist.input.value);
      apply();
      render();
    });
    dist.input.addEventListener('change', () => {
      s.log.unshift(logEntry());
      s.log.splice(LOG_MAX);
      renderLog();
    });
    trig.input.addEventListener('input', () => {
      s.trigger = Number(trig.input.value);
      apply();
      render();
      if (s.ran) runTests();
    });
    buf.box.addEventListener('change', () => {
      s.buffer = buf.box.checked;
      apply();
      render();
    });
    fault.box.addEventListener('change', () => {
      s.faultCheck = fault.box.checked;
      if (s.ran) runTests();
    });
    run.addEventListener('click', () => {
      s.ran = true;
      runTests();
    });

    /* First state: the lid is closed, the log has the starting reading, and the tests have not run */
    apply();
    s.log.push(logEntry());
    renderLog();
    render();
    fit(scene.svg);
  }

  function init() {
    if (!window.Labs) return;
    document.querySelectorAll('[data-lab="binlid"]').forEach(build);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
