# Look Twice: Second Glance — Spot the Difference

A spot-the-difference game for the make.fun bounty
[Make the best spot the difference game](https://make.fun/c/best-spot-the-difference-game-20261216-0400).

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/brianwang1226/look-twice-snow/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/brianwang1226/look-twice-snow/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Two pictures side by side. One is the original, one is its twin — and the
twin is lying about a handful of details. A snowman swapped his scarf, a
gull went missing, the clock tells a different time. Tap each change on
either picture before the clock runs out: gold rings mark what you found,
the counter tells you how many are still hiding, and every find tells you
what changed. Stuck? Hold **B** to blink-compare — both panels flicker
between original and twin, and the details that changed seem to jump.

## The seven picture pairs

1. **Cottage Garden** — 8 differences in the morning sun
2. **Snowy Village** — 10 differences at blue hour, snow falling
3. **Harbor at Dusk** — 9 differences among boats and gulls
4. **Moonlit Campsite** — 9 differences by firelight
5. **Bakery Street Market** — 10 differences between the stalls
6. **The Coral Reef** — 10 differences under the lagoon
7. **Clocktower Festival** — 12 differences in the fireworks

68 differences in all, every scene painted in code — no images, no network.
Animated details share one clock on both panels, so movement itself is
never a difference and blink-compare stays fair.

## Play

Run with `node main.ts` to hand the game in (it writes game/, screenshots/
and dossier.json to `/output`), or play it locally:

```
node serve.ts
# open http://localhost:8080
```

Tap / click a difference on either picture · wrong taps cost 5 seconds ·
**B** (hold) or the Blink button — blink-compare · **H** — hint (a glowing
ring, 3 per picture) · **Z** — magnifying lens · **P** — pause · **R** —
restart · **M** — mute · arrow keys move a crosshair, **Tab** switches
picture, **Enter** marks. Quick finds build a streak bonus; finishing fast
with few mistakes earns three stars and unlocks the next pair. Three
difficulties: Relaxed, Classic, Sharp Eyes. Progress, stars and best
scores are saved in the browser.

Sounds are synthesised WebAudio; no audio files, no library.

## Structure

- `game/src/config.js` — tuning, layout, palette
- `game/src/scenes.js` — the seven picture sets and every difference
- `game/src/world.js` — the rules: taps, hints, clock, streaks, stars
- `game/src/painters.js` — the seven hand-drawn scenes, painted twice
- `game/src/render.js` — HUD, counters, markers, menus, lens, blink-compare
- `game/src/input.js` — mouse, touch and keyboard
- `game/src/audio.js` — synthesised sounds
- `game/src/shots.js` — deterministic screenshot scenes
- `game/src/main.js` — boot, loop, saved progress
