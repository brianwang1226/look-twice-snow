// Pointer and keyboard input. Taps hit buttons before pictures; arrow
// keys drive a crosshair; holding B blink-compares the two panels.
import { H, PANEL, W } from './config.js';
import { getButtons } from './render.js';

export function attachInput(canvas, g, ui, act) {
  const toStage = (event) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * W,
      y: ((event.clientY - rect.top) / rect.height) * H,
    };
  };
  const panelHit = (point) => {
    const origins = [PANEL.leftX, PANEL.rightX];
    for (let panel = 0; panel < 2; panel++) {
      const insideX = point.x >= origins[panel]
        && point.x <= origins[panel] + PANEL.w;
      const insideY = point.y >= PANEL.y && point.y <= PANEL.y + PANEL.h;
      if (insideX && insideY) {
        return { panel, x: point.x - origins[panel], y: point.y - PANEL.y };
      }
    }
    return null;
  };

  canvas.addEventListener('pointermove', (event) => {
    ui.mouse = toStage(event);
    const hit = panelHit(ui.mouse);
    ui.mousePanel = hit ? hit.panel : -1;
    canvas.style.cursor = hit && g.screen === 'play' ? 'crosshair' : 'pointer';
  });

  canvas.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    const point = toStage(event);
    ui.mouse = point;
    const button = getButtons(g, ui).find((b) =>
      point.x >= b.x && point.x <= b.x + b.w
      && point.y >= b.y && point.y <= b.y + b.h);
    if (button) {
      act(button.id);
      return;
    }
    const hit = panelHit(point);
    if (hit && g.screen === 'play') act('tap', hit);
  });

  const keyActions = {
    h: () => act('hint'),
    z: () => act('zoom'),
    r: () => act('restart'),
    m: () => act('mute'),
  };

  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) {
      event.preventDefault();
    }
    if (keyActions[key]) {
      keyActions[key]();
      return;
    }
    if (key === 'b') {
      if (!event.repeat) act('blinkHold', true);
      return;
    }
    if (key === 'p' || key === 'escape') {
      act(g.screen === 'play' || g.screen === 'paused' ? 'pause' : 'levels');
      return;
    }
    if (key === 'tab') {
      event.preventDefault();
      if (g.screen === 'play') {
        g.cursor.panel = 1 - g.cursor.panel;
        g.cursor.on = true;
      }
      return;
    }
    if (key.startsWith('arrow') && g.screen === 'play') {
      const step = event.shiftKey ? 42 : 16;
      g.cursor.on = true;
      if (key === 'arrowleft') g.cursor.x -= step;
      if (key === 'arrowright') g.cursor.x += step;
      if (key === 'arrowup') g.cursor.y -= step;
      if (key === 'arrowdown') g.cursor.y += step;
      g.cursor.x = Math.max(0, Math.min(PANEL.w - 1, g.cursor.x));
      g.cursor.y = Math.max(0, Math.min(PANEL.h - 1, g.cursor.y));
      return;
    }
    if ((key === 'enter' || key === ' ') && g.screen === 'play') {
      act('tap', { panel: g.cursor.panel, x: g.cursor.x, y: g.cursor.y });
      return;
    }
    if (/^[1-7]$/.test(key) && g.screen === 'title') {
      act(`level:${Number(key) - 1}`);
    }
  });

  window.addEventListener('keyup', (event) => {
    if (event.key.toLowerCase() === 'b') act('blinkHold', false);
  });
  window.addEventListener('blur', () => act('blinkHold', false));
}
