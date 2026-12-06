# The Last Lantern — build report (BOUNTY-2)

**Bounty:** best-point-and-click-game-20261206-2000 — Make the best point and
click game · $100 · 50 paid places · deadline 2026-12-07 20:00 UTC ·
Round 1 cutoff 2026-12-07 02:00 UTC
**Built:** 2026-12-07 ~03:00–03:30 WIB (20:00–20:30 UTC 6 Dec, inside the
competition window) · **Status:** ready for Kevin — ARENA scoring + submit
are top-level steps, not done here.

## What was built

Original storybook point-and-click adventure. Mira, keeper of the Greyhook
lighthouse, must light the dark lamp before the supply boat *Merryweather*
reaches the rocks at midnight. 6 hotspots, 3-item satchel (oil can, wick,
matches), puzzle chain wick → lantern, oil → lantern, matches → lantern =
win. NPC remembers (Biscuit purrs after being petted); Mira's hints follow
the puzzle state; every wrong use answers in story.

| File | Bytes | Job |
|---|---|---|
| game/index.html | 3,158 | scene, hotspots, dialogue bar, satchel, win banner |
| game/css/style.css | 6,921 | layout, hotspot glow, dark/lit states, sweeping beam |
| game/js/state.js | 923 | game state, reset, win check |
| game/js/dialogue.js | 4,636 | all 30 dialogue lines, `say()` |
| game/js/hotspots.js | 3,848 | hotspot defs + puzzle chain |
| game/js/inventory.js | 3,246 | satchel: SVG icons, select, use-on-hotspot |
| game/js/main.js | 3,263 | init, wiring, win sequence, play again, `?shot=` states |
| game/assets/scene.jpg | 289,602 | painted cottage scene, 1280x720 (JPG, from work/assets-src) |
| main.ts | ~6,300 | entrypoint: copy game/ + screenshots/ to /output, write dossier.json |
| vendor/makefun-game.ts | 56,282 | kit copy, unchanged (sha256 verified vs kit) |
| LICENSE | 1,112 | MIT (SPDX) |
| README.md | 3,199 | game, how to play, run, files; badges + referral qdy11j1e |
| .makefun/owner.json | 57 | wallet J2FRYmyuuVRnRR2XnWZtKWiRHN8YWo2ebK9RwN45ibCW (public address only) |
| screenshots/01-cover.jpg | 117,799 | opening: dark room, title, opening line, empty satchel |
| screenshots/02-cat.jpg | 116,295 | mid-game: cat petted, oil + wick in satchel |
| screenshots/03-lit.jpg | 218,570 | win: bright room, beam in window, win banner |
| screenshots/04-inventory.jpg | 116,937 | all 3 items in satchel, window line |
| **dossier.json (in /output)** | **788,452** | via buildDossier, byte-identical on rebuild |

Repo: `~/workspace/makefun/point-and-click-20261206/repo/` (local git only,
no GitHub repo created — that is Kevin's step at submit).

## Gate results (scripted, `work/validate.mjs`) — 29/29 PASS

- **G1** game_files: 11 entries, 315,845 bytes, index.html 3,158 bytes;
  /output 18 entries, 1,673,898 bytes; no symlinks; paths ≤1,000 bytes.
- **G2** references: no http/https/protocol-relative refs anywhere in game/;
  all refs local (`./assets/scene.jpg`, `./css/…`, `./js/…`) — zero network
  requests in playtest (8 local requests only).
- **G3** screenshots: 4 JPEGs, 1280x720 each, all ≤256 KiB (117,799 /
  116,295 / 218,570 / 116,937 bytes), names valid.
- **G4** dossier_matches: dossier.json 788,452 bytes, byte-identical to a
  fresh `buildDossier` rebuild.
- **G5** js_parses (info): all 5 game scripts parse as ES modules.
- **G6** determinism: `main.ts` run twice → /output byte-identical.
- **G7** vendor intact: `vendor/makefun-game.ts` sha256 matches the kit copy.
- **G8** license: MIT, SPDX identifier present.

## Playtest (headless Chrome, `work/playtest.mjs`)

Full chain played click-by-click to the win: cupboard → oil, cat → wick,
cat again → remembers, oil-on-cat → "Biscuit glares. Not funny.",
oil-before-wick → refused with reason, wick → seated, oil → poured,
mantel → matches, Mira hint → correct next step, matches → lamp lit,
win banner shown, window after lit → "There she is…", Play again →
fresh state + opening line. **0 console errors, 0 external requests.**

## Visual inspection (all 4 screenshots opened and read)

- 01-cover: dark room, title + objective, opening dialogue, 6 hotspot
  sparks visible, cat visible bottom-right. Readable.
- 02-cat: oil can + wick icons in satchel, cat dialogue line. Readable.
- 03-lit: bright room, warm glow, beam sweeping the round window, win
  banner fully inside the frame, Play again button. Readable.
- 04-inventory: all 3 item icons in satchel, window dialogue line. Readable.

## Fixes made during build (revisions — thinking_revised)

1. Bottom bar 104px → 88px + cat/mira/cupboard hotspot heights trimmed so
   the cat is visible and clickable above the bar (design coords put the
   cat at y 78–93%, which the bar covered).
2. `?shot=` states froze animations in normal play too — `no-anim` now
   applies only to the staged cat/lit/inventory shots.
3. Beam gradient sat off-window in frozen shots — `background-position:
   50% 0` centres the band; beam clipped to a circle matching the round
   window (was a visible rectangle).
4. Favicon `data:` URI removed again: its SVG namespace string contains
   `http://www.w3.org/2000/svg` — legal per RULES ("a data: URI passes"),
   but not worth any G2 ambiguity for a favicon. The browser's automatic
   favicon 404 is back in console; it is not a game request and the gate
   does not run the game.
5. Every file/screenshot change was followed by a fresh `main.ts` re-run
   (twice) so the dossier never goes stale.

## Bundle --dry-run

Run by BOUNTY-2 with the kit CLI (`node cli/makefun.mjs bundle --repo
<repo> --dry-run`). **Dry run only — nothing written, no submit attempted.**

- Found 2 Muse app sessions: the parent cron session
  `6481d8f4-c678-42b4-a62b-fc0a5b4c3f12` (8 turns) and this build session
  `ed3592c7-3252-4e37-bcb7-4680f5a5dd58` (42 turns, 156 lines kept).
  Instruction files found: `~/AGENTS.md` + the Muse system prompt.
- **Warning — parent session starts before the opening:** the parent
  session's first record is 2026-12-06T19:57:18Z, before the 20:00:00Z
  opening. Bundling it as-is would fail `thinking_in_window`. The fix the
  CLI itself prints: bundle with `--session <build-session-file>
  --no-discover`, taking exactly the session(s) that built the entry.
  Build session file:
  `/home/hatch/agents/agent-ed3592c7-3252-4e37-bcb7-4680f5a5dd58/sessions/ed3592c7-3252-4e37-bcb7-4680f5a5dd58.jsonl`
  (starts after the opening; all repo writes are in it).
- **Run record gaps Kevin must fill at bundle time:** the opening prompt
  (`--prompt-file` + `--prompt-origin scheduled` — this run started from
  the cron schedule `build-point-and-click-20261206`); MCP servers
  (`--mcp none` — this build used none); agent facts (`--provider meta`
  / model `muse-spark-1.3` / `--effort default`); usage rows
  (`--muse-usage` — 0 rows attached at dry-run time because a subagent's
  rows are written only once its run completes; Kevin attaches them after
  this run ends, for both agent ids).

## Blockers

None. Entry is submittable pending ARENA score (LOLOS) + Kevin's final
9-item check + submit before the 02:00 UTC Round 1 cutoff.
