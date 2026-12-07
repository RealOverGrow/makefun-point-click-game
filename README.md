# The Clockmaker's Last Key

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/RealOverGrow/makefun-point-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/RealOverGrow/makefun-point-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**The Clockmaker's Last Key** — an original point-and-click adventure, built
for the make.fun best point and click game bounty. The clockmaker's shop has
been silent for forty years. You are Mira, the apprentice. Old Tobin
remembers when the shop sang — find the brass winding key, wake the
grandfather clock, and return its lost cogwheel so the music box plays again.
100% offline, no sign-up, no network — just open and play.

## Your first 60 seconds

1. The shop opens mid-scene: Tobin worries by the clock, the workbench
   drawer glints, the grandfather clock stands still at 11:58.
2. Click the **workbench drawer** (or press `1`) — the brass winding key
   is yours. Score +100, and Tobin remembers you found it.
3. Click the **grandfather clock** (or press `2`) — the key turns, the
   clock chimes, and a cogwheel drops into your palm. Score +100.
4. Click **Old Tobin** (or press `3`) — he fits the cog into the music
   box, the shop ticks again, and you win. Score +100 plus a time bonus.

Wrong order? The game answers at once: the clock tells you it needs its
key, Tobin hints at the drawer, and every line changes with what you have
already done. There is no losing — only a faster, cleaner win.

## Controls

- **Mouse:** hover a glowing hotspot to see what it does, click to use it.
- **Keyboard:** `1` drawer, `2` clock, `3` Tobin, `Enter` use, `Esc` clear.
- **Sound:** synthesized chimes and the music box (WebAudio, no files).

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in desktop Chrome. Or open
`game/index.html` directly from this repo — every file the game loads sits
under `game/`, and nothing is fetched over the network.

## Files

- `game/index.html` — the game page (canvas 1280×720)
- `game/src/main.js` — boot, `?shot=` staged states, render loop
- `game/src/state.js` — puzzle stages, inventory, score, dialogue logic
- `game/src/scene.js` — the painted workshop: window, shelves, bench, clock, Mira & Tobin
- `game/src/dialogue.js` — the three hotspots and their hover text
- `game/src/hud.js` — score/time/objectives bar, dialogue bar, inventory strip
- `game/src/input.js` — mouse + keyboard
- `game/src/audio.js` — synthesized sounds
- `main.ts` — copies `game/` + `screenshots/` to the output dir and writes `dossier.json`
- `screenshots/` — 4 real renders of the game's own code (cover first)

## License

MIT — see [LICENSE](LICENSE).
