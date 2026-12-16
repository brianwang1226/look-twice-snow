// Look Twice: Second Glance — the seven hand-drawn picture sets. Every scene
// is painted in code (no images, no network) twice: once plain, once with
// its difference flags switched on. Animated details use the same clock on
// both panels, so movement itself is never a difference — which is also
// what makes blink-compare fair: only real changes jump when panels flicker.
const TAU = Math.PI * 2;
export const rr = (c, x, y, w, h, r) => {
  c.beginPath(); c.roundRect(x, y, w, h, r);
};
export const circ = (c, x, y, r, fill) => {
  c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
};
export const ell = (c, x, y, rx, ry, fill, rot = 0) => {
  c.fillStyle = fill; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU); c.fill();
};
export const poly = (c, pts, fill) => {
  c.fillStyle = fill; c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath(); c.fill();
};
export const line = (c, x1, y1, x2, y2, stroke, w = 3) => {
  c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
};
export function star(c, x, y, r, fill, rot = -Math.PI / 2) {
  c.fillStyle = fill; c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r, a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fill();
}
function cloud(c, x, y, s, fill = 'rgba(255,255,255,.92)') {
  ell(c, x, y, 42 * s, 20 * s, fill); ell(c, x - 30 * s, y + 6 * s, 28 * s, 15 * s, fill);
  ell(c, x + 32 * s, y + 6 * s, 30 * s, 16 * s, fill);
}
function skyGrad(c, stops) {
  const g = c.createLinearGradient(0, 0, 0, 500);
  stops.forEach(([o, col]) => g.addColorStop(o, col));
  c.fillStyle = g; c.fillRect(0, 0, 568, 500);
}
function pine(c, x, y, h, col = '#1e5c46') {
  c.fillStyle = '#6b4632'; c.fillRect(x - 5, y - 18, 10, 20);
  for (let i = 0; i < 3; i++) {
    const w = h * (0.42 - i * 0.09), yy = y - 14 - i * h * 0.26;
    poly(c, [[x - w / 2, yy], [x + w / 2, yy], [x, yy - h * 0.42]], col);
  }
}
function cat(c, x, y, coat, belly = '#fff3e0') {
  ell(c, x, y, 24, 20, coat); circ(c, x + 16, y - 20, 15, coat);
  poly(c, [[x + 5, y - 30], [x + 9, y - 44], [x + 16, y - 32]], coat);
  poly(c, [[x + 20, y - 33], [x + 27, y - 45], [x + 30, y - 30]], coat);
  ell(c, x + 4, y + 4, 12, 13, belly);
  c.strokeStyle = coat; c.lineWidth = 7; c.lineCap = 'round';
  c.beginPath(); c.arc(x - 22, y + 6, 16, 0.4, 2.4); c.stroke();
  circ(c, x + 11, y - 21, 2.4, '#22304a'); circ(c, x + 22, y - 21, 2.4, '#22304a');
  ell(c, x + 17, y - 15, 3, 2.2, '#ff8fa3');
  line(c, x + 26, y - 16, x + 38, y - 18, 'rgba(34,48,74,.5)', 1.6);
  line(c, x + 26, y - 13, x + 38, y - 11, 'rgba(34,48,74,.5)', 1.6);
}
function bird(c, x, y, col, s = 1) {
  ell(c, x, y, 13 * s, 9 * s, col);
  circ(c, x + 11 * s, y - 6 * s, 7 * s, col);
  poly(c, [[x + 17 * s, y - 7 * s], [x + 26 * s, y - 4 * s], [x + 17 * s, y - 2 * s]], '#f5b921');
  poly(c, [[x - 11 * s, y - 2 * s], [x - 24 * s, y - 9 * s], [x - 20 * s, y + 4 * s]], col);
  ell(c, x - 1, y - 1, 8 * s, 5 * s, 'rgba(255,255,255,.45)', -0.4);
  circ(c, x + 13 * s, y - 8 * s, 1.8 * s, '#22304a');
}
function flower(c, x, y, petal, s = 1) {
  line(c, x, y, x, y + 26 * s, '#3d8b4f', 3);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    ell(c, x + Math.cos(a) * 8 * s, y + Math.sin(a) * 8 * s, 7 * s, 5 * s, petal, a);
  }
  circ(c, x, y, 5 * s, '#ffd23f');
}

// ---------------------------------------------------------------- cottage
function paintCottage(c, has, t) {
  skyGrad(c, [[0, '#7fd4f7'], [0.55, '#c9f0fb'], [1, '#eaffd9']]);
  circ(c, 76, 74, 34, '#ffd23f'); circ(c, 76, 74, 44, 'rgba(255,210,63,.25)');
  cloud(c, 210, 66, 0.9); cloud(c, 500, 52, 0.7);
  ell(c, 90, 360, 260, 120, '#8ed081'); ell(c, 500, 370, 280, 130, '#79c46d');
  c.fillStyle = '#a5dd8f'; c.fillRect(0, 400, 568, 100);
  // apple tree
  c.fillStyle = '#7a4a2b'; c.fillRect(108, 250, 20, 150);
  line(c, 118, 270, 76, 220, '#7a4a2b', 12); line(c, 118, 262, 162, 214, '#7a4a2b', 11);
  [[118, 168, 62], [70, 205, 44], [168, 205, 46], [118, 225, 52]].forEach(([x, y, r]) =>
    circ(c, x, y, r, '#3f9e4d'));
  [[92, 150], [150, 140], [64, 196], [176, 196]].forEach(([x, y]) => circ(c, x, y, 14, '#57b96a'));
  const apples = [[92, 176], [140, 168], [160, 222], [84, 228], [118, 204]];
  (has('apples') ? apples.slice(0, 3) : apples).forEach(([x, y]) => {
    circ(c, x, y, 9, '#e63946'); ell(c, x + 5, y - 9, 6, 3.4, '#2fbf71', -0.5);
  });
  // cottage
  c.fillStyle = '#fff1d6'; c.fillRect(300, 238, 212, 196);
  c.fillStyle = '#f7dfae'; c.fillRect(300, 400, 212, 34);
  poly(c, [[282, 244], [406, 138], [530, 244]], '#c75146');
  poly(c, [[282, 244], [406, 138], [530, 244], [512, 244], [406, 156], [300, 244]], '#a93e35');
  c.fillStyle = '#9c6644'; c.fillRect(438, 108, 30, 62);
  c.fillStyle = '#7f5539'; c.fillRect(434, 100, 38, 12);
  if (!has('smoke')) {
    const bob = Math.sin(t * 1.4) * 3;
    circ(c, 452, 82 + bob, 13, 'rgba(255,255,255,.9)');
    circ(c, 464, 58 + bob, 17, 'rgba(255,255,255,.75)');
    circ(c, 482, 36 + bob, 21, 'rgba(255,255,255,.55)');
  }
  if (!has('roofBird')) bird(c, 392, 168, '#4a90d9');
  // window + curtain
  rr(c, 322, 252, 68, 76, 8); c.fillStyle = '#bfe9ff'; c.fill();
  c.fillStyle = has('curtain') ? '#1fb6a6' : '#ff6b5e';
  c.fillRect(322, 252, 20, 76); c.fillRect(370, 252, 20, 76);
  c.strokeStyle = '#8a5a33'; c.lineWidth = 5; rr(c, 322, 252, 68, 76, 8); c.stroke();
  line(c, 356, 252, 356, 328, '#8a5a33', 4);
  c.fillStyle = '#a93e35'; c.fillRect(316, 328, 80, 16);
  [330, 352, 374, 392].forEach((x, i) => flower(c, x, 324, ['#ff8fa3', '#ffd23f', '#c77dff', '#ff8fa3'][i], 0.62));
  // door + wreath
  rr(c, 414, 292, 52, 142, 22); c.fillStyle = '#2a9d8f'; c.fill();
  c.strokeStyle = '#1f7a6e'; c.lineWidth = 4; rr(c, 414, 292, 52, 142, 22); c.stroke();
  circ(c, 456, 366, 5, '#ffd23f');
  if (!has('wreath')) {
    c.strokeStyle = '#2f8f4e'; c.lineWidth = 11;
    c.beginPath(); c.arc(440, 330, 17, 0, TAU); c.stroke();
    [[428, 318], [452, 318], [440, 348], [424, 334], [456, 334]].forEach(([x, y]) => circ(c, x, y, 4.5, '#e63946'));
    poly(c, [[440, 352], [428, 364], [440, 362]], '#ffd23f');
    poly(c, [[440, 352], [452, 364], [440, 362]], '#f5b921');
  }
  // path, fence, cat, mailbox, sunflower
  [[430, 452, 30], [418, 478, 38]].forEach(([x, y, r]) => ell(c, x, y, r, 11, '#e8dcc3'));
  c.fillStyle = '#c98d5e';
  for (let x = 8; x < 560; x += 46) { c.fillRect(x, 424, 12, 52); poly(c, [[x, 424], [x + 6, 412], [x + 12, 424]], '#c98d5e'); }
  c.fillRect(0, 436, 568, 9); c.fillRect(0, 458, 568, 9);
  cat(c, 176, 404, has('cat') ? '#8d99ae' : '#f49c4a');
  c.fillStyle = '#6b4632'; c.fillRect(518, 424, 8, 44);
  rr(c, 498, 388, 48, 38, 12); c.fillStyle = '#4a90d9'; c.fill();
  c.fillStyle = '#3570ad'; c.fillRect(498, 402, 48, 5);
  if (has('mailFlag')) { c.fillStyle = '#e63946'; c.fillRect(534, 404, 18, 10); }
  else { c.fillStyle = '#e63946'; c.fillRect(534, 378, 18, 11); c.fillRect(534, 378, 5, 26); }
  line(c, 66, 470, 66, 372, '#3d8b4f', 6);
  ell(c, 48, 424, 18, 8, '#57b96a', -0.6); ell(c, 84, 440, 18, 8, '#57b96a', 0.6);
  if (!has('sunflower')) {
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU;
      ell(c, 66 + Math.cos(a) * 24, 352 + Math.sin(a) * 24, 15, 7, '#ffb703', a);
    }
    circ(c, 66, 352, 19, '#7a4a2b'); circ(c, 60, 346, 3, '#5d3820'); circ(c, 72, 358, 3, '#5d3820');
  }
  [120, 250, 300, 480].forEach((x, i) => flower(c, x, 478, ['#ff8fa3', '#c77dff', '#ffd23f', '#ff8fa3'][i], 0.8));
  const bx = 240 + Math.sin(t * 0.9) * 26, by = 330 + Math.cos(t * 1.7) * 10;
  ell(c, bx - 8, by, 10, 6, '#c77dff', -0.6); ell(c, bx + 8, by, 10, 6, '#ff8fa3', 0.6);
  ell(c, bx, by + 2, 3, 8, '#22304a');
}

// ------------------------------------------------------------------- snow
// New for Second Glance: a village at blue hour. Ten differences, and the
// cover picture — falling snow uses the shared clock on both panels.
function paintSnow(c, has, t) {
  skyGrad(c, [[0, '#1d2a52'], [0.45, '#35507a'], [0.72, '#7a9cc6'], [1, '#cfe3f5']]);
  for (let i = 0; i < 56; i++) {
    const x = (i * 97) % 568, y = (i * 43) % 210;
    circ(c, x, y, i % 6 === 0 ? 2.2 : 1.3, `rgba(255,255,255,${0.4 + (i % 4) * 0.15})`);
  }
  // crescent moon + its companion star
  circ(c, 498, 74, 34, '#f7ead1'); circ(c, 482, 62, 30, '#24365e');
  if (!has('moonStar')) star(c, 438, 58, 13, '#ffe66d');
  // distant pines + snowy hills
  pine(c, 30, 330, 170, '#24486b'); pine(c, 548, 320, 190, '#24486b');
  pine(c, 286, 316, 130, '#2c5578');
  ell(c, 90, 452, 300, 110, '#eaf3fb'); ell(c, 500, 462, 300, 110, '#dfeef9');
  c.fillStyle = '#f4f9fd'; c.fillRect(0, 452, 568, 48);
  ell(c, 330, 478, 120, 20, 'rgba(160,190,225,.35)');
  // cabin (left)
  c.fillStyle = '#8a5a3b'; c.fillRect(52, 262, 184, 168);
  c.strokeStyle = 'rgba(70,42,24,.45)'; c.lineWidth = 3;
  for (let y = 292; y < 428; y += 28) line(c, 52, y, 236, y, 'rgba(70,42,24,.35)', 3);
  poly(c, [[36, 268], [144, 178], [252, 268]], '#6b4632');
  poly(c, [[36, 268], [144, 178], [252, 268], [232, 268], [144, 196], [56, 268]], '#ffffff');
  c.fillStyle = '#7d8a99'; c.fillRect(138, 150, 28, 52);
  c.fillStyle = '#ffffff'; c.fillRect(134, 142, 36, 12);
  if (!has('chimneySmoke')) {
    const bob = Math.sin(t * 1.3) * 3;
    circ(c, 152, 122 + bob, 12, 'rgba(255,255,255,.9)');
    circ(c, 164, 98 + bob, 16, 'rgba(255,255,255,.7)');
    circ(c, 180, 74 + bob, 20, 'rgba(255,255,255,.5)');
  }
  // cabin windows: one can go dark
  const win = (x, y, lit) => {
    rr(c, x, y, 46, 54, 7); c.fillStyle = lit ? '#ffd97a' : '#33506e'; c.fill();
    c.strokeStyle = '#5d3820'; c.lineWidth = 4; rr(c, x, y, 46, 54, 7); c.stroke();
    line(c, x + 23, y, x + 23, y + 54, '#5d3820', 3);
    line(c, x, y + 27, x + 46, y + 27, '#5d3820', 3);
    if (lit) circ(c, x + 23, y + 27, 34, 'rgba(255,205,110,.22)');
  };
  win(86, 282, !has('cabinWindow'));
  win(86, 356, true);
  // door + wreath
  rr(c, 172, 318, 52, 112, 20); c.fillStyle = '#a93e35'; c.fill();
  c.strokeStyle = '#7f2d26'; c.lineWidth = 4; rr(c, 172, 318, 52, 112, 20); c.stroke();
  circ(c, 214, 380, 5, '#ffd23f');
  if (!has('doorWreath')) {
    c.strokeStyle = '#2f8f4e'; c.lineWidth = 11;
    c.beginPath(); c.arc(198, 348, 16, 0, TAU); c.stroke();
    [[186, 336], [210, 336], [198, 364], [182, 350], [214, 350]].forEach(([x, y]) => circ(c, x, y, 4.4, '#ffd23f'));
    poly(c, [[198, 368], [187, 379], [198, 377]], '#ff6b5e');
    poly(c, [[198, 368], [209, 379], [198, 377]], '#e63946');
  }
  // string lights from cabin eave to the lamp
  c.strokeStyle = 'rgba(20,30,60,.55)'; c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(236, 252); c.quadraticCurveTo(350, 306, 452, 258); c.stroke();
  const bulbCols = ['#ffd23f', '#ff8fa3', '#7bf1d3', '#c77dff'];
  for (let i = 0; i <= 8; i++) {
    const u = i / 8, x = 236 + 216 * u, y = 252 + 54 * 2 * u * (1 - u) + 6 * u;
    circ(c, x, y + 8, 6, bulbCols[i % 4]);
    circ(c, x, y + 8, 11, 'rgba(255,220,120,.16)');
  }
  // snowman (centre)
  ell(c, 330, 448, 58, 13, 'rgba(140,175,215,.4)');
  circ(c, 330, 404, 46, '#ffffff'); circ(c, 330, 338, 34, '#ffffff');
  circ(c, 330, 282, 26, '#ffffff');
  c.strokeStyle = 'rgba(150,185,220,.6)'; c.lineWidth = 2.4;
  c.beginPath(); c.arc(330, 404, 46, 0, TAU); c.stroke();
  c.beginPath(); c.arc(330, 338, 34, 0, TAU); c.stroke();
  // hat + face
  c.fillStyle = '#22304a'; c.fillRect(308, 232, 44, 34);
  ell(c, 330, 268, 34, 7, '#22304a');
  c.fillStyle = '#e63946'; c.fillRect(308, 256, 44, 9);
  circ(c, 320, 280, 3.6, '#22304a'); circ(c, 340, 280, 3.6, '#22304a');
  poly(c, [[330, 286], [362, 292], [330, 296]], '#ff922b');
  circ(c, 312, 294, 6, 'rgba(255,143,163,.65)'); circ(c, 348, 294, 6, 'rgba(255,143,163,.65)');
  // scarf (colour swap) + buttons (one missing)
  const scarf = has('snowmanScarf') ? '#1fb6a6' : '#e63946';
  c.strokeStyle = scarf; c.lineWidth = 15; c.lineCap = 'round';
  c.beginPath(); c.arc(330, 310, 27, 0.25, Math.PI - 0.25); c.stroke();
  c.fillStyle = scarf; c.fillRect(348, 322, 15, 42);
  line(c, 348, 364, 348, 374, scarf, 4); line(c, 356, 364, 356, 374, scarf, 4); line(c, 363, 364, 363, 374, scarf, 4);
  circ(c, 330, 380, 5.5, '#22304a');
  if (!has('snowmanButtons')) circ(c, 330, 404, 5.5, '#22304a');
  circ(c, 330, 428, 5.5, '#22304a');
  // stick arms, one waving with the shared clock
  const wave = Math.sin(t * 1.8) * 6;
  line(c, 300, 336, 258, 306, '#7a4a2b', 6);
  line(c, 258, 306, 244, 292, '#7a4a2b', 4); line(c, 258, 306, 242, 310, '#7a4a2b', 4);
  line(c, 360, 336, 402, 308 + wave, '#7a4a2b', 6);
  line(c, 402, 308 + wave, 416, 292 + wave, '#7a4a2b', 4);
  line(c, 402, 308 + wave, 418, 312 + wave, '#7a4a2b', 4);
  // village lamp (right of snowman)
  c.fillStyle = '#22304a'; c.fillRect(447, 306, 9, 140);
  ell(c, 452, 450, 26, 8, '#22304a');
  line(c, 452, 306, 452, 292, '#22304a', 6);
  rr(c, 432, 258, 40, 44, 10);
  c.fillStyle = has('lampGlow') ? '#5d6b7a' : '#ffe66d'; c.fill();
  c.strokeStyle = '#22304a'; c.lineWidth = 4; rr(c, 432, 258, 40, 44, 10); c.stroke();
  poly(c, [[426, 260], [452, 238], [478, 260]], '#22304a');
  ell(c, 452, 240, 30, 8, '#ffffff');
  if (!has('lampGlow')) {
    circ(c, 452, 280, 52, 'rgba(255,220,120,.20)');
    ell(c, 452, 456, 64, 13, 'rgba(255,220,120,.30)');
  }
  // big pine with ornaments (far right)
  pine(c, 518, 452, 300, '#1e5c46');
  ell(c, 518, 196, 34, 10, 'rgba(255,255,255,.85)');
  ell(c, 500, 268, 42, 11, 'rgba(255,255,255,.7)');
  ell(c, 536, 340, 46, 12, 'rgba(255,255,255,.7)');
  if (!has('pineOrnaments')) {
    const orn = [[518, 216, '#e63946'], [496, 262, '#ffd23f'], [540, 262, '#ff8fc7'],
      [488, 330, '#7bf1d3'], [518, 318, '#ffd23f'], [548, 336, '#e63946'], [518, 392, '#c77dff']];
    orn.forEach(([x, y, col]) => { circ(c, x, y, 8, col); circ(c, x - 2.5, y - 2.5, 2.6, 'rgba(255,255,255,.85)'); });
    star(c, 518, 158, 13, '#ffd23f');
  }
  // sled + gift (bottom left)
  c.strokeStyle = '#a93e35'; c.lineWidth = 6; c.lineCap = 'round';
  c.beginPath(); c.moveTo(44, 470); c.lineTo(150, 470);
  c.quadraticCurveTo(168, 470, 166, 452); c.stroke();
  line(c, 58, 470, 58, 452, '#8a5a33', 6); line(c, 132, 470, 132, 452, '#8a5a33', 6);
  c.fillStyle = '#c98d5e'; c.fillRect(46, 442, 106, 11);
  if (!has('sledGift')) {
    rr(c, 72, 404, 48, 40, 6); c.fillStyle = '#2a9d8f'; c.fill();
    c.fillStyle = '#ffd23f'; c.fillRect(90, 404, 12, 40); c.fillRect(72, 419, 48, 10);
    ell(c, 86, 400, 11, 6, '#ffd23f', -0.5); ell(c, 106, 400, 11, 6, '#ffd23f', 0.5);
  }
  // cat in earmuffs (bottom centre-left)
  cat(c, 232, 452, '#f49c4a');
  if (!has('snowCat')) {
    c.strokeStyle = '#ff5d8f'; c.lineWidth = 6;
    c.beginPath(); c.arc(248, 430, 17, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
    circ(c, 233, 434, 9, '#ff5d8f'); circ(c, 263, 434, 9, '#ff5d8f');
  }
  // falling snow — same flakes, same clock, both panels
  for (let i = 0; i < 64; i++) {
    const x = (i * 89 + Math.sin(t * 0.9 + i) * 12 + 568) % 568;
    const y = ((i * 67 + t * 34) % 520) - 10;
    circ(c, x, y, i % 5 === 0 ? 3.2 : 2, 'rgba(255,255,255,.9)');
  }
}

// ----------------------------------------------------------------- harbor
function gull(c, x, y, s = 1) {
  c.strokeStyle = '#ffffff'; c.lineWidth = 4 * s; c.lineCap = 'round';
  c.beginPath(); c.arc(x - 13 * s, y, 13 * s, Math.PI * 1.15, Math.PI * 1.95); c.stroke();
  c.beginPath(); c.arc(x + 13 * s, y, 13 * s, Math.PI * 1.05, Math.PI * 1.85); c.stroke();
  ell(c, x, y + 2 * s, 10 * s, 5 * s, '#ffffff');
  poly(c, [[x + 9 * s, y], [x + 18 * s, y + 2 * s], [x + 9 * s, y + 4 * s]], '#f5b921');
}
function paintHarbor(c, has, t) {
  skyGrad(c, [[0, '#3d348b'], [0.42, '#c7517c'], [0.62, '#ff9e5e'], [0.66, '#ffd9a0']]);
  circ(c, 150, 300, 42, '#ffb703'); circ(c, 150, 300, 58, 'rgba(255,183,3,.28)');
  cloud(c, 110, 90, 0.85, 'rgba(255,205,190,.85)'); cloud(c, 350, 60, 0.65, 'rgba(255,205,190,.7)');
  gull(c, 120, 150); gull(c, 220, 110, 0.8);
  if (!has('gull')) gull(c, 318, 92, 0.95);
  gull(c, 420, 170, 0.7);
  ell(c, 60, 330, 190, 46, '#5b4a8a'); ell(c, 540, 336, 170, 40, '#4c3f7d');
  // sea
  const g = c.createLinearGradient(0, 318, 0, 500);
  g.addColorStop(0, '#2a7f9e'); g.addColorStop(1, '#144a6b');
  c.fillStyle = g; c.fillRect(0, 318, 568, 182);
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 3; c.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const y = 340 + i * 18, off = Math.sin(t * 1.6 + i) * 8;
    for (let x = 24 + (i % 3) * 60; x < 560; x += 150) {
      c.beginPath(); c.arc(x + off, y, 17, Math.PI * 1.08, Math.PI * 1.55); c.stroke();
    }
  }
  ell(c, 150, 360, 34, 7, 'rgba(255,183,3,.65)'); ell(c, 150, 392, 24, 6, 'rgba(255,183,3,.45)');
  // lighthouse
  poly(c, [[438, 440], [510, 440], [498, 168], [450, 168]], '#f4f1de');
  c.save(); c.beginPath();
  c.moveTo(438, 440); c.lineTo(510, 440); c.lineTo(498, 168); c.lineTo(450, 168); c.closePath(); c.clip();
  c.fillStyle = has('lampBand') ? '#1fb6a6' : '#e63946'; c.fillRect(430, 196, 90, 34);
  c.fillStyle = '#e63946'; c.fillRect(430, 296, 90, 34); c.fillRect(430, 396, 90, 30);
  c.restore();
  c.fillStyle = '#22304a'; c.fillRect(444, 150, 60, 16);
  rr(c, 456, 104, 36, 48, 6); c.fillStyle = '#ffe66d'; c.fill();
  c.strokeStyle = '#22304a'; c.lineWidth = 4; rr(c, 456, 104, 36, 48, 6); c.stroke();
  poly(c, [[448, 106], [474, 76], [500, 106]], '#22304a');
  const beam = 0.16 + Math.sin(t * 0.8) * 0.05;
  poly(c, [[456, 128], [300, 84], [306, 150]], `rgba(255,230,109,${beam})`);
  rr(c, 464, 238, 18, 28, 8); c.fillStyle = has('litWindow') ? '#33506e' : '#ffe66d'; c.fill();
  rr(c, 462, 386, 24, 54, 10); c.fillStyle = '#6b4632'; c.fill();
  ell(c, 470, 452, 74, 26, '#5d6b7a'); ell(c, 420, 466, 52, 20, '#4a5866');
  // big boat
  const bob = Math.sin(t * 1.3) * 3;
  line(c, 252, 352 + bob, 252, 140 + bob, '#6b4632', 7);
  poly(c, [[258, 152 + bob], [258, 338 + bob], [356, 338 + bob]], '#fff7e8');
  poly(c, [[246, 168 + bob], [246, 338 + bob], [164, 338 + bob]], '#ffe8c9');
  if (!has('sailPatch')) {
    rr(c, 176, 220 + bob, 40, 36, 5); c.fillStyle = '#ff6b5e'; c.fill();
    c.strokeStyle = 'rgba(34,48,74,.55)'; c.lineWidth = 2; c.setLineDash([5, 4]);
    rr(c, 176, 220 + bob, 40, 36, 5); c.stroke(); c.setLineDash([]);
  }
  poly(c, [[252, 140 + bob], [252, 162 + bob], [288, 151 + bob]],
    has('boatFlag') ? '#1fb6a6' : '#e63946');
  poly(c, [[104, 352 + bob], [372, 352 + bob], [330, 402 + bob], [142, 402 + bob]], '#a93e35');
  c.fillStyle = '#7f2d26'; c.fillRect(104, 352 + bob, 268, 12);
  [170, 222, 274, 316].forEach((x) => { circ(c, x, 378 + bob, 11, '#ffd9a0'); });
  [170, 222, 274, 316].forEach((x) => {
    c.strokeStyle = '#5d3820'; c.lineWidth = 3;
    c.beginPath(); c.arc(x, 378 + bob, 11, 0, TAU); c.stroke();
  });
  // small boat
  poly(c, [[372, 330], [438, 330], [420, 354], [386, 354]], '#2a9d8f');
  line(c, 405, 330, 405, 282, '#6b4632', 5);
  poly(c, [[409, 288], [409, 328], [436, 328]], '#fff7e8');
  // buoy, dock, crates, anchor, fish sign
  const by2 = 402 + Math.sin(t * 2) * 4;
  poly(c, [[78, by2 + 22], [114, by2 + 22], [104, by2 - 18], [88, by2 - 18]],
    has('buoy') ? '#1fb6a6' : '#e63946');
  c.fillStyle = '#fff7e8'; c.fillRect(84, by2 - 2, 24, 9);
  circ(c, 96, by2 - 24, 6, '#ffd23f');
  c.fillStyle = '#8a5a33'; c.fillRect(0, 448, 430, 52);
  for (let x = 0; x < 430; x += 54) line(c, x, 448, x, 500, 'rgba(0,0,0,.25)', 2);
  c.fillStyle = '#6b4632'; [30, 150, 270, 390].forEach((x) => c.fillRect(x, 430, 14, 70));
  const crate = (x, y) => {
    c.fillStyle = '#c98d5e'; c.fillRect(x, y, 52, 44);
    c.strokeStyle = '#8a5a33'; c.lineWidth = 3; c.strokeRect(x, y, 52, 44);
    line(c, x, y, x + 52, y + 44, '#8a5a33', 3); line(c, x + 52, y, x, y + 44, '#8a5a33', 3);
  };
  crate(376, 404); crate(376, 360);
  if (!has('crates')) crate(428, 404);
  if (!has('anchor')) {
    c.strokeStyle = '#33506e'; c.lineWidth = 7; c.lineCap = 'round';
    line(c, 150, 424, 150, 472, '#33506e', 7);
    c.beginPath(); c.arc(150, 418, 9, 0, TAU); c.stroke();
    c.beginPath(); c.arc(150, 452, 24, Math.PI * 0.12, Math.PI * 0.88); c.stroke();
    poly(c, [[124, 458], [112, 440], [138, 444]], '#33506e');
    poly(c, [[176, 458], [188, 440], [162, 444]], '#33506e');
  }
  c.fillStyle = '#6b4632'; c.fillRect(324, 372, 10, 76);
  rr(c, 288, 330, 84, 52, 9); c.fillStyle = '#f4e3c1'; c.fill();
  c.strokeStyle = '#8a5a33'; c.lineWidth = 4; rr(c, 288, 330, 84, 52, 9); c.stroke();
  c.save(); c.translate(330, 356); if (has('fishSign')) c.scale(-1, 1);
  ell(c, 0, 0, 24, 13, '#2a9d8f');
  poly(c, [[-20, 0], [-36, -13], [-36, 13]], '#1f7a6e');
  circ(c, 12, -3, 3.4, '#22304a'); c.restore();
}

// ------------------------------------------------------------------- camp
function paintCamp(c, has, t) {
  skyGrad(c, [[0, '#101c3f'], [0.6, '#24365e'], [1, '#35507a']]);
  for (let i = 0; i < 70; i++) {
    const x = (i * 83) % 568, y = (i * 47) % 260;
    circ(c, x, y, i % 5 === 0 ? 2.2 : 1.3, `rgba(255,255,255,${0.45 + (i % 4) * 0.14})`);
  }
  // constellation
  const pts = [[168, 62], [196, 44], [222, 70], [246, 52], [262, 86]];
  c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 1.6;
  c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
  pts.forEach(([x, y], i) => {
    if (has('constellation') && i === 2) return;
    star(c, x, y, 7, '#ffe66d');
  });
  // moon + crater
  circ(c, 470, 84, 38, '#f7ead1'); circ(c, 452, 70, 34, '#16244a');
  if (!has('moonCrater')) { circ(c, 486, 96, 8, '#e3d2ae'); circ(c, 494, 74, 5.5, '#e3d2ae'); }
  else circ(c, 494, 74, 5.5, '#e3d2ae');
  ell(c, 120, 430, 300, 120, '#1d4636'); ell(c, 520, 440, 280, 120, '#173d2f');
  c.fillStyle = '#20503c'; c.fillRect(0, 440, 568, 60);
  pine(c, 40, 400, 230, '#14402f'); pine(c, 540, 410, 250, '#14402f');
  pine(c, 96, 430, 180); pine(c, 500, 440, 170);
  // owl branch
  line(c, 30, 196, 150, 182, '#5d3820', 10);
  if (!has('owl')) {
    ell(c, 104, 160, 22, 27, '#a9714b'); ell(c, 104, 168, 14, 18, '#f4e3c1');
    poly(c, [[88, 140], [92, 124], [100, 138]], '#a9714b');
    poly(c, [[120, 140], [116, 124], [108, 138]], '#a9714b');
    circ(c, 96, 152, 8, '#fff'); circ(c, 112, 152, 8, '#fff');
    const blink = (t % 3.4) > 3.25;
    if (blink) { line(c, 90, 152, 102, 152, '#22304a', 2.4); line(c, 106, 152, 118, 152, '#22304a', 2.4); }
    else { circ(c, 96, 152, 3.6, '#22304a'); circ(c, 112, 152, 3.6, '#22304a'); }
    poly(c, [[100, 160], [108, 160], [104, 167]], '#f5b921');
    line(c, 96, 186, 96, 194, '#f5b921', 3); line(c, 112, 186, 112, 194, '#f5b921', 3);
  }
  // string lights
  c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(120, 170); c.quadraticCurveTo(300, 244, 480, 176); c.stroke();
  for (let i = 0; i <= 10; i++) {
    const u = i / 10, x = 120 + 360 * u, y = 170 + 74 * 2 * u * (1 - u) + 6 * u;
    const cols = ['#ffd23f', '#ff8fa3', '#7bf1d3', '#c77dff'];
    let col = cols[i % 4];
    if (has('stringBulb') && i === 5) col = '#4a90d9';
    circ(c, x, y + 8, 6.5, col); circ(c, x, y + 8, 12, 'rgba(255,220,120,.16)');
  }
  // tent
  poly(c, [[318, 444], [404, 282], [492, 444]], '#e76f51');
  poly(c, [[404, 282], [492, 444], [440, 444]], '#d95f43');
  poly(c, [[368, 444], [404, 348], [442, 444]], '#7a3b2e');
  poly(c, [[386, 444], [404, 378], [424, 444]], has('tentLight') ? '#4a2c22' : '#ffd97a');
  line(c, 404, 282, 404, 262, '#6b4632', 5);
  poly(c, [[404, 262], [404, 278], [428, 270]], '#ffd23f');
  line(c, 330, 444, 292, 470, 'rgba(255,255,255,.5)', 2.4);
  line(c, 482, 444, 520, 470, 'rgba(255,255,255,.5)', 2.4);
  // campfire
  const fl = Math.sin(t * 9) * 4;
  ell(c, 300, 430, 62, 16, 'rgba(0,0,0,.3)');
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    ell(c, 300 + Math.cos(a) * 46, 424 + Math.sin(a) * 13, 11, 8, '#7d8a99');
  }
  line(c, 268, 424, 330, 410, '#7a4a2b', 11);
  line(c, 332, 424, 272, 412, '#8a5a33', 11);
  poly(c, [[300, 352 + fl], [326, 408], [274, 408]], '#ff7b33');
  poly(c, [[300, 374 - fl], [318, 410], [282, 410]], '#ffb703');
  poly(c, [[300, 392 + fl * 0.5], [310, 412], [290, 412]], '#ffe66d');
  circ(c, 300, 398, 66, 'rgba(255,150,60,.14)');
  if (!has('logCount')) line(c, 266, 438, 334, 418, '#6b4632', 11);
  // mug on a stump, backpack, mushrooms
  c.fillStyle = '#7a4a2b'; c.fillRect(248, 442, 42, 34);
  ell(c, 269, 442, 21, 7, '#c98d5e');
  rr(c, 256, 416, 24, 26, 5); c.fillStyle = has('mug') ? '#c77dff' : '#e63946'; c.fill();
  c.strokeStyle = has('mug') ? '#c77dff' : '#e63946'; c.lineWidth = 5;
  c.beginPath(); c.arc(284, 429, 8, -1.2, 1.2); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2.6;
  c.beginPath(); c.moveTo(264, 408); c.quadraticCurveTo(258, 396, 266, 386 + Math.sin(t * 2) * 2); c.stroke();
  rr(c, 452, 392, 54, 62, 16); c.fillStyle = '#2a9d8f'; c.fill();
  rr(c, 462, 380, 34, 22, 10); c.fillStyle = '#1f7a6e'; c.fill();
  if (!has('backpack')) { rr(c, 464, 416, 30, 28, 8); c.fillStyle = '#ffd23f'; c.fill(); }
  line(c, 452, 410, 506, 410, '#1f7a6e', 5);
  const shroom = (x, y, s) => {
    c.fillStyle = '#f4e3c1'; c.fillRect(x - 5 * s, y, 10 * s, 16 * s);
    c.fillStyle = '#e63946'; c.beginPath(); c.arc(x, y + 2, 16 * s, Math.PI, TAU); c.fill();
    circ(c, x - 6 * s, y - 6 * s, 3 * s, '#fff'); circ(c, x + 6 * s, y - 9 * s, 2.4 * s, '#fff');
  };
  shroom(128, 446, 1); shroom(172, 456, 0.75);
  if (!has('mushrooms')) shroom(150, 438, 0.9);
  for (let i = 0; i < 12; i++) {
    const x = (i * 97 + Math.sin(t + i) * 14 + 568) % 568;
    const y = 300 + ((i * 53) % 150) + Math.cos(t * 1.3 + i) * 8;
    circ(c, x, y, 2.6, 'rgba(255,240,150,.9)');
  }
}

// ----------------------------------------------------------------- market
function paintMarket(c, has, t) {
  skyGrad(c, [[0, '#8fd8f2'], [0.6, '#d8f4ff'], [1, '#fff3d6']]);
  circ(c, 70, 66, 30, '#ffd23f'); cloud(c, 220, 58, 0.8); cloud(c, 520, 44, 0.6);
  // back buildings + clock tower
  c.fillStyle = '#f2c6a0'; c.fillRect(0, 150, 150, 220);
  c.fillStyle = '#e8a2b4'; c.fillRect(150, 180, 130, 190);
  c.fillStyle = '#a8c8ec'; c.fillRect(492, 170, 76, 200);
  c.fillStyle = 'rgba(255,255,255,.75)';
  for (let x = 18; x < 140; x += 42) for (let y = 180; y < 330; y += 56) c.fillRect(x, y, 24, 32);
  for (let x = 168; x < 270; x += 42) for (let y = 206; y < 330; y += 56) c.fillRect(x, y, 24, 32);
  c.fillStyle = '#e9d8b8'; c.fillRect(414, 96, 76, 300);
  poly(c, [[406, 100], [452, 40], [498, 100]], '#7a4a8c');
  circ(c, 452, 110, 30, '#fff7e8');
  c.strokeStyle = '#22304a'; c.lineWidth = 4;
  c.beginPath(); c.arc(452, 110, 30, 0, TAU); c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    line(c, 452 + Math.cos(a) * 24, 110 + Math.sin(a) * 24,
      452 + Math.cos(a) * 28, 110 + Math.sin(a) * 28, '#22304a', 2.4);
  }
  if (has('clockHands')) {
    line(c, 452, 110, 452, 88, '#22304a', 5); line(c, 452, 110, 470, 118, '#22304a', 4);
  } else {
    line(c, 452, 110, 438, 94, '#22304a', 5); line(c, 452, 110, 452, 132, '#22304a', 4);
  }
  circ(c, 452, 110, 4, '#e63946');
  // bunting + lantern
  c.strokeStyle = 'rgba(34,48,74,.5)'; c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(0, 120); c.quadraticCurveTo(200, 180, 414, 118); c.stroke();
  const cols = ['#ff6b5e', '#ffd23f', '#1fb6a6', '#c77dff', '#4a90d9'];
  for (let i = 0; i < 12; i++) {
    const u = (i + 0.5) / 12, x = 414 * u, y = 120 + 60 * 2 * u * (1 - u) - 2 * u;
    poly(c, [[x - 11, y], [x + 11, y], [x, y + 24]], cols[i % 5]);
  }
  line(c, 250, 84, 250, 104, '#22304a', 3);
  rr(c, 236, 104, 28, 36, 9);
  c.fillStyle = has('lantern') ? '#8d99ae' : '#ffb703'; c.fill();
  if (!has('lantern')) circ(c, 250, 122, 30, 'rgba(255,183,3,.25)');
  // cobblestones
  c.fillStyle = '#d9c7a7'; c.fillRect(0, 448, 568, 52);
  c.strokeStyle = 'rgba(140,110,70,.45)'; c.lineWidth = 2;
  for (let x = 10; x < 568; x += 46) { c.beginPath(); c.arc(x, 478, 20, Math.PI, TAU); c.stroke(); }
  // fruit stall
  c.fillStyle = '#8a5a33'; c.fillRect(52, 300, 10, 150); c.fillRect(218, 300, 10, 150);
  for (let i = 0; i < 6; i++) {
    if (has('awning') && i === 2) continue;
    c.fillStyle = i % 2 ? '#fff7e8' : '#e63946';
    c.beginPath();
    c.moveTo(36 + i * 35, 226); c.lineTo(71 + i * 35, 226);
    c.lineTo(62 + i * 35, 178); c.lineTo(48 + i * 35, 178); c.closePath(); c.fill();
    circ(c, 53 + i * 35, 228, 17, i % 2 ? '#fff7e8' : '#e63946');
  }
  c.fillStyle = '#a9714b'; c.fillRect(44, 384, 196, 66);
  const oranges = [[92, 366], [122, 358], [152, 366], [182, 358], [107, 340], [137, 334], [167, 340], [137, 316]];
  (has('orangePile') ? oranges.slice(0, 5) : oranges).forEach(([x, y]) => {
    circ(c, x, y, 16, '#ff922b'); ell(c, x + 6, y - 14, 7, 3.6, '#2fbf71', -0.5);
  });
  [[70, 372, '#e63946'], [204, 372, '#ffd23f']].forEach(([x, y, col]) => circ(c, x, y, 15, col));
  // bakery stall
  c.fillStyle = '#8a5a33'; c.fillRect(262, 292, 10, 158); c.fillRect(398, 292, 10, 158);
  for (let i = 0; i < 5; i++) {
    c.fillStyle = i % 2 ? '#fff7e8' : '#2a9d8f';
    c.beginPath();
    c.moveTo(250 + i * 34, 262); c.lineTo(284 + i * 34, 262);
    c.lineTo(276 + i * 34, 220); c.lineTo(258 + i * 34, 220); c.closePath(); c.fill();
  }
  rr(c, 288, 178, 84, 58, 10); c.fillStyle = '#fff7e8'; c.fill();
  c.strokeStyle = '#8a5a33'; c.lineWidth = 4; rr(c, 288, 178, 84, 58, 10); c.stroke();
  if (!has('signPretzel')) {
    c.strokeStyle = '#c98d5e'; c.lineWidth = 9;
    c.beginPath(); c.arc(330, 204, 17, 0, TAU); c.stroke();
    line(c, 318, 192, 342, 218, '#c98d5e', 7); line(c, 342, 192, 318, 218, '#c98d5e', 7);
    circ(c, 322, 196, 2.2, '#fff'); circ(c, 338, 210, 2.2, '#fff'); circ(c, 330, 222, 2.2, '#fff');
  }
  c.fillStyle = '#a9714b'; c.fillRect(256, 392, 158, 58);
  c.fillStyle = '#c98d5e'; c.fillRect(264, 368, 142, 10);
  const loaves = [[292, 352], [368, 352], [311, 326], [349, 326], [330, 352]];
  (has('breadCount') ? loaves.slice(0, 4) : loaves).forEach(([x, y]) => {
    ell(c, x, y, 19, 13, '#e0a458');
    line(c, x - 8, y - 6, x - 2, y + 2, '#b97e35', 2.6);
    line(c, x + 2, y - 7, x + 8, y + 1, '#b97e35', 2.6);
  });
  // balloons, bicycle, cat, flower pot
  const sway = Math.sin(t * 1.2) * 4;
  line(c, 512, 330, 500 + sway, 262, 'rgba(34,48,74,.6)', 2);
  line(c, 512, 330, 524 + sway, 256, 'rgba(34,48,74,.6)', 2);
  ell(c, 500 + sway, 238, 20, 25, '#ff6b5e');
  if (!has('balloons')) ell(c, 528 + sway, 230, 19, 24, '#c77dff');
  ell(c, 512 + sway, 212, 18, 23, '#ffd23f');
  c.strokeStyle = '#33506e'; c.lineWidth = 5;
  c.beginPath(); c.arc(66, 452, 24, 0, TAU); c.stroke();
  c.beginPath(); c.arc(138, 452, 24, 0, TAU); c.stroke();
  line(c, 66, 452, 100, 412, '#e63946', 6); line(c, 100, 412, 138, 452, '#e63946', 6);
  line(c, 66, 452, 104, 452, '#e63946', 6); line(c, 104, 452, 100, 412, '#e63946', 6);
  line(c, 132, 452, 126, 404, '#33506e', 5);
  line(c, 112, 402, 142, 402, '#33506e', 5);
  line(c, 92, 408, 110, 408, '#6b4632', 7);
  if (!has('bicycleBell')) { circ(c, 124, 396, 9, '#ffd23f'); circ(c, 124, 390, 4, '#f5b921'); }
  cat(c, 452, 442, '#f4f1de', '#ffe8c9');
  if (!has('catScarf')) {
    c.strokeStyle = '#e63946'; c.lineWidth = 9;
    c.beginPath(); c.arc(466, 424, 13, 0.2, 2.6); c.stroke();
    c.fillStyle = '#e63946'; c.fillRect(472, 430, 11, 26);
  }
  poly(c, [[504, 452], [536, 452], [530, 478], [510, 478]],
    has('flowerPot') ? '#2a9d8f' : '#c75146');
  flower(c, 520, 434, '#ff8fa3', 0.9); flower(c, 504, 442, '#ffd23f', 0.7);
}

// ------------------------------------------------------------------- reef
function fish(c, x, y, s, body, fin, flip = 1) {
  c.save(); c.translate(x, y); c.scale(flip * s, s);
  ell(c, 0, 0, 34, 19, body);
  poly(c, [[-30, 0], [-52, -18], [-52, 18]], fin);
  poly(c, [[-4, -16], [12, -30], [18, -13]], fin);
  ell(c, 6, 8, 16, 8, 'rgba(255,255,255,.35)');
  circ(c, 20, -4, 4.4, '#fff'); circ(c, 21, -4, 2.4, '#22304a');
  c.restore();
}
function paintReef(c, has, t) {
  skyGrad(c, [[0, '#37b6d9'], [0.55, '#1d7fa8'], [1, '#0f4c75']]);
  [[60, 90], [210, 70], [380, 110]].forEach(([x, w]) =>
    poly(c, [[x, 0], [x + w, 0], [x + w + 90, 500], [x + 40, 500]], 'rgba(255,255,220,.10)'));
  ell(c, 284, 520, 380, 70, '#f2dfae');
  ell(c, 90, 486, 120, 34, '#e8d194'); ell(c, 500, 492, 130, 36, '#e8d194');
  // turtle
  const tx = 168 + Math.sin(t * 0.7) * 8, ty = 176 + Math.cos(t * 0.9) * 5;
  ell(c, tx - 52, ty + 26, 20, 10, '#57b96a', 0.7);
  ell(c, tx + 48, ty + 28, 20, 10, '#57b96a', -0.7);
  ell(c, tx, ty, 58, 40, '#2f8f4e');
  ell(c, tx, ty - 4, 46, 30, '#57b96a');
  const spots = [[-24, -14], [4, -20], [26, -8], [-8, 4], [18, 10]];
  spots.forEach(([dx, dy], i) => {
    if (has('turtleSpot') && i === 1) return;
    circ(c, tx + dx, ty + dy, 9, '#2f8f4e');
  });
  circ(c, tx + 66, ty - 8, 17, '#7ed491');
  circ(c, tx + 72, ty - 13, 3.4, '#22304a');
  ell(c, tx + 78, ty - 2, 5, 3, '#ffab91');
  // jellyfish
  const jx = 452, jy = 140 + Math.sin(t * 1.1) * 7;
  const jcol = has('jellyfish') ? '#4a90d9' : '#ff8fc7';
  c.fillStyle = jcol; c.beginPath(); c.arc(jx, jy, 34, Math.PI, TAU); c.fill();
  ell(c, jx, jy + 2, 34, 10, jcol);
  circ(c, jx - 12, jy - 16, 6, 'rgba(255,255,255,.55)');
  circ(c, jx + 12, jy - 22, 4.5, 'rgba(255,255,255,.55)');
  c.strokeStyle = jcol; c.lineWidth = 5; c.lineCap = 'round';
  for (let i = -2; i <= 2; i++) {
    c.beginPath(); c.moveTo(jx + i * 13, jy + 8);
    c.quadraticCurveTo(jx + i * 13 + Math.sin(t * 2 + i) * 8, jy + 34, jx + i * 13, jy + 58);
    c.stroke();
  }
  circ(c, jx - 10, jy - 6, 3, '#22304a'); circ(c, jx + 10, jy - 6, 3, '#22304a');
  // striped fish + little school
  const fx = 330 + Math.sin(t * 0.8) * 6;
  fish(c, fx, 250, 1.15, '#ffb703', '#fb8500');
  c.save(); c.beginPath(); c.ellipse(fx, 250, 39, 22, 0, 0, TAU); c.clip();
  c.fillStyle = '#22304a';
  c.fillRect(fx - 22, 222, 11, 56);
  if (!has('fishStripe')) c.fillRect(fx + 2, 222, 11, 56);
  c.restore();
  const school = [[64, 262], [104, 282], [70, 312], [118, 318], [90, 290]];
  school.forEach(([x, y], i) => {
    if (has('smallFish') && i === 4) return;
    fish(c, x + Math.sin(t * 1.4 + i) * 4, y, 0.42, '#7bf1d3', '#1fb6a6');
  });
  fish(c, 470, 268, 0.7, '#c77dff', '#9d4edd', -1);
  fish(c, 250, 350, 0.6, '#ff8fa3', '#ff5d8f');
  // bubbles
  const bubbles = [[232, 140, 10], [254, 108, 13], [276, 142, 8], [244, 76, 7], [282, 92, 6]];
  bubbles.forEach(([x, y, r], i) => {
    if (has('bubbles') && i >= 3) return;
    const yy = y - ((t * 14 + i * 9) % 26);
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2.4;
    c.beginPath(); c.arc(x, yy, r, 0, TAU); c.stroke();
    circ(c, x - r * 0.35, yy - r * 0.35, r * 0.24, 'rgba(255,255,255,.8)');
  });
  // coral + seaweed
  const coral = (x, y, col, s = 1) => {
    line(c, x, y, x, y - 52 * s, col, 12 * s);
    line(c, x, y - 30 * s, x - 26 * s, y - 58 * s, col, 9 * s);
    line(c, x, y - 38 * s, x + 24 * s, y - 68 * s, col, 9 * s);
    circ(c, x, y - 56 * s, 8 * s, col); circ(c, x - 28 * s, y - 62 * s, 7 * s, col);
    circ(c, x + 26 * s, y - 72 * s, 7 * s, col);
  };
  coral(52, 470, '#ff6b5e'); coral(210, 482, '#ff8fc7', 0.8);
  coral(520, 402, has('coralBranch') ? '#1fb6a6' : '#ff922b', 0.95);
  c.strokeStyle = '#2fbf71'; c.lineWidth = 8; c.lineCap = 'round';
  [140, 160, 392, 412].forEach((x, i) => {
    c.beginPath(); c.moveTo(x, 486);
    c.quadraticCurveTo(x + Math.sin(t * 1.5 + i) * 12, 430, x + Math.sin(t + i) * 16, 392);
    c.stroke();
  });
  // clam + pearl, starfish, chest, anchor
  if (has('clamPearl')) {
    ell(c, 120, 448, 42, 20, '#9d6bc9'); ell(c, 120, 440, 42, 18, '#b388d9');
  } else {
    ell(c, 120, 452, 42, 18, '#9d6bc9');
    c.save(); c.translate(82, 448); c.rotate(-0.55);
    ell(c, 36, -6, 42, 17, '#b388d9');
    c.strokeStyle = 'rgba(90,50,140,.5)'; c.lineWidth = 3;
    [-18, 0, 18].forEach((dx) => { c.beginPath(); c.arc(36 + dx, -6, 13, Math.PI, TAU); c.stroke(); });
    c.restore();
    circ(c, 122, 438, 12, '#fff7e8'); circ(c, 117, 433, 4, '#ffffff');
  }
  if (!has('starfish')) star(c, 300, 452, 24, '#ff922b', -Math.PI / 2 + 0.3);
  star(c, 196, 466, 16, '#ff6b5e', 0.4);
  c.fillStyle = '#7a4a2b'; c.fillRect(408, 424, 92, 52);
  c.strokeStyle = '#5d3820'; c.lineWidth = 4; c.strokeRect(408, 424, 92, 52);
  if (has('chestGems')) {
    c.fillStyle = '#8a5a33'; c.beginPath(); c.arc(454, 424, 46, Math.PI, TAU); c.fill();
    c.strokeStyle = '#5d3820'; c.stroke();
  } else {
    c.save(); c.translate(408, 424); c.rotate(-0.9);
    c.fillStyle = '#8a5a33'; c.beginPath(); c.arc(46, 0, 46, Math.PI, TAU); c.fill(); c.restore();
    circ(c, 430, 420, 10, '#ffd23f'); circ(c, 454, 412, 12, '#ffe66d'); circ(c, 478, 420, 10, '#ffd23f');
    poly(c, [[442, 404], [454, 390], [466, 404], [454, 416]], '#7bf1d3');
    circ(c, 468, 406, 6, '#ff8fc7');
  }
  rr(c, 444, 434, 20, 24, 5); c.fillStyle = '#ffd23f'; c.fill();
  circ(c, 454, 444, 4, '#7a4a2b');
  c.strokeStyle = '#5d6b7a'; c.lineWidth = 9; c.lineCap = 'round';
  line(c, 372, 408, 372, 470, '#5d6b7a', 9);
  c.beginPath(); c.arc(372, 402, 11, 0, TAU); c.stroke();
  c.beginPath(); c.arc(372, 446, 30, Math.PI * 0.1, Math.PI * 0.9); c.stroke();
  if (!has('anchorRust')) ell(c, 372, 448, 13, 9, '#c96f3b', 0.4);
}

// --------------------------------------------------------------- festival
function paintFestival(c, has, t) {
  skyGrad(c, [[0, '#1b2450'], [0.6, '#3a2a6b'], [1, '#6b3a7a']]);
  for (let i = 0; i < 60; i++) circ(c, (i * 89) % 568, (i * 41) % 230, 1.5, 'rgba(255,255,255,.7)');
  // fireworks
  const burst = (x, y, col, shape) => {
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU, r1 = shape === 'ring' ? 30 : 14, r2 = 46;
      line(c, x + Math.cos(a) * r1, y + Math.sin(a) * r1,
        x + Math.cos(a) * r2, y + Math.sin(a) * r2, col, 3.4);
      circ(c, x + Math.cos(a) * (r2 + 6), y + Math.sin(a) * (r2 + 6), 3, col);
    }
    circ(c, x, y, 5, '#fff7e8');
  };
  burst(96, 96, '#ffd23f', has('firework') ? 'star' : 'ring');
  burst(190, 60, '#ff8fc7', 'ring');
  // moon + hat
  circ(c, 492, 70, 30, '#f7ead1'); circ(c, 476, 58, 27, '#232a5c');
  if (!has('moonHat')) {
    poly(c, [[492, 34], [514, 34], [503, 8]], '#7a4a8c');
    ell(c, 503, 36, 17, 5, '#5d3570'); star(c, 503, 24, 6, '#ffd23f');
  }
  // ferris wheel
  const wx = 478, wy = 232;
  c.strokeStyle = 'rgba(255,247,232,.85)'; c.lineWidth = 4;
  c.beginPath(); c.arc(wx, wy, 86, 0, TAU); c.stroke();
  c.beginPath(); c.arc(wx, wy, 58, 0, TAU); c.stroke();
  line(c, wx, wy, wx - 46, 420, '#8d99ae', 7); line(c, wx, wy, wx + 46, 420, '#8d99ae', 7);
  const cabinCols = ['#ff6b5e', '#ffd23f', '#1fb6a6', '#c77dff', '#4a90d9', '#ff8fc7', '#7bf1d3', '#ffb703'];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + Math.sin(t * 0.25) * 0.02;
    const x = wx + Math.cos(a) * 86, y = wy + Math.sin(a) * 86;
    line(c, wx, wy, x, y, 'rgba(255,247,232,.5)', 2.4);
    let col = cabinCols[i];
    if (has('ferrisCabin') && i === 6) col = '#e63946';
    rr(c, x - 15, y - 4, 30, 26, 8); c.fillStyle = col; c.fill();
    c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(x - 9, y + 2, 18, 10);
  }
  circ(c, wx, wy, 10, '#ffd23f');
  // clocktower
  c.fillStyle = '#8a6bb8'; c.fillRect(232, 150, 104, 300);
  c.fillStyle = '#7557a3'; c.fillRect(232, 150, 18, 300);
  poly(c, [[220, 156], [284, 62], [348, 156]], '#4a3570');
  line(c, 284, 62, 284, 34, '#ffd23f', 4);
  poly(c, [[284, 34], [284, 54], [312, 44]], has('towerFlag') ? '#1fb6a6' : '#ff6b5e');
  circ(c, 284, 118, 40, '#fff7e8');
  c.strokeStyle = '#22304a'; c.lineWidth = 5;
  c.beginPath(); c.arc(284, 118, 40, 0, TAU); c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    line(c, 284 + Math.cos(a) * 31, 118 + Math.sin(a) * 31,
      284 + Math.cos(a) * 36, 118 + Math.sin(a) * 36, '#22304a', 3);
  }
  if (has('clockFace')) {
    line(c, 284, 118, 306, 104, '#22304a', 6); line(c, 284, 118, 284, 146, '#22304a', 5);
  } else {
    line(c, 284, 118, 266, 98, '#22304a', 6); line(c, 284, 118, 310, 126, '#22304a', 5);
  }
  circ(c, 284, 118, 5, '#e63946');
  c.fillStyle = '#6b4f96'; c.fillRect(188, 262, 46, 188);
  rr(c, 196, 278, 30, 44, 13);
  c.fillStyle = has('windowGlow') ? '#3a2a5e' : '#ffe66d'; c.fill();
  rr(c, 262, 380, 44, 70, 20); c.fillStyle = '#4a3570'; c.fill();
  // bunting + festoon lights
  c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(0, 220); c.quadraticCurveTo(130, 292, 232, 238); c.stroke();
  const cols = ['#ff6b5e', '#ffd23f', '#1fb6a6', '#c77dff', '#4a90d9'];
  for (let i = 0; i < 8; i++) {
    const u = (i + 0.5) / 8, x = 232 * u, y = 220 + 72 * 2 * u * (1 - u) + 18 * u;
    poly(c, [[x - 12, y], [x + 12, y], [x, y + 26]], (has('bunting') && i === 4) ? '#ffffff' : cols[i % 5]);
  }
  c.beginPath(); c.moveTo(336, 262); c.quadraticCurveTo(420, 330, 540, 276); c.stroke();
  for (let i = 0; i <= 8; i++) {
    const u = i / 8, x = 336 + 204 * u, y = 262 + 68 * 2 * u * (1 - u) + 14 * u;
    const out = has('stringLights') && i === 3;
    circ(c, x, y + 9, 7, out ? '#5d6b7a' : '#ffd23f');
    if (!out) circ(c, x, y + 9, 13, 'rgba(255,210,63,.18)');
  }
  // ground, cocoa stall, crowd
  c.fillStyle = '#2c2150'; c.fillRect(0, 448, 568, 52);
  c.fillStyle = '#7a4a2b'; c.fillRect(36, 404, 148, 52);
  for (let i = 0; i < 5; i++) {
    c.fillStyle = i % 2 ? '#fff7e8' : '#c7517c';
    c.beginPath();
    c.moveTo(28 + i * 33, 356); c.lineTo(61 + i * 33, 356);
    c.lineTo(54 + i * 33, 322); c.lineTo(36 + i * 33, 322); c.closePath(); c.fill();
  }
  rr(c, 72, 356, 76, 48, 9); c.fillStyle = '#fff7e8'; c.fill();
  c.strokeStyle = '#8a5a33'; c.lineWidth = 4; rr(c, 72, 356, 76, 48, 9); c.stroke();
  if (!has('stallSign')) star(c, 110, 380, 15, '#f5b921');
  else { circ(c, 110, 380, 11, '#c98d5e'); }
  [58, 84, 136, 160].forEach((x) => {
    rr(c, x, 416, 16, 20, 4); c.fillStyle = '#ff8fa3'; c.fill();
  });
  // drummer + drum
  circ(c, 300, 404, 15, '#f2c094');
  poly(c, [[284, 394], [316, 394], [300, 372]], '#1fb6a6');
  c.fillStyle = '#4a90d9'; c.fillRect(286, 418, 28, 34);
  line(c, 288, 426, 268, 442, '#f2c094', 7); line(c, 312, 426, 332, 442, '#f2c094', 7);
  line(c, 268, 442, 258, 428, '#c98d5e', 4); line(c, 332, 442, 342, 428, '#c98d5e', 4);
  ell(c, 300, 452, 30, 20, has('drum') ? '#2a9d8f' : '#e63946');
  ell(c, 300, 440, 30, 11, '#fff7e8');
  // balloon dog + festival cat
  const dog = '#ff8fc7';
  ell(c, 420, 438, 26, 15, dog); circ(c, 448, 424, 14, dog);
  ell(c, 462, 430, 12, 8, dog);
  if (!has('balloonDog')) ell(c, 442, 406, 7, 14, dog, -0.3);
  ell(c, 434, 410, 6, 12, dog, 0.3);
  line(c, 404, 450, 400, 468, dog, 8); line(c, 436, 450, 440, 468, dog, 8);
  line(c, 396, 432, 380, 418, dog, 7);
  circ(c, 452, 420, 2.6, '#22304a');
  cat(c, 180, 452, '#5d6b7a', '#dfe6ee');
  if (!has('catBow')) {
    poly(c, [[196, 420], [182, 410], [184, 428]], '#ff6b5e');
    poly(c, [[196, 420], [210, 410], [208, 428]], '#ff6b5e');
    circ(c, 196, 420, 5, '#e63946');
  }
}

const PAINTERS = {
  cottage: paintCottage, snow: paintSnow, harbor: paintHarbor, camp: paintCamp,
  market: paintMarket, reef: paintReef, festival: paintFestival,
};

// Paint one panel. `variant` is 'left' (original) or 'right' (the twin,
// with every difference flag on).
export function paintScene(c, levelDef, variant, t) {
  const flags = variant === 'right'
    ? new Set(levelDef.diffs.map((d) => d.key)) : new Set();
  c.save();
  c.beginPath(); c.rect(0, 0, 568, 500); c.clip();
  PAINTERS[levelDef.id](c, (k) => flags.has(k), t);
  c.restore();
}
