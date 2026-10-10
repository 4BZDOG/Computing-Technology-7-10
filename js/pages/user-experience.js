/* Is this button easy to read and tap? The lab in "Building a UI That Is Usable and Accessible".
   The student changes the colours, text size and size of a preview Send button. Two common guidelines are checked:
   text contrast (WCAG 2 level AA asks for 4.5:1 for normal text) and tap target size (44 by 44 pixels is a common size
   for things people tap). These are common guidelines, not laws.
   Only the preview button uses the student's colours and size, set as style properties on that one element.
   Everything shown is written with textContent, never innerHTML. It stores nothing and sends nothing.
   Needs js/labs.js (window.Labs) to be loaded first. */
(() => {
  'use strict';

  /* The colour choices. The name is what the student reads; the hex value is what the sums use. */
  const TEXT_COLOURS = [
    { name: 'Black', hex: '#000000' },
    { name: 'Dark grey', hex: '#4A4A4A' },
    { name: 'Mid grey', hex: '#767676' },
    { name: 'Light grey', hex: '#B8B8B8' },
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Yellow', hex: '#FFD23F' },
    { name: 'Dark blue', hex: '#1B3A6B' }
  ];
  const BACKGROUND_COLOURS = [
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Cream', hex: '#FFF6D5' },
    { name: 'Light grey', hex: '#DCDCDC' },
    { name: 'Pale blue', hex: '#CFE6FF' },
    { name: 'Mid blue', hex: '#3D7FD1' },
    { name: 'Dark navy', hex: '#14305A' },
    { name: 'Black', hex: '#000000' }
  ];

  const MIN_CONTRAST = 4.5;   // WCAG 2 level AA, normal text
  const MIN_TAP = 44;         // pixels, on each side

  /* The starting settings (reset), and the two presets. Colours are named, so the presets use the same names as the menus. */
  const SETTINGS = {
    reset: { text: 'Dark grey', background: 'White', size: 16, width: 150, height: 36 },
    hard: { text: 'Light grey', background: 'Cream', size: 12, width: 60, height: 24 },
    easy: { text: 'Black', background: 'White', size: 18, width: 180, height: 48 }
  };

  /* Relative luminance (WCAG 2): 0 for black, 1 for white. Each channel is made linear before it is weighted. */
  function luminance(hex) {
    const n = parseInt(hex.slice(1), 16);
    const linear = v => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * linear((n >> 16) & 255) + 0.7152 * linear((n >> 8) & 255) + 0.0722 * linear(n & 255);
  }

  /* Contrast ratio from 1:1 to 21:1, shown to one decimal. The decimal is rounded DOWN, so a ratio shown as 4.5:1 always passes.
     The 1e-9 stops floating-point error turning 21 into 20.9. */
  function contrast(a, b) {
    const la = luminance(a), lb = luminance(b);
    const ratio = (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
    return Math.floor(ratio * 10 + 1e-9) / 10;
  }

  /* A plain suggestion for a button that is too small. Only called when one side is under 44 pixels. */
  function tapSuggestion(width, height) {
    const short = width < MIN_TAP, low = height < MIN_TAP;
    if (short && low) return 'Make the button at least 44 pixels wide and 44 pixels tall.';
    return low ? 'Make the button at least 44 pixels tall.' : 'Make the button at least 44 pixels wide.';
  }

  const indexOf = (list, name) => list.findIndex(c => c.name === name);

  function build(host) {
    const { el, shell } = window.Labs;
    shell(host, 'lab-readable', 'Is this button easy to read and tap?',
      'Change the colours, the text size and the size of the Send button. Two common guidelines check it: text contrast and tap target size. Try the two presets, then reset.');

    /* A menu of named colours (a select, so it works with a keyboard and a screen reader) */
    function choice(id, text, list) {
      const sel = el('select');
      sel.id = id;
      list.forEach((c, i) => { const o = el('option', null, c.name); o.value = String(i); sel.append(o); });
      const label = el('label', null, text);
      label.htmlFor = id;
      sel.addEventListener('change', update);
      const field = el('div', 'lab-field');
      field.append(label, sel);
      return { field, sel, list };
    }

    /* A range slider with its value written beside the label */
    function slider(id, text, min, max) {
      const input = el('input');
      input.type = 'range';
      input.id = id;
      input.min = String(min);
      input.max = String(max);
      input.step = '1';
      const out = el('output');
      out.setAttribute('for', id);
      const label = el('label', null, text);
      label.htmlFor = id;
      const head = el('div', 'ux-rd-head');
      head.append(label, out);
      const field = el('div', 'lab-field');
      field.append(head, input);
      input.addEventListener('input', update);
      return { field, input, out };
    }

    /* 1. The controls */
    const textPick = choice('ux-rd-text', 'Text colour', TEXT_COLOURS);
    const bgPick = choice('ux-rd-bg', 'Background colour', BACKGROUND_COLOURS);
    const sizeIn = slider('ux-rd-size', 'Text size', 12, 32);
    const widthIn = slider('ux-rd-width', 'Button width', 40, 200);   // 200 fits the card at 375 px wide
    const heightIn = slider('ux-rd-height', 'Button height', 24, 64);

    const pair = el('div', 'ux-rd-pair');
    pair.append(textPick.field, bgPick.field);

    function apply(s) {
      textPick.sel.value = String(indexOf(TEXT_COLOURS, s.text));
      bgPick.sel.value = String(indexOf(BACKGROUND_COLOURS, s.background));
      sizeIn.input.value = String(s.size);
      widthIn.input.value = String(s.width);
      heightIn.input.value = String(s.height);
      update();
    }

    const actions = el('div', 'lab-actions');
    [['Hard to read', 'hard', null], ['Easy to read', 'easy', null], ['Reset', 'reset', 'lab-btn--quiet']].forEach(([label, key, extra]) => {
      const b = el('button', 'lab-btn' + (extra ? ' ' + extra : ''), label);
      b.type = 'button';
      b.addEventListener('click', () => apply(SETTINGS[key]));
      actions.append(b);
    });

    const controls = el('div', 'lab-panel ux-rd-controls');
    controls.append(el('h5', null, '1 · Change the button'), pair, sizeIn.field, widthIn.field, heightIn.field, actions);

    /* 2. The preview and the checks. The card is decorative: the readout below says the same things in words. */
    const card = el('div', 'ux-rd-card');
    card.setAttribute('aria-hidden', 'true');
    const send = el('span', 'ux-rd-send', 'Send');
    card.append(el('p', 'ux-rd-card-text', 'Sign up for the games club.'), send);
    const previewNote = el('p', 'lab-note', 'Only the Send button uses your colours and size.');

    const stat = {};
    const statRow = el('div', 'lab-stats');
    ['Contrast ratio', 'Button size'].forEach(label => {
      const box = el('div', 'lab-stat');
      const value = el('b', null, '');
      box.append(el('span', null, label), value);
      stat[label] = value;
      statRow.append(box);
    });

    const status = el('div', 'lab-feedback');
    status.setAttribute('role', 'status');
    const statusText = el('p', null, '');
    status.append(statusText);
    let lastMessage = '';

    function checkRow(name) {
      const li = el('li', 'ux-rd-check');
      const badge = el('span', 'lab-badge');
      const body = el('div');
      const tip = el('p', 'ux-rd-tip');
      body.append(el('p', 'ux-rd-check-name', name), tip);
      li.append(badge, body);
      return {
        li,
        set(ok, suggestion) {
          li.className = 'ux-rd-check ' + (ok ? 'is-good' : 'is-warn');
          badge.className = 'lab-badge ' + (ok ? 'is-good' : 'is-warn');
          const icon = el('span', null, ok ? '✓' : '!');
          icon.setAttribute('aria-hidden', 'true');
          badge.replaceChildren(icon, document.createTextNode(ok ? ' Pass' : ' Check'));
          tip.hidden = ok;
          tip.textContent = suggestion;
        }
      };
    }
    const contrastRow = checkRow('Text contrast: at least 4.5:1 for normal text');
    const tapRow = checkRow('Tap target: at least 44 by 44 pixels is easier to tap');
    const checks = el('ul', 'ux-rd-checks');
    checks.append(contrastRow.li, tapRow.li);

    const result = el('div', 'lab-panel');
    result.append(el('h5', null, '2 · Preview and checks'), card, previewNote, statRow, status, checks);

    const split = el('div', 'lab-split');
    split.append(controls, result);
    const guideline = el('p', 'lab-note', 'These are common accessibility guidelines, not laws. The 4.5:1 ratio is the WCAG 2 level AA guideline for normal text. 44 by 44 pixels is a common size for things people tap.');
    host.append(split, guideline);

    /* Everything is recalculated from the controls. The live status line is only changed when its message changes, so a screen reader is not interrupted while a slider moves. */
    function update() {
      const text = TEXT_COLOURS[Number(textPick.sel.value)];
      const back = BACKGROUND_COLOURS[Number(bgPick.sel.value)];
      const size = Number(sizeIn.input.value);
      const width = Number(widthIn.input.value);
      const height = Number(heightIn.input.value);

      /* The preview is the only thing that takes the student's colours and size */
      send.style.color = text.hex;
      send.style.backgroundColor = back.hex;
      send.style.fontSize = size + 'px';
      send.style.width = width + 'px';
      send.style.height = height + 'px';

      [sizeIn, widthIn, heightIn].forEach(s => {
        s.out.textContent = s.input.value + ' px';
        s.input.setAttribute('aria-valuetext', s.input.value + ' pixels');
      });

      const ratio = contrast(text.hex, back.hex);
      const contrastOk = ratio >= MIN_CONTRAST;
      const tapOk = width >= MIN_TAP && height >= MIN_TAP;
      const textIsDarker = luminance(text.hex) < luminance(back.hex);

      stat['Contrast ratio'].textContent = ratio.toFixed(1) + ':1';
      stat['Button size'].textContent = width + ' × ' + height + ' px';

      contrastRow.set(contrastOk, contrastOk ? ''
        : (textIsDarker ? 'Make the text darker or the background lighter.' : 'Make the text lighter or the background darker.'));
      tapRow.set(tapOk, tapOk ? '' : tapSuggestion(width, height));

      const message = contrastOk && tapOk ? 'Pass: both checks are met, so this button should be easy to read and tap.'
        : !contrastOk && !tapOk ? 'Check: the text does not stand out enough, and the button is too small to tap easily.'
        : !contrastOk ? 'Check: the text does not stand out enough from its background.'
        : 'Check: the button is too small to tap easily.';
      status.className = 'lab-feedback ' + (contrastOk && tapOk ? 'is-good' : 'is-warn');
      if (message !== lastMessage) { statusText.textContent = message; lastMessage = message; }
    }

    apply(SETTINGS.reset);
  }

  function init() {
    if (!window.Labs) return;
    document.querySelectorAll('[data-lab="readable"]').forEach(build);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
