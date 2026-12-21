// "Where am I?" for the ✎ Note button: the page with a board on it says which position is
// showing, so a note can be saved with it.
import type { Shape } from '../fastmove.ts';

export interface Spot {
  fen: string;
  /** Where this is, in words: "Main line, after 7.Qc2". */
  label: string;
  /** The address that comes back to this position. */
  route: string;
  orientation: 'white' | 'black';
  /** The arrows you drew on the board yourself. */
  arrows: Shape[];
  lastMove?: string; // uci
}

let provider: (() => Spot | null) | null = null;

/** A board page registers itself; pass null when it goes away. */
export function setSpot(p: (() => Spot | null) | null) {
  provider = p;
}

/** The page's provider, to put back after a layer over the page (the experiment) closes. */
export function spotProvider(): (() => Spot | null) | null {
  return provider;
}

export function currentSpot(): Spot | null {
  try {
    return provider?.() ?? null;
  } catch {
    return null;
  }
}

/** "7.Qc2" or "7...Nf6" for the move that was played to reach ply `ply` (1-based). */
export function moveLabel(ply: number, san: string): string {
  return `${Math.ceil(ply / 2)}${ply % 2 ? '.' : '...'}${san}`;
}
