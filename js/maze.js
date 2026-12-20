(function (root) {
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function key(x, y) {
    return x + "," + y;
  }

  function generateGrid(cols, rows, seed) {
    const rand = mulberry32(seed);
    const grid = Array.from({ length: rows }, () => Array(cols).fill(1));
    function carve(x, y) {
      grid[y][x] = 0;
      const dirs = [
        [0, -2],
        [2, 0],
        [0, 2],
        [-2, 0]
      ];
      for (let i = dirs.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        const tmp = dirs[i];
        dirs[i] = dirs[j];
        dirs[j] = tmp;
      }
      for (const [dx, dy] of dirs) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx > 0 && ny > 0 && nx < cols - 1 && ny < rows - 1 && grid[ny][nx] === 1) {
          grid[y + dy / 2][x + dx / 2] = 0;
          carve(nx, ny);
        }
      }
    }
    carve(1, 1);
    grid[1][1] = 0;
    grid[rows - 2][cols - 2] = 0;
    return grid;
  }

  function neighbors(grid, x, y) {
    const out = [];
    const dirs = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1]
    ];
    for (const [dx, dy] of dirs) {
      const nx = x + dx;
      const ny = y + dy;
      if (ny >= 0 && nx >= 0 && ny < grid.length && nx < grid[0].length && grid[ny][nx] === 0) {
        out.push([nx, ny]);
      }
    }
    return out;
  }

  function bfs(grid, start, goal, blocked) {
    const q = [start];
    const prev = new Map();
    prev.set(key(start[0], start[1]), null);
    while (q.length) {
      const [x, y] = q.shift();
      if (x === goal[0] && y === goal[1]) break;
      for (const [nx, ny] of neighbors(grid, x, y)) {
        const k = key(nx, ny);
        if (prev.has(k)) continue;
        if (blocked && blocked.has(k) && !(nx === goal[0] && ny === goal[1])) continue;
        prev.set(k, [x, y]);
        q.push([nx, ny]);
      }
    }
    if (!prev.has(key(goal[0], goal[1]))) return null;
    const path = [];
    let cur = goal;
    while (cur) {
      path.push(cur);
      cur = prev.get(key(cur[0], cur[1]));
    }
    return path.reverse();
  }

  function reachable(grid, start) {
    const seen = new Set([key(start[0], start[1])]);
    const q = [start];
    while (q.length) {
      const [x, y] = q.shift();
      for (const [nx, ny] of neighbors(grid, x, y)) {
        const k = key(nx, ny);
        if (seen.has(k)) continue;
        seen.add(k);
        q.push([nx, ny]);
      }
    }
    return seen;
  }

  function buildMaze(spec) {
    const cols = spec.cols || 9;
    const rows = spec.rows || 11;
    const grid = generateGrid(cols, rows, spec.seed || 1);
    const start = [1, 1];
    const exit = [cols - 2, rows - 2];
    const path = bfs(grid, start, exit);
    if (!path) throw new Error("Maze path missing");
    const open = reachable(grid, start);
    const used = new Set([key(start[0], start[1]), key(exit[0], exit[1])]);
    const tokens = [];
    const pathCells = path.filter((c) => !used.has(key(c[0], c[1])));
    const required = spec.required || [];
    required.forEach((item, idx) => {
      const slot = pathCells[Math.min(pathCells.length - 1, Math.floor(((idx + 1) * pathCells.length) / (required.length + 1)))];
      let cell = slot;
      if (!cell || used.has(key(cell[0], cell[1]))) {
        cell = pathCells.find((c) => !used.has(key(c[0], c[1])));
      }
      used.add(key(cell[0], cell[1]));
      tokens.push({
        id: item.id,
        label: item.label,
        x: cell[0],
        y: cell[1],
        correct: true,
        explain: item.explain
      });
    });
    const pathSet = new Set(path.map((c) => key(c[0], c[1])));
    const side = [];
    for (const k of open) {
      if (!used.has(k) && !pathSet.has(k)) side.push(k.split(",").map(Number));
    }
    const rand = mulberry32((spec.seed || 1) + 99);
    for (let i = side.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = side[i];
      side[i] = side[j];
      side[j] = tmp;
    }
    (spec.decoys || []).forEach((item, idx) => {
      const cell = side[idx];
      if (!cell) return;
      used.add(key(cell[0], cell[1]));
      tokens.push({
        id: item.id,
        label: item.label,
        x: cell[0],
        y: cell[1],
        correct: false,
        explain: item.explain
      });
    });

    const gates = [];
    (spec.gates || []).forEach((gate, idx) => {
      const slot = path[Math.min(path.length - 2, Math.floor(((idx + 1) * path.length) / ((spec.gates.length || 1) + 1)))];
      if (!slot) return;
      gates.push({
        id: "gate-" + idx,
        x: slot[0],
        y: slot[1],
        prompt: gate.prompt,
        choices: gate.choices,
        answer: gate.answer,
        explain: gate.explain,
        open: false
      });
    });

    return { cols, rows, grid, start, exit, tokens, gates, path };
  }

  function isSolvable(maze) {
    const blocked = new Set();
    const path = bfs(maze.grid, maze.start, maze.exit, blocked);
    if (!path) return false;
    const open = reachable(maze.grid, maze.start);
    for (const token of maze.tokens) {
      if (token.correct && !open.has(key(token.x, token.y))) return false;
    }
    for (const gate of maze.gates) {
      if (!open.has(key(gate.x, gate.y))) return false;
    }
    return open.has(key(maze.exit[0], maze.exit[1]));
  }

  function mount(container, maze, handlers) {
    const state = {
      x: maze.start[0],
      y: maze.start[1],
      collected: new Set(),
      missed: new Set(),
      scoreDelta: 0,
      locked: false
    };

    container.innerHTML = "";
    container.classList.add("maze-shell");

    const board = document.createElement("div");
    board.className = "maze-board";
    board.style.gridTemplateColumns = "repeat(" + maze.cols + ", 1fr)";
    board.setAttribute("role", "application");
    board.setAttribute("aria-label", "Maze. Use arrow keys or the on-screen pad.");
    board.tabIndex = 0;

    const status = document.createElement("p");
    status.className = "maze-status";

    function needed() {
      return maze.tokens.filter((t) => t.correct && !state.collected.has(t.id));
    }

    const stacked = {
      Surveying: "Survey-\ning",
      Coatings: "Coat-\nings",
      Planning: "Plan-\nning",
      Landscape: "Land-\nscape",
      Structural: "Struct-\nural",
      Architecture: "Archi-\ntecture",
      Stormwater: "Storm-\nwater",
      Geotech: "Geo-\ntech",
      Transport: "Trans-\nport",
      Maintenance: "Main-\ntenance",
      "CMT & SI": "CMT &\nSI",
      "Land Dev": "Land\nDev",
      "Water Res": "Water\nRes"
    };

    function labelFits(label, cell) {
      const range = document.createRange();
      range.selectNodeContents(label);
      const text = range.getBoundingClientRect();
      const box = cell.getBoundingClientRect();
      return text.width <= box.width - 2 && text.height <= box.height - 2 &&
        text.left >= box.left + 0.5 && text.right <= box.right - 0.5 &&
        text.top >= box.top + 0.5 && text.bottom <= box.bottom - 0.5;
    }

    function shrinkLabel(label, cell, minSize) {
      let size = 11;
      label.style.fontSize = size + "px";
      while (size > minSize && !labelFits(label, cell)) {
        size -= 0.5;
        label.style.fontSize = size + "px";
      }
      return labelFits(label, cell) ? size : 0;
    }

    function fitTokenLabels(boardEl) {
      boardEl.querySelectorAll(".token-label").forEach(function (label) {
        const cell = label.parentElement;
        const full = label.dataset.full || label.textContent.replace(/\s+/g, " ").trim();
        label.dataset.full = full;
        label.style.whiteSpace = "nowrap";
        label.textContent = full;
        const single = shrinkLabel(label, cell, 7);
        if (single >= 7) return;
        if (stacked[full]) {
          label.style.whiteSpace = "pre";
          label.textContent = stacked[full];
          if (shrinkLabel(label, cell, 7.5)) return;
        }
        label.style.whiteSpace = "nowrap";
        label.textContent = full;
        shrinkLabel(label, cell, 5);
      });
    }

    function render() {
      board.innerHTML = "";
      for (let y = 0; y < maze.rows; y++) {
        for (let x = 0; x < maze.cols; x++) {
          const cell = document.createElement("div");
          cell.className = "maze-cell" + (maze.grid[y][x] === 1 ? " wall" : " floor");
          const token = maze.tokens.find((t) => t.x === x && t.y === y);
          const gate = maze.gates.find((g) => g.x === x && g.y === y);
          if (token) {
            cell.classList.add("token");
            if (state.collected.has(token.id)) cell.classList.add("collected");
            if (state.missed.has(token.id)) cell.classList.add("wrong");
            cell.dataset.dept = token.id;
            cell.title = token.label;
            const label = document.createElement("span");
            label.className = "token-label";
            label.dataset.full = token.label;
            label.textContent = token.label;
            cell.appendChild(label);
          }
          if (gate && !gate.open) {
            cell.classList.add("gate");
            cell.title = "Question gate";
            const label = document.createElement("span");
            label.className = "token-label";
            label.dataset.full = "Gate";
            label.textContent = "Gate";
            cell.appendChild(label);
          }
          if (x === maze.exit[0] && y === maze.exit[1]) {
            cell.classList.add("exit");
            if (!token) {
              const label = document.createElement("span");
              label.className = "token-label";
              label.dataset.full = "EXIT";
              label.textContent = "EXIT";
              cell.appendChild(label);
            }
          }
          if (x === state.x && y === state.y) {
            cell.classList.add("player");
            const mark = document.createElement("span");
            mark.className = "player-mark";
            mark.setAttribute("aria-hidden", "true");
            cell.appendChild(mark);
          }
          board.appendChild(cell);
        }
      }
      const total = maze.tokens.filter((t) => t.correct).length;
      const collectedNames = maze.tokens
        .filter((t) => t.correct && state.collected.has(t.id))
        .map((t) => t.label);
      if (total) {
        status.textContent = "Targets collected: " + collectedNames.length + " / " + total +
          (collectedNames.length ? ". Collected: " + collectedNames.join(", ") : "");
      } else {
        const cleared = maze.gates.filter((g) => g.open).length;
        status.textContent = "Gates cleared: " + cleared + " / " + maze.gates.length;
      }
      fitTokenLabels(board);
    }

    function tryMove(dx, dy) {
      if (state.locked) return;
      const nx = state.x + dx;
      const ny = state.y + dy;
      if (ny < 0 || nx < 0 || ny >= maze.rows || nx >= maze.cols) return;
      if (maze.grid[ny][nx] === 1) return;
      const gate = maze.gates.find((g) => g.x === nx && g.y === ny && !g.open);
      if (gate) {
        state.locked = true;
        handlers.onGate(gate, function (ok) {
          if (ok) {
            gate.open = true;
            state.x = nx;
            state.y = ny;
          }
          state.locked = false;
          render();
          board.focus();
        });
        return;
      }
      state.x = nx;
      state.y = ny;
      const token = maze.tokens.find((t) => t.x === nx && t.y === ny && !state.collected.has(t.id) && !state.missed.has(t.id));
      if (token) {
        if (token.correct) {
          state.collected.add(token.id);
          handlers.onToken(token, true);
        } else {
          state.missed.add(token.id);
          handlers.onToken(token, false);
        }
      }
      if (nx === maze.exit[0] && ny === maze.exit[1]) {
        if (needed().length === 0 && maze.gates.every((g) => g.open)) {
          handlers.onExit();
        } else {
          handlers.onBlockedExit(needed(), maze.gates.filter((g) => !g.open));
        }
      }
      render();
    }

    function onKey(e) {
      const map = {
        ArrowUp: [0, -1],
        ArrowDown: [0, 1],
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
        w: [0, -1],
        s: [0, 1],
        a: [-1, 0],
        d: [1, 0],
        W: [0, -1],
        S: [0, 1],
        A: [-1, 0],
        D: [1, 0]
      };
      if (!map[e.key]) return;
      e.preventDefault();
      tryMove(map[e.key][0], map[e.key][1]);
    }

    const pad = document.createElement("div");
    pad.className = "maze-pad";
    pad.innerHTML =
      '<button type="button" data-dir="0,-1" aria-label="Move up">▲</button>' +
      '<div class="maze-pad-mid">' +
      '<button type="button" data-dir="-1,0" aria-label="Move left">◀</button>' +
      '<button type="button" data-dir="1,0" aria-label="Move right">▶</button>' +
      "</div>" +
      '<button type="button" data-dir="0,1" aria-label="Move down">▼</button>';
    pad.addEventListener("click", function (e) {
      const btn = e.target.closest("button");
      if (!btn) return;
      const [dx, dy] = btn.getAttribute("data-dir").split(",").map(Number);
      tryMove(dx, dy);
    });

    let touchStart = null;
    board.addEventListener("touchstart", function (e) {
      const t = e.changedTouches[0];
      touchStart = { x: t.clientX, y: t.clientY };
    }, { passive: true });
    board.addEventListener("touchend", function (e) {
      if (!touchStart) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - touchStart.x;
      const dy = t.clientY - touchStart.y;
      touchStart = null;
      if (Math.abs(dx) < 24 && Math.abs(dy) < 24) return;
      if (Math.abs(dx) > Math.abs(dy)) tryMove(dx > 0 ? 1 : -1, 0);
      else tryMove(0, dy > 0 ? 1 : -1);
    }, { passive: true });

    function onResize() {
      fitTokenLabels(board);
    }

    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    container.appendChild(status);
    container.appendChild(board);
    container.appendChild(pad);
    render();
    requestAnimationFrame(function () { fitTokenLabels(board); });
    board.focus();

    return {
      destroy: function () {
        window.removeEventListener("keydown", onKey);
        window.removeEventListener("resize", onResize);
      },
      state: state
    };
  }

  root.SummitMaze = { buildMaze, isSolvable, mount, bfs };
})(typeof window !== "undefined" ? window : globalThis);
