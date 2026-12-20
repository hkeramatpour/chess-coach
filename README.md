# Chess Coach

Personal chess training. The first mode is **Fast move**: you get a real position, it's your move, and you have a few seconds. Nothing tells you whether there's a chance for you, a threat against you, or nothing at all. Right after your move you see what it actually did (left a piece hanging, ignored a threat, missed a win, or fine), backed by exact board facts and a Stockfish check.

- Positions come from low-level engine games (`public/positions.json`) and from your own chess.com games (Settings → import).
- Misses come back for spaced review. The home page shows **your path**: stages with pass marks toward a clear destination.
- Every answer is also appended to `data/log.jsonl` on the server, so practice can be analysed later.

The second mode is **Openings**. The openings list is grouped into "You play White" and "You play Black". Each opening has five sections, plus a path that suggests the next step:

- **Overview**: a "Remember" cheat sheet, your path with progress and a Continue button, and the opening card (pawn structure, both sides' plans, when it is strong and when it isn't).
- **Learn**: the main line and its branches, and the opponent's other defences. Every move has its purpose, optional deeper theory, "why not…?" notes for natural alternatives, and links to an **ideas library** (the centre, tempo, prophylaxis, …).
- **Traps**: the opponent's common mistakes grouped by idea (such as the weak f7 square), each with how you punish it, and the traps you must avoid yourself.
- **Master games**: real games by strong players, annotated move by move. You can guess the winner's moves.
- **Train**: key positions to solve, "Play the lines" (guess your moves first; the engine judges any move you try), and Explore (play any move; the engine says what it does and plays out the punishment step by step).

Lines open on one shared study board, with a move tree beside it that shows the current line and the branches near the current move; hover a move to preview it. The **Home** page shows today's Fast move session, where you are in your opening, and the key positions still to solve. Pages have their own addresses (`#/o/italian/traps`, …), so the back button and bookmarks work.

## Opening lessons

Lessons live in `src/openings/` (`types.ts` describes the format, `ideas.ts` is the ideas library). There are two openings so far, both for White: the **Italian Game** (`italian.ts` and `italian-*.ts`) and the **Queen's Gambit** (`queens-gambit.ts` and `qg-*.ts`: the Exchange Variation and the minority attack, Black's other defences after 1.d4, traps, key positions and three master games). Each opening is split over a few files: the main line, groups of defences, extras (traps to avoid, cheat sheet, key positions) and the master games. They are written by hand and checked with Stockfish before they ship:

```bash
npm run check-openings                      # structure: legal moves, branch points, idea ids, arrows
npm run check-openings -- --engine          # plus Stockfish: no recommended move may lose, mistakes must lose,
npm run check-openings -- italian --engine --depth 18   # "why not" alternatives must really be worse
npm run check-openings -- italian --engine --lines a,b  # only these lines (skips the section checks)
npm run check-openings -- italian --engine --lines keyPositions   # only the key-position answers
node --experimental-strip-types scripts/probe-line.ts "e4 e5 Nf3 Nc6 Bc4"   # eval and best move after each move
```

## Files

- `src/fastmove.ts`: sorts positions into kinds and judges a move
- `src/chesslib.ts`: exact board facts (exchanges, attacked pieces, material)
- `src/path.ts`: stages and pass marks
- `src/mygames.ts`: chess.com import and background analysis
- `src/openings/`: opening lessons and the ideas library, and the screens: `pages.ts` (routes and section pages), `study.ts` (the study board), `train.ts` (key positions and Explore), `tree.ts` (the move tree), `sections.ts` (cards and the path), `store.ts` (progress). Every opening must have `mistakes`, `defences`, `trapsToAvoid`, a `cheatSheet`, `keyPositions` and `modelGames` (with a source); the checker enforces it.
- `server.mjs`: static server, access key, log endpoint, chess.com proxy
