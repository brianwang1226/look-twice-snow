// Screen drawing for Look Twice: Second Glance — HUD, picture frames,
// found markers, menus, overlays, magnifying lens and blink-compare.
// The painters own the pictures; everything around them lives here.
import { BLINK_PERIOD, BOTTOM_Y, DIFFICULTY, FONT, H, PALETTE as P, PANEL, W } from './config.js';
import { LEVELS } from './scenes.js';
import { level, maxStars, remaining, totalStars } from './world.js';
import { circ, line, rr, star } from './painters.js';

function write(c, s, x, y, size, col = P.ink, align = 'left', weight = 700) {
  c.fillStyle = col;
  c.font = `${weight} ${size}px ${FONT}`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(s, x, y);
}
const frameX = (i) => (i === 0 ? PANEL.leftX : PANEL.rightX);
export const fmtTime = (s) =>
  `${Math.floor(s / 60)}:${String(Math.ceil(s % 60)).padStart(2, '0')}`;

// Blink-compare: while on (button latch or B held), both frames show the
// same variant and swap together, so only changed details seem to jump.
export const blinkOn = (ui) => Boolean(ui.blink || ui.blinkHold);
export const blinkPhase = (t) => Math.floor(t / BLINK_PERIOD) % 2;

const btn = (id, x, y, w, h, label) => ({ id, x, y, w, h, label });

// One button list per screen; input hit-tests exactly what is drawn.
export function getButtons(g, ui) {
  const list = [];
  if (g.screen === 'title') {
    list.push(btn('play', 490, 636, 300, 64, '▶  Start hunting'));
    Object.keys(DIFFICULTY).forEach((key, i) => list.push(
      btn(`diff:${key}`, 872 + i * 128, 646, 120, 44, DIFFICULTY[key].label)));
    LEVELS.forEach((lv, i) => list.push(
      btn(`level:${i}`, 32 + i * 176, 478, 164, 132, lv.name)));
    list.push(btn('mute', 1168, 28, 84, 44, ui.muted ? '🔇 Off' : '🔊 On'));
  } else if (g.screen === 'play' || g.screen === 'paused') {
    const y = BOTTOM_Y + 18;
    list.push(btn('hint', 48, y, 172, 58, `💡 Hint (${g.hintsLeft})`));
    list.push(btn('zoom', 232, y, 172, 58, ui.zoom ? '🔍 Lens: ON' : '🔍 Lens: off'));
    list.push(btn('blink', 416, y, 196, 58, blinkOn(ui) ? '👁 Blink: ON' : '👁 Blink: off'));
    list.push(btn('pause', 796, y, 140, 58, g.screen === 'paused' ? '▶ Resume' : '⏸ Pause'));
    list.push(btn('restart', 950, y, 140, 58, '↻ Restart'));
    list.push(btn('levels', 1104, y, 128, 58, '☰ Levels'));
    if (g.screen === 'paused') {
      list.push(btn('resume', 520, 420, 240, 60, '▶ Resume'));
      list.push(btn('levels2', 520, 496, 240, 60, '☰ All levels'));
    }
  } else if (g.screen === 'complete' || g.screen === 'finale') {
    const finale = g.screen === 'finale';
    if (!finale) list.push(btn('next', 420, 560, 200, 60, 'Next picture ▶'));
    list.push(btn('replay', finale ? 440 : 640, 560, 180, 60, '↻ Replay'));
    list.push(btn('levels', finale ? 640 : 840, 560, 180, 60, '☰ Levels'));
  } else if (g.screen === 'timeup') {
    list.push(btn('reveal', 340, 560, 200, 60, ui.reveal ? '🙈 Hide them' : '👀 Show me'));
    list.push(btn('replay', 560, 560, 180, 60, '↻ Try again'));
    list.push(btn('levels', 760, 560, 180, 60, '☰ Levels'));
  }
  return list;
}

function drawButton(c, b, ui, primary) {
  const hovered = ui.mouse.x >= b.x && ui.mouse.x <= b.x + b.w
    && ui.mouse.y >= b.y && ui.mouse.y <= b.y + b.h;
  c.save();
  c.shadowColor = 'rgba(20,30,60,.28)';
  c.shadowBlur = hovered ? 14 : 8;
  c.shadowOffsetY = 4;
  rr(c, b.x, b.y, b.w, b.h, 16);
  c.fillStyle = primary ? P.coral : (hovered ? '#ffffff' : '#fdf6e3');
  c.fill();
  c.shadowBlur = 0;
  c.strokeStyle = primary ? '#d94f42' : '#e3d5b8';
  c.lineWidth = 2.5;
  c.stroke();
  write(c, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1,
    b.h > 56 ? 23 : 19, primary ? '#ffffff' : P.ink, 'center', 800);
  c.restore();
}

function backdrop(c, t) {
  const grad = c.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#20315e');
  grad.addColorStop(0.55, '#2c4a7c');
  grad.addColorStop(1, '#1d6f77');
  c.fillStyle = grad;
  c.fillRect(0, 0, W, H);
  const confetti = ['#ffd23f', '#ff8fa3', '#7bf1d3', '#c77dff', '#8fd8f2'];
  c.globalAlpha = 0.16;
  for (let i = 0; i < 46; i++) {
    const x = (i * 173) % W;
    const y = (i * 97 + Math.sin(t * 0.6 + i) * 6 + H) % H;
    if (i % 3 === 0) star(c, x, y, 7, confetti[i % 5]);
    else circ(c, x, y, 4, confetti[i % 5]);
  }
  c.globalAlpha = 1;
}

function ringAround(c, x, y, r, col, width, dash) {
  c.strokeStyle = col;
  c.lineWidth = width;
  c.setLineDash(dash || []);
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.stroke();
  c.setLineDash([]);
}

function drawFrames(c, g, ui, panels, t) {
  const lv = level(g);
  const blinking = blinkOn(ui) && g.screen === 'play';
  const phase = blinkPhase(t);
  for (let side = 0; side < 2; side++) {
    let x = frameX(side);
    const shaken = g.lastWrong && g.lastWrong.panel === side
      && g.elapsed - g.lastWrong.at < 0.4;
    if (shaken) x += Math.sin((g.elapsed - g.lastWrong.at) * 60) * 5;
    c.save();
    c.shadowColor = 'rgba(0,0,0,.4)';
    c.shadowBlur = 22;
    c.shadowOffsetY = 8;
    rr(c, x - 6, PANEL.y - 6, PANEL.w + 12, PANEL.h + 12, 20);
    c.fillStyle = blinking ? '#ffe9a8' : '#fff7e8';
    c.fill();
    c.restore();

    c.save();
    rr(c, x, PANEL.y, PANEL.w, PANEL.h, 14);
    c.clip();
    c.drawImage(panels[blinking ? phase : side], x, PANEL.y);

    for (const d of lv.diffs) {
      if (!g.found.has(d.key)) continue;
      const fresh = g.lastFound && g.lastFound.key === d.key
        && g.elapsed - g.lastFound.at < 0.9;
      const r = d.r * 0.92
        + (fresh ? Math.sin((g.elapsed - g.lastFound.at) * 10) * 4 : 0);
      ringAround(c, x + d.x, PANEL.y + d.y, r, P.gold, 6);
      ringAround(c, x + d.x, PANEL.y + d.y, r + 5, 'rgba(255,255,255,.9)', 2);
      circ(c, x + d.x + r * 0.72, PANEL.y + d.y - r * 0.72, 14, P.good);
      write(c, '✓', x + d.x + r * 0.72, PANEL.y + d.y - r * 0.72 + 1,
        17, '#fff', 'center', 900);
    }

    const dashedRing = (d, col) => ringAround(c, x + d.x, PANEL.y + d.y,
      (d.r + 22) * (1 + Math.sin(t * 5) * 0.1), col, 5, [12, 9]);
    if (g.hintKey) {
      const hinted = lv.diffs.find((d) => d.key === g.hintKey);
      if (hinted && !g.found.has(hinted.key)) dashedRing(hinted, '#ff5d8f');
    }
    if (ui.reveal && g.screen === 'timeup') {
      lv.diffs.filter((d) => !g.found.has(d.key))
        .forEach((d) => dashedRing(d, P.coral));
    }

    if (g.lastWrong && g.lastWrong.panel === side
      && g.elapsed - g.lastWrong.at < 0.8) {
      const wx = x + g.lastWrong.x;
      const wy = PANEL.y + g.lastWrong.y;
      c.globalAlpha = 1 - (g.elapsed - g.lastWrong.at) / 0.8;
      line(c, wx - 16, wy - 16, wx + 16, wy + 16, P.bad, 8);
      line(c, wx + 16, wy - 16, wx - 16, wy + 16, P.bad, 8);
      c.globalAlpha = 1;
    }

    if (g.cursor.on && g.cursor.panel === side && g.screen === 'play') {
      const cx = x + g.cursor.x;
      const cy = PANEL.y + g.cursor.y;
      ringAround(c, cx, cy, 24, '#ffffff', 3.4);
      ringAround(c, cx, cy, 24, P.coral, 3.4, [6, 7]);
      line(c, cx - 34, cy, cx - 14, cy, '#fff', 3.4);
      line(c, cx + 14, cy, cx + 34, cy, '#fff', 3.4);
      line(c, cx, cy - 34, cx, cy - 14, '#fff', 3.4);
      line(c, cx, cy + 14, cx, cy + 34, '#fff', 3.4);
    }
    c.restore();

    const ribbon = blinking
      ? (phase === 0 ? '👁 BLINK · ORIGINAL' : '👁 BLINK · THE TWIN')
      : (side === 0 ? '🖼 ORIGINAL' : '🪞 THE TWIN');
    const ribbonW = blinking ? 216 : (side === 0 ? 132 : 158);
    rr(c, x + 16, PANEL.y + 14, ribbonW, 38, 19);
    c.fillStyle = blinking ? 'rgba(122,74,0,.92)'
      : (side === 0 ? 'rgba(32,49,94,.88)' : 'rgba(217,79,66,.92)');
    c.fill();
    write(c, ribbon, x + 16 + ribbonW / 2, PANEL.y + 34, 17, '#ffffff', 'center', 800);
  }

  if (ui.zoom && g.screen === 'play' && ui.mousePanel >= 0) {
    const side = ui.mousePanel;
    const mx = ui.mouse.x;
    const my = ui.mouse.y;
    const R = 104;
    const Z = 2.1;
    c.save();
    c.shadowColor = 'rgba(0,0,0,.45)';
    c.shadowBlur = 18;
    circ(c, mx, my, R, '#ffffff');
    c.restore();
    c.save();
    c.beginPath();
    c.arc(mx, my, R - 5, 0, Math.PI * 2);
    c.clip();
    c.drawImage(panels[blinking ? phase : side],
      mx - frameX(side) - (R - 5) / Z, my - PANEL.y - (R - 5) / Z,
      ((R - 5) * 2) / Z, ((R - 5) * 2) / Z,
      mx - R + 5, my - R + 5, (R - 5) * 2, (R - 5) * 2);
    c.restore();
    ringAround(c, mx, my, R - 2, P.gold, 9);
    line(c, mx + R * 0.7, my + R * 0.7, mx + R * 1.18, my + R * 1.18, '#8a5a33', 17);
    circ(c, mx, my, 4, P.coral);
  }
}

function drawHud(c, g, t) {
  const lv = level(g);
  const left = remaining(g);
  write(c, '👀 LOOK TWICE', 48, 42, 34, '#ffffff', 'left', 900);
  write(c, lv.place, 48, 80, 19, '#bcd6f5', 'left', 700);
  write(c, lv.name, 640, 40, 40, '#ffffff', 'center', 900);

  const count = lv.diffs.length;
  for (let i = 0; i < count; i++) {
    const x = 640 - (count * 30) / 2 + i * 30 + 15;
    circ(c, x, 88, 12, i < g.found.size ? P.gold : 'rgba(255,255,255,.22)');
    if (i < g.found.size) write(c, '✓', x, 89, 14, '#7a4a00', 'center', 900);
  }
  rr(c, 516, 108, 248, 42, 21);
  c.fillStyle = left === 0 ? P.good : P.coral;
  c.fill();
  write(c, left === 0 ? '🎉 ALL FOUND!' : `🔎 ${left} still hiding`,
    640, 130, 23, '#ffffff', 'center', 900);

  write(c, 'SCORE', 1036, 30, 16, '#bcd6f5', 'center', 800);
  write(c, String(g.score), 1036, 62, 38, '#ffd23f', 'center', 900);
  const urgent = g.timeLeft <= 15 && g.screen === 'play';
  write(c, 'TIME', 1184, 30, 16, '#bcd6f5', 'center', 800);
  write(c, fmtTime(Math.max(0, g.timeLeft)), 1184, 62, 38,
    urgent && Math.floor(t * 2) % 2 ? P.bad : '#ffffff', 'center', 900);
  rr(c, 936, 92, 296, 16, 8);
  c.fillStyle = 'rgba(255,255,255,.22)';
  c.fill();
  const frac = Math.max(0, g.timeLeft / g.timeTotal);
  if (frac > 0) {
    rr(c, 936, 92, Math.max(16, 296 * frac), 16, 8);
    c.fillStyle = frac < 0.18 ? P.bad : frac < 0.4 ? P.gold : P.teal;
    c.fill();
  }
  if (g.streak >= 2 && g.screen === 'play') {
    write(c, `🔥 streak ×${g.streak}`, 1036, 130, 21, '#ffb703', 'center', 900);
  }
  write(c, `✖ ${g.mistakes} wrong`, 1184, 130, 19, '#bcd6f5', 'center', 700);

  if (g.message && g.elapsed - g.messageAt < 3.4 && g.screen === 'play') {
    c.globalAlpha = Math.min(1, 3.4 - (g.elapsed - g.messageAt));
    const w = Math.max(340, g.message.length * 12.5 + 60);
    rr(c, 640 - w / 2, BOTTOM_Y - 2, w, 46, 23);
    c.fillStyle = 'rgba(255,247,232,.96)';
    c.fill();
    write(c, g.message, 640, BOTTOM_Y + 22, 21, P.ink, 'center', 800);
    c.globalAlpha = 1;
  }
}

function drawTitle(c, g, ui, panels) {
  write(c, '👀 LOOK TWICE', 640, 62, 68, '#ffffff', 'center', 900);
  write(c, 'Second Glance — seven picture pairs, sixty-eight sneaky changes',
    640, 112, 24, '#d7e7fb', 'center', 700);
  for (let side = 0; side < 2; side++) {
    const x = side === 0 ? 250 : 664;
    const y = 138;
    const w = 366;
    const h = 304;
    c.save();
    c.shadowColor = 'rgba(0,0,0,.4)';
    c.shadowBlur = 20;
    c.shadowOffsetY = 7;
    rr(c, x - 5, y - 5, w + 10, h + 10, 18);
    c.fillStyle = '#fff7e8';
    c.fill();
    c.restore();
    c.save();
    rr(c, x, y, w, h, 13);
    c.clip();
    c.drawImage(panels[side], x, y, w, h);
    for (const [dx, dy] of [[152, 70], [330, 332], [452, 292]]) {
      ringAround(c, x + (dx / PANEL.w) * w, y + (dy / PANEL.h) * h, 30, P.gold, 5);
    }
    c.restore();
    write(c, side === 0 ? 'ORIGINAL' : 'THE TWIN', x + w / 2, y + h + 22,
      17, '#d7e7fb', 'center', 800);
  }
  write(c, '≠', 640, 300, 64, '#ffd23f', 'center', 900);

  const icons = ['🏡', '⛄', '⚓', '🏕️', '🥨', '🐢', '🎡'];
  LEVELS.forEach((lv, i) => {
    const x = 32 + i * 176;
    const y = 478;
    const locked = i >= g.unlocked;
    const hovered = ui.mouse.x >= x && ui.mouse.x <= x + 164
      && ui.mouse.y >= y && ui.mouse.y <= y + 132;
    rr(c, x, y, 164, 132, 18);
    c.fillStyle = locked ? 'rgba(255,255,255,.14)'
      : (hovered ? '#ffffff' : '#fdf6e3');
    c.fill();
    c.strokeStyle = i === g.levelIndex && !locked
      ? P.gold : 'rgba(255,255,255,.35)';
    c.lineWidth = i === g.levelIndex && !locked ? 5 : 2;
    c.stroke();
    write(c, locked ? '🔒' : icons[i], x + 82, y + 34, 36, P.ink, 'center');
    write(c, lv.name, x + 82, y + 72, lv.name.length > 15 ? 14 : 17,
      locked ? '#9fb4d4' : P.ink, 'center', 800);
    write(c, `${lv.diffs.length} differences`, x + 82, y + 96, 15,
      locked ? '#9fb4d4' : P.muted, 'center', 700);
    for (let s = 0; s < 3; s++) {
      star(c, x + 54 + s * 28, y + 118, 10,
        (g.stars[lv.id] || 0) > s ? P.gold : 'rgba(122,134,153,.4)');
    }
  });
  write(c, `⭐ ${totalStars(g)} / ${maxStars()} stars    🏆 best total ${g.totalScore}`,
    250, 664, 21, '#ffe9a8', 'center', 800);
  write(c, 'Tap a difference on either picture · wrong taps cost 5 seconds · hold B to blink-compare · H hint · Z lens',
    640, 744, 18, '#bcd6f5', 'center', 600);
  write(c, 'Difficulty', 1064, 632, 16, '#bcd6f5', 'center', 800);
}

function overlay(c, title, sub, col) {
  c.fillStyle = 'rgba(16,24,48,.62)';
  c.fillRect(0, 0, W, H);
  c.save();
  c.shadowColor = 'rgba(0,0,0,.45)';
  c.shadowBlur = 30;
  c.shadowOffsetY = 10;
  rr(c, 340, 190, 600, 440, 28);
  c.fillStyle = '#fff7e8';
  c.fill();
  c.restore();
  rr(c, 340, 190, 600, 92, 28);
  c.fillStyle = col;
  c.fill();
  c.fillRect(340, 254, 600, 28);
  write(c, title, 640, 228, 42, '#ffffff', 'center', 900);
  write(c, sub, 640, 264, 20, 'rgba(255,255,255,.92)', 'center', 700);
}

function statLine(c, label, value, y) {
  write(c, label, 440, y, 22, P.muted, 'left', 700);
  write(c, value, 840, y, 24, P.ink, 'right', 900);
}

export function drawGame(c, g, ui, panels, t) {
  backdrop(c, t);
  if (g.screen === 'title') {
    drawTitle(c, g, ui, panels);
  } else {
    drawHud(c, g, t);
    drawFrames(c, g, ui, panels, t);
    write(c, 'H hint · Z lens · hold B blink-compare · P pause · R restart · M mute · arrows + Enter to mark',
      640, 786, 16, 'rgba(188,214,245,.85)', 'center', 600);
    if (g.screen === 'paused') {
      overlay(c, '⏸ Paused', 'The pictures are holding very still.', '#2c4a7c');
      write(c, `${remaining(g)} differences still hiding in ${level(g).name}`,
        640, 356, 24, P.ink, 'center', 800);
    } else if (g.screen === 'complete' || g.screen === 'finale') {
      const finale = g.screen === 'finale';
      overlay(c, finale ? '🏆 Grand Champion!' : '🎉 Picture complete!',
        finale ? 'Every pair, every secret — found.'
          : `${level(g).name} — every difference found.`, P.good);
      for (let s = 0; s < 3; s++) {
        const pop = 1 + Math.max(0, Math.sin(t * 3 - s)) * 0.08;
        star(c, 560 + s * 80, 348, 34 * pop,
          (g.earnedStars || 0) > s ? P.gold : 'rgba(122,134,153,.35)');
      }
      statLine(c, 'Score', String(g.score), 420);
      statLine(c, 'Time bonus', `+${g.timeBonus || 0}`, 458);
      statLine(c, 'Best streak', `🔥 ×${g.bestStreak}`, 496);
      if (finale) statLine(c, 'Total stars', `⭐ ${totalStars(g)} / ${maxStars()}`, 534);
      else statLine(c, 'Wrong taps', String(g.mistakes), 534);
    } else if (g.screen === 'timeup') {
      const left = remaining(g);
      overlay(c, '⏰ Time up!',
        `${level(g).name} keeps ${left} secret${left === 1 ? '' : 's'}… for now.`,
        P.coral);
      statLine(c, 'Found', `${g.found.size} / ${level(g).diffs.length}`, 380);
      statLine(c, 'Score', String(g.score), 422);
      statLine(c, 'Wrong taps', String(g.mistakes), 464);
      write(c, ui.reveal ? 'There they are — now you know where to look!'
        : 'Peek at the answers, or dive straight back in.',
        640, 516, 20, P.muted, 'center', 700);
    }
  }

  for (const b of getButtons(g, ui)) {
    if (b.id.startsWith('level:')) continue;
    const primary = ['play', 'next', 'resume', 'replay'].includes(b.id)
      || b.id === `diff:${g.difficulty}`
      || (b.id === 'blink' && blinkOn(ui));
    drawButton(c, b, ui, primary);
  }

  if (g.lastFound && g.screen === 'play' && g.elapsed - g.lastFound.at < 1.1) {
    const k = g.elapsed - g.lastFound.at;
    c.globalAlpha = 1 - k / 1.1;
    write(c, `+${g.lastFound.gained}`, PANEL.rightX + g.lastFound.x,
      PANEL.y + g.lastFound.y - 52 - k * 44, 30, '#ffd23f', 'center', 900);
    c.globalAlpha = 1;
  }
}
