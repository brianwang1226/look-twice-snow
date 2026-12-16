// Look Twice: Second Glance — synthesised WebAudio sounds. No files, no network.
let ctx = null, muted = false;
export const setMuted = (m) => { muted = m; };
export const isMuted = () => muted;

function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const a = ac(); if (!a || muted) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = freq;
  const t0 = a.currentTime + at;
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(a.destination);
  o.start(t0); o.stop(t0 + dur + 0.05);
}
export const sfx = {
  click: () => tone(660, 0, 0.09, 'triangle', 0.08),
  blink: () => { tone(1046, 0, 0.07, 'square', 0.035); tone(784, 0.08, 0.07, 'square', 0.035); },
  find: (streak = 1) => {
    const base = 523 * Math.pow(1.059, Math.min(streak - 1, 8));
    tone(base, 0, 0.22, 'sine', 0.18);
    tone(base * 1.25, 0.07, 0.22, 'sine', 0.16);
    tone(base * 1.5, 0.14, 0.34, 'triangle', 0.16);
  },
  wrong: () => { tone(160, 0, 0.22, 'sawtooth', 0.07); tone(120, 0.05, 0.26, 'sawtooth', 0.06); },
  already: () => tone(440, 0, 0.12, 'triangle', 0.08),
  hint: () => { tone(880, 0, 0.18, 'sine', 0.1); tone(1174, 0.09, 0.24, 'sine', 0.1); tone(1568, 0.18, 0.3, 'sine', 0.08); },
  tick: () => tone(980, 0, 0.06, 'square', 0.035),
  complete: () => [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.42, 'triangle', 0.16)),
  timeup: () => [392, 330, 262].forEach((f, i) => tone(f, i * 0.2, 0.4, 'triangle', 0.13)),
};
