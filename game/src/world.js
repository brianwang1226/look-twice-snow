// Look Twice: Second Glance — the rules, with no drawing in sight. Pure
// state + moves so the whole hunt can be tested headlessly: tap a panel,
// find a difference, spend a hint, beat the clock, earn stars, unlock next.
import { LEVELS } from './scenes.js';
import {
  COMBO_WINDOW, DIFFICULTY, FIND_BASE, HINTS_PER_LEVEL,
  WRONG_SCORE_PENALTY, WRONG_TIME_PENALTY,
} from './config.js';

export function createGame(difficulty = 'classic') {
  return {
    screen: 'title',           // title | play | paused | complete | timeup | finale
    difficulty,
    levelIndex: 0,
    unlocked: 1,
    stars: {},                 // levelId -> 0..3
    best: {},                  // levelId -> best score
    totalScore: 0,
    // per-level state, reset by startLevel
    found: new Set(), hintsLeft: HINTS_PER_LEVEL, hintKey: null, hintAt: 0,
    timeLeft: 0, timeTotal: 0, elapsed: 0, mistakes: 0,
    score: 0, streak: 0, bestStreak: 0, lastFindAt: -99,
    message: '', messageAt: 0, lastWrong: null, lastFound: null,
    cursor: { panel: 1, x: 284, y: 250, on: false },
  };
}

export const level = (g) => LEVELS[g.levelIndex];
export const remaining = (g) => level(g).diffs.length - g.found.size;
export const isComplete = (g) => remaining(g) === 0;

export function startLevel(g, index) {
  g.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
  const lv = level(g), scale = DIFFICULTY[g.difficulty].timeScale;
  g.found = new Set();
  g.hintsLeft = HINTS_PER_LEVEL;
  g.hintKey = null; g.hintAt = 0;
  g.earnedStars = 0; g.timeBonus = 0;
  g.timeTotal = Math.round(lv.time * scale);
  g.timeLeft = g.timeTotal;
  g.elapsed = 0; g.mistakes = 0; g.score = 0;
  g.streak = 0; g.bestStreak = 0; g.lastFindAt = -99;
  g.lastWrong = null; g.lastFound = null;
  g.message = `Find ${lv.diffs.length} differences`;
  g.messageAt = 0;
  g.screen = 'play';
  return g;
}

// A tap in panel coordinates. Returns 'found' | 'already' | 'wrong' | 'ignored'.
export function tapPanel(g, panel, x, y) {
  if (g.screen !== 'play') return 'ignored';
  // nearest circle wins, so close neighbours never steal each other's tap
  const hit = level(g).diffs
    .map((d) => ({ d, dist: Math.hypot(d.x - x, d.y - y) }))
    .filter((q) => q.dist <= q.d.r + 6)
    .sort((a, b) => a.dist - b.dist)[0]?.d;
  if (!hit) {
    g.mistakes += 1;
    g.streak = 0;
    g.timeLeft = Math.max(0, g.timeLeft - WRONG_TIME_PENALTY);
    g.score = Math.max(0, g.score - WRONG_SCORE_PENALTY);
    g.lastWrong = { panel, x, y, at: g.elapsed };
    g.message = `Not there — minus ${WRONG_TIME_PENALTY} seconds`;
    g.messageAt = g.elapsed;
    if (g.timeLeft <= 0) finishTimeUp(g);
    return 'wrong';
  }
  if (g.found.has(hit.key)) {
    g.message = 'Already found that one';
    g.messageAt = g.elapsed;
    return 'already';
  }
  g.found.add(hit.key);
  if (g.hintKey === hit.key) g.hintKey = null;
  g.streak = (g.elapsed - g.lastFindAt <= COMBO_WINDOW) ? g.streak + 1 : 1;
  g.bestStreak = Math.max(g.bestStreak, g.streak);
  g.lastFindAt = g.elapsed;
  const comboBonus = (g.streak - 1) * 50;
  const speedBonus = Math.round(100 * (g.timeLeft / g.timeTotal));
  const gained = FIND_BASE + comboBonus + speedBonus;
  g.score += gained;
  g.lastFound = { key: hit.key, x: hit.x, y: hit.y, at: g.elapsed, gained };
  g.message = hit.label;
  g.messageAt = g.elapsed;
  if (isComplete(g)) finishLevel(g);
  return 'found';
}

// Spend a hint: it rings one unfound difference (the one nearest the middle
// of the picture first, so early hints teach the eye where to look).
export function useHint(g) {
  if (g.screen !== 'play' || g.hintsLeft <= 0) return null;
  const open = level(g).diffs.filter((d) => !g.found.has(d.key));
  if (!open.length) return null;
  open.sort((a, b) =>
    Math.hypot(a.x - 284, a.y - 250) - Math.hypot(b.x - 284, b.y - 250));
  const pick = open[0];
  g.hintsLeft -= 1;
  g.hintKey = pick.key;
  g.hintAt = g.elapsed;
  g.score = Math.max(0, g.score - DIFFICULTY[g.difficulty].hintCost);
  g.message = 'Hint: look inside the glowing ring';
  g.messageAt = g.elapsed;
  return pick;
}

export function tick(g, dt) {
  if (g.screen !== 'play') return g;
  g.elapsed += dt;
  g.timeLeft = Math.max(0, g.timeLeft - dt);
  if (g.timeLeft <= 0 && !isComplete(g)) finishTimeUp(g);
  return g;
}

export function starsFor(g) {
  if (!isComplete(g)) return 0;
  const frac = g.timeLeft / g.timeTotal;
  if (frac >= 0.35 && g.mistakes <= 2) return 3;
  if (frac >= 0.15 && g.mistakes <= 5) return 2;
  return 1;
}

function finishLevel(g) {
  const lv = level(g);
  const timeBonus = Math.round(g.timeLeft) * 10;
  g.score += timeBonus;
  g.timeBonus = timeBonus;
  g.earnedStars = starsFor(g);
  g.stars[lv.id] = Math.max(g.stars[lv.id] || 0, g.earnedStars);
  g.best[lv.id] = Math.max(g.best[lv.id] || 0, g.score);
  g.totalScore = LEVELS.reduce((n, l) => n + (g.best[l.id] || 0), 0);
  g.unlocked = Math.max(g.unlocked, Math.min(LEVELS.length, g.levelIndex + 2));
  g.screen = (g.levelIndex === LEVELS.length - 1) ? 'finale' : 'complete';
  g.message = 'Every difference found!';
}

function finishTimeUp(g) {
  g.screen = 'timeup';
  g.message = 'Time up — the pictures keep their secrets… this time.';
}

export function totalStars(g) {
  return LEVELS.reduce((n, l) => n + (g.stars[l.id] || 0), 0);
}
export const maxStars = () => LEVELS.length * 3;
