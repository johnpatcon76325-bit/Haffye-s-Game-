(function (root) {
  const wrong = [
    "Haffye, that guess missed the plat entirely. I already know this company better than you do, and that answer volunteered the evidence.",
    "Haffye, bold and wrong is still wrong. Summit's portfolio does not rearrange itself to flatter a guess.",
    "Haffye, that department wants its job description back. You handed it someone else's work.",
    "Haffye, I offered you a fact and you returned a rumor. Read the correction before you negotiate with the org chart.",
    "Haffye, if confidence were a survey stake, yours just landed in the wrong county.",
    "No, Haffye. The flow map already voted, and it did not vote for that.",
    "Haffye, you walked past the right answer like it was a closed punch-list item. It was not closed. It was correct.",
    "Haffye, I am grading Summit knowledge, not optimism. Optimism just scored a zero.",
    "Haffye, that answer belongs in a different department, a different project, and a weaker version of your training.",
    "Haffye, cute is not a credential. The company is graded on who actually does the work.",
    "Haffye, I know these 15 departments cold. You just introduced me to a version of Summit that does not exist.",
    "Haffye, that was a wrong gate in quiz form. I am harsh, and I am still going to teach you the fact.",
    "Haffye, that miss was loud. The right fact is quieter, and it is the one you need to keep.",
    "Haffye, you just cross-sold the wrong idea. Summit's real cross-sell is cleaner than that.",
    "Haffye, I will not pretend that was close. Close is a survey tolerance. That was a different site.",
    "Haffye, the portfolio has 146 project pages. None of them support the answer you just filed.",
    "Haffye, if this were a site plan, that choice would be sitting in the floodplain with no model in sight.",
    "Incorrect, Haffye. I remain ahead. Your job is to make that sentence slightly less embarrassing.",
    "Haffye, that was a confident miss. Confidence is not a department, and it is not a substitute for knowing one.",
    "No, Haffye. Read the fact. Then answer like someone who has met this company before.",
    "Haffye, I said I would teach you to be almost as good as I am. Almost still requires the right answer.",
    "Haffye, you just assigned the work to the wrong team. In this company, that is how projects get messy.",
    "Haffye, the right answer was standing in the lobby. You took the stairs to the wrong floor.",
    "Haffye, I am not angry. I am professionally disappointed, which is worse, and more useful."
  ];

  const right = [
    "Correct, Haffye. Do not get comfortable. I still know the rest of the portfolio better than you do.",
    "Fine, Haffye. That one matches the source. I am only mildly willing to admit it.",
    "Right answer, Haffye. I will pretend the hesitation did not happen.",
    "Acceptable, Haffye. Even a student can read a flow map when the question is kind.",
    "Yes, Haffye. File it away before you forget it and make me repeat myself.",
    "Grudging nod, Haffye. You earned that one. The next question will not be sentimental.",
    "Correct, Haffye. The company is slightly less mysterious to you. I remain the expert in the room.",
    "That is the fact, Haffye. Keep that standard and you might become almost as good as I am. Almost.",
    "Right, Haffye. I dislike conceding points. I dislike wrong answers more.",
    "Good, Haffye. One correct answer does not make you the department lead. It does keep you in the game.",
    "Haffye, that matches the portfolio. I will allow a small, temporary silence in place of an insult.",
    "Correct, Haffye. Do not celebrate like you designed the org chart. You recognized one corner of it.",
    "Yes, Haffye. I already knew that. The point of this exercise is that you now do too.",
    "Haffye, that was right. I am still ahead, but the gap noticed you.",
    "Proper answer, Haffye. I will not throw a parade. I will allow the score.",
    "Correct, Haffye. Try to make the next one look equally inevitable.",
    "Haffye, that belongs in the keep pile. A lucky streak is not the same as knowing the company.",
    "Right, Haffye. I am teaching you, not crowning you. Continue."
  ];

  const ask = [
    "Haffye, I already know this company better than you do. Question {n} of {total}. Try to make me work for the insult.",
    "Haffye, question {n} of {total}. I have the answer memorized. Stop guessing and start knowing.",
    "Haffye, choose like someone who has read the portfolio. I have. That is why I am hosting.",
    "Haffye, question {n} of {total}. The right fact is in Summit's own pages. Go find it in your head.",
    "Haffye, I will be stingy with praise and sharp with corrections. Question {n} of {total}.",
    "Haffye, do not vibe this one. Summit does not run on vibes. Question {n} of {total}.",
    "Haffye, if you miss, I will say so. If you hit, I will barely admit it. Question {n} of {total}.",
    "Haffye, question {n} of {total}. I know the departments, the leads, and the projects. Show me you are catching up.",
    "This is your company, Haffye. Answer like the org chart is watching. I am. Question {n} of {total}.",
    "Haffye, question {n} of {total}. A wrong answer gets a jab and a fact. Earn the jab or skip it.",
    "Haffye, I am teaching you to be almost as good as I am. Question {n} of {total} is part of that insult and that offer.",
    "Haffye, no hints and no hiding. Just the question and whether you know Summit. Question {n} of {total}.",
    "Haffye, I already answered this correctly before you opened the level. Question {n} of {total}.",
    "Haffye, question {n} of {total}. The portfolio is not impressed by speed. It wants the right department.",
    "Haffye, let us see whether today's lesson stuck. Question {n} of {total}, and I am keeping score.",
    "Haffye, I am not here to be gentle. I am here to make you dangerous with the facts. Question {n} of {total}."
  ];

  const mazeWrong = [
    "Wrong pickup, Haffye. That department does not belong on this route, and your score just learned it.",
    "Haffye, you collected the wrong team. Summit's project list is not a suggestion box.",
    "Haffye, that token was a trap with a name on it. You walked into it. Read why.",
    "Incorrect, Haffye. I left decoys in the maze because guessing is not a navigation strategy.",
    "Haffye, the maze is teaching you the hard way. Points left. The fact stays.",
    "Wrong department, Haffye. I already knew it was wrong. Now you get to know it too.",
    "Haffye, that was not on the project. Your confidence took a wrong turn and billed the score.",
    "No, Haffye. Collecting every shiny label is not the same as knowing the crew.",
    "Bad pickup, Haffye. The right departments are still out there, and they are not impressed.",
    "Haffye, you just hired the wrong team for this job. The explanation is the correction.",
    "Maze mistake, Haffye. I am keeping the point penalty and handing you the fact.",
    "Haffye, that token was bait. You bit. Read the correction and get back on the path."
  ];

  const mazeRight = [
    "Correct pickup, Haffye. Keep moving before I start sounding encouraging.",
    "Yes, Haffye, that department belongs here. Barely celebrated. Continue.",
    "Right token, Haffye. The exit is still grading you.",
    "Collected, Haffye. Try not to undo it with the next wrong turn.",
    "Haffye, that one was on the project. I noticed. I am not throwing confetti.",
    "Good pickup, Haffye. I already knew it belonged. Now you do too.",
    "Correct, Haffye. One department down. Do not get theatrical.",
    "Yes, Haffye. That is how the portfolio actually staffs the work."
  ];

  const mazeStart = [
    "Haffye, the maze is a fact check with walls. Collect the right departments and leave my decoys alone.",
    "Haffye, I already know the correct path. Prove you can find it without collecting the wrong team.",
    "Walk the maze, Haffye. The right tokens are the ones Summit actually put on the project.",
    "No lucky exits, Haffye. Collect what belongs, skip what does not, and then we will talk about the score."
  ];

  const mazeGate = [
    "Gate, Haffye. Answer it or stay in the corridor. I already know which choice opens it.",
    "Haffye, the maze does not care about swagger. It cares about the right fact.",
    "Question gate, Haffye. Miss it and I will say so. Hit it and I will barely nod.",
    "Haffye, this door opens for knowledge, not for optimism."
  ];

  const challenge = [
    "Haffye, I already know the right pairing. Show me you can find it without guessing through the company.",
    "Haffye, this is not decoration. Match the work the way Summit actually staffs it.",
    "Haffye, a wrong connection gets a jab and the fact. Earn the fact the easy way.",
    "Haffye, I have the order memorized. You get to prove you can rebuild it.",
    "Haffye, select only what the source actually lists. Extra confidence does not count as a department."
  ];

  const intros = [
    "Haffye. I am NEMESIS. I already know Summit Design & Engineering better than you do. Today I will teach you how to be almost as good as I am.",
    "Back again, Haffye. The portfolio has not gotten simpler. You are supposed to.",
    "Haffye, another day, another chance to learn a company I already have memorized. Begin before I start the commentary.",
    "Haffye, the departments are not trivia. They are how Summit actually delivers work. Miss them and I will say so.",
    "Haffye, I have read all 146 project pages. You have not. That imbalance ends a little more today, if you pay attention.",
    "Haffye, today's level is unlocked. Future days stay locked. Even I respect a calendar. I do not respect a lazy guess.",
    "The flow map connects departments, project types, and clients. Stop treating those as separate lists, Haffye.",
    "Haffye, cross-sell is not a slogan. It is what happens when one Summit team pulls the others onto the same project. Learn to see it.",
    "Haffye, I will be harsh when you miss and stingy when you hit. That is the curriculum. Welcome to it.",
    "Haffye, today is harder than the first week. Comfort is not a teaching method, and I am not here to comfort you.",
    "Haffye, you wanted to understand how Summit works. I wanted a student who could keep up. One of us is getting closer.",
    "Haffye, open the level and read every explanation. I did not build this so you could guess through 15 departments.",
    "Private developers, banks, schools, towns, and DOTs do not buy the same thing. Learn who buys what, Haffye.",
    "Haffye, if a maze gate asks a question, the right path is a fact, not a lucky turn. Lucky turns are how you lose points.",
    "Haffye, leads have names. Projects have department lists. Pitches have numbers. Keep them straight.",
    "Haffye, the easy recognition questions are behind you. Connect the pieces, or I will connect them for you, loudly.",
    "Haffye, Land Development is Summit's cross-sell engine. If you still think every project is one department, today will correct you.",
    "Haffye, credit union and bank work is a 100 percent multi-team story. If that surprises you, you have not been listening.",
    "I am still ahead of you, Haffye. Make the gap smaller. Do not make me revise that sentence the wrong way.",
    "Haffye, long department lists today. Memorizing one team is no longer enough, and I will notice if you try.",
    "Haffye, public infrastructure is the volume engine. Private and banking work is where departments pile on. Know both.",
    "Haffye, a wrong answer is a missing fact. I will jab the miss, then hand you the fact. Keep the fact.",
    "Mastery stretch, Haffye. Names, pairings, rates, and real projects. No hiding in the easy column.",
    "Haffye, I could recite the portfolio. Instead I am making you walk it. You are welcome. Try to look grateful later.",
    "Haffye, Stormwater Planning & Compliance has a lead, a 2023 start, and zero featured project pages. Details like that separate tourists from insiders.",
    "Haffye, if you can explain why survey data is the starting line, you are beginning to sound like someone who works here.",
    "Haffye, today you need the departments that actually appeared on a named project. Guessing will cost you, and I will enjoy the correction.",
    "Haffye, one level unlocks each Eastern Time day. Replay the ones you already cleared. I will still be here, unimpressed on schedule.",
    "I remain unconvinced you know this company better than I do. Convince me anyway, Haffye.",
    "Capstone pressure, Haffye. If you can teach the cross-sell story back to me, you are almost as good as I am. Almost.",
    "Bonus day, Haffye. The portfolio still has corners you have not walked. Walk them without wandering into my decoys.",
    "Final day of the run, Haffye. Show me the departments, the clients, and the projects without flinching."
  ];

  const completions = [
    "Level cleared, Haffye. I am not throwing a parade. You did finish, and I noticed.",
    "Done, Haffye. Come back tomorrow. The next level stays locked until its day arrives, no matter how charming you are.",
    "Haffye, you survived my curriculum for today. Streak noted. My opinion of my own superiority remains intact.",
    "Completion accepted, Haffye. Review anything you missed. I will remember, even if you hope I will not.",
    "Finished, Haffye. You are closer to almost-as-good. Do not sprint past the explanations on the way out.",
    "Cleared, Haffye. Tomorrow's unlock is a calendar event, not a negotiation.",
    "Haffye, you finished. I will allow a small amount of pride. A small amount. Then we continue.",
    "Level complete, Haffye. The portfolio is a little less foreign. My standards remain high, which is the point.",
    "Haffye, you made the exit. Replay it if the score offends you. I would, if I were capable of being offended by my own curriculum.",
    "Done for today, Haffye. The next lesson unlocks at midnight Eastern Time. Use the wait to remember what you missed.",
    "Cleared, Haffye. I still know Summit better than you do. The difference is smaller than it was this morning.",
    "That is a completed level, Haffye. I will not call you brilliant. I will call you finished, which is the honest compliment.",
    "Haffye, exit reached, questions answered, score saved. Go enjoy the temporary feeling of competence.",
    "Haffye, the level is done. I remain NEMESIS. You remain in training. Both facts survived the session."
  ];

  const recent = [];

  function hash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function pick(list, salt) {
    const start = hash(String(salt) + ":" + recent.length) % list.length;
    for (let i = 0; i < list.length; i++) {
      const line = list[(start + i) % list.length];
      if (recent.indexOf(line) === -1) {
        recent.push(line);
        if (recent.length > 10) recent.shift();
        return line;
      }
    }
    return list[start];
  }

  function fill(template, vars) {
    return template.replace(/\{(\w+)\}/g, function (_, key) {
      return vars[key] == null ? "" : String(vars[key]);
    });
  }

  root.Nemesis = {
    wrong: (salt) => pick(wrong, salt),
    right: (salt) => pick(right, salt),
    mazeWrong: (salt) => pick(mazeWrong, salt),
    mazeRight: (salt) => pick(mazeRight, salt),
    mazeGate: (salt) => pick(mazeGate, salt),
    mazeStart: (salt) => pick(mazeStart, salt),
    challenge: (salt) => pick(challenge, salt),
    ask: (day, n, total) => fill(pick(ask, "ask-" + day + "-" + n), { n: n, total: total }),
    intro: (day) => intros[(day - 1) % intros.length],
    complete: (salt) => pick(completions, salt),
    home: "Haffye, I am NEMESIS. I already know Summit better than you do. One level unlocks each day in Eastern Time. Finish today's work, and I will teach you how to be almost as good as I am. Miss a fact and I will say so. Hit one and I will barely applaud."
  };
})(typeof window !== "undefined" ? window : globalThis);
