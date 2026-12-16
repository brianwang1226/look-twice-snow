// Boot and wiring for Look Twice: Second Glance — seven picture pairs,
// blink-compare on B, saved stars and best scores between visits.
import { H, PANEL, W } from './config.js';
import { LEVELS } from './scenes.js';
import { createGame, level, startLevel, tapPanel, tick, useHint } from './world.js';
import { paintScene } from './painters.js';
import { drawGame } from './render.js';
import { attachInput } from './input.js';
import { applyShot } from './shots.js';
import { isMuted, setMuted, sfx } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusLine = document.getElementById('status');
const shotName = new URLSearchParams(location.search).get('shot');

const g = createGame('classic');
const ui = {
  mouse: { x: -99, y: -99 },
  mousePanel: -1,
  zoom: false,
  reveal: false,
  muted: false,
  blink: false,
  blinkHold: false,
};

const SAVE_KEY = 'look-twice-second-glance-save-v1';
function persist() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      unlocked: g.unlocked,
      stars: g.stars,
      best: g.best,
      totalScore: g.totalScore,
      difficulty: g.difficulty,
      muted: ui.muted,
    }));
  } catch { /* storage unavailable: play on without saving */ }
}
function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    if (!saved) return;
    g.unlocked = Math.max(1, Math.min(LEVELS.length, saved.unlocked || 1));
    g.stars = saved.stars || {};
    g.best = saved.best || {};
    g.totalScore = saved.totalScore || 0;
    if (saved.difficulty) g.difficulty = saved.difficulty;
    ui.muted = Boolean(saved.muted);
    setMuted(ui.muted);
  } catch { /* corrupted save: start fresh */ }
}
restore();

// Two offscreen panels, repainted every frame so scenes can breathe.
const panels = [0, 1].map(() => {
  const cv = document.createElement('canvas');
  cv.width = PANEL.w;
  cv.height = PANEL.h;
  return cv;
});
function paintPanels(t) {
  const shown = g.screen === 'title' ? LEVELS[1] : level(g);
  paintScene(panels[0].getContext('2d'), shown, 'left', t);
  paintScene(panels[1].getContext('2d'), shown, 'right', t);
}

function announce() {
  if (!statusLine) return;
  statusLine.textContent = g.screen === 'play'
    ? `${level(g).name}: ${level(g).diffs.length - g.found.size} differences still hiding. ${g.message}`
    : `Look Twice Second Glance — ${g.screen}`;
}

function beginRound(index) {
  startLevel(g, index);
  ui.reveal = false;
  ui.blink = false;
  ui.blinkHold = false;
}

// Every button, tap and key funnels through here.
function act(id, arg) {
  if (id === 'tap') {
    const wasPlaying = g.screen === 'play';
    const outcome = tapPanel(g, arg.panel, arg.x, arg.y);
    if (outcome === 'found') sfx.find(g.streak);
    else if (outcome === 'wrong') sfx.wrong();
    else if (outcome === 'already') sfx.already();
    if (wasPlaying && g.screen !== 'play') {
      if (g.screen === 'timeup') sfx.timeup();
      else sfx.complete();
      persist();
    }
    announce();
    return;
  }
  if (id === 'blinkHold') {
    ui.blinkHold = Boolean(arg) && g.screen === 'play';
    return;
  }
  if (id.startsWith('level:')) {
    const index = Number(id.slice('level:'.length));
    if (index < g.unlocked) {
      g.levelIndex = index;
      sfx.click();
      beginRound(index);
    } else {
      sfx.wrong();
    }
    announce();
    return;
  }
  if (id.startsWith('diff:')) {
    g.difficulty = id.slice('diff:'.length);
    sfx.click();
    persist();
    return;
  }
  const actions = {
    play: () => { sfx.click(); beginRound(Math.min(g.levelIndex, g.unlocked - 1)); },
    hint: () => { if (useHint(g)) sfx.hint(); else sfx.already(); },
    zoom: () => { ui.zoom = !ui.zoom; sfx.click(); },
    blink: () => { ui.blink = !ui.blink; sfx.blink(); },
    pause: () => {
      if (g.screen === 'play') g.screen = 'paused';
      else if (g.screen === 'paused') g.screen = 'play';
      sfx.click();
    },
    resume: () => { g.screen = 'play'; sfx.click(); },
    restart: () => { sfx.click(); beginRound(g.levelIndex); },
    replay: () => { sfx.click(); beginRound(g.levelIndex); },
    next: () => {
      sfx.click();
      beginRound(Math.min(LEVELS.length - 1, g.levelIndex + 1));
    },
    levels: () => {
      g.screen = 'title';
      ui.reveal = false;
      ui.blink = false;
      sfx.click();
      persist();
    },
    levels2: () => {
      g.screen = 'title';
      ui.reveal = false;
      ui.blink = false;
      sfx.click();
      persist();
    },
    reveal: () => { ui.reveal = !ui.reveal; sfx.hint(); },
    mute: () => {
      ui.muted = !ui.muted;
      setMuted(ui.muted);
      if (!ui.muted) sfx.click();
      persist();
    },
  };
  if (actions[id]) actions[id]();
  announce();
}
attachInput(canvas, g, ui, act);

canvas.width = W;
canvas.height = H;
function fitStage() {
  const scale = Math.min(innerWidth / W, innerHeight / H);
  canvas.style.width = `${Math.floor(W * scale)}px`;
  canvas.style.height = `${Math.floor(H * scale)}px`;
}
addEventListener('resize', fitStage);
fitStage();

if (shotName && applyShot(g, shotName)) {
  const frozen = 2.4;
  paintPanels(frozen);
  drawGame(ctx, g, ui, panels, frozen);
  document.title = `Look Twice Second Glance — ${shotName}`;
} else {
  let previous = performance.now();
  let lastTickSecond = -1;
  const frame = (now) => {
    const dt = Math.min(0.05, (now - previous) / 1000);
    previous = now;
    const wasPlaying = g.screen === 'play';
    tick(g, dt);
    if (wasPlaying && g.screen === 'timeup') {
      sfx.timeup();
      persist();
    }
    if (g.screen === 'play' && g.timeLeft <= 10.5) {
      const second = Math.ceil(g.timeLeft);
      if (second !== lastTickSecond) {
        lastTickSecond = second;
        sfx.tick();
      }
    }
    const t = now / 1000;
    paintPanels(t);
    drawGame(ctx, g, ui, panels, t);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
announce();

window.__lookTwice = { g, ui, act, isMuted };
