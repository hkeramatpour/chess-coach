// Import your own games from chess.com (public API) and turn the positions where it was
// your move into practice positions. Analysis runs in the background, one position at a time.
import { Chess } from 'chess.js';
import type { Engine } from './engine.ts';
import { classifyPosition, compactLines, type DrillPosition } from './fastmove.ts';
import { moveNumber } from './chesslib.ts';
import { store } from './store.ts';

// Requests go through our own server (see server.mjs / vite.config.ts), which calls chess.com.
const API = import.meta.env.BASE_URL + 'api/chesscom';

interface ChessComGame {
  url: string;
  pgn?: string;
  end_time: number;
  rules: string;
  white: { username: string };
  black: { username: string };
}

export async function importGames(username: string, onStatus: (msg: string) => void): Promise<number> {
  const user = username.trim().toLowerCase();
  if (!user) throw new Error('Enter your chess.com username first.');
  onStatus('Looking up your games…');
  const res = await fetch(`${API}/player/${encodeURIComponent(user)}/games/archives`);
  if (res.status === 404) throw new Error(`chess.com has no player called "${username}".`);
  if (!res.ok) throw new Error(`chess.com answered ${res.status}. Try again in a minute.`);
  const { archives } = (await res.json()) as { archives: string[] };

  const mine = store.myGames();
  if (mine.username !== user) {
    mine.username = user;
    mine.importedGames = [];
    mine.pending = [];
    mine.positions = [];
    mine.checked = 0;
  }
  const known = new Set(mine.importedGames);
  let added = 0;
  // Newest months first, so recent games are practised first.
  for (const url of [...archives].reverse()) {
    onStatus(`Reading ${url.split('/').slice(-2).join('-')}…`);
    const month = await fetch(API + new URL(url).pathname.replace(/^\/pub/, ''));
    if (!month.ok) continue;
    const { games } = (await month.json()) as { games: ChessComGame[] };
    for (const g of games.reverse()) {
      if (known.has(g.url) || g.rules !== 'chess' || !g.pgn) continue;
      known.add(g.url);
      mine.importedGames.push(g.url);
      const color = g.white.username.toLowerCase() === user ? 'w' : 'b';
      const opponent = color === 'w' ? g.black.username : g.white.username;
      const c = new Chess();
      try {
        c.loadPgn(g.pgn);
      } catch {
        continue;
      }
      const history = c.history({ verbose: true });
      history.forEach((m, ply) => {
        if (m.color !== color || ply < 6) return;
        const prev = history[ply - 1];
        mine.pending.push({
          id: 'g' + hash(g.url + ply),
          fen: m.before,
          last: prev ? { from: prev.from, to: prev.to, san: prev.san } : undefined,
          source: { type: 'mygame', url: g.url, opponent, moveNo: moveNumber(ply), played: m.san, date: g.end_time * 1000 },
        });
        added++;
      });
    }
  }
  store.saveMyGames(mine);
  return added;
}

/** Analyse waiting positions from your games in the background. */
export class GameAnalyzer {
  private running = false;
  private paused = false;
  private readonly engine: Engine;
  onProgress: (left: number, usable: number) => void = () => {};

  constructor(engine: Engine) {
    this.engine = engine;
  }

  pause(p: boolean) {
    this.paused = p;
  }

  async run() {
    if (this.running) return;
    this.running = true;
    try {
      for (;;) {
        while (this.paused) await sleep(300);
        const mine = store.myGames();
        const next = mine.pending[0];
        if (!next) break;
        const a = await this.engine.analyse(next.fen, { depth: 12, multipv: 2 });
        const lines = compactLines(a.lines);
        const cls = classifyPosition(next.fen, next.last, lines);
        const fresh = store.myGames(); // re-read: settings may have changed meanwhile
        fresh.pending = fresh.pending.filter((p) => p.id !== next.id);
        fresh.checked++;
        if (cls) fresh.positions.push({ ...next, kind: cls.kind, theme: cls.theme, lines } as DrillPosition);
        store.saveMyGames(fresh);
        this.onProgress(fresh.pending.length, fresh.positions.length);
      }
    } finally {
      this.running = false;
    }
  }
}

/** Did you play the engine's move in the real game? */
export function playedBest(pos: DrillPosition): boolean {
  if (pos.source.type !== 'mygame') return false;
  const c = new Chess(pos.fen);
  try {
    const m = c.move(pos.source.played);
    return m.lan === pos.lines[0]?.uci;
  } catch {
    return false;
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function hash(s: string): string {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return (h >>> 0).toString(36);
}
