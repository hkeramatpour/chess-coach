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
  /**
   * A dubious move ("?!"): worse than the best move but not a blunder, e.g. the move that
   * walks into a trap. The checker expects it to lose roughly 3–15%.
   */
  dubious?: boolean;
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
  /**
   * One sentence for the line's card in "Mistakes to exploit" or "Other defences":
   * what you get, or how you meet it. Required for lines listed there.
   */
  summary?: string;
  /**
   * How often you'll meet this line at club level (beginner to ~1500). Used to order the
   * opponent's choices, most common first. Optional; mainly for openings you play as Black,
   * where White chooses the variation.
   */
  often?: 'very common' | 'common' | 'sometimes' | 'rare';
  /**
   * For the main line of an opening you play as Black: the half-move (counted from 1) that
   * defines it as one of White's choices, e.g. 5 for 3.Nc3. Its card shows that move.
   */
  choicePly?: number;
}

/**
 * A pawn structure: the skeleton of a position, shown with the pawns only. Each of White's
 * choices in a Black opening (and some in White openings) leaves its own structure, and the
 * structure tells both sides the plan.
 */
export interface Structure {
  id: string;
  /** e.g. "The Advance: White's d4–e5 chain" */
  name: string;
  /** The position pictured: after `ply` half-moves of `line` (default: the end of the line). Only the pawns are drawn. */
  at: { line: string; ply?: number };
  /** How you get there, e.g. "1.e4 c6 2.d4 d5 3.e5: the Advance Variation". */
  howYouGetThere: string;
  /** Your plan in this structure, 2–3 sentences. */
  yourPlan: string;
  /** The opponent's plan, 2–3 sentences. */
  theirPlan: string;
  /** Arrows and circles on the picture, like Mark: "c7c5" arrow (your pawn break), "e5" circle, ":red" for their plan. */
  marks?: string[];
  ideas?: string[];
}

/** A group of opponent mistakes with the same idea behind them, e.g. "The weak f7 square". */
export interface MistakeTheme {
  id: string;
  title: string;
  /** Why these mistakes happen and what you get from punishing them (2–3 sentences). */
  text: string;
  /** An idea from the library that explains the theme. */
  idea?: string;
  /** Lines that show the mistake and its punishment. Each must contain a move marked `mistake`. */
  lines: string[];
}

/** A quiz position: "what would you play here, and why?" */
export interface KeyPosition {
  id: string;
  /** The position: after `ply` half-moves of `line` (one of this opening's lines). It must be your move. */
  at: { line: string; ply: number };
  /** The question, e.g. "Black has just castled. What's your plan?" */
  question: string;
  /** Moves that count as right, in SAN. The first is the main answer. */
  answers: string[];
  /** The explanation shown after you answer: the plan or idea, 2–4 sentences. */
  explain: string;
  ideas?: string[];
  /** Shown with the explanation. */
  marks?: Mark[];
}

/** A real, published game that shows the opening's plans. Never reconstructed from memory. */
export interface ModelGame {
  id: string;
  white: string;
  black: string;
  event: string;
  year: number;
  result: '1-0' | '0-1' | '1/2-1/2';
  /** Where the moves come from (URL or book). */
  source: string;
  /** One or two sentences: why this game is worth studying. */
  summary: string;
  /** The whole game from move 1; every move has its `why`. */
  moves: MoveNote[];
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
  /**
   * What the opening is good and bad at, to compare it with your other openings and choose.
   * Plain words, from your side of the board, each point one or two sentences.
   */
  profile: {
    /** The moves that define it, e.g. "1.e4 e5 2.Nf3 Nc6 3.Bc4". */
    moves: string;
    /** A few words for the comparison, e.g. "Solid system: the same setup against everything". */
    style: string;
    /** How much theory (concrete moves) you must know before you can play it safely. */
    theory: 'little' | 'some' | 'a lot';
    /** 3–5 points. */
    strengths: string[];
    /** 3–5 points: the honest downsides, and what the opponent can do against it. */
    weaknesses: string[];
    /** One sentence: the kind of player it suits. */
    suits: string;
  };
  /** lines[0] is the main line. */
  lines: Line[];
  /** The opponent's common mistakes in this opening, and how to exploit them. */
  mistakes: MistakeTheme[];
  /**
   * The opponent's other replies: everything they can play instead of entering your main
   * line (as White: Black's other first moves and defences; as Black: White's other tries).
   * Line ids, in the order the moves come up.
   */
  defences: string[];
  /** Your own common mistakes in this opening (lines where one of your moves is marked `mistake`). */
  trapsToAvoid: MistakeTheme[];
  /** The few things to remember about this opening (3–6 short sentences). */
  cheatSheet: string[];
  /** Quiz positions for Train. */
  keyPositions: KeyPosition[];
  /** Real games that show the opening's plans. */
  modelGames: ModelGame[];
  /** The pawn structures of the opening (one per main choice of the opponent), for the Structures page. */
  structures?: Structure[];
  /**
   * A short course rather than a full opening (e.g. "Black against anything else"): only the
   * Overview and Learn sections, and the checker doesn't require traps, key positions or games.
   */
  light?: boolean;
  /** For a light course: the first moves it covers, e.g. ['1.d4', '1.c4', '1.Nf3']. */
  covers?: string[];
  /**
   * How many half-moves of the main line Explore starts after (default: 1 for openings you play as
   * Black, after White's first move; 0 for White). The Alapin starts after 1.e4 c5.
   */
  exploreFrom?: number;
}

export interface Idea {
  id: string;
  title: string;
  /** One sentence. */
  short: string;
  /** The theory, in a few short paragraphs separated by blank lines. */
  body: string;
}
