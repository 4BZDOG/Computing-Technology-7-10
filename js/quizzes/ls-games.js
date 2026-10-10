/* Quiz bank for Life Skills: Creating Games and Simulations (topics/ls-games.html).
   One entry per data-quiz key on the page: lsg-1, lsg-2, lsg-3, lsg-4.
   Each question: { q: "…", options: ["…", "…", "…"], answer: <index of the right option>, why: "…" }.
   Life Skills pages have three questions per part, each with four options. */
window.HSC_QUIZZES = Object.assign(window.HSC_QUIZZES || {}, {
  'lsg-1': [
    { q: 'Which word means a copy of part of real life that you can try safely?', options: ['A simulation', 'A password', 'A cable', 'A puzzle game'], answer: 0, why: 'A simulation copies part of real life. You can try things in it without real risk.' },
      { q: 'You need a key AND a ticket to enter a room. You have only the key. What happens?', options: ['You can enter the room', 'The room changes colour', 'You win a prize', 'You cannot enter the room'], answer: 3, why: 'AND needs both things to be true. With only the key, you cannot enter.' },
      { q: 'A stranger in a game chat asks for your home address. What should you do?', options: ['Tell them your address', 'Give your address if they seem kind', 'Do not share it and tell a trusted adult', 'Post it on the game wall'], answer: 2, why: 'Never share your home address with strangers. Tell a trusted adult straight away.' }
  ],
  'lsg-2': [
    { q: 'What is a scaffold in a game project?', options: ['A planning sheet with steps and due dates', 'A tool that draws the game screen', 'A kind of computer virus', 'A set of game controls'], answer: 0, why: 'A scaffold is a planning sheet. It lists the steps, the jobs and the due dates.' },
      { q: 'A player in your game is unkind in the chat. What is the best first step?', options: ['Be unkind back', 'Ignore the game for a year', 'Share their name with others', 'Tell a trusted adult'], answer: 3, why: 'Tell a trusted adult. Do not reply with unkind words or share their details.' },
      { q: 'A player finds small text hard to read. Which feature meets this need?', options: ['No sound', 'Smaller text', 'Big text', 'No pause button'], answer: 2, why: 'Big text helps players who find small text hard to read.' }
  ],
  'lsg-3': [
    { q: 'In an IPO chart, what does the process column show?', options: ['What the player sees', 'What the player does', 'What the game works out', 'The name of the game'], answer: 2, why: 'The process is what the game works out, such as adding points.' },
      { q: 'A rule says: IF you have a key OR a ticket, THEN open the gate. You need both. What kind of error is this?', options: ['Syntax error', 'Boolean error', 'Run time error', 'No error'], answer: 1, why: 'A Boolean error uses the wrong logic word. OR should be AND here.' },
      { q: 'The game uses this rule: IF lives are zero, THEN show GAME OVER. What kind of thing is this rule?', options: ['A sticky note', 'A title screen', 'A picture of a heart', 'An IF/THEN/ELSE statement'], answer: 3, why: 'An IF/THEN/ELSE statement picks one path. It checks a condition first.' }
  ],
  'lsg-4': [
    { q: 'What does it mean to evaluate a game?', options: ['To judge how well it works', 'To draw the start screen', 'To delete the game', 'To send it to one friend only'], answer: 0, why: 'To evaluate means to judge how well something works and whether it solved the problem.' },
      { q: 'A simulation shows a plant growing in two days. In real life it takes weeks. Which word describes this problem?', options: ['Realistic', 'Accurate', 'Not accurate', 'Boolean'], answer: 2, why: 'The numbers do not match real life, so the simulation is not accurate.' },
      { q: 'Your test shows that the sound does not play. What is the best next step?', options: ['Ignore it and share the game', 'Delete the test sheet', 'Stop testing forever', 'Fix the sound problem and test again'], answer: 3, why: 'A fail is not the end. Fix the problem, then test again.' }
  ],
});
