/* Quiz bank for Life Skills: Developing Apps and Web Software (topics/ls-apps-web.html).
   One entry per data-quiz key on the page: lsw-1, lsw-2, lsw-3, lsw-4.
   Each question: { q: "…", options: ["…", "…", "…"], answer: <index of the right option>, why: "…" }.
   Life Skills pages have three questions per part, each with four options. */
window.HSC_QUIZZES = Object.assign(window.HSC_QUIZZES || {}, {
  'lsw-1': [
    { q: 'Which of these is an app?', options: ['A paper map of your town', 'A program you open on a phone, tablet or computer', 'A printed school timetable', 'A pencil case'], answer: 1, why: 'An app is a program you open on a device such as a phone, tablet or computer.' },
      { q: 'A stranger online asks for your home address. What should you do?', options: ['Send it quickly', 'Post it on your page', 'Tell a trusted adult and do not share it', 'Share it only with your friends'], answer: 2, why: 'Do not share your address with strangers, and tell a trusted adult about anything that worries you.' },
      { q: 'Which idea means repeating one step several times?', options: ['Sequence', 'Branching', 'Permission', 'Iteration'], answer: 3, why: 'Iteration means repeating steps, such as clapping three times.' }
  ],
  'lsw-2': [
    { q: 'What is a display area?', options: ['A part of the screen with its own job', 'A type of battery', 'A social network', 'A printed book'], answer: 0, why: 'A display area is one part of a screen, and each one has its own job.' },
      { q: 'You are planning a school project. Which step comes first?', options: ['Write the due date for each task', 'Tick each task as done', 'List the tasks you need to do', 'Share the finished app'], answer: 2, why: 'You list the tasks first. Then you add who does each one and when it is due.' },
      { q: 'A team uses a board with To do, Doing and Done. Where does a task go when someone is working on it?', options: ['To do', 'Doing', 'Done', 'Archive'], answer: 1, why: 'A task that is in progress goes in the Doing column.' }
  ],
  'lsw-3': [
    { q: 'In a program, what does “input” mean?', options: ['What comes out of the program', 'What goes into the program', 'A type of error', 'A picture of a screen'], answer: 1, why: 'Input is what goes into a program. Output is what comes out.' },
      { q: 'A program says: if the user is hungry, show food, else show games. Which idea is this?', options: ['Iteration', 'Syntax', 'Prototype', 'Branching'], answer: 3, why: 'Branching means choosing one path, such as food or games, depending on a test.' },
      { q: 'A line says if score > 5 with no colon at the end. What kind of error is this?', options: ['Syntax error', 'Boolean error', 'Run-time error', 'Input error'], answer: 0, why: 'A missing colon breaks the rules of the language, so it is a syntax error.' }
  ],
  'lsw-4': [
    { q: 'When you test an app, what is a criterion?', options: ['A thing the app must do', 'A picture of the app icon', 'A type of error', 'A printed sticker'], answer: 0, why: 'A criterion is something a good app must do, and you check it with a yes or no.' },
      { q: 'A message asks for your password and says “Act now!”. What should you do?', options: ['Type your password quickly', 'Forward the message to friends', 'Do not share it, and tell a trusted adult', 'Click every link in the message'], answer: 2, why: 'Never share a password with a message. Tell a trusted adult if you are unsure.' },
      { q: 'In testing, what does “test data” mean?', options: ['The date of the test', 'A test for your eyes', 'A list of app icons', 'Sample input used to check the code'], answer: 3, why: 'Test data is sample input you use to check code, and you compare the result with what you expected.' }
  ],
});
