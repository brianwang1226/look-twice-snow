// Look Twice: Second Glance — deterministic screenshot scenes (?shot=snow
// and friends). Each stages a real mid-hunt moment: markers found, several
// still hiding, the counter counting down — the game as it looks in play.
import { LEVELS } from './scenes.js';
import { startLevel, tapPanel } from './world.js';

function stage(g, levelIndex, findKeys, opts = {}) {
  g.unlocked = LEVELS.length;
  startLevel(g, levelIndex);
  g.elapsed = opts.elapsed ?? 34;
  g.timeLeft = opts.timeLeft ?? 72;
  for (const key of findKeys) {
    const d = LEVELS[levelIndex].diffs.find((q) => q.key === key);
    g.elapsed += 2.2;                       // inside the combo window
    tapPanel(g, 1, d.x, d.y);
  }
  g.elapsed += 0.35;
  g.messageAt = g.elapsed - 9;              // toast already faded
  if (opts.hint) { g.hintKey = opts.hint; g.hintsLeft = 2; }
  if (opts.mistakes) g.mistakes = opts.mistakes;
  return g;
}

export function applyShot(g, name) {
  switch (name) {
    case 'snow':     // cover: snowy village, 4 found, 6 hiding, hint glowing
      return stage(g, 1, ['chimneySmoke', 'snowmanScarf', 'lampGlow', 'snowCat'],
        { timeLeft: 84, hint: 'pineOrnaments', mistakes: 1 });
    case 'harbor':   // dusk harbor, 4 found, 5 hiding
      return stage(g, 2, ['sailPatch', 'gull', 'buoy', 'boatFlag'],
        { timeLeft: 78, hint: 'fishSign', mistakes: 1 });
    case 'reef':     // underwater, 6 found, 4 hiding, clock pressing
      return stage(g, 5, ['turtleSpot', 'jellyfish', 'starfish', 'clamPearl', 'bubbles', 'smallFish'],
        { timeLeft: 41, mistakes: 2 });
    case 'complete': // festival finished: stars, score, next-picture card
      stage(g, 6, LEVELS[6].diffs.map((d) => d.key), { timeLeft: 38, mistakes: 1 });
      g.earnedStars = 3;
      return g;
    case 'cottage':
      return stage(g, 0, ['smoke', 'cat', 'wreath'], { timeLeft: 96 });
    case 'camp':
      return stage(g, 3, ['owl', 'mug', 'moonCrater'], { timeLeft: 84, hint: 'stringBulb' });
    case 'market':
      return stage(g, 4, ['awning', 'clockHands', 'balloons', 'lantern'], { timeLeft: 69, mistakes: 1 });
    default:
      return null;
  }
}
export const SHOT_NAMES = ['snow', 'harbor', 'reef', 'complete'];
