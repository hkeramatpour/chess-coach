// Stockfish for Node scripts. Each engine runs in its own process
// (the stockfish module holds one engine per process).
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import type { UciTransport } from '../src/engine.ts';

const require = createRequire(import.meta.url);

export function nodeTransport(): UciTransport {
  const listeners: ((l: string) => void)[] = [];
  const path = require('stockfish').findEngine('lite-single');
  const child = spawn(process.execPath, [path], { stdio: ['pipe', 'pipe', 'inherit'] });
  let buf = '';
  child.stdout.on('data', (d: Buffer) => {
    buf += d.toString();
    let i;
    while ((i = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, i).trim();
      buf = buf.slice(i + 1);
      if (line) listeners.forEach((cb) => cb(line));
    }
  });
  return { post: (c) => child.stdin.write(c + '\n'), onLine: (cb) => listeners.push(cb), terminate: () => child.kill() };
}
