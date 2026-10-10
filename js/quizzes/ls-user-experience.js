/* Quiz bank for Life Skills: Designing for User Experience (topics/ls-user-experience.html).
   One entry per data-quiz key on the page: lsu-1, lsu-2, lsu-3, lsu-4.
   Each question: { q: '…', options: ['…', '…', '…', '…'], answer: <index of the right option>, why: '…' }.
   Life Skills pages carry three questions per part, each with exactly four options. */
window.HSC_QUIZZES = Object.assign(window.HSC_QUIZZES || {}, {
  'lsu-1': [
    { q: 'What does UX stand for?', options: ['Universal exit button', 'User experience', 'Unit exam', 'Usual extra features'], answer: 1, why: 'UX stands for user experience. It is how a person feels when they use a product.' },
    { q: 'Which of these is an input device?', options: ['Printer', 'Screen', 'Speaker', 'Keyboard'], answer: 3, why: 'A keyboard is an input device because it puts information into a device. A printer, a screen and a speaker are output devices.' },
    { q: 'A pop-up says you have won a prize. It asks for your home address. What should you do?', options: ['Type your address in quickly', 'Share the pop-up with your friends', 'Close it and tell a trusted adult', 'Click every link on it'], answer: 2, why: 'Close the pop-up and do not share your address. Then tell a trusted adult.' }
  ],
  'lsu-2': [
    { q: 'A made-up user has a name, an age and a need for big text. What is this made-up person called?', options: ['A broken link', 'A dot point', 'A fictional user', 'A file type'], answer: 2, why: 'A fictional user is a made-up person. Designers use one to think about who will use a product.' },
    { q: 'You want to ask many students which app they use most. Which tool is best?', options: ['A printed poster on a wall', 'A short online questionnaire', 'A loud speaker in the hall', 'A single screenshot of one app'], answer: 1, why: 'A short online questionnaire lets many people answer quickly. Keep the questions short and never ask for personal details.' },
    { q: 'Which kind of web page changes its layout to fit a phone?', options: ['A responsive web page', 'A paper map', 'A printed book', 'A wall clock'], answer: 0, why: 'A responsive web page changes its layout to fit the screen it is shown on.' }
  ],
  'lsu-3': [
    { q: 'A plan that shows the steps of a project, with a day for each step, is called what in this part?', options: ['A feature', 'A binary code', 'A hardware fault', 'A scaffold'], answer: 3, why: 'A scaffold is a plan with clear steps. It helps you see what comes next.' },
    { q: 'Which choice makes a screen easiest to read?', options: ['Dark text on a light background', 'Tiny pale yellow text', 'Many colours on one screen', 'A title at the very bottom'], answer: 0, why: 'Dark text on a light background is easy to read. Put the main title at the top in big text.' },
    { q: 'Your team has three criteria for a product. What should you do before you finish?', options: ['Forget the criteria', 'Add more colours and stop', 'Check the product against each criterion', 'Ask nobody to look at it'], answer: 2, why: 'Checking each criterion shows whether the product meets the rules. Tick each one when it is met.' }
  ],
  'lsu-4': [
    { q: 'Who should test a school app?', options: ['Only the person who made it', 'People who will use it, such as Year 7 students', 'Nobody, because it is finished', 'A stranger from an unknown website'], answer: 1, why: 'Test with the people the app is made for. Their results show whether it works for them.' },
    { q: 'What should you do before you watch someone use your product?', options: ['Take a photo of their face', 'Share their name online', 'Give them the answers first', 'Ask for their permission first'], answer: 3, why: 'Always ask for permission first. Do not share a tester’s name, photo or details.' },
    { q: 'A tester could not find the search button. What is the best way to share this?', options: ['Write what you tested, what happened and what you will change', 'Say the test is bad and stop', 'Hide the result from your teacher', 'Ask the tester to post it online'], answer: 0, why: 'A short report says what you tested, what happened and what you will change.' }
  ],
});
