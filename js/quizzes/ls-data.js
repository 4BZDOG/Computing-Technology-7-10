/* Quiz bank for Life Skills: Analysing Data (topics/ls-data.html).
   One entry per data-quiz key on the page: lsd-1, lsd-2, lsd-3, lsd-4.
   Each question: { q: '…', options: ['…', '…', '…', '…'], answer: <index of the right option>, why: '…' }.
   Life Skills pages carry three questions per part, each with exactly four options. */
window.HSC_QUIZZES = Object.assign(window.HSC_QUIZZES || {}, {
  'lsd-1': [
    { q: 'Which word means facts or numbers on their own?', options: ['Information', 'Data', 'A survey', 'A spreadsheet'], answer: 1, why: 'Data is facts or numbers. Information is what the data means once it is explained.' },
    { q: 'You want to find out which fruit your classmates like best. Which method is the best fit?', options: ['A survey', 'A ruler', 'A thermometer', 'A step counter'], answer: 0, why: 'A survey asks people the same questions, so it is a good way to find out what people like.' },
    { q: 'A team wants to know how many students walk to school. What could it do?', options: ['Guess the answer', 'Ask only one student', 'Measure each student with a ruler', 'Ask each student how they travel to school'], answer: 3, why: 'Asking every student gives a true count. A count at the gate cannot show how students got there.' }
  ],
  'lsd-2': [
    { q: 'What is data analysis?', options: ['Deleting old files from a computer', 'Typing a password into a device', 'Making a bar graph with no numbers', 'Looking at data to find answers to questions'], answer: 3, why: 'Data analysis means looking at data to find answers. It helps people solve problems and make choices.' },
    { q: 'A survey asks: "Do you love our great new menu?" What is wrong with this question?', options: ['It is too short', 'It leads people to a particular answer', 'It asks for a date', 'It uses a number'], answer: 1, why: 'The question pushes people towards "yes". A fair question lets people choose their own answer.' },
    { q: 'A class survey asks for each student’s full name and address. The teacher only needs each student’s favourite sport. What should the survey do?', options: ['Ask only about the favourite sport', 'Keep the names and add addresses', 'Share the names with everyone', 'Ask for phone numbers too'], answer: 0, why: 'Only collect the data you need. Names and addresses are sensitive and are not needed for this chart.' }
  ],
  'lsd-3': [
    { q: 'What is a scaffold in a data project?', options: ['A tool that prints charts', 'A plan that breaks the work into steps', 'A password for a folder', 'A type of graph'], answer: 1, why: 'A scaffold is a plan that breaks a big job into small steps, so you can finish on time.' },
    { q: 'A canteen app shows that many users leave at the payment screen. What is the best next step?', options: ['Delete all the data', 'Stop collecting any data', 'Ask why users leave and look at the payment screen', 'Ignore the pattern completely'], answer: 2, why: 'A pattern is a clue. Ask why it happens and test your idea before you change the app.' },
    { q: 'A classmate sends a list of students’ phone numbers to the whole class by mistake. What should you do?', options: ['Forward the list to your friends', 'Keep a copy in case it is useful', 'Post the list online to warn others', 'Tell a trusted adult straight away'], answer: 3, why: 'Phone numbers are personal details. A trusted adult can help stop the list spreading.' }
  ],
  'lsd-4': [
    { q: 'Which of these is a good criterion for testing a bar graph?', options: ['The title says what the graph shows', 'The graph is coloured pink', 'The graph is printed on a large sheet', 'The graph has no labels'], answer: 0, why: 'A good criterion is a fair rule for a good chart. A clear title helps readers know what the graph is about.' },
    { q: 'You test a database. One record has a word in the Size field. What should you do?', options: ['Ignore it, because the search worked', 'Delete the whole database', 'Fix the record and test again', 'Tell nobody about it'], answer: 2, why: 'Write down the problem, fix it and test again until every criterion passes.' },
    { q: 'In a short test report, which part says what did not work?', options: ['The part about what you tested', 'The part about what failed', 'The part about the colour of the paper', 'The part about your favourite sport'], answer: 1, why: 'A test report says what you tested, what passed, what failed and what you changed.' }
  ],
});
