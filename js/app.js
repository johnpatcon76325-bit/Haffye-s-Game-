(function () {
  const config = window.SUMMIT_CONFIG;
  const cal = window.SummitCalendar;
  const levels = window.SUMMIT_LEVELS;
  const player = config.playerName || "Haffye";

  if (config.basePath && config.basePath !== "./" && config.basePath !== "." && location.pathname.indexOf(config.basePath) === 0) {
    let base = document.querySelector("base");
    if (!base) {
      base = document.createElement("base");
      document.head.prepend(base);
    }
    base.href = config.basePath;
  }

  const app = document.getElementById("app");
  let mazeHandle = null;

  function today() {
    return cal.nyDateString(new Date());
  }

  function loadState() {
    try {
      return JSON.parse(localStorage.getItem(config.storageKey) || "null") || {};
    } catch (err) {
      return {};
    }
  }

  function saveState(state) {
    localStorage.setItem(config.storageKey, JSON.stringify(state));
  }

  function ensureCampaign(state) {
    const now = today();
    if (config.campaignStart && config.campaignStart !== "auto") {
      state.campaignStart = config.campaignStart;
    } else if (!state.campaignStart) {
      state.campaignStart = now;
    }
    state.completed = state.completed || {};
    state.best = state.best || {};
    state.score = state.score || 0;
    state.streak = state.streak || 0;
    state.lastDailyDate = state.lastDailyDate || null;
    saveState(state);
    return state;
  }

  function unlocked(state) {
    return cal.unlockedCount(state.campaignStart, today(), levels.length);
  }

  function levelDate(state, id) {
    return cal.levelUnlockDate(state.campaignStart, id);
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function header(state, extra) {
    const open = unlocked(state);
    const nextId = open < levels.length ? open + 1 : null;
    const nextText = nextId
      ? "Next unlock: Day " + nextId + " at " + cal.nextMidnightEtLabel(today())
      : "All " + levels.length + " daily levels are unlocked.";
    return (
      '<header class="topbar">' +
      '<div><p class="eyebrow">Summit Design & Engineering</p><h1>NEMESIS Daily</h1></div>' +
      '<div class="stats">' +
      '<span>Score <strong>' + state.score + "</strong></span>" +
      '<span>Streak <strong>' + state.streak + "</strong></span>" +
      '<span>Cleared <strong>' + Object.keys(state.completed).length + "/" + levels.length + "</strong></span>" +
      "</div></header>" +
      '<p class="unlock-line">' + escapeHtml(nextText) + " · Today in Eastern Time: " + escapeHtml(cal.formatLong(today())) + "</p>" +
      (extra || "")
    );
  }

  function speak(text, mood) {
    const top = app.querySelector(".nemesis");
    if (top) top.outerHTML = nemesisBox(text, mood);
  }

  function nemesisBox(text, mood) {
    return (
      '<aside class="nemesis ' + (mood || "") + (mood ? " speak" : "") + '">' +
      '<div class="nemesis-mark" aria-hidden="true">N</div>' +
      "<div><p class=\"nemesis-name\">NEMESIS</p><p class=\"nemesis-line\">" + escapeHtml(text) + "</p></div>" +
      "</aside>"
    );
  }

  function deptFullName(id) {
    const found = window.SUMMIT_DATA.departments.find(function (d) { return d.id === id; });
    return found ? found.name : id;
  }

  function renderHome() {
    destroyMaze();
    const state = ensureCampaign(loadState());
    const open = unlocked(state);
    const cards = levels.map(function (level) {
      const isOpen = level.id <= open;
      const done = !!state.completed[level.id];
      const date = levelDate(state, level.id);
      const status = !isOpen ? "Locked" : done ? "Replay" : level.id === open ? "Today" : "Open";
      return (
        '<button type="button" class="day-card ' + (isOpen ? "open" : "locked") + (done ? " done" : "") + (level.id === open ? " today" : "") + '" data-level="' + level.id + '" ' + (isOpen ? "" : "disabled") + ">" +
        '<span class="day-num">Day ' + level.id + "</span>" +
        '<span class="day-type">' + escapeHtml(labelType(level.type)) + "</span>" +
        '<span class="day-title">' + escapeHtml(level.title) + "</span>" +
        '<span class="day-status">' + status + (done ? " · " + state.best[level.id] : "") + "</span>" +
        '<span class="day-date">' + escapeHtml(cal.formatLong(date)) + "</span>" +
        "</button>"
      );
    }).join("");

    app.innerHTML =
      header(state) +
      nemesisBox(window.Nemesis.home) +
      '<details class="intro-card how"><summary>How this works</summary><p>' + escapeHtml(player) + ", each Eastern Time calendar day unlocks one level. Past levels stay open for replay. Future levels stay locked until their day. Mazes use the arrow pad, swipes, or keyboard arrows.</p></details>" +
      '<section class="map"><h2>Level map</h2><div class="day-grid">' + cards + "</div></section>";

    app.querySelectorAll(".day-card.open").forEach(function (btn) {
      btn.addEventListener("click", function () {
        startLevel(Number(btn.getAttribute("data-level")));
      });
    });
  }

  function labelType(type) {
    return {
      mcq: "Quiz",
      match: "Match",
      connect: "Connect",
      order: "Order",
      multi: "Select all",
      maze: "Maze"
    }[type] || type;
  }

  function startLevel(id) {
    const state = ensureCampaign(loadState());
    if (id > unlocked(state)) return;
    const level = levels[id - 1];
    app.innerHTML =
      header(state) +
      nemesisBox(window.Nemesis.intro(id)) +
      '<section class="intro-card"><p class="eyebrow">Day ' + id + " · " + escapeHtml(labelType(level.type)) + "</p><h2>" + escapeHtml(level.title) + "</h2><p>" + escapeHtml(level.focus) + "</p>" +
      (level.brief ? "<p>" + escapeHtml(level.brief) + "</p>" : "") +
      '<div class="row-actions"><button type="button" class="primary" id="begin">Begin</button><button type="button" id="back">Level map</button></div></section>';
    document.getElementById("begin").onclick = function () { playLevel(level); };
    document.getElementById("back").onclick = renderHome;
  }

  function playLevel(level) {
    if (level.type === "maze") return playMaze(level);
    if (level.type === "mcq") return playMcq(level);
    if (level.type === "match" || level.type === "connect") return playPairs(level);
    if (level.type === "order") return playOrder(level);
    if (level.type === "multi") return playMulti(level);
  }

  function playMcq(level) {
    const run = { index: 0, earned: 0, firstTry: 0, missed: false };
    function show() {
      const state = ensureCampaign(loadState());
      const item = level.questions[run.index];
      app.innerHTML =
        header(state) +
        nemesisBox(window.Nemesis.ask(level.id, run.index + 1, level.questions.length)) +
        '<section class="play-card"><div class="play-meta"><p class="eyebrow">Day ' + level.id + " · " + escapeHtml(level.title) + '</p><p class="progress-pill">Question ' + (run.index + 1) + " / " + level.questions.length + '</p></div><h2>' + escapeHtml(item.prompt) + '</h2><div class="choices">' +
        item.choices.map(function (choice) {
          return '<button type="button" class="choice" data-choice="' + escapeHtml(choice) + '">' + escapeHtml(choice) + "</button>";
        }).join("") +
        '</div><div id="feedback"></div></section>';
      app.querySelectorAll(".choice").forEach(function (btn) {
        btn.addEventListener("click", function () { answer(btn.getAttribute("data-choice")); });
      });
    }
    function answer(choice) {
      const item = level.questions[run.index];
      const ok = choice === item.answer;
      const box = document.getElementById("feedback");
      app.querySelectorAll(".choice").forEach(function (btn) {
        btn.disabled = true;
        if (btn.getAttribute("data-choice") === item.answer) btn.classList.add("correct", "pop");
        if (btn.getAttribute("data-choice") === choice && !ok) btn.classList.add("wrong", "shake");
      });
      const smack = ok
        ? window.Nemesis.right(level.id + "-" + run.index)
        : window.Nemesis.wrong(level.id + "-" + run.index + "-" + choice);
      speak(smack + " " + item.explain, ok ? "good" : "bad");
      if (ok) {
        if (!run.missed) {
          run.earned += 100;
          run.firstTry += 1;
        } else {
          run.earned += 40;
        }
        box.innerHTML = '<button type="button" class="primary" id="next">Continue</button>';
        document.getElementById("next").onclick = function () {
          run.index += 1;
          run.missed = false;
          if (run.index >= level.questions.length) finish(level, run.earned, run.firstTry, level.questions.length);
          else show();
        };
      } else {
        run.missed = true;
        box.innerHTML = '<button type="button" class="primary" id="retry">Try again</button>';
        document.getElementById("retry").onclick = function () {
          app.querySelectorAll(".choice").forEach(function (btn) {
            btn.disabled = false;
            btn.classList.remove("wrong", "shake", "correct", "pop");
          });
          box.innerHTML = "";
        };
      }
    }
    show();
  }

  function playPairs(level) {
    const rights = level.pairs.map(function (p) { return p.right; });
    shuffle(rights, level.id * 17);
    let selected = null;
    const matched = {};
    let earned = 0;
    let mistakes = 0;

    function show(message, mood) {
      const state = ensureCampaign(loadState());
      app.innerHTML =
        header(state) +
        nemesisBox(message || window.Nemesis.challenge(level.id), mood) +
        '<section class="play-card"><p class="eyebrow">Day ' + level.id + "</p><h2>" + escapeHtml(level.title) + "</h2><p>" + escapeHtml(level.prompt) + "</p>" +
        '<div class="pair-grid"><div>' + level.pairs.map(function (pair) {
          const done = matched[pair.left];
          return '<button type="button" class="choice pair-left' + (done ? " correct" : "") + (selected === pair.left ? " selected" : "") + '" data-left="' + escapeHtml(pair.left) + '" ' + (done ? "disabled" : "") + ">" + escapeHtml(pair.left) + "</button>";
        }).join("") + "</div><div>" + rights.map(function (right) {
          const done = Object.values(matched).includes(right);
          return '<button type="button" class="choice pair-right' + (done ? " correct" : "") + '" data-right="' + escapeHtml(right) + '" ' + (done ? "disabled" : "") + ">" + escapeHtml(right) + "</button>";
        }).join("") + '</div></div><div id="feedback"></div></section>';

      app.querySelectorAll(".pair-left").forEach(function (btn) {
        btn.onclick = function () {
          selected = btn.getAttribute("data-left");
          show();
        };
      });
      app.querySelectorAll(".pair-right").forEach(function (btn) {
        btn.onclick = function () { pickRight(btn.getAttribute("data-right")); };
      });
    }

    function pickRight(right) {
      if (!selected) {
        show("Haffye, pick a left-hand item first.", "bad");
        return;
      }
      const pair = level.pairs.find(function (p) { return p.left === selected; });
      if (pair.right === right) {
        matched[pair.left] = right;
        earned += mistakes ? 40 : 100;
        const doneCount = Object.keys(matched).length;
        if (doneCount === level.pairs.length) {
          finish(level, earned, level.pairs.length - Math.min(mistakes, level.pairs.length), level.pairs.length);
          return;
        }
        selected = null;
        show(window.Nemesis.right(level.id + right) + " " + pair.explain, "good");
      } else {
        mistakes += 1;
        show(window.Nemesis.wrong(level.id + right) + " " + pair.explain + " That right-hand card does not belong to " + pair.left + ".", "bad");
      }
    }

    show();
  }

  function playOrder(level) {
    const pool = level.items.map(function (item) { return item.id; });
    shuffle(pool, level.id * 9);
    const chosen = [];
    let earned = 100;
    function show(message, mood) {
      const state = ensureCampaign(loadState());
      app.innerHTML =
        header(state) +
        nemesisBox(message || window.Nemesis.challenge(level.id + "-order"), mood) +
        '<section class="play-card"><h2>' + escapeHtml(level.title) + "</h2><p>" + escapeHtml(level.prompt) + "</p>" +
        '<ol class="order-list">' + chosen.map(function (id) {
          const item = level.items.find(function (it) { return it.id === id; });
          return "<li>" + escapeHtml(item.label) + "</li>";
        }).join("") + "</ol>" +
        '<div class="choices">' + pool.filter(function (id) { return !chosen.includes(id); }).map(function (id) {
          const item = level.items.find(function (it) { return it.id === id; });
          return '<button type="button" class="choice" data-id="' + id + '">' + escapeHtml(item.label) + "</button>";
        }).join("") + "</div>" +
        (chosen.length ? '<button type="button" id="undo">Undo last</button>' : "") +
        "</section>";
      app.querySelectorAll(".choice").forEach(function (btn) {
        btn.onclick = function () {
          chosen.push(btn.getAttribute("data-id"));
          if (chosen.length === level.order.length) check();
          else show();
        };
      });
      const undo = document.getElementById("undo");
      if (undo) undo.onclick = function () { chosen.pop(); show(); };
    }
    function check() {
      const ok = chosen.every(function (id, idx) { return id === level.order[idx]; });
      const explain = level.items.map(function (item) { return item.explain; }).join(" ");
      if (ok) finish(level, earned, 1, 1, explain);
      else {
        earned = 40;
        chosen.length = 0;
        show(window.Nemesis.wrong(level.id + "-order") + " " + explain, "bad");
      }
    }
    show();
  }

  function playMulti(level) {
    const state = ensureCampaign(loadState());
    app.innerHTML =
      header(state) +
      nemesisBox(window.Nemesis.challenge(level.id + "-multi")) +
      '<section class="play-card"><h2>' + escapeHtml(level.title) + "</h2><p>" + escapeHtml(level.prompt) + '</p><div class="choices">' +
      level.choices.map(function (choice) {
        return '<label class="check"><input type="checkbox" value="' + escapeHtml(choice) + '"> ' + escapeHtml(choice) + "</label>";
      }).join("") +
      '</div><button type="button" class="primary" id="submit-multi">Check answers</button><div id="feedback"></div></section>';
    document.getElementById("submit-multi").onclick = function () {
      const picked = Array.from(app.querySelectorAll("input:checked")).map(function (el) { return el.value; }).sort();
      const answers = level.answers.slice().sort();
      const ok = picked.length === answers.length && picked.every(function (v, i) { return v === answers[i]; });
      const feedback = document.getElementById("feedback");
      if (ok) {
        speak(window.Nemesis.right(level.id) + " " + level.explain, "good");
        feedback.innerHTML = '<button type="button" class="primary" id="done-multi">Finish level</button>';
        document.getElementById("done-multi").onclick = function () { finish(level, 150, 1, 1); };
      } else {
        speak(window.Nemesis.wrong(level.id + picked.join()) + " " + level.explain, "bad");
        feedback.innerHTML = "";
      }
    };
  }

  function playMaze(level) {
    destroyMaze();
    document.body.classList.add("maze-play");
    const maze = window.SummitMaze.buildMaze(level.maze);
    if (!window.SummitMaze.isSolvable(maze)) {
      app.innerHTML = header(ensureCampaign(loadState())) + "<p>This maze failed its solvability check.</p>";
      return;
    }
    let earned = 200;
    const state = ensureCampaign(loadState());
    app.innerHTML =
      header(state) +
      nemesisBox((level.maze.gates || []).length ? window.Nemesis.mazeGate(level.id) : window.Nemesis.mazeStart(level.id)) +
      '<section class="play-card maze-card"><div class="play-meta"><p class="eyebrow">Day ' + level.id + ' · Maze</p><p class="progress-pill">Collect and exit</p></div><h2>' + escapeHtml(level.title) + '</h2><p class="maze-brief">' + escapeHtml(level.brief) + '</p><div id="legend" class="token-legend"></div><div id="maze"></div><div id="feedback"></div></section>';
    renderLegend(level);

    mazeHandle = window.SummitMaze.mount(document.getElementById("maze"), maze, {
      onToken: function (token, correct) {
        const feedback = document.getElementById("feedback");
        if (correct) {
          earned += 50;
          speak(window.Nemesis.mazeRight(token.id) + " " + token.explain, "good");
          feedback.innerHTML = "";
          flashBoard("good");
        } else {
          earned = Math.max(0, earned - 25);
          speak(window.Nemesis.mazeWrong(token.id) + " " + token.explain, "bad");
          feedback.innerHTML = "";
          flashBoard("bad");
        }
        renderLegend(level);
      },
      onGate: function (gate, done) {
        const feedback = document.getElementById("feedback");
        feedback.innerHTML =
          '<div class="gate-quiz"><p>' + escapeHtml(gate.prompt) + "</p>" +
          gate.choices.map(function (choice) {
            return '<button type="button" class="choice" data-choice="' + escapeHtml(choice) + '">' + escapeHtml(choice) + "</button>";
          }).join("") +
          "</div>";
        feedback.querySelectorAll(".choice").forEach(function (btn) {
          btn.onclick = function () {
            const choice = btn.getAttribute("data-choice");
            if (choice === gate.answer) {
              earned += 80;
              speak(window.Nemesis.right(gate.id) + " " + gate.explain, "good");
              feedback.innerHTML = "";
              done(true);
            } else {
              earned = Math.max(0, earned - 30);
              speak(window.Nemesis.mazeWrong(gate.id + choice) + " " + gate.explain, "bad");
              feedback.innerHTML = '<button type="button" class="primary" id="gate-retry">Try the gate again</button>';
              document.getElementById("gate-retry").onclick = function () {
                handlersRetry(gate, done, feedback);
              };
            }
          };
        });
      },
      onBlockedExit: function (needed) {
        const feedback = document.getElementById("feedback");
        const total = needed.length + (mazeHandle && mazeHandle.state ? mazeHandle.state.collected.size : 0);
        const collected = mazeHandle && mazeHandle.state ? mazeHandle.state.collected.size : 0;
        speak("The exit stays shut, Haffye. " + (needed.length ? "Targets collected: " + collected + " / " + total + "." : "A gate is still closed."), "bad");
        feedback.innerHTML = "";
      },
      onExit: function () {
        finish(level, earned, 1, 1);
      }
    });

    function handlersRetry(gate, done, feedback) {
      feedback.innerHTML =
        '<div class="gate-quiz"><p>' + escapeHtml(gate.prompt) + "</p>" +
        gate.choices.map(function (choice) {
          return '<button type="button" class="choice" data-choice="' + escapeHtml(choice) + '">' + escapeHtml(choice) + "</button>";
        }).join("") +
        "</div>";
      feedback.querySelectorAll(".choice").forEach(function (btn) {
        btn.onclick = function () {
          const choice = btn.getAttribute("data-choice");
            if (choice === gate.answer) {
              earned += 40;
              speak(window.Nemesis.right(gate.id + "-retry") + " " + gate.explain, "good");
              feedback.innerHTML = "";
              done(true);
            } else {
              earned = Math.max(0, earned - 30);
              speak(window.Nemesis.mazeWrong(gate.id + choice) + " " + gate.explain, "bad");
              feedback.innerHTML = '<button type="button" class="primary" id="gate-retry">Try the gate again</button>';
            document.getElementById("gate-retry").onclick = function () { handlersRetry(gate, done, feedback); };
          }
        };
      });
    }
  }

  function finish(level, earned, firstTry, total, extra) {
    destroyMaze();
    const state = ensureCampaign(loadState());
    const now = today();
    const previousBest = state.best[level.id] || 0;
    const isNewClear = !state.completed[level.id];
    if (earned > previousBest) {
      state.score += earned - previousBest;
      state.best[level.id] = earned;
    }
    state.completed[level.id] = { date: now, score: state.best[level.id] };
    const todayLevel = unlocked(state);
    if (level.id === todayLevel) {
      if (state.lastDailyDate === now) {
        // already counted today
      } else if (state.lastDailyDate && cal.diffDays(state.lastDailyDate, now) === 1) {
        state.streak += 1;
        state.lastDailyDate = now;
      } else {
        state.streak = 1;
        state.lastDailyDate = now;
      }
    }
    saveState(state);
    const stars = firstTry / Math.max(1, total) >= 0.9 ? 3 : firstTry / Math.max(1, total) >= 0.7 ? 2 : 1;
    app.innerHTML =
      header(state) +
      nemesisBox(window.Nemesis.complete(level.id + now), "good") +
      '<section class="complete-card">' +
      '<p class="complete-seal" aria-hidden="true">Cleared</p>' +
      '<p class="eyebrow">Day ' + level.id + " · " + escapeHtml(level.title) + "</p>" +
      "<h2>Level complete</h2>" +
      '<div class="stars" aria-label="' + stars + ' stars">' + starHtml(stars) + "</div>" +
      '<p class="score-burst">+' + earned + "</p>" +
      "<p>Best score: " + state.best[level.id] + ". " + (isNewClear ? "Progress saved on this device." : "Replay saved. Your best score is kept.") + "</p>" +
      (extra ? "<p class=\"complete-note\">" + escapeHtml(extra) + "</p>" : "") +
      '<div class="row-actions"><button type="button" class="primary" id="map">Level map</button><button type="button" id="again">Replay</button></div></section>';
    document.getElementById("map").onclick = renderHome;
    document.getElementById("again").onclick = function () { startLevel(level.id); };
  }

  function shuffle(list, seed) {
    let a = seed >>> 0;
    for (let i = list.length - 1; i > 0; i--) {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      const j = ((t ^ (t >>> 14)) >>> 0) % (i + 1);
      const tmp = list[i];
      list[i] = list[j];
      list[j] = tmp;
    }
  }

  function starHtml(stars) {
    let html = "";
    for (let i = 1; i <= 3; i++) {
      html += '<span class="star' + (i <= stars ? " on" : "") + '" style="animation-delay:' + (i * 90) + 'ms">★</span>';
    }
    return html;
  }

  function renderLegend(level) {
    const legend = document.getElementById("legend");
    if (!legend) return;
    const tokens = (level.maze.required || []).concat(level.maze.decoys || []).slice().sort(function (a, b) {
      return deptFullName(a.id).localeCompare(deptFullName(b.id));
    });
    const items = tokens.map(function (item) {
      return '<li><span class="swatch" data-dept="' + escapeHtml(item.id) + '"></span><strong>' + escapeHtml(deptFullName(item.id)) + "</strong></li>";
    }).join("");
    legend.innerHTML = items
      ? '<p class="legend-title">Maze tokens</p><ul>' + items + "</ul>"
      : '<p class="legend-title">Question gates block the path. Answer each gate to continue.</p>';
  }

  function flashBoard(kind) {
    const board = document.querySelector(".maze-board");
    if (!board) return;
    board.classList.remove("flash-good", "flash-bad");
    void board.offsetWidth;
    board.classList.add(kind === "good" ? "flash-good" : "flash-bad");
  }

  function destroyMaze() {
    if (mazeHandle && mazeHandle.destroy) mazeHandle.destroy();
    mazeHandle = null;
    document.body.classList.remove("maze-play");
  }

  renderHome();
})();
