// Rules engine for Look Twice: Second Glance. Pure state transitions, no
// drawing: the renderer reads this state, input feeds it taps and ticks,
// and the headless test drives the exact same functions.
import { LEVELS } from './scenes.js';
import {
  COMBO_WINDOW, DIFFICULTY, FIND_BASE, HINTS_PER_LEVEL,
  WRONG_SCORE_PENALTY, WRONG_TIME_PENALTY,
} from './config.js';

export function createGame(difficulty = 'classic') {
  const g = {
    screen: 'title',
    difficulty,
    levelIndex: 0,
    unlocked: 1,
    stars: {},
    best: {},
    totalScore: 0,
    cursor: { panel: 1, x: 284, y: 250, on: false },
  };
  resetRound(g);
  g.timeLeft = 0;
  g.timeTotal = 0;
  return g;
}

// Per-round fields, all reset together so nothing leaks between pictures.
function resetRound(g) {
  g.found = new Set();
  g.hintsLeft = HINTS_PER_LEVEL;
  g.hintKey = null;
  g.hintAt = 0;
  g.earnedStars = 0;
  g.timeBonus = 0;
  g.elapsed = 0;
  g.mistakes = 0;
  g.score = 0;
  g.streak = 0;
  g.bestStreak = 0;
  g.lastFindAt = -99;
  g.message = '';
  g.messageAt = 0;
  g.lastWrong = null;
  g.lastFound = null;
}

export const level = (g) => LEVELS[g.levelIndex];
export const remaining = (g) => level(g).diffs.length - g.found.size;
export const isComplete = (g) => g.found.size === level(g).diffs.length;
export const totalStars = (g) =>
  LEVELS.reduce((sum, lv) => sum + (g.stars[lv.id] || 0), 0);
export const maxStars = () => LEVELS.length * 3;

export function startLevel(g, index) {
  g.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
  resetRound(g);
  const budget = level(g).time * DIFFICULTY[g.difficulty].timeScale;
  g.timeTotal = Math.round(budget);
  g.timeLeft = g.timeTotal;
  g.message = `Find ${level(g).diffs.length} differences`;
  g.screen = 'play';
  return g;
}

function say(g, text) {
  g.message = text;
  g.messageAt = g.elapsed;
}

// Nearest difference circle containing the tap, or null. Nearest-wins keeps
// neighbouring circles from stealing each other's taps.
function pickDifference(g, x, y) {
  let best = null;
  let bestDist = Infinity;
  for (const d of level(g).diffs) {
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist <= d.r + 6 && dist < bestDist) {
      best = d;
      bestDist = dist;
    }
  }
  return best;
}

// Returns 'found' | 'already' | 'wrong' | 'ignored'.
export function tapPanel(g, panel, x, y) {
  if (g.screen !== 'play') return 'ignored';
  const hit = pickDifference(g, x, y);
  if (!hit) {
    g.mistakes += 1;
    g.streak = 0;
    g.timeLeft = Math.max(0, g.timeLeft - WRONG_TIME_PENALTY);
    g.score = Math.max(0, g.score - WRONG_SCORE_PENALTY);
    g.lastWrong = { panel, x, y, at: g.elapsed };
    say(g, `Not there — minus ${WRONG_TIME_PENALTY} seconds`);
    if (g.timeLeft <= 0) timeUp(g);
    return 'wrong';
  }
  if (g.found.has(hit.key)) {
    say(g, 'Already found that one');
    return 'already';
  }
  g.found.add(hit.key);
  if (g.hintKey === hit.key) g.hintKey = null;
  const chained = g.elapsed - g.lastFindAt <= COMBO_WINDOW;
  g.streak = chained ? g.streak + 1 : 1;
  g.bestStreak = Math.max(g.bestStreak, g.streak);
  g.lastFindAt = g.elapsed;
  const gained = FIND_BASE
    + (g.streak - 1) * 50
    + Math.round(100 * (g.timeLeft / g.timeTotal));
  g.score += gained;
  g.lastFound = { key: hit.key, x: hit.x, y: hit.y, at: g.elapsed, gained };
  say(g, hit.label);
  if (isComplete(g)) completeLevel(g);
  return 'found';
}

// A hint rings the unfound difference nearest the picture's centre, which
// teaches the eye where to look before the corners get hard.
export function useHint(g) {
  if (g.screen !== 'play' || g.hintsLeft <= 0) return null;
  const open = level(g).diffs.filter((d) => !g.found.has(d.key));
  if (open.length === 0) return null;
  open.sort((a, b) =>
    Math.hypot(a.x - 284, a.y - 250) - Math.hypot(b.x - 284, b.y - 250));
  const pick = open[0];
  g.hintsLeft -= 1;
  g.hintKey = pick.key;
  g.hintAt = g.elapsed;
  g.score = Math.max(0, g.score - DIFFICULTY[g.difficulty].hintCost);
  say(g, 'Hint: look inside the glowing ring');
  return pick;
}

export function tick(g, dt) {
  if (g.screen !== 'play') return g;
  g.elapsed += dt;
  g.timeLeft = Math.max(0, g.timeLeft - dt);
  if (g.timeLeft <= 0 && !isComplete(g)) timeUp(g);
  return g;
}

export function starsFor(g) {
  if (!isComplete(g)) return 0;
  const spare = g.timeLeft / g.timeTotal;
  if (spare >= 0.35 && g.mistakes <= 2) return 3;
  if (spare >= 0.15 && g.mistakes <= 5) return 2;
  return 1;
}

function completeLevel(g) {
  const lv = level(g);
  g.timeBonus = Math.round(g.timeLeft) * 10;
  g.score += g.timeBonus;
  g.earnedStars = starsFor(g);
  g.stars[lv.id] = Math.max(g.stars[lv.id] || 0, g.earnedStars);
  g.best[lv.id] = Math.max(g.best[lv.id] || 0, g.score);
  g.totalScore = LEVELS.reduce((sum, l) => sum + (g.best[l.id] || 0), 0);
  g.unlocked = Math.max(g.unlocked, Math.min(LEVELS.length, g.levelIndex + 2));
  g.screen = g.levelIndex === LEVELS.length - 1 ? 'finale' : 'complete';
  g.message = 'Every difference found!';
}

function timeUp(g) {
  g.screen = 'timeup';
  g.message = 'Time up — the pictures keep their secrets… this time.';
}
