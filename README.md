# Chess Coach

Personal chess training. The first mode is **Fast move**: you get a real position, it's your move, and you have a few seconds. Nothing tells you whether there's a chance for you, a threat against you, or nothing at all. Right after your move you see what it actually did (left a piece hanging, ignored a threat, missed a win, or fine), backed by exact board facts and a Stockfish check.

- Positions come from low-level engine games (`public/positions.json`) and from your own chess.com games (Settings → import).
- Misses come back for spaced review. The home page shows **your path**: stages with pass marks toward a clear destination.
- Every answer is also appended to `data/log.jsonl` on the server, so practice can be analysed later.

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

## Files

- `src/fastmove.ts`: sorts positions into kinds and judges a move
- `src/chesslib.ts`: exact board facts (exchanges, attacked pieces, material)
- `src/path.ts`: stages and pass marks
- `src/mygames.ts`: chess.com import and background analysis
- `server.mjs`: static server, access key, log endpoint, chess.com proxy
