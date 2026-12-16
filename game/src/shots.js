// Deterministic screenshot staging (?shot=snow, ?shot=harbor, ...).
// Each scene is a genuine mid-hunt state reached through the real rules:
// some differences found and ringed, several still hiding, counter live.
import { LEVELS } from './scenes.js';
import { startLevel, tapPanel } from './world.js';

function stage(g, levelIndex, findKeys, opts = {}) {
  g.unlocked = LEVELS.length;
  startLevel(g, levelIndex);
  g.elapsed = opts.elapsed ?? 34;
  g.timeLeft = opts.timeLeft ?? 72;
  for (const key of findKeys) {
    const target = LEVELS[levelIndex].diffs.find((d) => d.key === key);
    g.elapsed += 2.2;
    tapPanel(g, 1, target.x, target.y);
  }
  g.elapsed += 0.35;
  g.messageAt = g.elapsed - 9;
  if (opts.hint) {
    g.hintKey = opts.hint;
    g.hintsLeft = 2;
  }
  if (opts.mistakes) g.mistakes = opts.mistakes;
  return g;
}

const SCENES = {
  snow: (g) => stage(g, 1,
    ['chimneySmoke', 'snowmanScarf', 'lampGlow', 'snowCat'],
    { timeLeft: 84, hint: 'pineOrnaments', mistakes: 1 }),
  harbor: (g) => stage(g, 2,
    ['sailPatch', 'gull', 'buoy', 'boatFlag'],
    { timeLeft: 78, hint: 'fishSign', mistakes: 1 }),
  reef: (g) => stage(g, 5,
    ['turtleSpot', 'jellyfish', 'starfish', 'clamPearl', 'bubbles', 'smallFish'],
    { timeLeft: 41, mistakes: 2 }),
  complete: (g) => {
    stage(g, 6, LEVELS[6].diffs.map((d) => d.key),
      { timeLeft: 38, mistakes: 1 });
    g.earnedStars = 3;
    return g;
  },
  cottage: (g) => stage(g, 0, ['smoke', 'cat', 'wreath'], { timeLeft: 96 }),
  camp: (g) => stage(g, 3, ['owl', 'mug', 'moonCrater'],
    { timeLeft: 84, hint: 'stringBulb' }),
  market: (g) => stage(g, 4,
    ['awning', 'clockHands', 'balloons', 'lantern'],
    { timeLeft: 69, mistakes: 1 }),
};

export function applyShot(g, name) {
  return SCENES[name] ? SCENES[name](g) : null;
}
export const SHOT_NAMES = ['snow', 'harbor', 'reef', 'complete'];
