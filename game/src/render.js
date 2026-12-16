// Look Twice: Second Glance — everything on screen except the pictures:
// HUD, counters, markers, menus, overlays, the lens and blink-compare.
import { BLINK_PERIOD, BOTTOM_Y, DIFFICULTY, FONT, H, PALETTE as P, PANEL, W } from './config.js';
import { LEVELS } from './scenes.js';
import { level, maxStars, remaining, totalStars } from './world.js';
import { circ, ell, line, poly, rr, star } from './painters.js';

const text = (c, s, x, y, size, col = P.ink, align = 'left', weight = 700) => {
  c.fillStyle = col; c.font = `${weight} ${size}px ${FONT}`;
  c.textAlign = align; c.textBaseline = 'middle';
  c.fillText(s, x, y);
};
const panelX = (i) => (i === 0 ? PANEL.leftX : PANEL.rightX);
export const fmtTime = (s) => `${Math.floor(s / 60)}:${String(Math.ceil(s % 60)).padStart(2, '0')}`;
export const blinkOn = (ui) => !!(ui.blink || ui.blinkHold);
// Which variant a panel shows right now: normally its own; while blink-
// comparing, BOTH panels flicker original<->twin together, so the details
// that changed seem to jump while everything else holds still.
export const blinkPhase = (t) => Math.floor(t / BLINK_PERIOD) % 2;

// Every clickable button, by screen. Input hit-tests the same list.
export function getButtons(g, ui) {
  const b = [];
  if (g.screen === 'title') {
    b.push({ id: 'play', x: 490, y: 636, w: 300, h: 64, label: '▶  Start hunting' });
    Object.keys(DIFFICULTY).forEach((k, i) =>
      b.push({ id: `diff:${k}`, x: 872 + i * 128, y: 646, w: 120, h: 44, label: DIFFICULTY[k].label }));
    LEVELS.forEach((lv, i) =>
      b.push({ id: `level:${i}`, x: 32 + i * 176, y: 478, w: 164, h: 132, label: lv.name }));
    b.push({ id: 'mute', x: 1168, y: 28, w: 84, h: 44, label: ui.muted ? '🔇 Off' : '🔊 On' });
  } else if (g.screen === 'play' || g.screen === 'paused') {
    b.push({ id: 'hint', x: 48, y: BOTTOM_Y + 18, w: 172, h: 58, label: `💡 Hint (${g.hintsLeft})` });
    b.push({ id: 'zoom', x: 232, y: BOTTOM_Y + 18, w: 172, h: 58, label: ui.zoom ? '🔍 Lens: ON' : '🔍 Lens: off' });
    b.push({ id: 'blink', x: 416, y: BOTTOM_Y + 18, w: 196, h: 58, label: blinkOn(ui) ? '👁 Blink: ON' : '👁 Blink: off' });
    b.push({ id: 'pause', x: 796, y: BOTTOM_Y + 18, w: 140, h: 58, label: g.screen === 'paused' ? '▶ Resume' : '⏸ Pause' });
    b.push({ id: 'restart', x: 950, y: BOTTOM_Y + 18, w: 140, h: 58, label: '↻ Restart' });
    b.push({ id: 'levels', x: 1104, y: BOTTOM_Y + 18, w: 128, h: 58, label: '☰ Levels' });
    if (g.screen === 'paused') {
      b.push({ id: 'resume', x: 520, y: 420, w: 240, h: 60, label: '▶ Resume' });
      b.push({ id: 'levels2', x: 520, y: 496, w: 240, h: 60, label: '☰ All levels' });
    }
  } else if (g.screen === 'complete' || g.screen === 'finale') {
    if (g.screen === 'complete')
      b.push({ id: 'next', x: 420, y: 560, w: 200, h: 60, label: 'Next picture ▶' });
    b.push({ id: 'replay', x: g.screen === 'complete' ? 640 : 440, y: 560, w: 180, h: 60, label: '↻ Replay' });
    b.push({ id: 'levels', x: g.screen === 'complete' ? 840 : 640, y: 560, w: 180, h: 60, label: '☰ Levels' });
  } else if (g.screen === 'timeup') {
    b.push({ id: 'reveal', x: 340, y: 560, w: 200, h: 60, label: ui.reveal ? '🙈 Hide them' : '👀 Show me' });
    b.push({ id: 'replay', x: 560, y: 560, w: 180, h: 60, label: '↻ Try again' });
    b.push({ id: 'levels', x: 760, y: 560, w: 180, h: 60, label: '☰ Levels' });
  }
  return b;
}

function drawButton(c, btn, ui, primary = false) {
  const hover = ui.mouse.x >= btn.x && ui.mouse.x <= btn.x + btn.w &&
    ui.mouse.y >= btn.y && ui.mouse.y <= btn.y + btn.h;
  c.save();
  c.shadowColor = 'rgba(20,30,60,.28)'; c.shadowBlur = hover ? 14 : 8; c.shadowOffsetY = 4;
  rr(c, btn.x, btn.y, btn.w, btn.h, 16);
  c.fillStyle = primary ? P.coral : (hover ? '#ffffff' : '#fdf6e3');
  c.fill(); c.shadowBlur = 0;
  c.strokeStyle = primary ? '#d94f42' : '#e3d5b8'; c.lineWidth = 2.5; c.stroke();
  text(c, btn.label, btn.x + btn.w / 2, btn.y + btn.h / 2 + 1,
    btn.h > 56 ? 23 : 19, primary ? '#ffffff' : P.ink, 'center', 800);
  c.restore();
}

function background(c, t) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#20315e'); g.addColorStop(0.55, '#2c4a7c'); g.addColorStop(1, '#1d6f77');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  const cols = ['#ffd23f', '#ff8fa3', '#7bf1d3', '#c77dff', '#8fd8f2'];
  for (let i = 0; i < 46; i++) {
    const x = (i * 173) % W, y = (i * 97 + Math.sin(t * 0.6 + i) * 6 + H) % H;
    c.globalAlpha = 0.16;
    if (i % 3 === 0) star(c, x, y, 7, cols[i % 5]);
    else circ(c, x, y, 4, cols[i % 5]);
  }
  c.globalAlpha = 1;
}

function drawPanels(c, g, ui, panels, t) {
  const lv = level(g);
  const blinking = blinkOn(ui) && g.screen === 'play';
  const phase = blinkPhase(t);
  for (let i = 0; i < 2; i++) {
    let x = panelX(i);
    if (g.lastWrong && g.elapsed - g.lastWrong.at < 0.4 && g.lastWrong.panel === i)
      x += Math.sin((g.elapsed - g.lastWrong.at) * 60) * 5;
    c.save();
    c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 22; c.shadowOffsetY = 8;
    rr(c, x - 6, PANEL.y - 6, PANEL.w + 12, PANEL.h + 12, 20);
    c.fillStyle = blinking ? '#ffe9a8' : '#fff7e8'; c.fill();
    c.restore();
    c.save();
    rr(c, x, PANEL.y, PANEL.w, PANEL.h, 14); c.clip();
    c.drawImage(panels[blinking ? phase : i], x, PANEL.y);
    // found markers on both twins
    for (const d of lv.diffs) {
      if (!g.found.has(d.key)) continue;
      const recent = g.lastFound && g.lastFound.key === d.key && g.elapsed - g.lastFound.at < 0.9;
      const r = d.r * 0.92 + (recent ? Math.sin((g.elapsed - g.lastFound.at) * 10) * 4 : 0);
      c.strokeStyle = P.gold; c.lineWidth = 6;
      c.beginPath(); c.arc(x + d.x, PANEL.y + d.y, r, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 2;
      c.beginPath(); c.arc(x + d.x, PANEL.y + d.y, r + 5, 0, Math.PI * 2); c.stroke();
      circ(c, x + d.x + r * 0.72, PANEL.y + d.y - r * 0.72, 14, P.good);
      text(c, '✓', x + d.x + r * 0.72, PANEL.y + d.y - r * 0.72 + 1, 17, '#fff', 'center', 900);
    }
    // hint ring / reveal rings
    const ring = (d, col) => {
      const pulse = 1 + Math.sin(t * 5) * 0.1;
      c.strokeStyle = col; c.lineWidth = 5; c.setLineDash([12, 9]);
      c.beginPath(); c.arc(x + d.x, PANEL.y + d.y, (d.r + 22) * pulse, 0, Math.PI * 2); c.stroke();
      c.setLineDash([]);
    };
    if (g.hintKey) {
      const d = lv.diffs.find((q) => q.key === g.hintKey);
      if (d && !g.found.has(d.key)) ring(d, '#ff5d8f');
    }
    if (ui.reveal && g.screen === 'timeup')
      lv.diffs.filter((d) => !g.found.has(d.key)).forEach((d) => ring(d, P.coral));
    // wrong tap X
    if (g.lastWrong && g.lastWrong.panel === i && g.elapsed - g.lastWrong.at < 0.8) {
      const { x: wx, y: wy } = g.lastWrong, a = 1 - (g.elapsed - g.lastWrong.at) / 0.8;
      c.globalAlpha = a;
      line(c, x + wx - 16, PANEL.y + wy - 16, x + wx + 16, PANEL.y + wy + 16, P.bad, 8);
      line(c, x + wx + 16, PANEL.y + wy - 16, x + wx - 16, PANEL.y + wy + 16, P.bad, 8);
      c.globalAlpha = 1;
    }
    // keyboard cursor
    if (g.cursor.on && g.cursor.panel === i && g.screen === 'play') {
      const cx = x + g.cursor.x, cy = PANEL.y + g.cursor.y;
      c.strokeStyle = '#ffffff'; c.lineWidth = 3.4;
      c.beginPath(); c.arc(cx, cy, 24, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = P.coral;
      c.beginPath(); c.arc(cx, cy, 24, 0, Math.PI * 2);
      c.setLineDash([6, 7]); c.stroke(); c.setLineDash([]);
      line(c, cx - 34, cy, cx - 14, cy, '#fff', 3.4); line(c, cx + 14, cy, cx + 34, cy, '#fff', 3.4);
      line(c, cx, cy - 34, cx, cy - 14, '#fff', 3.4); line(c, cx, cy + 14, cx, cy + 34, '#fff', 3.4);
    }
    c.restore();
    // panel label ribbon (names the variant blink-compare is showing)
    const label = blinking ? (phase === 0 ? '👁 BLINK · ORIGINAL' : '👁 BLINK · THE TWIN')
      : (i === 0 ? '🖼 ORIGINAL' : '🪞 THE TWIN');
    const rw = blinking ? 216 : (i === 0 ? 132 : 158);
    rr(c, x + 16, PANEL.y + 14, rw, 38, 19);
    c.fillStyle = blinking ? 'rgba(122,74,0,.92)'
      : (i === 0 ? 'rgba(32,49,94,.88)' : 'rgba(217,79,66,.92)'); c.fill();
    text(c, label, x + 16 + rw / 2, PANEL.y + 34, 17, '#ffffff', 'center', 800);
  }
  // magnifying lens (reads whichever variant its panel currently shows)
  if (ui.zoom && g.screen === 'play' && ui.mousePanel >= 0) {
    const i = ui.mousePanel, mx = ui.mouse.x, my = ui.mouse.y;
    const lx = mx - panelX(i), ly = my - PANEL.y, R = 104, Z = 2.1;
    c.save();
    c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 18;
    circ(c, mx, my, R, '#ffffff');
    c.restore();
    c.save();
    c.beginPath(); c.arc(mx, my, R - 5, 0, Math.PI * 2); c.clip();
    c.drawImage(panels[blinking ? phase : i], lx - (R - 5) / Z, ly - (R - 5) / Z,
      ((R - 5) * 2) / Z, ((R - 5) * 2) / Z, mx - R + 5, my - R + 5, (R - 5) * 2, (R - 5) * 2);
    c.restore();
    c.strokeStyle = P.gold; c.lineWidth = 9;
    c.beginPath(); c.arc(mx, my, R - 2, 0, Math.PI * 2); c.stroke();
    line(c, mx + R * 0.7, my + R * 0.7, mx + R * 1.18, my + R * 1.18, '#8a5a33', 17);
    circ(c, mx, my, 4, P.coral);
  }
}

function drawHud(c, g, t) {
  const lv = level(g), left = remaining(g);
  text(c, '👀 LOOK TWICE', 48, 42, 34, '#ffffff', 'left', 900);
  text(c, `${lv.place}`, 48, 80, 19, '#bcd6f5', 'left', 700);
  text(c, lv.name, 640, 40, 40, '#ffffff', 'center', 900);
  // found pills + remaining counter — the heart of the game
  const n = lv.diffs.length, pw = 30, totalW = n * pw;
  for (let i = 0; i < n; i++) {
    const x = 640 - totalW / 2 + i * pw + pw / 2;
    circ(c, x, 88, 12, i < g.found.size ? P.gold : 'rgba(255,255,255,.22)');
    if (i < g.found.size) text(c, '✓', x, 89, 14, '#7a4a00', 'center', 900);
  }
  rr(c, 516, 108, 248, 42, 21);
  c.fillStyle = left === 0 ? P.good : P.coral; c.fill();
  text(c, left === 0 ? '🎉 ALL FOUND!' : `🔎 ${left} still hiding`, 640, 130, 23, '#ffffff', 'center', 900);
  // score + timer
  text(c, 'SCORE', 1036, 30, 16, '#bcd6f5', 'center', 800);
  text(c, String(g.score), 1036, 62, 38, '#ffd23f', 'center', 900);
  const urgent = g.timeLeft <= 15 && g.screen === 'play';
  text(c, 'TIME', 1184, 30, 16, '#bcd6f5', 'center', 800);
  text(c, fmtTime(Math.max(0, g.timeLeft)), 1184, 62, 38,
    urgent && Math.floor(t * 2) % 2 ? P.bad : '#ffffff', 'center', 900);
  rr(c, 936, 92, 296, 16, 8); c.fillStyle = 'rgba(255,255,255,.22)'; c.fill();
  const frac = Math.max(0, g.timeLeft / g.timeTotal);
  if (frac > 0) {
    rr(c, 936, 92, Math.max(16, 296 * frac), 16, 8);
    c.fillStyle = frac < 0.18 ? P.bad : frac < 0.4 ? P.gold : P.teal; c.fill();
  }
  if (g.streak >= 2 && g.screen === 'play')
    text(c, `🔥 streak ×${g.streak}`, 1036, 130, 21, '#ffb703', 'center', 900);
  text(c, `✖ ${g.mistakes} wrong`, 1184, 130, 19, '#bcd6f5', 'center', 700);
  // message toast
  if (g.message && g.elapsed - g.messageAt < 3.4 && g.screen === 'play') {
    const a = Math.min(1, 3.4 - (g.elapsed - g.messageAt));
    c.globalAlpha = a;
    const w = Math.max(340, g.message.length * 12.5 + 60);
    rr(c, 640 - w / 2, BOTTOM_Y - 2, w, 46, 23);
    c.fillStyle = 'rgba(255,247,232,.96)'; c.fill();
    text(c, g.message, 640, BOTTOM_Y + 22, 21, P.ink, 'center', 800);
    c.globalAlpha = 1;
  }
}

function drawTitle(c, g, ui, panels, t) {
  text(c, '👀 LOOK TWICE', 640, 62, 68, '#ffffff', 'center', 900);
  text(c, 'Second Glance — seven picture pairs, sixty-eight sneaky changes',
    640, 112, 24, '#d7e7fb', 'center', 700);
  // demo twins: the snowy village, three finds ringed
  for (let i = 0; i < 2; i++) {
    const x = i === 0 ? 250 : 664, y = 138, w = 366, h = 304;
    c.save();
    c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 20; c.shadowOffsetY = 7;
    rr(c, x - 5, y - 5, w + 10, h + 10, 18); c.fillStyle = '#fff7e8'; c.fill();
    c.restore();
    c.save(); rr(c, x, y, w, h, 13); c.clip();
    c.drawImage(panels[i], x, y, w, h);
    [[152, 70], [330, 332], [452, 292]].forEach(([dx, dy]) => {
      c.strokeStyle = P.gold; c.lineWidth = 5;
      c.beginPath();
      c.arc(x + (dx / PANEL.w) * w, y + (dy / PANEL.h) * h, 30, 0, Math.PI * 2);
      c.stroke();
    });
    c.restore();
    text(c, i === 0 ? 'ORIGINAL' : 'THE TWIN', x + w / 2, y + h + 22, 17, '#d7e7fb', 'center', 800);
  }
  text(c, '≠', 640, 300, 64, '#ffd23f', 'center', 900);
  // level cards
  LEVELS.forEach((lv, i) => {
    const x = 32 + i * 176, y = 478, locked = i >= g.unlocked;
    const hover = ui.mouse.x >= x && ui.mouse.x <= x + 164 && ui.mouse.y >= y && ui.mouse.y <= y + 132;
    rr(c, x, y, 164, 132, 18);
    c.fillStyle = locked ? 'rgba(255,255,255,.14)' : (hover ? '#ffffff' : '#fdf6e3');
    c.fill();
    c.strokeStyle = i === g.levelIndex && !locked ? P.gold : 'rgba(255,255,255,.35)';
    c.lineWidth = i === g.levelIndex && !locked ? 5 : 2; c.stroke();
    const icons = ['🏡', '⛄', '⚓', '🏕️', '🥨', '🐢', '🎡'];
    text(c, locked ? '🔒' : icons[i], x + 82, y + 34, 36, P.ink, 'center');
    text(c, lv.name, x + 82, y + 72, lv.name.length > 15 ? 14 : 17,
      locked ? '#9fb4d4' : P.ink, 'center', 800);
    text(c, `${lv.diffs.length} differences`, x + 82, y + 96, 15,
      locked ? '#9fb4d4' : P.muted, 'center', 700);
    for (let s = 0; s < 3; s++)
      star(c, x + 54 + s * 28, y + 118, 10, (g.stars[lv.id] || 0) > s ? P.gold : 'rgba(122,134,153,.4)');
  });
  text(c, `⭐ ${totalStars(g)} / ${maxStars()} stars    🏆 best total ${g.totalScore}`,
    250, 664, 21, '#ffe9a8', 'center', 800);
  text(c, 'Tap a difference on either picture · wrong taps cost 5 seconds · hold B to blink-compare · H hint · Z lens',
    640, 744, 18, '#bcd6f5', 'center', 600);
  text(c, 'Difficulty', 1064, 632, 16, '#bcd6f5', 'center', 800);
}

function overlayCard(c, title, sub, col = P.coral) {
  c.fillStyle = 'rgba(16,24,48,.62)'; c.fillRect(0, 0, W, H);
  c.save();
  c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  rr(c, 340, 190, 600, 440, 28); c.fillStyle = '#fff7e8'; c.fill();
  c.restore();
  rr(c, 340, 190, 600, 92, 28); c.fillStyle = col; c.fill();
  c.fillStyle = col; c.fillRect(340, 254, 600, 28);
  text(c, title, 640, 228, 42, '#ffffff', 'center', 900);
  text(c, sub, 640, 264, 20, 'rgba(255,255,255,.92)', 'center', 700);
}
function statRow(c, label, value, y) {
  text(c, label, 440, y, 22, P.muted, 'left', 700);
  text(c, value, 840, y, 24, P.ink, 'right', 900);
}

export function drawGame(c, g, ui, panels, t) {
  background(c, t);
  const buttons = getButtons(g, ui);
  if (g.screen === 'title') {
    drawTitle(c, g, ui, panels, t);
  } else {
    drawHud(c, g, t);
    drawPanels(c, g, ui, panels, t);
    text(c, 'H hint · Z lens · hold B blink-compare · P pause · R restart · M mute · arrows + Enter to mark',
      640, 786, 16, 'rgba(188,214,245,.85)', 'center', 600);
    if (g.screen === 'paused') {
      overlayCard(c, '⏸ Paused', 'The pictures are holding very still.', '#2c4a7c');
      text(c, `${remaining(g)} differences still hiding in ${level(g).name}`,
        640, 356, 24, P.ink, 'center', 800);
    } else if (g.screen === 'complete' || g.screen === 'finale') {
      const finale = g.screen === 'finale';
      overlayCard(c, finale ? '🏆 Grand Champion!' : '🎉 Picture complete!',
        finale ? 'Every pair, every secret — found.' : `${level(g).name} — every difference found.`,
        P.good);
      for (let s = 0; s < 3; s++) {
        const pop = 1 + Math.max(0, Math.sin(t * 3 - s)) * 0.08;
        star(c, 560 + s * 80, 348, 34 * pop, (g.earnedStars || 0) > s ? P.gold : 'rgba(122,134,153,.35)');
      }
      statRow(c, 'Score', String(g.score), 420);
      statRow(c, 'Time bonus', `+${g.timeBonus || 0}`, 458);
      statRow(c, 'Best streak', `🔥 ×${g.bestStreak}`, 496);
      statRow(c, finale ? 'Total stars' : 'Wrong taps',
        finale ? `⭐ ${totalStars(g)} / ${maxStars()}` : String(g.mistakes), 534);
    } else if (g.screen === 'timeup') {
      overlayCard(c, '⏰ Time up!', `${level(g).name} keeps ${remaining(g)} secret${remaining(g) === 1 ? '' : 's'}… for now.`);
      statRow(c, 'Found', `${g.found.size} / ${level(g).diffs.length}`, 380);
      statRow(c, 'Score', String(g.score), 422);
      statRow(c, 'Wrong taps', String(g.mistakes), 464);
      text(c, ui.reveal ? 'There they are — now you know where to look!' :
        'Peek at the answers, or dive straight back in.', 640, 516, 20, P.muted, 'center', 700);
    }
  }
  for (const btn of buttons) {
    if (btn.id.startsWith('level:')) continue;      // cards drawn in drawTitle
    const primary = ['play', 'next', 'resume', 'replay'].includes(btn.id) ||
      btn.id === `diff:${g.difficulty}` || (btn.id === 'blink' && blinkOn(ui));
    drawButton(c, btn, ui, primary);
  }
  // floating "+points" on a find
  if (g.lastFound && g.screen === 'play' && g.elapsed - g.lastFound.at < 1.1) {
    const k = g.elapsed - g.lastFound.at;
    c.globalAlpha = 1 - k / 1.1;
    text(c, `+${g.lastFound.gained}`, PANEL.rightX + g.lastFound.x,
      PANEL.y + g.lastFound.y - 52 - k * 44, 30, '#ffd23f', 'center', 900);
    c.globalAlpha = 1;
  }
}
