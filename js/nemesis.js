(function (root) {
  const wrong = [
    "Haffye, that answer just wandered off the survey plat. Try the fact, not the vibe.",
    "Bold choice. Incorrect, but bold. I expected a little more Summit from you.",
    "That department would like its name back. It does not do what you just claimed.",
    "I already know this company better than you do, and that guess proved my point.",
    "Cute. Wrong, but cute. Read the explanation before you embarrass the org chart again.",
    "If this were a site plan, that answer would be sitting in the floodplain.",
    "Haffye, I am grading you on facts from Summit's own portfolio. That was not one of them.",
    "The right answer was standing right there. You walked past it like a bad punch list.",
    "I will allow the attempt. I will not allow you to keep that misconception.",
    "Somewhere, a cross-sell opportunity just sighed. Let's repair the damage.",
    "That was a confident miss. Confidence is not a substitute for knowing the departments.",
    "No. And before you argue, the portfolio already voted."
  ];

  const right = [
    "Fine. Correct. Do not get comfortable.",
    "Acceptable. I suppose even a student can read a flow map.",
    "That is the right fact. I am only mildly impressed.",
    "Correct, Haffye. You are becoming almost tolerable at this.",
    "Yes. File that away before you forget it by lunch.",
    "Grudging nod. You earned that one.",
    "Right answer. I will pretend I did not see you hesitate.",
    "Correct. The company is slightly less mysterious to you now.",
    "Good. Keep that standard and you might almost catch up to me.",
    "That matches the portfolio. I dislike admitting it, but it does."
  ];

  const mazeWrong = [
    "Wrong gate, Haffye. The maze is not impressed, and neither am I.",
    "That corridor is a dead end with a lesson attached. Read it.",
    "You just collected the wrong department. Points leave. Knowledge stays.",
    "Incorrect path. Summit's projects do not work that way.",
    "I blocked that gate for a reason. Learn the reason."
  ];

  const mazeRight = [
    "Correct pickup. Keep moving before I start complimenting you.",
    "Yes, that belongs on this project. Barely celebrated.",
    "Right gate. The exit is still judging you.",
    "Collected. Try not to undo it with the next turn."
  ];

  const intros = [
    "Haffye. I am NEMESIS. I already know Summit Design & Engineering better than you do. Today I will teach you how to be almost as good as I am.",
    "Welcome back to the part of your education I am personally supervising. Day by day, Haffye, the portfolio will stop looking like alphabet soup.",
    "Another day, another chance for you to prove you can learn a company I already have memorized. Begin.",
    "Haffye, the departments are not trivia. They are how Summit actually delivers work. Pay attention and I might say something nice.",
    "I have read all 146 project pages. You have not. That imbalance ends a little more today.",
    "Sit down. Today's level is unlocked. Future days stay locked, because even I respect a calendar.",
    "The flow map connects departments, project types, and clients. Your job is to stop treating those as separate lists.",
    "Cross-sell is not a slogan. It is what happens when one Summit team pulls the others onto the same project. Learn to see it.",
    "Haffye, I will be harsh when you miss and stingy when you hit. That is the curriculum.",
    "Today's work is harder than the first week. That is intentional. Comfort is not a teaching method.",
    "You wanted to understand how Summit works. I wanted a worthy student. One of us is getting what we asked for.",
    "Open the level. Read every explanation. I did not build this so you could guess your way through 15 departments.",
    "Private developers, banks, schools, towns, and DOTs do not buy the same thing. Today you learn who buys what.",
    "If a maze gate asks you a question, it is because the right path is a fact, not a lucky turn.",
    "Haffye, leads have names. Projects have department lists. Pitches have numbers. I expect you to keep them straight.",
    "Halfway through the month, the easy recognition questions are over. Now you connect the pieces.",
    "Land Development is Summit's cross-sell engine. If you still think every project is a single department, today will correct you.",
    "Credit union and bank work is a 100 percent multi-team story. If that surprises you, you have not been listening.",
    "I am still ahead of you. The gap is smaller than it was. Do not make me revise that sentence downward.",
    "Today you will meet projects with long department lists. Memorizing one team is no longer enough.",
    "Public infrastructure is the volume engine. Private and banking work is where departments pile on. Know both.",
    "A wrong answer is not a personality flaw. It is a missing fact. I will hand you the fact. You will keep it.",
    "Haffye, the last stretch is mastery. Names, pairings, rates, and real projects. No hiding in the easy column.",
    "I could simply recite the portfolio. Instead I am making you walk it. You are welcome.",
    "Stormwater compliance has a lead and a start year, and zero featured project pages. Details like that separate tourists from insiders.",
    "If you can explain why survey data is the starting line, you are beginning to sound like someone who works here.",
    "Today's level expects you to know which departments actually appeared on a named project. Guessing will cost you.",
    "The calendar unlocks one level a day in Eastern Time. Use the unlocked days. Replay the ones you already cleared.",
    "I remain unconvinced you know this company better than I do. Convince me anyway.",
    "Capstone week. If you can teach the cross-sell story back to me, you are almost as good as I am. Almost.",
    "Bonus day. The portfolio still has corners you have not walked. Walk them.",
    "Final day of the month-long run. Show me the departments, the clients, and the projects without flinching."
  ];

  const completions = [
    "Level cleared. I am not throwing a parade, Haffye, but you did finish.",
    "Done. Come back tomorrow. The next level stays locked until its day arrives.",
    "You survived my curriculum for today. Streak noted. Ego unchanged.",
    "Completion accepted. Review anything you missed. I will remember.",
    "That is a finished level. You are closer to almost-as-good. Do not sprint past the explanations.",
    "Cleared. Tomorrow's unlock is a calendar event, not a negotiation.",
    "Haffye, you finished. I will allow a small amount of pride. A small amount.",
    "Level complete. The portfolio is a little less foreign. My standards remain high.",
    "You made it to the exit. Replay it if the score offends you. I would.",
    "Done for today. The next lesson unlocks at midnight Eastern Time."
  ];

  function pick(list, salt) {
    const n = Math.abs(hash(String(salt))) % list.length;
    return list[n];
  }

  function hash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  root.Nemesis = {
    wrong: (salt) => pick(wrong, salt),
    right: (salt) => pick(right, salt),
    mazeWrong: (salt) => pick(mazeWrong, salt),
    mazeRight: (salt) => pick(mazeRight, salt),
    intro: (day) => intros[(day - 1) % intros.length],
    complete: (salt) => pick(completions, salt),
    home: "Haffye, I am NEMESIS. I already know Summit better than you do. One level unlocks each day in Eastern Time. Finish today's work, and I will teach you how to be almost as good as I am."
  };
})(typeof window !== "undefined" ? window : globalThis);
