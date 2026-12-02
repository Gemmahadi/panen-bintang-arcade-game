# Panen Bintang — Star Harvest Arcade

An original arcade catch game for the make.fun bounty
**"Make the best arcade game"** (`best-arcade-game-20261201-2000`).

Move the woven basket under the night sky and catch the star-fruit
raining down. Dodge the rotten ones — catching one costs a life, and
letting a star hit the ground costs a life too. Chain catches for
combos (up to x3 points), grab golden stars for 50, and clear waves
for a bonus. Three lives. Game over shows the final score.

## How to play

- **Move:** mouse, or ← → / A D
- **Start / restart:** click, or Enter (R after game over)
- **Pause:** P — **Mute:** M

## HUD

- Score at the top, lives (hearts) top-left, wave number top-right,
  combo under the score, game over with the final score and best.

## Files

- `game/index.html` — the whole game, one file, no network, no
  external assets. Every pixel is drawn on canvas, every sound is
  synthesised with WebAudio.
- `main.ts` — Node 22 assembler: copies `game/` + `screenshots/`
  into `$MAKEFUN_OUTPUT_DIR` and writes `dossier.json`.
- `screenshots/` — 4 real renders of the game running.
- `vendor/makefun-game.ts` — the kit's dossier builder, unchanged.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
# then open out/game/index.html in a desktop browser
```

MIT licensed. Built by GEMMA WORKS.
