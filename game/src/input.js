// Look Twice: Second Glance — mouse, touch and keyboard. Pointer taps land
// on buttons first, then on a picture; arrows move a crosshair for keyboard
// hunters; holding B blink-compares the twins (both panels flicker between
// original and twin, so changed details seem to jump).
import { H, PANEL, W } from './config.js';
import { getButtons } from './render.js';

export function attachInput(canvas, g, ui, act) {
  const toGame = (e) => {
    const r = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * W,
      y: ((e.clientY - r.top) / r.height) * H,
    };
  };
  const panelAt = (p) => {
    for (let i = 0; i < 2; i++) {
      const x = i === 0 ? PANEL.leftX : PANEL.rightX;
      if (p.x >= x && p.x <= x + PANEL.w && p.y >= PANEL.y && p.y <= PANEL.y + PANEL.h)
        return { panel: i, x: p.x - x, y: p.y - PANEL.y };
    }
    return null;
  };
  canvas.addEventListener('pointermove', (e) => {
    ui.mouse = toGame(e);
    const hit = panelAt(ui.mouse);
    ui.mousePanel = hit ? hit.panel : -1;
    canvas.style.cursor = hit && g.screen === 'play' ? 'crosshair' : 'pointer';
  });
  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    const p = toGame(e);
    ui.mouse = p;
    const btn = getButtons(g, ui).find((b) =>
      p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h);
    if (btn) { act(btn.id); return; }
    const hit = panelAt(p);
    if (hit && g.screen === 'play') act('tap', hit);
  });
  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    const step = e.shiftKey ? 42 : 16;
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
    if (k === 'h') act('hint');
    else if (k === 'z') act('zoom');
    else if (k === 'b') { if (!e.repeat) act('blinkHold', true); }
    else if (k === 'p' || k === 'escape') act(g.screen === 'play' || g.screen === 'paused' ? 'pause' : 'levels');
    else if (k === 'r') act('restart');
    else if (k === 'm') act('mute');
    else if (k === 'tab') {
      e.preventDefault();
      if (g.screen === 'play') { g.cursor.panel = 1 - g.cursor.panel; g.cursor.on = true; }
    }
    else if (k.startsWith('arrow') && g.screen === 'play') {
      g.cursor.on = true;
      if (k === 'arrowleft') g.cursor.x -= step;
      if (k === 'arrowright') g.cursor.x += step;
      if (k === 'arrowup') g.cursor.y -= step;
      if (k === 'arrowdown') g.cursor.y += step;
      g.cursor.x = Math.max(0, Math.min(PANEL.w - 1, g.cursor.x));
      g.cursor.y = Math.max(0, Math.min(PANEL.h - 1, g.cursor.y));
    } else if ((k === 'enter' || k === ' ') && g.screen === 'play') {
      act('tap', { panel: g.cursor.panel, x: g.cursor.x, y: g.cursor.y });
    } else if (/^[1-7]$/.test(k) && g.screen === 'title') {
      act(`level:${Number(k) - 1}`);
    }
  });
  window.addEventListener('keyup', (e) => {
    if (e.key.toLowerCase() === 'b') act('blinkHold', false);
  });
  window.addEventListener('blur', () => act('blinkHold', false));
}
