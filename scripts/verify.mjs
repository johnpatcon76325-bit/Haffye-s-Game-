import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const context = { window: {}, console, Intl, Date };
context.window = context;
context.globalThis = context;
vm.createContext(context);

for (const file of ["js/data.js", "js/calendar.js", "js/maze.js", "js/levels.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
}

const data = context.SUMMIT_DATA;
const levels = context.SUMMIT_LEVELS;
const cal = context.SummitCalendar;
const mazeApi = context.SummitMaze;
const errors = [];

function assert(cond, msg) {
  if (!cond) errors.push(msg);
}

assert(data.projects.length === 146, "expected 146 projects");
assert(data.departments.length === 15, "expected 15 departments");
assert(data.projectTypes.length === 13, "expected 13 project types");
assert(data.clientTypes.length === 8, "expected 8 client types");
assert(levels.length >= 30, "expected at least 30 levels");
assert(new Set(levels.map((l) => l.id)).size === levels.length, "level ids must be unique");
assert(levels.some((l) => l.type === "maze"), "need maze levels");
assert(levels.some((l) => l.type === "mcq"), "need mcq levels");

const deptByName = Object.fromEntries(data.departments.map((d) => [d.name, d]));
const projectBySlug = Object.fromEntries(data.projects.map((p) => [p.slug, p]));
const multi = data.projects.filter((p) => p.depts.length >= 3).length;
assert(multi === 59, "cross-sell count should be 59, got " + multi);
assert(Math.round((multi / 146) * 100) === 40, "cross-sell percent should round to 40");

const land = data.projects.filter((p) => p.depts.includes("landdev"));
const landMulti = land.filter((p) => p.depts.length >= 3).length;
assert(Math.round((landMulti / land.length) * 100) === 83, "land development cross-sell should be 83%");

const banks = data.projects.filter((p) => p.ct === "bank_c");
assert(banks.length === 3 && banks.every((p) => p.depts.length >= 3), "bank projects should be 100% cross-sell");

const privateMarket = data.projects.filter((p) => ["dev", "ret_c", "ind_c"].includes(p.ct));
const privateMulti = privateMarket.filter((p) => p.depts.length >= 3).length;
assert(Math.round((privateMulti / privateMarket.length) * 100) === 61, "private market cross-sell should round to 61");

const publicCount = data.projects.filter((p) => ["muni", "dot"].includes(p.ct)).length;
assert(publicCount === 79, "public projects should be 79, got " + publicCount);

const sourceBlob = JSON.stringify(data);
for (const level of levels) {
  if (level.questions) {
    for (const question of level.questions) {
      assert(question.choices.includes(question.answer), level.id + " answer missing from choices: " + question.answer);
      assert(question.explain && question.explain.length > 20, level.id + " missing explanation");
    }
  }
  if (level.pairs) {
    for (const pair of level.pairs) {
      assert(pair.explain, level.id + " pair missing explanation");
    }
  }
  if (level.type === "multi") {
    for (const answer of level.answers) {
      assert(deptByName[answer], level.id + " unknown department " + answer);
    }
  }
  if (level.type === "maze") {
    const maze = mazeApi.buildMaze(level.maze);
    assert(mazeApi.isSolvable(maze), "maze level " + level.id + " is not solvable");
    const required = maze.tokens.filter((t) => t.correct);
    assert(required.length === (level.maze.required || []).length, "maze " + level.id + " dropped a required token");
    const decoys = new Set(maze.tokens.filter((t) => !t.correct).map((t) => t.x + "," + t.y));
    const seen = new Set([maze.start.join(",")]);
    const queue = [maze.start];
    while (queue.length) {
      const [x, y] = queue.shift();
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx;
        const ny = y + dy;
        const k = nx + "," + ny;
        if (ny < 0 || nx < 0 || ny >= maze.rows || nx >= maze.cols) continue;
        if (maze.grid[ny][nx] === 1 || seen.has(k) || decoys.has(k)) continue;
        seen.add(k);
        queue.push([nx, ny]);
      }
    }
    for (const token of required) {
      assert(seen.has(token.x + "," + token.y), "maze " + level.id + " forces a wrong token before " + token.label);
    }
    assert(seen.has(maze.exit.join(",")), "maze " + level.id + " forces a wrong token before the exit");
  }
}

// Spot-check named project answers against source tuples.
const secu = projectBySlug["state-employees-credit-union"];
assert(secu.depts.length === 8, "SECU should list 8 departments");
const honda = projectBySlug["honda-aerospace-engine-plant"];
assert(honda.depts.join() === "structural", "Honda project should be structural only");

// Calendar unlock checks in America/New_York date strings.
assert(cal.unlockedCount("2026-12-20", "2026-12-20", 32) === 1, "day 1 unlock");
assert(cal.unlockedCount("2026-12-20", "2026-12-21", 32) === 2, "day 2 unlock");
assert(cal.unlockedCount("2026-12-20", "2026-12-19", 32) === 0, "before start locked");
assert(cal.levelUnlockDate("2026-12-20", 3) === "2026-12-22", "level 3 date");
assert(cal.diffDays("2026-12-20", "2026-12-21") === 1, "day diff");

const today = cal.nyDateString(new Date());
assert(/^\d{4}-\d{2}-\d{2}$/.test(today), "NY date format");

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("verify ok:", levels.length, "levels,", data.projects.length, "projects, NY today", today);
