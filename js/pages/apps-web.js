/* Style the page with CSS: the lab for the "Content and Presentation with HTML and CSS" section of topics/apps-web.html.
   It uses the same HTML as the section's example (a heading, a paragraph and a button) and the same property names
   (body, h1 and button rules in style.css). The student never types HTML or CSS. Five controls change the preview card
   and the style.css panel together, and a challenge checks the contrast between the heading and the background.
   The preview is a shadow root, so the site's own heading and button styles cannot reach it: its look comes only from
   element.style, and the style.css panel writes out the same values as real CSS.
   Everything shown is written with textContent, never innerHTML. It stores nothing and sends nothing.
   Needs js/labs.js (window.Labs) to be loaded first. */
(() => {
  'use strict';

  /* Named CSS colours, so the panel shows real CSS. The hex values are the same colours, used for the contrast check. */
  const HEADING = [
    { name: 'black', hex: '#000000' },
    { name: 'navy', hex: '#000080' },
    { name: 'teal', hex: '#008080' },
    { name: 'purple', hex: '#800080' },
    { name: 'red', hex: '#ff0000' },
    { name: 'gold', hex: '#ffd700' }
  ];
  const BACKGROUND = [
    { name: 'white', hex: '#ffffff' },
    { name: 'lightyellow', hex: '#ffffe0' },
    { name: 'azure', hex: '#f0ffff' },
    { name: 'honeydew', hex: '#f0fff0' },
    { name: 'lavender', hex: '#e6e6fa' },
    { name: 'mistyrose', hex: '#ffe4e1' }
  ];
  const ALIGN = [
    { value: 'left', label: 'Left' },
    { value: 'center', label: 'Centre' },
    { value: 'right', label: 'Right' }
  ];
  /* The starting look: red on lavender is a Check, so the challenge has something to fix */
  const START = { heading: 'red', size: 28, background: 'lavender', align: 'left', radius: 6 };
  const SIZE = { min: 16, max: 40 };
  const RADIUS = { min: 0, max: 24 };
  const TARGET = 4.5;
  const NO_COPY = 'Copy is not available here. Select the CSS in the panel and copy it by hand.';

  const hexOf = (list, name) => list.find(c => c.name === name).hex;

  /* WCAG 2 relative luminance and contrast ratio: the formula in the Web Content Accessibility Guidelines */
  function luminance(hex) {
    const n = parseInt(hex.slice(1), 16);
    const lin = v => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  }
  function contrast(a, b) {
    const x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }

  /* The style.css that the preview stands for. Only the five settings change; the text colour, font and padding are fixed. */
  function cssText(s) {
    return [
      'body {',
      '  background-color: ' + s.background + ';',
      '  color: black;',
      '  font-family: Arial, sans-serif;',
      '  padding: 16px;',
      '  text-align: ' + s.align + ';',
      '}',
      '',
      'h1 {',
      '  color: ' + s.heading + ';',
      '  font-size: ' + s.size + 'px;',
      '}',
      '',
      'button {',
      '  border-radius: ' + s.radius + 'px;',
      '}'
    ].join('\n');
  }

  function build(host) {
    const { el, shell } = window.Labs;
    shell(host, 'lab-cssplay', 'Style the page with CSS',
      'Change five settings and watch the preview and the style.css panel change together. Each setting is one line of real CSS, the same kind of rule as in the example above. Then meet the challenge.');

    const state = Object.assign({}, START);

    /* 1 · Preview: the section's example page, with a button added. The shadow root keeps the site's styles out. */
    const frame = el('div', 'cssplay-frame');
    const preview = el('div');
    preview.style.all = 'initial';
    preview.style.display = 'block';
    const root = preview.attachShadow({ mode: 'open' });
    const body = el('div');
    body.style.color = 'black';
    body.style.fontFamily = 'Arial, sans-serif';
    body.style.padding = '16px';
    const h1 = el('h1', null, 'Netball Updates');
    const para = el('p', null, 'Training moves to 5 pm on Friday.');
    const btn = el('button', null, 'Tell me more');
    btn.type = 'button';
    body.append(h1, para, btn);
    root.append(body);
    frame.append(preview);

    /* 2 · Controls: two palettes, a range, a select and a second range */
    const palettes = [];
    function palette(list, key, labelId) {
      const group = el('div', 'lab-chips');
      group.setAttribute('role', 'group');
      group.setAttribute('aria-labelledby', labelId);
      const chips = list.map(c => {
        const b = el('button', 'lab-chip cssplay-chip');
        b.type = 'button';
        const sw = el('span', 'cssplay-sw');
        sw.setAttribute('data-c', c.name);
        sw.setAttribute('aria-hidden', 'true');
        b.append(sw, document.createTextNode(c.name));
        b.addEventListener('click', () => { state[key] = c.name; render(); });
        group.append(b);
        return [c.name, b];
      });
      palettes.push({ key, chips });
      return group;
    }
    function range(id, min, max, value, labelText, onInput) {
      const field = el('div', 'lab-field');
      const label = el('label', null, labelText);
      label.setAttribute('for', id);
      const input = el('input');
      input.type = 'range';
      input.id = id;
      input.min = String(min);
      input.max = String(max);
      input.step = '1';
      input.value = String(value);
      const out = el('output');
      out.setAttribute('for', id);
      out.setAttribute('aria-live', 'off');
      input.addEventListener('input', () => { onInput(Number(input.value)); render(); });
      field.append(label, input, out);
      return { field, input, out };
    }

    const headingLabel = el('p', 'lab-label', 'Heading colour');
    headingLabel.id = 'cssplay-l-heading';
    const headingField = el('div', 'lab-field');
    headingField.append(headingLabel, palette(HEADING, 'heading', headingLabel.id));

    const sizeCtl = range('cssplay-size', SIZE.min, SIZE.max, state.size, 'Heading size', v => { state.size = v; });

    const backLabel = el('p', 'lab-label', 'Background colour');
    backLabel.id = 'cssplay-l-back';
    const backField = el('div', 'lab-field');
    backField.append(backLabel, palette(BACKGROUND, 'background', backLabel.id));

    const alignField = el('div', 'lab-field');
    const alignLabel = el('label', null, 'Text alignment');
    alignLabel.setAttribute('for', 'cssplay-align');
    const align = el('select');
    align.id = 'cssplay-align';
    ALIGN.forEach(a => {
      const o = el('option', null, a.label);
      o.value = a.value;
      align.append(o);
    });
    align.addEventListener('change', () => { state.align = align.value; render(); });
    alignField.append(alignLabel, align);

    const radiusCtl = range('cssplay-radius', RADIUS.min, RADIUS.max, state.radius, 'Button corner radius', v => { state.radius = v; });

    const reset = el('button', 'lab-btn', 'Reset');
    reset.type = 'button';
    reset.addEventListener('click', () => {
      Object.assign(state, START);
      render();
      say('Reset to the starting look: red heading on a lavender background.');
    });
    const resetRow = el('div', 'lab-actions');
    resetRow.append(reset);

    const controls = el('div', 'lab-panel');
    const fields = el('div', 'cssplay-fields');
    fields.append(headingField, sizeCtl.field, backField, alignField, radiusCtl.field);
    controls.append(el('h5', null, '2 · Change the style'), fields, resetRow);

    /* 3 · The style.css panel: the same values as real CSS, written with textContent */
    const pre = el('pre', 'lab-code');
    pre.setAttribute('tabindex', '0');
    pre.setAttribute('role', 'region');
    pre.setAttribute('aria-label', 'style.css');
    const code = el('code');
    pre.append(code);
    const copy = el('button', 'lab-btn lab-btn--primary', 'Copy this CSS');
    copy.type = 'button';
    copy.addEventListener('click', () => {
      const clip = navigator.clipboard;
      if (!clip || typeof clip.writeText !== 'function') { say(NO_COPY); return; }
      clip.writeText(code.textContent).then(
        () => say('Copied. Paste it into style.css in the same folder as index.html.'),
        () => say(NO_COPY)
      );
    });
    const copyRow = el('div', 'lab-actions');
    copyRow.append(copy);
    const cssPanel = el('div', 'lab-panel');
    cssPanel.append(
      el('h5', null, '3 · style.css'),
      pre,
      el('p', 'lab-note', 'This is real CSS, so it uses the US spelling: color and center. The card in the preview stands for the page, so its rule is body. The text colour, font and padding stay fixed; only the five settings change.'),
      copyRow
    );

    /* 4 · Challenge: the contrast between the heading and the background, against 4.5 to 1 */
    const challengeTitle = el('p', null, 'Make the heading easy to read on the background: aim for dark text on a light background.');
    const ratioOut = el('b', null, '');
    const targetOut = el('b', null, TARGET.toFixed(1) + ' : 1');
    const badge = el('span', 'lab-badge');
    const resultOut = el('b');
    resultOut.append(badge);
    const stats = el('div', 'lab-stats');
    [['Contrast ratio', ratioOut], ['Target (WCAG)', targetOut], ['Result', resultOut]].forEach(([label, value]) => {
      const box = el('div', 'lab-stat');
      box.append(el('span', null, label), value);
      stats.append(box);
    });
    const verdict = el('p', 'lab-readout');
    verdict.setAttribute('role', 'status');
    verdict.setAttribute('aria-live', 'polite');
    const targetNote = el('p', 'lab-note', 'The target is the WCAG (Web Content Accessibility Guidelines) level for normal text: at least 4.5 to 1 between text and its background.');
    const challenge = el('div', 'lab-panel');
    challenge.append(el('h5', null, '4 · Challenge'), challengeTitle, stats, verdict, targetNote);

    /* Status line for copy and reset messages */
    const status = el('p', 'lab-readout');
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    function say(text) { status.textContent = text; }

    /* Two columns on a wide screen (preview and controls, then the css and the challenge); one column on a phone, in the same order */
    const previewPanel = el('div', 'lab-panel');
    previewPanel.append(el('h5', null, '1 · Preview'), frame, el('p', 'lab-note', 'A preview of index.html, the page this CSS styles.'));
    const colA = el('div', 'cssplay-col'), colB = el('div', 'cssplay-col');
    colA.append(previewPanel, controls);
    colB.append(cssPanel, challenge);
    const cols = el('div', 'cssplay-cols');
    cols.append(colA, colB);
    host.append(cols, status);

    /* Show the current state in every control, the preview, the css panel and the challenge */
    function render() {
      palettes.forEach(({ key, chips }) => {
        chips.forEach(([name, b]) => b.setAttribute('aria-pressed', String(name === state[key])));
      });
      sizeCtl.input.value = String(state.size);
      sizeCtl.out.textContent = state.size + 'px';
      sizeCtl.input.setAttribute('aria-valuetext', state.size + ' pixels');
      radiusCtl.input.value = String(state.radius);
      radiusCtl.out.textContent = state.radius + 'px';
      radiusCtl.input.setAttribute('aria-valuetext', state.radius + ' pixels');
      align.value = state.align;

      body.style.backgroundColor = state.background;
      body.style.textAlign = state.align;
      h1.style.color = state.heading;
      h1.style.fontSize = state.size + 'px';
      btn.style.borderRadius = state.radius + 'px';

      code.textContent = cssText(state);

      const ratio = contrast(hexOf(HEADING, state.heading), hexOf(BACKGROUND, state.background));
      const shown = (Math.floor(ratio * 100) / 100).toFixed(2) + ' : 1';
      const ok = ratio >= TARGET;
      ratioOut.textContent = shown;
      badge.textContent = ok ? 'Pass' : 'Check';
      badge.className = 'lab-badge ' + (ok ? 'is-good' : 'is-warn');
      verdict.className = 'lab-readout ' + (ok ? 'is-good' : 'is-warn');
      verdict.textContent = ok
        ? 'Pass: the heading (' + state.heading + ') on the ' + state.background + ' background has a ratio of ' + shown + ', which meets the 4.5 to 1 target.'
        : 'Check: the heading (' + state.heading + ') on the ' + state.background + ' background has a ratio of ' + shown + ', which is below 4.5 to 1. Try a darker heading colour or a lighter background.';
    }

    render();
  }

  function init() {
    if (!window.Labs) return;
    document.querySelectorAll('[data-lab="cssplay"]').forEach(build);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
