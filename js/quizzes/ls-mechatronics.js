/* Quiz bank for Life Skills: Building Mechatronic and Automated Systems (topics/ls-mechatronics.html).
   One entry per data-quiz key on the page: lsm-1, lsm-2, lsm-3, lsm-4.
   Each question: { q: "…", options: ["…", "…", "…"], answer: <index of the right option>, why: "…" }.
   Life Skills pages have three questions per part, each with four options. */
window.HSC_QUIZZES = Object.assign(window.HSC_QUIZZES || {}, {
  'lsm-1': [
    { q: 'What is a sensor in a mechatronic system?', options: ['A part that makes something move', 'A part that detects something around the machine', 'A battery that gives power', 'A picture of the machine'], answer: 1, why: 'A sensor detects something, such as light, touch or distance.' },
      { q: 'An automatic door opens when a person walks close. Which part makes the door move?', options: ['The sensor', 'The sign above the door', 'The person', 'The actuator, such as a motor'], answer: 3, why: 'An actuator, such as a motor, makes something move.' },
      { q: 'A stranger asks where your GPS tracker shows you are. What is the best first step?', options: ['Say no and tell a trusted adult', 'Tell them your location straight away', 'Post the location online', 'Give them the tracker'], answer: 0, why: 'Your location is private. Say no, and tell a trusted adult.' }
  ],
  'lsm-2': [
    { q: 'What is a scaffold in this part?', options: ['A tall ladder for workers', 'A plan with steps that guides a project', 'A type of motor', 'A list of prices'], answer: 1, why: 'A scaffold is a plan with steps. It helps you know what to do next.' },
      { q: 'Which key part of a mechatronic system is like the brain?', options: ['The actuator', 'The battery', 'The controller', 'The sensor'], answer: 2, why: 'The controller decides what to do, so it is like the brain.' },
      { q: 'A soil sensor in a plant watering system reads "dry". What is this reading?', options: ['An output', 'A simple machine', 'An effector', 'An input'], answer: 3, why: 'The reading goes into the system, so it is an input.' }
  ],
  'lsm-3': [
    { q: 'Which tool helps you draw a machine on a computer before you build it?', options: ['A toy motor', 'A battery', 'CAD software', 'A paper fastener'], answer: 2, why: 'CAD stands for Computer Aided Design. It lets you draw a machine before you build it.' },
      { q: 'You want a motor to run for 5 seconds, not 3. What is the best change?', options: ['Change the 3 to a 5 in the program, then test', 'Delete the whole program', 'Turn off the input button for good', 'Build a new machine from scratch'], answer: 0, why: 'Changing one number and testing again is the simplest way to modify a program.' },
      { q: 'Your test fails 3 times out of 10. What should you do first?', options: ['Tell everyone the design works', 'Write down the issue and try a fix', 'Stop testing and throw the design away', 'Ignore the failures'], answer: 1, why: 'Write down the issue, then try a fix and test it again.' }
  ],
  'lsm-4': [
    { q: 'Which question is most about the environment?', options: ['Is its colour bright?', 'How long is its name?', 'Does it make waste that needs safe recycling?', 'Who made the drawing?'], answer: 2, why: 'Waste that needs safe recycling affects the environment.' },
      { q: 'After testing, a robot stops working in dim light. What is this?', options: ['A simple machine', 'A type of CAD file', 'A kind of pulley', 'An issue found when testing'], answer: 3, why: 'A problem found during testing is an issue. Finding it helps you fix the design.' },
      { q: 'A design fixed the problem on most test days. The battery holder came loose. Which judgement is fair?', options: ['It is perfect and needs nothing', 'It solved the problem on most days, and the battery holder needs improving', 'It did not work at all', 'Testing is not needed'], answer: 1, why: 'A fair judgement names what worked and what to improve, using evidence.' }
  ],
});
