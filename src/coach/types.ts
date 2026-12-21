// The coach's files: game reviews and note reviews, written by Claude in the chat and kept on
// the server in data/coach/ (private, never in the repo). The app only reads them.

/** A score from White's point of view. */
export type WhiteScore = { cp: number; mate?: undefined } | { mate: number; cp?: undefined };

export type MoveMark = 'great' | 'good' | 'inaccuracy' | 'mistake' | 'blunder' | 'missed';

export interface GameMove {
  ply: number; // 1 = White's first move
  san: string;
  uci: string;
  clock?: number; // seconds left on the mover's clock after the move
  spent?: number; // seconds the mover used for this move
  eval: WhiteScore; // after the move
  best?: { san: string; uci: string }; // the engine's choice in the position before, when it differs
  loss: number; // winning chances the mover gave away, in % (0 = as good as the engine's best)
  mark?: MoveMark;
  /** Why the move was played, what it changed. Plain words; short for routine moves. */
  comment: string;
  /** For the opponent's moves: what they were probably thinking. */
  thinking?: string;
  /** A turning point: listed under "Key moments". */
  key?: boolean;
}

export interface GameReview {
  id: string; // chess.com game id
  url: string;
  date: string; // YYYY-MM-DD
  timeControl: string; // e.g. "10 min"
  me: 'white' | 'black';
  white: { name: string; rating: number };
  black: { name: string; rating: number };
  result: 'win' | 'loss' | 'draw' | 'none'; // none: a pasted game without a result
  how: string; // "on time", "by checkmate", "by resignation", "when your opponent left", "by leaving the game"
  opening: string;
  headline: string; // one sentence: the story of the game
  story: string[]; // a few short paragraphs, phase by phase
  strengths: string[];
  weaknesses: string[];
  lessons: string[];
  moves: GameMove[];
}

export interface ProfileItem {
  title: string;
  detail: string;
  games: string[]; // game ids that show it
}

/** Strengths and weaknesses across all reviewed games. */
export interface Profile {
  updated: string; // YYYY-MM-DD
  games: number;
  summary: string;
  strengths: ProfileItem[];
  weaknesses: ProfileItem[];
  focus: string[]; // what to work on next, in order
}

export type Verdict = 'correct' | 'partly' | 'incorrect';

/** One answer from the coach on a note. A note can get several (after your replies). */
export interface NoteReview {
  verdict?: Verdict;
  comment: string;
  at: string; // ISO time
}

export interface CoachData {
  games: GameReview[];
  profile: Profile | null;
  noteReviews: Record<string, NoteReview[]>; // note id -> answers, oldest first
}
