/* Quiz bank for Life Skills: Modelling Networks and Social Connections (topics/ls-networks.html).
   One entry per data-quiz key on the page: lsn-1, lsn-2, lsn-3, lsn-4.
   Each question: { q: '…', options: ['…', '…', '…', '…'], answer: <index of the right option>, why: '…' }.
   Life Skills pages carry three questions per part, each with exactly four options. */
window.HSC_QUIZZES = Object.assign(window.HSC_QUIZZES || {}, {
  'lsn-1': [
    { q: 'What is a link in a network?', options: ['A person or device in the network', 'A connection between two things', 'A type of phone', 'A photo of a group'], answer: 1, why: 'A link is a connection between two things, such as a cable or a Wi-Fi signal.' },
    { q: 'A stranger sends you a message. It asks for your home address. What should you do?', options: ['Reply with your address', 'Post the message on your page', 'Send the same message to a friend', 'Tell a trusted adult'], answer: 3, why: 'You should tell a trusted adult. Do not share your address with people you do not know.' },
    { q: 'On a network map, what does a dot usually stand for?', options: ['One person or device', 'A link between two people', 'A word in the title', 'The date of the map'], answer: 0, why: 'Each dot, or node, shows one person or device in the network.' }
  ],
  'lsn-2': [
    { q: 'Who should you ask before you watch or record someone?', options: ['Nobody, if they are in your class', 'The person, asking for their permission first', 'A friend who is not in the class', 'A stranger you met online'], answer: 1, why: 'Always ask the person for permission before you watch or record them.' },
      { q: 'What is a user?', options: ['A person who uses a tool', 'A kind of computer', 'A type of network map', 'The name of a school app'], answer: 0, why: 'A user is a person who uses a tool, app or device.' },
      { q: 'A stranger online sends you a message that makes you feel unsafe. What should you do?', options: ['Reply and ask who they are', 'Share the message with your friends', 'Ignore it and say nothing to anyone', 'Stop replying, keep the message and tell a trusted adult'], answer: 3, why: 'Stop replying, keep the message, and tell a trusted adult straight away.' }
  ],
  'lsn-3': [
    { q: 'What is a scaffold, in this part?', options: ['A device that connects to Wi-Fi', 'A plan with steps, dates and a checklist', 'A type of phone', 'A game for the whole class'], answer: 1, why: 'A scaffold is a plan that supports you. It lists steps, dates and a checklist.' },
      { q: 'Which description fits an algorithm?', options: ['A picture of who knows whom', 'A device that sends data', 'A list of clear steps that does a task', 'A rule that limits who can use an app'], answer: 2, why: 'An algorithm is a list of clear steps, in order, that does a task.' },
      { q: 'A video call keeps freezing. Which check tells you about the speed of the network?', options: ['Count how many people are in the call', 'Write down how long a page takes to load', 'Draw a sociogram of your friends', 'Ask for a bigger screen'], answer: 1, why: 'Timing how long a page takes to load is a simple check of speed.' }
  ],
  'lsn-4': [
    { q: 'What is feedback?', options: ['What people say about a product', 'A type of network cable', 'The name of a school app', 'A plan for each day'], answer: 0, why: 'Feedback is what people say about a product, so you can improve it.' },
      { q: 'Which question checks the accuracy of a network map?', options: ['Can it be printed?', 'Is the map correct?', 'Is it coloured in?', 'Is it very big?'], answer: 1, why: 'Accuracy asks whether the map is correct, such as whether each line is a real link.' },
      { q: 'Ben tells you that one friendship line on your map is not real. What should you do?', options: ['Keep the line and say nothing', 'Tell Ben he is wrong', 'Remove the line and check the map again', 'Throw the map away'], answer: 2, why: 'Fix the map by removing the wrong line, then check it again.' }
  ],
});
