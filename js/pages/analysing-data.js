/* Ask the database: the practice lab in the database-reports section of Analysing data.
   The stall_sales table is made up. It is the bake-sale table from the spreadsheet section (the same items, prices and
   totals), before anything is added or changed later in the section. Friday plus Saturday gives each item's total.
   The queries run in the browser with js/minisql.js (extended mode, so LIMIT works). Everything shown is written with
   textContent. The tool stores nothing and sends nothing.
   Needs js/labs.js and js/minisql.js (window.Labs and window.MiniSQL) to be loaded first. */
(() => {
  'use strict';

  const DB = {
    stall_sales: {
      cols: [
        { n: 'item', type: 'text' },
        { n: 'price', type: 'dec2' },
        { n: 'friday', type: 'int' },
        { n: 'saturday', type: 'int' }
      ],
      rows: [
        ['Brownies', 4, 25, 35],
        ['Cookies', 2.5, 45, 60],
        ['Fruit cups', 1.5, 15, 10],
        ['Lemonade', 2.5, 50, 70],
        ['Muffins', 3.5, 35, 20]
      ]
    }
  };

  /* Each task has a model answer. The expected result is produced by running that answer, so the two can never disagree. */
  const TASKS = [
    {
      q: 'Show the item and the saturday sales for every item in the table.',
      answer: 'SELECT item, saturday\nFROM stall_sales;',
      hint: 'List the fields after SELECT, separated by commas. Then write FROM and the table name. There is no WHERE line, so every row is kept.'
    },
    {
      q: 'Show the item and the price for every item that costs less than $3.00.',
      answer: 'SELECT item, price\nFROM stall_sales\nWHERE price < 3;',
      hint: 'Prices are numbers, so do not use quote marks or a dollar sign. Write WHERE price < 3. Only the rows where that rule is true are kept.'
    },
    {
      q: 'Show the item and the saturday sales for every item, with the best seller at the top.',
      answer: 'SELECT item, saturday\nFROM stall_sales\nORDER BY saturday DESC;',
      hint: 'ORDER BY sorts the rows by the field after it. Without DESC, the smallest value comes first. DESC puts the largest value first.'
    },
    {
      q: 'Show the top 3 items by saturday sales, best seller first.',
      answer: 'SELECT item, saturday\nFROM stall_sales\nORDER BY saturday DESC\nLIMIT 3;',
      hint: 'Sort first with ORDER BY saturday DESC. Then add LIMIT and the number of rows to keep. LIMIT goes at the end of the query, after ORDER BY. If the number of rows is wrong, check the number after LIMIT.'
    },
    {
      q: 'Show the item for every item that sold 40 or more on friday AND 30 or more on saturday.',
      answer: 'SELECT item\nFROM stall_sales\nWHERE friday >= 40 AND saturday >= 30;',
      hint: 'Both rules must be true for a row to be kept, so join them with AND. OR would keep a row when only one rule is true, and that adds Brownies to the result.'
    }
  ];

  function init() {
    if (!window.Labs || !window.MiniSQL) return;
    document.querySelectorAll('[data-lab="sql"]').forEach(host => {
      window.MiniSQL.lab(host, {
        title: 'Ask the database',
        lead: 'The stall_sales table is the bake-sale table from the spreadsheet section, before anything is added or changed. Write a query for each task, run it and compare the result with the expected rows. LIMIT is one of the clauses named in the syllabus, so it is included here.',
        db: DB,
        keys: { stall_sales: ['item'] },
        extended: true,
        tasks: TASKS,
        free: true,
        freeText: 'Free practice: write any query on stall_sales. Nothing is checked here, so use it to test an idea and see what each clause does.'
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
