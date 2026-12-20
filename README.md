# Chess Coach

Personal chess training. The first mode is **Fast move**: you get a real position, it's your move, and you have a few seconds. Nothing tells you whether there's a chance for you, a threat against you, or nothing at all. Right after your move you see what it actually did (left a piece hanging, ignored a threat, missed a win, or fine), backed by exact board facts and a Stockfish check.

- Positions come from low-level engine games (`public/positions.json`) and from your own chess.com games (Settings → import).
- Misses come back for spaced review. The home page shows **your path**: stages with pass marks toward a clear destination.
- Every answer is also appended to `data/log.jsonl` on the server, so practice can be analysed later.

The second mode is **Openings** (Learn). Each opening has a card (pawn structure, both sides' plans, when it is strong and when it isn't) and a move tree. Every move has its purpose, optional deeper theory, "why not…?" notes for natural alternatives, and links to an **ideas library** (the centre, tempo, prophylaxis, the isolated queen pawn, …). Branches cover what opponents actually play, traps included. Turn on "Guess your moves first" to find each move before it is revealed; the engine judges any move you try.

## Run

```bash
npm install
npm start            # builds, then serves on port 8080 (PORT=9000 npm start to change)
```

The first start creates a private access key in `data/access-key` and prints the link to open (`http://<server-ip>:8080/?key=...`). Open it once per device; after that the device remembers it for a year. Without the key the server shows a locked page.

For development: `npm run dev` (Vite, with hot reload; logging to the server is skipped there).

## More positions

```bash
npm run generate-positions -- 400 1000   # games to play, max positions per kind; adds to the existing file
node --experimental-strip-types scripts/check-grading.ts 3   # print sample verdicts to sanity-check the judge
```

## Opening lessons

Lessons live in `src/openings/` (`types.ts` describes the format, `italian.ts` is the first one, `ideas.ts` the ideas library). They are written by hand and checked with Stockfish before they ship:

```bash
npm run check-openings                      # structure: legal moves, branch points, idea ids, arrows
npm run check-openings -- --engine          # plus Stockfish: no recommended move may lose, mistakes must lose,
npm run check-openings -- italian --engine --depth 18   # "why not" alternatives must really be worse
node --experimental-strip-types scripts/probe-line.ts "e4 e5 Nf3 Nc6 Bc4"   # eval and best move after each move
```

## Files

- `src/fastmove.ts`: sorts positions into kinds and judges a move
- `src/chesslib.ts`: exact board facts (exchanges, attacked pieces, material)
- `src/path.ts`: stages and pass marks
- `src/mygames.ts`: chess.com import and background analysis
- `src/openings/`: opening lessons, the ideas library, and the Learn screen (`view.ts`)
- `server.mjs`: static server, access key, log endpoint, chess.com proxy
