# Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/625louis/spot-the-repository/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/625louis/spot-the-repository/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A complete, original spot-the-difference game that plays offline in a desktop
browser from its own files. No network requests, no build step.

## Play

Open `game/index.html` in a desktop browser (Chrome recommended), or run:

```sh
node main.ts
```

which copies the playable game into `out/` and prints where to open it.

## Features

- 5 hand-made levels: Park Picnic, Seaside Cottage, Snowy Town,
  Underwater World, and Space Party — 5 differences each
- Side-by-side scenes with animated decoration (drifting clouds, snowfall,
  rising bubbles, twinkling stars)
- 3 difficulty modes (120s / 90s / 60s) with score multipliers
- Combo streaks, +2s time bonus per find, wrong-click time penalty
- 3 hints per level, pause with screen blur, sound effects (mutable)
- Level-complete and game-complete panels with score, accuracy and
  a persistent best score
- 3-star rating per level (speed + no-hint bonus), a 15-star total and
  an end-of-game grade title from Eye Rookie to Eagle-Eye Master
- Keyboard shortcuts: H for hint, P to pause, R to restart
- Keyboard-and-mouse friendly desktop layout; also works on mobile

## Layout

- `game/index.html` — the whole game (HTML/CSS/JS in one file)
- `main.ts` — Node 22 entry point that writes the game to `out/`
- `screenshots/` — screenshots of the game running

## License

MIT — see `LICENSE`.
