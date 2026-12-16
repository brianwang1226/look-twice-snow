// Look Twice: Second Glance — boot, game loop, actions and saved progress.
// A spot-the-difference hunt across seven hand-drawn picture pairs, with
// blink-compare: hold B and both panels flicker between original and twin.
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
const status = document.getElementById('status');
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const g = createGame('classic');
const ui = {
  mouse: { x: -99, y: -99 }, mousePanel: -1, zoom: false, reveal: false,
  muted: false, blink: false, blinkHold: false,
};

// --- saved progress (best effort; the game plays fine without it) ---
const SAVE_KEY = 'look-twice-second-glance-save-v1';
function save() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      unlocked: g.unlocked, stars: g.stars, best: g.best,
      totalScore: g.totalScore, difficulty: g.difficulty, muted: ui.muted,
    }));
  } catch { /* private mode etc. — play on */ }
}
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    if (!s) return;
    g.unlocked = Math.max(1, Math.min(LEVELS.length, s.unlocked || 1));
    g.stars = s.stars || {}; g.best = s.best || {};
    g.totalScore = s.totalScore || 0;
    if (s.difficulty) g.difficulty = s.difficulty;
    ui.muted = !!s.muted; setMuted(ui.muted);
  } catch { /* corrupted save — start fresh */ }
}
load();

// --- offscreen panels, repainted each frame so scenes can breathe ---
const panels = [0, 1].map(() => {
  const cv = document.createElement('canvas');
  cv.width = PANEL.w; cv.height = PANEL.h;
  return cv;
});
function paintPanels(t) {
  const lv = g.screen === 'title' ? LEVELS[1] : level(g);   // snow demo on title
  paintScene(panels[0].getContext('2d'), lv, 'left', t);
  paintScene(panels[1].getContext('2d'), lv, 'right', t);
}

function announce() {
  if (!status) return;
  status.textContent = g.screen === 'play'
    ? `${level(g).name}: ${level(g).diffs.length - g.found.size} differences still hiding. ${g.message}`
    : `Look Twice Second Glance — ${g.screen}`;
}

// --- actions from buttons, taps and keys ---
function act(id, arg) {
  if (id === 'tap') {
    const before = g.screen;
    const result = tapPanel(g, arg.panel, arg.x, arg.y);
    if (result === 'found') sfx.find(g.streak);
    else if (result === 'wrong') sfx.wrong();
    else if (result === 'already') sfx.already();
    if (before === 'play' && g.screen !== 'play') {
      if (g.screen === 'timeup') sfx.timeup(); else sfx.complete();
      save();
    }
    announce();
    return;
  }
  if (id === 'blinkHold') {          // holding B (or losing focus) — no sound spam
    ui.blinkHold = !!arg && g.screen === 'play';
    return;
  }
  if (id.startsWith('level:')) {
    const i = Number(id.slice(6));
    if (i < g.unlocked) { g.levelIndex = i; sfx.click(); startLevel(g, i); ui.reveal = false; ui.blink = false; }
    else sfx.wrong();
    announce();
    return;
  }
  if (id.startsWith('diff:')) {
    g.difficulty = id.slice(5); sfx.click(); save();
    return;
  }
  switch (id) {
    case 'play': sfx.click(); startLevel(g, Math.min(g.levelIndex, g.unlocked - 1)); ui.reveal = false; ui.blink = false; break;
    case 'hint': if (useHint(g)) sfx.hint(); else sfx.already(); break;
    case 'zoom': ui.zoom = !ui.zoom; sfx.click(); break;
    case 'blink': ui.blink = !ui.blink; sfx.blink(); break;
    case 'pause':
      if (g.screen === 'play') g.screen = 'paused';
      else if (g.screen === 'paused') g.screen = 'play';
      sfx.click(); break;
    case 'resume': g.screen = 'play'; sfx.click(); break;
    case 'restart': case 'replay':
      sfx.click(); startLevel(g, g.levelIndex); ui.reveal = false; ui.blink = false; break;
    case 'next':
      sfx.click(); startLevel(g, Math.min(LEVELS.length - 1, g.levelIndex + 1));
      ui.reveal = false; ui.blink = false; break;
    case 'levels': case 'levels2': g.screen = 'title'; ui.reveal = false; ui.blink = false; sfx.click(); save(); break;
    case 'reveal': ui.reveal = !ui.reveal; sfx.hint(); break;
    case 'mute':
      ui.muted = !ui.muted; setMuted(ui.muted);
      if (!ui.muted) sfx.click();
      save(); break;
    default: break;
  }
  announce();
}
attachInput(canvas, g, ui, act);

// --- canvas sizing: fixed 1280x800 stage, scaled to fit any screen ---
canvas.width = W; canvas.height = H;
function resize() {
  const scale = Math.min(innerWidth / W, innerHeight / H);
  canvas.style.width = `${Math.floor(W * scale)}px`;
  canvas.style.height = `${Math.floor(H * scale)}px`;
}
addEventListener('resize', resize);
resize();

// --- screenshot staging: frozen clock, exact scene ---
if (shot && applyShot(g, shot)) {
  const t = 2.4;
  paintPanels(t);
  drawGame(ctx, g, ui, panels, t);
  document.title = `Look Twice Second Glance — ${shot}`;
} else {
  let last = performance.now(), lastTickSecond = -1;
  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const before = g.screen;
    tick(g, dt);
    if (before === 'play' && g.screen === 'timeup') { sfx.timeup(); save(); }
    if (g.screen === 'play' && g.timeLeft <= 10.5) {
      const s = Math.ceil(g.timeLeft);
      if (s !== lastTickSecond) { lastTickSecond = s; sfx.tick(); }
    }
    const t = now / 1000;
    paintPanels(t);
    drawGame(ctx, g, ui, panels, t);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
announce();

// exposed for the headless playtest (harmless in play)
window.__lookTwice = { g, ui, act, isMuted };
