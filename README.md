[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/kev1n-debug/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/kev1n-debug/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

# The Last Lantern

A point-and-click adventure for the make.fun bounty
[best-point-and-click-game-20261206-2000](https://make.fun/c/best-point-and-click-game-20261206-2000)
— refer with code `qdy11j1e` if you enter through this repository.

Mira keeps the Greyhook lighthouse, and tonight its great lamp is dark.
The supply boat *Merryweather* comes at midnight. Light the lamp before
she reaches the rocks.

## How to play

Click around the cottage. Six things answer back: the **lantern**, the
**cupboard**, **Biscuit** the cat, the **mantel**, the **window**, and
**Mira** herself. Hover a hotspot to see its name; the glowing dot marks
everything you can click.

Three things hide in the room — an **oil can** in the cupboard, a **wick**
under Biscuit's paw, and **matches** on the mantel. Click an item in your
satchel to pick it up, then click a hotspot to use it there. The lamp only
wakes in story order: **wick, then oil, then a match**. Wrong uses get an
answer of their own — try the oil on Biscuit and see.

Biscuit remembers being petted. Mira's hints follow what you have already
done, so talk to her when you are stuck. When the lamp catches, the room
brightens, a beam sweeps the window, and the *Merryweather* turns for the
harbor. **Play again** starts a fresh night.

Keyboard: `1`, `2`, `3` select the oil can, wick, and matches; `Esc`
deselects; `Tab` and `Enter` work on every hotspot and button.

## Run it

No build step, no network, no sound. Serve the `game/` folder with any
static server and open `game/index.html` in desktop Chrome, for example:

```sh
cd game && python3 -m http.server 8080
```

then open <http://localhost:8080>.

## Files

- `game/index.html` — scene, hotspots, dialogue bar, satchel, win banner
- `game/css/style.css` — layout, hotspot glow, dark/lit states, sweeping beam
- `game/js/state.js` — game state, reset, and the win check
- `game/js/dialogue.js` — every dialogue line in the game
- `game/js/hotspots.js` — hotspot definitions and the puzzle chain
- `game/js/inventory.js` — the satchel: SVG icons, select, use on a hotspot
- `game/js/main.js` — init, wiring, win sequence, play again, screenshot states
- `game/assets/scene.jpg` — the painted cottage scene (1280x720)
- `main.ts` — hands the entry in: copies `game/` and `screenshots/` to
  `/output` and writes `/output/dossier.json` with `vendor/makefun-game.ts`
- `screenshots/` — 4 screenshots of the game, taken in a browser

## Build the dossier

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Run it twice and compare: both runs must write the same bytes.

## License

MIT — see [LICENSE](LICENSE).
