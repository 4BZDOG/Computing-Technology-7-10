/* ============================================================
   Stage switch: Years 7–8 or Years 7–10.
   NESA writes one set of dot points for Stage 4 (Years 7–8) and Stage 5 (Years 9–10), so each page
   teaches the main idea first and adds Stage 5 depth in "Years 9–10: go further" boxes
   (.callout.stretch). This adds a small switch above the notes that hides those boxes for students
   who only want the Years 7–8 core. The choice is remembered in ct-stage.

   With no script the boxes simply stay visible, so nothing is lost.
   ============================================================ */
(() => {
  'use strict';
  const KEY = 'ct-stage';
  const body = document.querySelector('.content-body');
  if (!body || !body.querySelector('.callout.stretch')) return;

  const read = () => { try { return localStorage.getItem(KEY) === '4' ? '4' : '5'; } catch (e) { return '5'; } };
  const write = v => { try { localStorage.setItem(KEY, v); } catch (e) { /* storage blocked: the choice lasts for this visit only */ } };

  const root = document.documentElement;
  const bar = document.createElement('div');
  bar.className = 'stage-switch';
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-label', 'Choose how much detail to show');

  const label = document.createElement('span');
  label.className = 'stage-switch-label';
  label.textContent = 'Show notes for';
  bar.append(label);

  const buttons = [['4', 'Years 7–8'], ['5', 'Years 7–10']].map(([value, text]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'stage-switch-btn';
    b.dataset.stage = value;
    b.textContent = text;
    bar.append(b);
    return b;
  });

  const hint = document.createElement('span');
  hint.className = 'stage-switch-hint';
  hint.setAttribute('role', 'status');
  bar.append(hint);

  const apply = v => {
    root.dataset.stage = v;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.stage === v)));
    const n = body.querySelectorAll('.callout.stretch').length;
    hint.textContent = v === '4' ? `${n} “go further” boxes hidden` : `Includes ${n} “Years 9–10: go further” boxes`;
  };
  buttons.forEach(b => b.addEventListener('click', () => { write(b.dataset.stage); apply(b.dataset.stage); }));

  body.insertBefore(bar, body.firstChild);
  apply(read());
})();
