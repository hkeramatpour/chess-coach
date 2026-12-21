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

Openings you play as **Black** are organised around the opponent's choices, because White picks the variation. Learn has **White's choices** (one card per variation, grouped by how often you'll meet it at club level), **White's other tries** (rarer moves) and **Structures** (the pawn skeleton each choice leaves, drawn with pawns only, with both sides' plans and a button to play the line). Traps open on "Avoid these traps", Explore starts after 1.e4, and the board is seen from Black's side. The openings list shows **your Black repertoire**: the Caro-Kann against 1.e4, the Slav against 1.d4, and a short course, **Against everything else**, with one setup (...d5, ...c6, ...Bf5, ...e6) for every other first move. A short course has only Overview, Learn and My notes. The evaluation chip uses the usual words: about equal under 0.3, slightly better under 0.7, clearly better under 1.5, then winning.

Every opening page also has a **📋 Overview** button (key O) that opens the cheat sheet and the opening card over the page without losing your place, and a **✎ Note** button (key N). A note saves your words with the position on the board and the arrows you drew. The opening's **My notes** section lists them with Claude's answers (✓ correct, ~ partly, ✗ not quite, plus a comment), and you can reply. In Explore a green **engine arrow** shows the best move for the side to move; it has an on/off switch.

The third part is **Strategy**: what to do when there is no tactic. It has six modules, **Weaknesses, theirs and yours** (loose and hanging pieces, pins, the king in the centre, broken pawn cover, the back rank, isolated, doubled and backward pawns, holes) and **Piece placement** (knights, bishops, rooks, queen and king: good and bad squares). Each idea has a Learn page (what it is, how to spot it, what to do when it's theirs or yours) with endless examples from real game positions, and **Spot it** practice: tap every weakness or well/badly placed piece you see, yours and theirs, and the answer is checked at once (no clock). Then **Use it**: play a move that uses what you spotted, going after their weakness, fixing yours, or putting a piece on a great square. The move is checked twice: by the same rules (does it really attack the weakness, fix it, or reach that square?, `src/strategy/useit.ts`) and by the engine (does it lose anything?). The positions are ones where one of the engine's own best moves does exactly that. The findings come from `src/strategy/detect.ts`, plain rules on the board (who guards what, where the pawns are, which files are open), not the engine. The third module, **Improve your worst piece**, is the plan for quiet positions: its practice has two steps, tap your worst piece (the knight, bishop or rook with the fewest safe squares, rated by `src/strategy/activity.ts`), then play a move that makes it better (a better square, a pawn move that frees it, or a trade). The move is checked twice: by the rating (did the piece really get better?) and by the engine (does the move lose anything?). Its positions are quiet ones where one of the engine's own best moves improves that piece. The fourth, **Pawn breaks and structures**, has Spot it drills for passed pawns, the base of a locked pawn chain and wing majorities (in `detect.ts`), reading pages on open and closed centres, the isolated queen pawn and the Carlsbad, and **Find the break**: play a pawn move that touches an enemy pawn (`src/strategy/pawns.ts`), checked by the engine, in quiet positions where the engine's own move is such a break. The fifth, **Good and bad trades**, asks "Trade or not?" about a real trade (a piece for a piece of the same kind, taken back at once): the trades and the engine's verdict on each come from `public/trades.json`, built by `scripts/find-trades.ts` (one engine process, run it at `nice -n 19`), and `src/strategy/trades.ts` gives the reasons a player weighs (material, which piece is better, the bishop pair, the pawns after the recapture). Only positions where those reasons agree with the engine are used. The sixth, **What does my opponent want?**, trains prophylaxis in two steps: play their move (what would they do if it were their turn?), then play yours to stop it, checked by the engine. What they would do comes from `public/threats.json`, built by `scripts/find-threats.ts` (a "null move" analysis of each quiet pool position, one engine at `nice -n 19`, about 40 minutes); `src/strategy/threats.ts` keeps the ideas that can be said in words (a checkmate, or winning material) and explains how a move stopped them. Progress per idea is synced like the rest ('cc.strategy').

The fourth part is **My games**: your own games against people on chess.com, reviewed by Claude. Each review has the story of the game, the key moments, what went well and what didn't, and a comment on every move (for the opponent's moves, what they were probably thinking), on a board with an evaluation and clock graph. Above the list, a profile sums up your strengths and weaknesses across all reviewed games.

Lines open on one shared study board, with a move tree beside it that shows the current line and the branches near the current move; hover a move to preview it. The **Home** page shows today's Fast move session, where you are in your opening, and the key positions still to solve. Pages have their own addresses (`#/o/italian/traps`, …), so the back button and bookmarks work.

## Opening lessons

Lessons live in `src/openings/` (`types.ts` describes the format, `ideas.ts` is the ideas library). For White there are the **Italian Game** (`italian.ts` and `italian-*.ts`), the **Alapin Sicilian** (`alapin.ts` and `al-*.ts`: 2.c3 against 1...c5, the isolated d-pawn after 2...d5, 2...Nf6 3.e5, Black's other second moves, traps, key positions and three master games) and the **Queen's Gambit** (`queens-gambit.ts` and `qg-*.ts`: the Exchange Variation and the minority attack, Black's other defences after 1.d4, traps, key positions and three master games), the **London System** (`london.ts` and `ln-*.ts`: 1.d4 and 2.Bf4 against 1...d5 and every other first move), the **Ruy Lopez** (`ruy-lopez.ts` and `rl-*.ts`: the Closed Ruy, the Exchange, the Open, the Berlin with 4.d3 and Black's other third moves) and the **English Opening** (`english.ts` and `en-*.ts`: 1.c4 with g3 and Bg2, the reversed Sicilian and Black's other first moves), each with traps, key positions, structures and master games. For Black there are the **Caro-Kann Defence** (`caro-kann.ts` and `ck-*.ts`: the Classical, the Advance and Fantasy, the Exchange and Panov, White's other second moves, structures, traps, key positions and three master games), the **Slav Defence** (`slav.ts` and `sl-*.ts`: the main line 4.Nc3 dxc4 5.a4 Bf5, the quiet 4.e3, the Exchange Slav, 3.Nc3 and 3.e3, the London and White's other second moves, structures, traps, key positions and three master games), and the short course **Against everything else** (`black-setup.ts`). Every opening has a `profile` (style, how much theory, strengths, weaknesses, who it suits): the Overview shows it, and the openings list compares the openings of each side. An opening can set `exploreFrom` (how many main-line half-moves Explore starts after; the Alapin starts after 1.e4 c5, the Ruy Lopez after 2...Nc6). A Black opening's lines carry `often` (how common at club level), the main line a `choicePly` (the move that defines it, such as 3.Nc3), and the opening a list of `structures`. Each opening is split over a few files: the main line, groups of defences, extras (traps to avoid, cheat sheet, key positions) and the master games. They are written by hand and checked with Stockfish before they ship:

```bash
npm run check-openings                      # structure: legal moves, branch points, idea ids, arrows
npm run check-openings -- --engine          # plus Stockfish: no recommended move may lose, mistakes must lose,
npm run check-openings -- italian --engine --depth 18   # "why not" alternatives must really be worse
npm run check-openings -- italian --engine --lines a,b  # only these lines (skips the section checks)
npm run check-openings -- italian --engine --lines keyPositions   # only the key-position answers
node --experimental-strip-types scripts/probe-line.ts "e4 e5 Nf3 Nc6 Bc4"   # eval and best move after each move
```

## Game reviews and note answers

Reviews and answers are written by Claude in the chat, not by the app. They live on the server in `data/coach/` (private, like the rest of `data/`, so never committed) and the app reads them from `/api/coach`:

- `data/coach/games/<id>.json`: one review per game, in the `GameReview` format of `src/coach/types.ts`.
- `data/coach/profile.json`: the strengths-and-weaknesses profile (`Profile`).
- `data/coach/note-reviews.json`: answers to notes, by note id (`NoteReview[]`). The notes themselves are part of the synced progress (`cc.notes` in `data/state.json`).

To review new games, first let Stockfish go through them; this writes review skeletons (numbers filled in, words empty) and readable tables to `data/coach/raw/`:

```bash
node --experimental-strip-types scripts/analyse-games.ts <chess.com username> [outDir] [--depth 18] [--only id1,id2]
```

## Files

- `src/fastmove.ts`: sorts positions into kinds and judges a move
- `src/chesslib.ts`: exact board facts (exchanges, attacked pieces, material)
- `src/path.ts`: the Fast move stages and pass marks
- `src/strategy/`: the Strategy modules: `topics.ts` (the ideas and their texts), `detect.ts` (finds them in a position), `activity.ts` (rates each piece, finds your worst one and how to improve it), `pawns.ts` (pawn breaks), `trades.ts` (trades and their reasons), `threats.ts` (the opponent's ideas), `useit.ts` (Use it: does a move attack, fix or improve?), `pages.ts` (Learn, Spot it, Use it, the module pages), `store.ts` (progress)
- `src/mygames.ts`: chess.com import and background analysis
- `src/openings/`: opening lessons and the ideas library, and the screens: `pages.ts` (routes and section pages), `study.ts` (the study board), `train.ts` (key positions and Explore), `tree.ts` (the move tree), `sections.ts` (cards and the path), `store.ts` (progress). Every opening must have `mistakes`, `defences`, `trapsToAvoid`, a `cheatSheet`, `keyPositions` and `modelGames` (with a source); the checker enforces it.
- `src/coach/`: notes (`notes.ts`), My games (`games.ts`), the data format (`types.ts`), loading the coach's files (`data.ts`), and `spot.ts` (which position a board page is showing, for notes)
- `server.mjs`: static server, access key, log endpoint, chess.com proxy, `/api/coach`
