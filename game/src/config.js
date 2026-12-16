// Look Twice: Second Glance — tuning, layout and palette. Constants only.
export const W = 1280, H = 800;
export const PANEL = { w: 568, h: 500, y: 168, leftX: 48, rightX: 664 };
export const HUD = { top: 0, height: 148 };
export const BOTTOM_Y = 692;
export const WRONG_TIME_PENALTY = 5;      // seconds lost on a wrong tap
export const WRONG_SCORE_PENALTY = 40;
export const HINT_SCORE_COST = 150;
export const HINTS_PER_LEVEL = 3;
export const FIND_BASE = 200;
export const COMBO_WINDOW = 6;            // seconds to keep a streak alive
export const BLINK_PERIOD = 0.45;         // seconds per blink-compare frame
export const FONT = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';
export const PALETTE = {
  ink: '#22304a', paper: '#fff7e8', panel: '#ffffff', gold: '#f5b921',
  coral: '#ff6b5e', teal: '#1fb6a6', sky: '#8fd8f2', night: '#1d2a52',
  good: '#2fbf71', bad: '#ff5252', muted: '#7a8699',
};
export const DIFFICULTY = {
  relaxed: { label: 'Relaxed', timeScale: 1.6, hintCost: 75 },
  classic: { label: 'Classic', timeScale: 1, hintCost: 150 },
  sharp:   { label: 'Sharp Eyes', timeScale: 0.72, hintCost: 250 },
};
