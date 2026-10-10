/* Canteen Pre-Order: the order calculator from stage 3 of the example project, with the eight tests from stage 1.
   The menu and prices are made up for these notes. Money is kept in cents (450 means $4.50), as in the Python code
   on the page, and the checks, messages and rules are the same as that code.
   Everything the tool shows is written with textContent, never innerHTML. It stores nothing and sends nothing.
   Needs js/labs.js (window.Labs) to be loaded first. */
(() => {
  'use strict';

  const MENU = [
    { name: 'Meat pie', cents: 450 },
    { name: 'Veggie wrap', cents: 600 },
    { name: 'Fruit cup', cents: 350 },
    { name: 'Bottled water', cents: 250 },
    { name: 'Muesli bar', cents: 200 }
  ];
  const PRICE = {};
  MENU.forEach(m => { PRICE[m.name] = m.cents; });

  const RULE_OVER = 1000;   // the discount needs a subtotal MORE than $10.00 (1000 cents)
  const RULE_OFF = 100;     // $1.00 off

  const onMenu = name => Object.prototype.hasOwnProperty.call(PRICE, name);
  const isQty = q => Number.isInteger(q) && q >= 0 && q <= 10;
  const qtyMessage = name => name + ': pick a whole number from 0 to 10.';
  const money = c => '$' + (c / 100).toFixed(2);

  /* Same checks, in the same order, with the same messages as check_order() in the Python code.
     An empty list means the order is valid. */
  function checkOrder(order) {
    const problems = [];
    Object.keys(order).forEach(name => {
      if (!onMenu(name)) problems.push(name + ' is not on the menu.');
      else if (!isQty(order[name])) problems.push(qtyMessage(name));
    });
    if (!problems.length && Object.keys(order).every(name => order[name] === 0)) {
      problems.push('Choose at least one item.');
    }
    return problems;
  }

  /* Price a valid order. Returns { problems } when something needs fixing, otherwise the lines and the totals in cents. */
  function priceOrder(order) {
    const problems = checkOrder(order);
    if (problems.length) return { problems };
    const lines = Object.keys(order)
      .filter(name => order[name] > 0)
      .map(name => ({ name, qty: order[name], cents: PRICE[name] * order[name] }));
    const subtotal = lines.reduce((sum, line) => sum + line.cents, 0);
    const discount = subtotal > RULE_OVER ? RULE_OFF : 0;
    return { problems, lines, subtotal, discount, total: subtotal - discount };
  }

  /* What a test compares: the total as text, or the first message */
  function outcome(order) {
    const r = priceOrder(order);
    return r.problems.length ? r.problems[0] : money(r.total);
  }

  /* The eight stage 1 tests. The same names and expected outputs appear in the table on the page. */
  const TESTS = [
    { id: 'T1', name: 'Meat pie × 1', order: { 'Meat pie': 1 }, expect: '$4.50' },
    { id: 'T2', name: 'Meat pie × 2, Bottled water × 1', order: { 'Meat pie': 2, 'Bottled water': 1 }, expect: '$10.50' },
    { id: 'T3', name: 'Veggie wrap × 1, Muesli bar × 2', order: { 'Veggie wrap': 1, 'Muesli bar': 2 }, expect: '$10.00' },
    { id: 'T4', name: 'Veggie wrap × 1, Muesli bar × 3', order: { 'Veggie wrap': 1, 'Muesli bar': 3 }, expect: '$11.00' },
    { id: 'T5', name: 'No items (every quantity 0)', order: { 'Meat pie': 0, 'Fruit cup': 0 }, expect: 'Choose at least one item.' },
    { id: 'T6', name: 'Meat pie × 11', order: { 'Meat pie': 11 }, expect: qtyMessage('Meat pie') },
    { id: 'T7', name: 'Meat pie × 2.5', order: { 'Meat pie': 2.5 }, expect: qtyMessage('Meat pie') },
    { id: 'T8', name: 'Pizza × 1', order: { Pizza: 1 }, expect: 'Pizza is not on the menu.' }
  ];

  function build(host) {
    const { el, shell, table } = window.Labs;
    shell(host, 'lab-canteen', 'Try the canteen order calculator',
      'Choose a quantity from 0 to 10 for each item. The tool adds up each line, takes $1.00 off orders over $10.00 and points out anything to fix. Then run the eight stage 1 tests on the same rules.');

    /* 1. The order: one row for each menu item, with a number box */
    const inputs = {}, rows = {};
    const menu = table(['Item', 'Price', 'Quantity'], { num: [1, 2], stack: true });
    menu.tbl.setAttribute('aria-label', 'Menu: price and quantity for each item');
    MENU.forEach(m => {
      const box = el('input');
      box.type = 'number';
      box.min = '0';
      box.max = '10';
      box.step = '1';
      box.inputMode = 'numeric';
      box.value = '0';
      box.setAttribute('aria-label', m.name + ', quantity');
      box.addEventListener('input', update);
      inputs[m.name] = box;
      rows[m.name] = menu.add([m.name, money(m.cents), box]);
    });
    const clear = el('button', 'lab-btn lab-btn--quiet', 'Clear the order');
    clear.type = 'button';
    clear.addEventListener('click', () => {
      MENU.forEach(m => { inputs[m.name].value = '0'; });
      update();
    });
    const left = el('div', 'lab-panel');
    const clearRow = el('div', 'lab-actions');
    clearRow.append(clear);
    left.append(el('h5', null, '1 · Choose your items'), menu.wrap, clearRow);

    /* 2. The receipt: the lines, then the subtotal, discount and total */
    const receipt = table(['Item', 'Qty', 'Line total'], { num: [1, 2], stack: true });
    receipt.tbl.setAttribute('aria-label', 'Receipt: each line, then the totals');
    const stat = {};
    const statRow = el('div', 'lab-stats');
    ['Subtotal', 'Discount', 'Total'].forEach(label => {
      const box = el('div', 'lab-stat');
      const value = el('b', null, '—');
      box.append(el('span', null, label), value);
      stat[label] = value;
      statRow.append(box);
    });
    const feedback = el('div', 'lab-feedback');
    feedback.setAttribute('role', 'status');
    const right = el('div', 'lab-panel');
    right.append(el('h5', null, '2 · Your receipt'), receipt.wrap, statRow, feedback);

    /* 3. The tests: the same function, run against each expected output */
    const runRow = el('div', 'lab-actions');
    const run = el('button', 'lab-btn lab-btn--primary', 'Run the eight tests');
    run.type = 'button';
    runRow.append(run);
    const results = table(['Test', 'Expected', 'Got', 'Result'], { stack: true });
    results.tbl.setAttribute('aria-label', 'Test results: expected and actual output');
    const summary = el('p', 'lab-note', 'Nothing has been run yet. Press the button to check every test.');
    TESTS.forEach(t => results.add([t.id + ' · ' + t.name, t.expect, 'Not run yet', '—']));
    run.addEventListener('click', () => {
      results.clear();
      let passed = 0;
      TESTS.forEach(t => {
        const got = outcome(t.order);
        const ok = got === t.expect;
        if (ok) passed++;
        results.add([t.id + ' · ' + t.name, t.expect, got, ok ? 'Pass' : 'Fail'], ok ? 'is-hit' : 'is-miss');
      });
      summary.textContent = passed + ' of ' + TESTS.length + ' passed.' + (passed === TESTS.length
        ? ' Every test agrees with the rules in stage 1.'
        : ' Find the rule that does not match its test, fix it, then run the tests again.');
    });
    const testPanel = el('div', 'lab-panel');
    testPanel.append(el('h5', null, '3 · Run the tests'), runRow, results.wrap, summary);

    const grid = el('div', 'lab-split');
    grid.append(left, right);
    host.append(grid, testPanel);

    /* Read one quantity box. A blank box counts as 0. Text the browser cannot read (such as "1e" or "-") is
       NaN, so it is refused rather than quietly counted as 0. Only plain digits count as a whole number, which
       matches the Python check (type int): 2.0, 2.5 and 1e1 are all refused. */
    function readQty(box) {
      if (box.validity && box.validity.badInput) return NaN;
      const raw = box.value.trim();
      if (raw === '') return 0;
      return /^\d+$/.test(raw) ? Number(raw) : NaN;
    }

    /* Show the receipt for whatever is currently entered */
    function update() {
      const order = {};
      MENU.forEach(m => {
        const q = readQty(inputs[m.name]);
        order[m.name] = q;
        const bad = !isQty(q);
        rows[m.name].classList.toggle('is-miss', bad);
        inputs[m.name].setAttribute('aria-invalid', bad ? 'true' : 'false');
      });

      const allZero = MENU.every(m => order[m.name] === 0);
      const priced = priceOrder(order);
      receipt.clear();

      if (allZero) {
        feedback.className = 'lab-feedback is-info';
        feedback.replaceChildren(el('p', null, 'Choose at least one item.'),
          el('p', null, 'Set a quantity above 0 for an item to see a total.'));
        Object.values(stat).forEach(v => { v.textContent = '—'; });
        return;
      }
      if (priced.problems.length) {
        const hasNumberProblem = priced.problems.some(p => p.includes('whole number'));
        feedback.className = 'lab-feedback is-warn';
        const notes = priced.problems.map(p => el('p', null, p));
        if (hasNumberProblem) notes.push(el('p', null, 'Quantities are whole numbers from 0 to 10, such as 0, 1, 2 and so on, with no decimal point.'));
        feedback.replaceChildren(...notes);
        Object.values(stat).forEach(v => { v.textContent = '—'; });
        return;
      }

      priced.lines.forEach(line => receipt.add([line.name, String(line.qty), money(line.cents)]));
      stat.Subtotal.textContent = money(priced.subtotal);
      stat.Discount.textContent = priced.discount ? '-' + money(priced.discount) : '$0.00';
      stat.Total.textContent = money(priced.total);
      feedback.className = 'lab-feedback is-good';
      feedback.replaceChildren(el('p', null, priced.discount
        ? 'Discount applied: the subtotal is over $10.00, so $1.00 comes off.'
        : 'No discount: the rule needs a subtotal over $10.00. Yours is ' + money(priced.subtotal) + '.'));
    }

    update();
  }

  function init() {
    if (!window.Labs) return;
    document.querySelectorAll('[data-lab="canteen"]').forEach(build);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
