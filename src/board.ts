// Thin wrapper around chessground (the lichess board): tap or drag to move, arrows for feedback.
import { Chessground } from '@lichess-org/chessground';
import type { Api } from '@lichess-org/chessground/api';
import type { Key } from '@lichess-org/chessground/types';
import { Chess, type Move, type Square } from 'chess.js';
import type { Shape } from './fastmove.ts';
import '@lichess-org/chessground/assets/chessground.base.css';
import '@lichess-org/chessground/assets/chessground.brown.css';
import '@lichess-org/chessground/assets/chessground.cburnett.css';

export interface BoardOptions {
  /** Show the "Experiment" button under the board (default true; the openings have their own Explore). */
  experiment?: boolean;
}

export class Board {
  readonly api: Api;
  private onMove: ((m: Move) => void) | null = null;
  private chess = new Chess();
  /** The position last shown (not the move you then played on it): where an experiment starts. */
  private shownFen = new Chess().fen();
  private xpBtn: HTMLButtonElement | null = null;

  constructor(el: HTMLElement, opts: BoardOptions = {}) {
    this.api = Chessground(el, {
      coordinates: true,
      animation: { enabled: true, duration: 180 },
      highlight: { lastMove: true, check: true },
      movable: { free: false, showDests: true },
      draggable: { enabled: true, showGhost: true },
      premovable: { enabled: false },
      drawable: { enabled: true, visible: true }, // right-click and drag draws your own arrows
      blockTouchScroll: true,
    });
    // Chessground caches where the board is on screen and misses some layout shifts on
    // phones, which makes taps land on the wrong square. Re-measure on every touch/click.
    const refresh = () => this.api.state.dom.bounds.clear();
    el.addEventListener('touchstart', refresh, { capture: true, passive: true });
    el.addEventListener('mousedown', refresh, { capture: true });
    if (opts.experiment !== false) {
      // Play any move from here, for either side, with the engine judging: in a layer over the
      // page, so a round in progress is still there when you close it.
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip xp-btn';
      b.textContent = '🔬 Experiment';
      b.title = 'Try any moves from this position, for either side, and let the engine judge them';
      b.hidden = true;
      b.addEventListener('click', () => {
        const orientation = this.api.state.orientation;
        void import('./experiment.ts').then((m) => m.openExperiment(this.shownFen, orientation));
      });
      el.insertAdjacentElement('afterend', b);
      this.xpBtn = b;
    }
  }

  /** The Experiment button waits while the board waits for your answer: it would show the engine's moves. */
  private canExperiment(on: boolean) {
    if (this.xpBtn) this.xpBtn.hidden = !on;
  }

  /** Show a position and (optionally) let the side to move play one move. */
  show(
    fen: string,
    opts: { lastMove?: [Square, Square]; interactive: boolean; onMove?: (m: Move) => void; orientation?: 'white' | 'black' },
  ) {
    this.chess = new Chess(fen);
    this.shownFen = fen;
    this.canExperiment(!opts.interactive);
    this.onMove = opts.onMove ?? null;
    const color = this.chess.turn() === 'w' ? 'white' : 'black';
    // A new position is unrelated to the previous one: no sliding pieces, no leftover selection.
    this.api.selectSquare(null);
    this.api.cancelMove();
    this.api.set({ animation: { enabled: false } });
    this.api.set({
      fen,
      selected: undefined,
      orientation: opts.orientation ?? color,
      turnColor: color,
      check: this.chess.inCheck(),
      lastMove: opts.lastMove as Key[] | undefined,
      movable: {
        color: opts.interactive ? color : undefined,
        dests: opts.interactive ? this.dests() : new Map(),
        events: { after: (orig, dest) => this.handleMove(orig as Square, dest as Square) },
      },
    });
    this.api.set({ animation: { enabled: true } });
    // Arrows from the previous position sometimes survived chessground's incremental redraw:
    // clear them and rebuild the board from scratch for every new position.
    this.api.setAutoShapes([]);
    this.api.setShapes([]); // and the arrows you drew yourself
    this.api.redrawAll();
  }

  /** The next position of a game: the last move slides into place (no rebuild), then the side to move may play. */
  next(fen: string, lastMove: [Square, Square] | undefined, opts: { interactive: boolean; onMove?: (m: Move) => void }) {
    this.chess = new Chess(fen);
    this.shownFen = fen;
    this.canExperiment(!opts.interactive);
    this.onMove = opts.onMove ?? null;
    const color = this.chess.turn() === 'w' ? 'white' : 'black';
    this.api.set({
      fen,
      turnColor: color,
      check: this.chess.inCheck(),
      lastMove: lastMove as Key[] | undefined,
      movable: {
        color: opts.interactive ? color : undefined,
        dests: opts.interactive ? this.dests() : new Map(),
        events: { after: (orig, dest) => this.handleMove(orig as Square, dest as Square) },
      },
    });
  }

  /** Display a position without changing orientation (used while playing through a line). */
  showStatic(fen: string, lastMove?: [Square, Square]) {
    const c = new Chess(fen);
    this.shownFen = fen;
    this.canExperiment(true);
    this.api.set({
      fen,
      turnColor: c.turn() === 'w' ? 'white' : 'black',
      check: c.inCheck(),
      lastMove: lastMove as Key[] | undefined,
      movable: { color: undefined, dests: new Map() },
    });
    this.api.setShapes([]);
  }

  freeze() {
    this.api.set({ movable: { color: undefined, dests: new Map() } });
    this.canExperiment(true);
  }

  shapes(shapes: Shape[]) {
    this.api.setAutoShapes(shapes.map((s) => ({ orig: s.orig as Key, dest: s.dest as Key | undefined, brush: s.brush })));
    // Draw now: after show() rebuilt the board, a redraw already queued for the old board
    // would otherwise mark these arrows as drawn on the old (hidden) layer, and they'd never appear.
    this.api.state.dom.redrawNow();
  }

  /** The arrows and circles you drew yourself (right-click and drag). */
  drawn(): Shape[] {
    return this.api.state.drawable.shapes.map((s) => ({ orig: s.orig, dest: s.dest, brush: s.brush ?? 'green' }) as Shape);
  }

  private dests(): Map<Key, Key[]> {
    const map = new Map<Key, Key[]>();
    for (const m of this.chess.moves({ verbose: true })) {
      const list = map.get(m.from as Key) ?? [];
      if (!list.includes(m.to as Key)) list.push(m.to as Key);
      map.set(m.from as Key, list);
    }
    return map;
  }

  private handleMove(from: Square, to: Square) {
    let move: Move | null = null;
    try {
      move = this.chess.move({ from, to, promotion: 'q' }); // always promote to a queen
    } catch {
      // Castling can also be done by moving the king onto its own rook.
      const piece = this.chess.get(from);
      if (piece?.type === 'k') {
        const side = to.charCodeAt(0) > from.charCodeAt(0) ? 'O-O' : 'O-O-O';
        try {
          move = this.chess.move(side);
        } catch {
          move = null;
        }
      }
    }
    if (!move) {
      // Not a legal move after all: put the pieces back.
      this.api.set({ fen: this.chess.fen(), movable: { dests: this.dests() } });
      return;
    }
    // Castling / en passant / promotion change more than the dragged piece: resync the board.
    this.api.set({ fen: this.chess.fen(), lastMove: [from as Key, to as Key], check: this.chess.inCheck() });
    this.freeze();
    this.onMove?.(move);
  }
}
