// Thin, promise-based UCI client. Works with a browser Worker or the Node stockfish module,
// as long as it is handed a transport that can send commands and receive output lines.

export interface UciTransport {
  post(cmd: string): void;
  onLine(cb: (line: string) => void): void;
  terminate?(): void;
}

/** Score from the point of view of the side to move. */
export type Score = { cp: number; mate?: undefined } | { mate: number; cp?: undefined };

export interface PvLine {
  multipv: number;
  depth: number;
  score: Score;
  pv: string[]; // UCI moves
}

export interface Analysis {
  fen: string;
  lines: PvLine[]; // sorted by multipv (best first)
  bestmove: string | null;
}

export interface SearchLimits {
  depth?: number;
  movetime?: number;
  multipv?: number;
}

export class Engine {
  private chain: Promise<unknown> = Promise.resolve();
  private listener: ((line: string) => void) | null = null;
  private currentMultiPv = 1;
  private readonly transport: UciTransport;

  constructor(transport: UciTransport) {
    this.transport = transport;
    transport.onLine((line) => this.listener?.(line));
  }

  /** Run one engine conversation at a time so outputs never interleave. */
  private exclusive<T>(fn: () => Promise<T>): Promise<T> {
    const run = this.chain.then(fn, fn);
    this.chain = run.catch(() => undefined);
    return run;
  }

  private sendAndWait(cmds: string[], done: (line: string) => boolean, onLine?: (line: string) => void): Promise<void> {
    return new Promise((resolve) => {
      this.listener = (line) => {
        onLine?.(line);
        if (done(line)) {
          this.listener = null;
          resolve();
        }
      };
      for (const c of cmds) this.transport.post(c);
    });
  }

  init(options: Record<string, string | number | boolean> = {}): Promise<void> {
    return this.exclusive(async () => {
      await this.sendAndWait(['uci'], (l) => l === 'uciok');
      const cmds = Object.entries(options).map(([k, v]) => `setoption name ${k} value ${v}`);
      await this.sendAndWait([...cmds, 'isready'], (l) => l === 'readyok');
    });
  }

  setOptions(options: Record<string, string | number | boolean>): Promise<void> {
    return this.exclusive(async () => {
      const cmds = Object.entries(options).map(([k, v]) => `setoption name ${k} value ${v}`);
      await this.sendAndWait([...cmds, 'isready'], (l) => l === 'readyok');
    });
  }

  newGame(): Promise<void> {
    return this.exclusive(() => this.sendAndWait(['ucinewgame', 'isready'], (l) => l === 'readyok'));
  }

  analyse(fen: string, limits: SearchLimits = {}): Promise<Analysis> {
    return this.exclusive(async () => {
      const multipv = limits.multipv ?? 1;
      const pre: string[] = [];
      if (multipv !== this.currentMultiPv) {
        pre.push(`setoption name MultiPV value ${multipv}`);
        this.currentMultiPv = multipv;
      }
      const go = ['go'];
      if (limits.depth) go.push('depth', String(limits.depth));
      if (limits.movetime) go.push('movetime', String(limits.movetime));
      if (go.length === 1) go.push('depth', '12');

      const lines = new Map<number, PvLine>();
      let bestmove: string | null = null;
      await this.sendAndWait(
        [...pre, `position fen ${fen}`, go.join(' ')],
        (l) => l.startsWith('bestmove'),
        (l) => {
          if (l.startsWith('info') && l.includes(' pv ')) {
            const parsed = parseInfo(l);
            if (parsed) lines.set(parsed.multipv, parsed);
          } else if (l.startsWith('bestmove')) {
            const m = l.split(/\s+/)[1];
            bestmove = m && m !== '(none)' ? m : null;
          }
        },
      );
      const sorted = [...lines.values()].sort((a, b) => a.multipv - b.multipv);
      return { fen, lines: sorted, bestmove };
    });
  }

  /** Stop the current search early (its promise still resolves with what was found). */
  stop(): void {
    this.transport.post('stop');
  }

  terminate(): void {
    this.transport.terminate?.();
  }
}

function parseInfo(line: string): PvLine | null {
  const t = line.split(/\s+/);
  let depth = 0;
  let multipv = 1;
  let score: Score | null = null;
  let pv: string[] = [];
  for (let i = 1; i < t.length; i++) {
    switch (t[i]) {
      case 'depth':
        depth = Number(t[++i]);
        break;
      case 'multipv':
        multipv = Number(t[++i]);
        break;
      case 'score': {
        const kind = t[++i];
        const val = Number(t[++i]);
        if (t[i + 1] === 'lowerbound' || t[i + 1] === 'upperbound') return null;
        score = kind === 'mate' ? { mate: val } : { cp: val };
        break;
      }
      case 'pv':
        pv = t.slice(i + 1);
        i = t.length;
        break;
    }
  }
  if (!score || pv.length === 0) return null;
  return { multipv, depth, score, pv };
}

/** Browser transport backed by the stockfish.js web worker served from /stockfish/. */
export function workerTransport(url: string): UciTransport {
  const worker = new Worker(url);
  const listeners: ((l: string) => void)[] = [];
  worker.onmessage = (e: MessageEvent) => {
    const data = typeof e.data === 'string' ? e.data : String(e.data);
    for (const line of data.split('\n')) if (line) listeners.forEach((cb) => cb(line.trim()));
  };
  return {
    post: (cmd) => worker.postMessage(cmd),
    onLine: (cb) => listeners.push(cb),
    terminate: () => worker.terminate(),
  };
}
