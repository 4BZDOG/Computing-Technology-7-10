/* Drop the ball: fixed time steps. The lab for "Simulating a 2D or 3D physical world" on the games and simulations page.
   Each time step runs the same two lines, in the same order, as the Python example on the page:
     speed = speed + gravity * dt     (update the speed first)
     height = height - speed * dt     (then move, using the new speed)
   The ball lands when the height is 0 or less. Its last height is shown as 0, because a ball cannot go below the ground.
   Everything the tool shows is written with textContent or SVG attributes, never innerHTML. It stores nothing and sends nothing.
   Needs js/labs.js (window.Labs) to be loaded first. */
(() => {
  'use strict';

  const DT_VALUES = ['1.0', '0.5', '0.25', '0.1'];             // the time steps offered, in seconds
  const GRAVITY_PRESETS = [
    { value: '10', label: 'Earth-like (10)' },
    { value: '1.6', label: 'Moon-like (1.6)' },
    { value: 'custom', label: 'Custom' }
  ];
  const START = { dt: '0.5', height: 20, gravity: '10', custom: '10' };   // the page's example: 20 m, 10, dt 0.5
  const HEIGHT_MIN = 10, HEIGHT_MAX = 50;
  const CUSTOM_MIN = 1, CUSTOM_MAX = 20;

  /* Side view. The ground is at GROUND_Y and 1 metre is SCALE units, so 50 m fits above the ground. */
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const GROUND_Y = 236, SCALE = 4.2, BALL_R = 9, BALL_X = 150, RULER_X = 56, GROUND_END = 250;
  const yOf = h => GROUND_Y - SCALE * h;      // a height is measured at the bottom of the ball
  const ballY = h => yOf(h) - BALL_R;        // the centre of the ball, so it rests on the ground at 0 m

  let seq = 0;

  const svgEl = (tag, attrs) => {
    const n = document.createElementNS(SVG_NS, tag);
    Object.keys(attrs || {}).forEach(k => n.setAttribute(k, String(attrs[k])));
    return n;
  };

  /* Show a number to two decimal places, keeping at least one (17.5, 20.0). The rule itself keeps full precision. */
  const fmt = x => {
    const r = Number(x.toFixed(2));
    return Number.isInteger(r) ? r.toFixed(1) : String(r);
  };

  const newRun = (height, gravity, dt) => ({ dt, gravity, h0: height, height, speed: 0, step: 0, raw: height, landed: false, rows: [] });

  /* One time step. These are the two lines of the page's Python loop, in the same order. */
  function advance(run) {
    if (run.landed) return run;
    run.step += 1;
    run.speed = run.speed + run.gravity * run.dt;
    run.raw = run.height - run.speed * run.dt;
    run.landed = run.raw <= 0;
    run.height = run.landed ? 0 : run.raw;
    run.rows.push({ step: run.step, time: run.step * run.dt, speed: run.speed, height: run.height, landed: run.landed });
    return run;
  }

  /* Take steps until the ball is on the ground. Used by Compare dt values. */
  function fallToGround(run) {
    while (!run.landed) advance(run);
    return run;
  }

  /* A number box as a number. A blank box, or text the browser cannot read, is NaN and is refused. */
  function numberOf(box) {
    if (box.validity && box.validity.badInput) return NaN;
    const raw = box.value.trim();
    return raw === '' ? NaN : Number(raw);
  }

  function build(host) {
    const { el, shell, table, fit } = window.Labs;
    const id = 'timestep' + (++seq) + '-';
    shell(host, 'lab-timestep', 'Drop the ball: fixed time steps',
      'Choose a time step, a start height and a gravity. Then take the fall one time step at a time, and watch the table, the drawing and the landing time change.');

    const button = (text, cls) => {
      const b = el('button', cls, text);
      b.type = 'button';
      return b;
    };
    const field = (text, control) => {
      const wrap = el('div', 'lab-field');
      const label = el('label', null, text);
      label.htmlFor = control.id;
      wrap.append(label, control);
      return wrap;
    };

    /* 1. Set up the fall */
    const dtSel = el('select');
    dtSel.id = id + 'dt';
    DT_VALUES.forEach(v => {
      const o = el('option', null, v + ' s');
      o.value = v;
      dtSel.append(o);
    });
    dtSel.value = START.dt;

    const heightBox = el('input');
    heightBox.type = 'number';
    heightBox.id = id + 'height';
    heightBox.min = String(HEIGHT_MIN);
    heightBox.max = String(HEIGHT_MAX);
    heightBox.step = 'any';
    heightBox.inputMode = 'decimal';
    heightBox.value = String(START.height);

    const gravSel = el('select');
    gravSel.id = id + 'gravity';
    GRAVITY_PRESETS.forEach(p => {
      const o = el('option', null, p.label);
      o.value = p.value;
      gravSel.append(o);
    });
    gravSel.value = START.gravity;

    const customBox = el('input');
    customBox.type = 'number';
    customBox.id = id + 'custom';
    customBox.min = String(CUSTOM_MIN);
    customBox.max = String(CUSTOM_MAX);
    customBox.step = 'any';
    customBox.inputMode = 'decimal';
    customBox.value = START.custom;
    const customField = field('Custom gravity (1 to 20)', customBox);
    customField.hidden = true;

    const stepBtn = button('Step', 'lab-btn lab-btn--primary');
    const runBtn = button('Run all', 'lab-btn');
    const resetBtn = button('Reset', 'lab-btn lab-btn--quiet');
    const actions = el('div', 'lab-actions');
    actions.append(stepBtn, runBtn, resetBtn);

    const status = el('p', 'lab-readout');
    status.setAttribute('aria-live', 'polite');

    const settingsRow = el('div', 'lab-row');
    settingsRow.append(
      field('Time step dt (seconds)', dtSel),
      field('Start height (10 to 50 m)', heightBox),
      field('Gravity (m/s²)', gravSel),
      customField
    );
    const panel1 = el('div', 'lab-panel');
    panel1.append(el('h5', null, '1 · Set up the fall'), settingsRow, actions, status);

    /* 2. Watch the fall: the steps table, and a side view of the ball */
    const tbl = table(['Time (s)', 'Speed (m/s)', 'Height (m)'], { num: [0, 1, 2], stack: true });
    tbl.tbl.setAttribute('aria-label', 'Steps: time, speed and height after each time step');
    tbl.wrap.tabIndex = 0;
    tbl.wrap.setAttribute('role', 'region');
    tbl.wrap.setAttribute('aria-label', 'Steps table, which scrolls when it is long');

    const svg = svgEl('svg', { viewBox: '0 0 260 260', class: 'lab-fall', role: 'img' });
    const ruler = svgEl('g', { class: 'fall-ruler' });
    ruler.append(svgEl('line', { class: 'fall-rule', x1: RULER_X, y1: yOf(0), x2: RULER_X, y2: yOf(50) }));
    [0, 10, 20, 30, 40, 50].forEach(h => {
      ruler.append(svgEl('line', { class: 'fall-rule', x1: RULER_X - 6, y1: yOf(h), x2: RULER_X, y2: yOf(h) }));
      const tick = svgEl('text', { class: 'fall-tick', x: RULER_X - 10, y: yOf(h) + 4, 'text-anchor': 'end' });
      tick.textContent = h + ' m';
      ruler.append(tick);
    });
    const ground = svgEl('line', { class: 'fall-ground', x1: RULER_X, y1: yOf(0), x2: GROUND_END, y2: yOf(0) });
    const groundLabel = svgEl('text', { class: 'fall-tick', x: GROUND_END, y: yOf(0) + 17, 'text-anchor': 'end' });
    groundLabel.textContent = 'ground';
    const dots = svgEl('g', { class: 'fall-dots' });
    const ball = svgEl('circle', { class: 'fall-ball', cx: BALL_X, cy: ballY(START.height), r: BALL_R });
    const ballLabel = svgEl('text', { class: 'fall-label', x: BALL_X + BALL_R + 8, y: ballY(START.height) + 4 });
    svg.append(ruler, ground, groundLabel, dots, ball, ballLabel);

    const stage = el('div', 'lab-stage');
    stage.append(svg);
    const count = el('p', 'fall-count');
    const right = el('div');
    right.append(stage, count);
    const split = el('div', 'lab-split');
    split.append(tbl.wrap, right);
    const note = el('p', 'lab-note', 'A smaller dt gives more steps and a smoother path. The landing time is always a whole number of time steps, so a smaller dt can get closer to the exact time.');
    const panel2 = el('div', 'lab-panel');
    panel2.append(el('h5', null, '2 · Watch the fall'), split, note);

    /* 3. Compare the time steps for the same height and gravity */
    const cmpBtn = button('Compare dt values', 'lab-btn');
    const cmpActions = el('div', 'lab-actions');
    cmpActions.append(cmpBtn);
    const cmpIntro = el('p', 'lab-note', 'Press Compare dt values to run every time step with the start height and gravity above.');
    const cmp = table(['Time step', 'Steps taken', 'Ball lands at'], { num: [1, 2], stack: true });
    cmp.tbl.setAttribute('aria-label', 'Comparison: steps taken and landing time for each time step');
    cmp.wrap.hidden = true;
    const cmpNote = el('p', 'lab-note');
    const exact = el('p', 'lab-note');
    cmpNote.hidden = true;
    exact.hidden = true;
    const panel3 = el('div', 'lab-panel');
    panel3.append(el('h5', null, '3 · Compare the time steps'), cmpActions, cmpIntro, cmp.wrap, cmpNote, exact);

    host.append(panel1, panel2, panel3);

    let run = null;

    /* Read the settings. Returns an error message for anything the rule cannot use. */
    function readSettings() {
      const height = numberOf(heightBox);
      if (!(height >= HEIGHT_MIN && height <= HEIGHT_MAX)) return { error: 'Start height must be a number from 10 to 50 m.' };
      let gravity = Number(gravSel.value);
      if (gravSel.value === 'custom') {
        gravity = numberOf(customBox);
        if (!(gravity >= CUSTOM_MIN && gravity <= CUSTOM_MAX)) return { error: 'Custom gravity must be a number from 1 to 20.' };
      }
      return { height, gravity, dt: Number(dtSel.value), dtText: dtSel.value };
    }

    function setStatus(text, tone) {
      status.className = 'lab-readout' + (tone ? ' is-' + tone : '');
      status.textContent = text;
    }

    function addRow(r) {
      tbl.add([fmt(r.time), fmt(r.speed), fmt(r.height)], r.landed ? 'is-hit' : null);
    }

    /* Draw the ball at its current height, with a dot for each earlier position */
    function draw(r) {
      const positions = [r.h0].concat(r.rows.map(x => x.height));
      const now = positions[positions.length - 1];
      dots.replaceChildren(...positions.slice(0, -1).map(h => svgEl('circle', { class: 'fall-dot', cx: BALL_X, cy: ballY(h), r: 2.6 })));
      ball.setAttribute('cy', ballY(now));
      ballLabel.setAttribute('y', ballY(now) + 4);
      ballLabel.textContent = fmt(now) + ' m';
      svg.setAttribute('aria-label', 'Side view: the ball is ' + fmt(now) + ' m above the ground after ' + r.step + (r.step === 1 ? ' step.' : ' steps.'));
    }

    function refresh(r) {
      draw(r);
      const last = r.rows[r.rows.length - 1];
      count.textContent = 'Steps taken: ' + r.step + '. Time the ball reaches the ground: ' + (r.landed ? fmt(last.time) + ' s' : 'not yet') + '.';
      const done = r.landed;
      // A button that is about to be disabled would drop the keyboard focus, so move it to Reset first
      if (done && (document.activeElement === stepBtn || document.activeElement === runBtn)) resetBtn.focus();
      stepBtn.disabled = done;
      runBtn.disabled = done;
    }

    function landedText(r) {
      const last = r.rows[r.rows.length - 1];
      let text = 'The ball reaches the ground after ' + r.step + (r.step === 1 ? ' step' : ' steps') + ', at ' + fmt(last.time) + ' s, falling at ' + fmt(last.speed) + ' m/s.';
      if (r.raw < 0) text += ' The rule puts it at ' + fmt(r.raw) + ' m, which is below the ground, so the height is shown as 0.0 m.';
      return text;
    }

    function clearCompare() {
      cmp.clear();
      cmp.wrap.hidden = true;
      cmpNote.hidden = true;
      exact.hidden = true;
      cmpIntro.hidden = false;
    }

    /* Start the fall again from the top, with the current settings */
    function restart(prefix) {
      const s = readSettings();
      if (s.error) {
        run = null;
        setStatus(s.error, 'bad');
        return;
      }
      run = newRun(s.height, s.gravity, s.dt);
      tbl.clear();
      tbl.add([fmt(0), fmt(0), fmt(s.height)]);
      clearCompare();
      refresh(run);
      setStatus((prefix || 'Ready.') + ' The ball starts ' + fmt(s.height) + ' m above the ground. Press Step to take the first time step of ' + s.dtText + ' s.');
    }

    /* Any change to a setting starts the fall again, or stops the controls while a setting is wrong */
    function settingsChanged(prefix) {
      customField.hidden = gravSel.value !== 'custom';
      const s = readSettings();
      const invalid = Boolean(s.error);
      [stepBtn, runBtn, resetBtn, cmpBtn].forEach(b => { b.disabled = invalid; });
      if (invalid) {
        run = null;
        setStatus(s.error, 'bad');
        clearCompare();
        return;
      }
      restart(prefix);
    }

    function takeStep() {
      if (!run || run.landed) return;
      advance(run);
      addRow(run.rows[run.rows.length - 1]);
      refresh(run);
      if (run.landed) setStatus(landedText(run), 'good');
      else setStatus('Step ' + run.step + ': speed ' + fmt(run.speed) + ' m/s, height ' + fmt(run.height) + ' m.');
    }

    function runAll() {
      if (!run || run.landed) return;
      while (!run.landed) {
        advance(run);
        addRow(run.rows[run.rows.length - 1]);
      }
      refresh(run);
      setStatus(landedText(run), 'good');
    }

    /* The same rule for every time step, with the same height and gravity. The run above is not changed. */
    function compare() {
      const s = readSettings();
      if (s.error) {
        settingsChanged();
        return;
      }
      cmp.clear();
      DT_VALUES.forEach(v => {
        const r = fallToGround(newRun(s.height, s.gravity, Number(v)));
        cmp.add([v + ' s', String(r.step), fmt(r.rows[r.rows.length - 1].time) + ' s'], Number(v) === s.dt ? 'is-sel' : null);
      });
      cmpIntro.hidden = true;
      cmp.wrap.hidden = false;
      cmpNote.textContent = 'Each row uses the same start height (' + fmt(s.height) + ' m) and gravity (' + fmt(s.gravity) + '). The row for the current time step is highlighted.';
      exact.textContent = 'The exact time, from the formula t = √(2 × height ÷ gravity), is ' + fmt(Math.sqrt(2 * s.height / s.gravity)) + ' s.';
      cmpNote.hidden = false;
      exact.hidden = false;
    }

    stepBtn.addEventListener('click', takeStep);
    runBtn.addEventListener('click', runAll);
    resetBtn.addEventListener('click', () => restart('Reset.'));
    cmpBtn.addEventListener('click', compare);
    dtSel.addEventListener('change', () => settingsChanged('Settings changed.'));
    heightBox.addEventListener('input', () => settingsChanged('Settings changed.'));
    gravSel.addEventListener('change', () => settingsChanged('Settings changed.'));
    customBox.addEventListener('input', () => settingsChanged('Settings changed.'));

    settingsChanged();
    fit(svg);
  }

  function init() {
    if (!window.Labs) return;
    document.querySelectorAll('[data-lab="timestep"]').forEach(build);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
