// The shape of opening lessons. Content is written by hand, checked with Stockfish
// (scripts/check-openings.ts), and shipped with the app: no AI calls while you study.

export type Side = 'white' | 'black';

/**
 * An arrow or circle on the board: "c4f7" draws an arrow, "f7" a circle.
 * Add ":red", ":blue" or ":yellow" for another colour (default green).
 * Use red for threats against you, green for your ideas.
 */
export type Mark = string;

export interface Alternative {
  /** The other move, in SAN, played in the same position as the book move. */
  san: string;
  /** What goes wrong with it, or why it's a different (also good) choice. */
  text: string;
  /** True when the alternative is also a good move, just not this lesson's choice. */
  alsoGood?: boolean;
}

export interface MoveNote {
  san: string;
  /** Purpose of the move in 1–2 plain sentences. */
  why: string;
  /** Optional theory behind the move, shown on request. */
  deeper?: string;
  /** "Why not…?" for natural alternatives. */
  whyNot?: Alternative[];
  /** Ids from the ideas library that this move illustrates. */
  ideas?: string[];
  marks?: Mark[];
  /** A deliberate mistake (trap lines, common errors). Shown as a mistake, and the checker expects it to lose. */
  mistake?: boolean;
}

export interface Line {
  id: string;
  /** Shown when choosing the line, e.g. "3...Nf6 Two Knights Defence". */
  name: string;
  /** main: the lesson's main line. branch: the opponent deviates. alternative: another choice for you. trap: a trap (to set or to avoid). */
  kind: 'main' | 'branch' | 'alternative' | 'trap';
  /** Where this line leaves its parent: after `ply` half-moves of the parent line's full sequence. */
  from?: { line: string; ply: number };
  moves: MoveNote[];
  /** What to do from here: the plan once the line ends. */
  plan: string;
}

export interface Opening {
  id: string;
  name: string;
  /** The side you learn to play. The board is shown from this side. */
  side: Side;
  /** One sentence: the idea of the whole opening. */
  tagline: string;
  card: {
    structure: string;
    yourPlan: string;
    theirPlan: string;
    strongWhen: string;
    weakWhen: string;
  };
  /** lines[0] is the main line. */
  lines: Line[];
}

export interface Idea {
  id: string;
  title: string;
  /** One sentence. */
  short: string;
  /** The theory, in a few short paragraphs separated by blank lines. */
  body: string;
}
