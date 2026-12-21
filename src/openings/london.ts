// The London System, for White. Every line is checked with Stockfish (scripts/check-openings.ts).
import type { Opening } from './types.ts';
import { mainLines } from './ln-main.ts';
import { otherLines } from './ln-other.ts';
import { avoidLines, avoidThemes, cheatSheet, keyPositions, mistakes, structures } from './ln-extra.ts';
import { modelGames } from './ln-games.ts';

export const london: Opening = {
  id: 'london',
  name: 'London System',
  side: 'white',
  tagline:
    'A system for 1.d4: put the bishop on f4 before e3, build the d4–e3–c3 pyramid, castle, and play the same plan (e3–e4 or Ne5) against almost any Black setup.',
  card: {
    structure:
      'Your pawns on d4, e3 and c3 form a pyramid that is very hard to break, with the dark bishop outside it on f4 or g3. Black usually has pawns on d5 and e6 (or a King\'s Indian setup with ...g6 and ...d6).',
    yourPlan:
      'Bf4, e3, Nf3, c3, Bd3, Nbd2, castle. Keep the bishop with Bg3 when ...Bd6 or ...Nh5 comes, and take back hxg3 for the h-file if Black trades. Then break with e3–e4, or put a knight on e5 when it is safe there.',
    theirPlan:
      'Black hits d4 with ...c5, then b2 with ...Qb6 once your bishop has left c1; trades your good bishop with ...Bd6 or ...Nh5; or gains space on the queenside with ...c4 and ...b5.',
    strongWhen:
      'You want a safe game with little theory, and you watch Black\'s threats: the same moves work again and again, and careless opponents walk into Ne5 and Bxh7+ ideas.',
    weakWhen:
      'You play the moves on autopilot: forget b2 when the queen lands on b6, or let Black open the centre while your pieces are still at home.',
  },
  profile: {
    moves: '1.d4 and 2.Bf4',
    style: 'A system: the same setup against almost everything',
    theory: 'little',
    strengths: [
      'The same moves against almost any Black setup: d4, Bf4, e3, Nf3, c3, Bd3, Nbd2, castle. Easy to learn and quick to play, which saves time on the clock.',
      'Very solid: the d4–e3–c3 pyramid is hard to break, and your king is safe.',
      'The dark bishop gets out to f4 before e3 shuts it in, so you have no bad bishop.',
      'A ready-made attack when Black plays carelessly: a knight on e5, the d3-bishop aimed at h7, then Qf3 or Qh5.',
    ],
    weaknesses: [
      'Black equalises easily with correct play: it is a safe opening, not a strong one.',
      'Your b2-pawn: after ...c5 and ...Qb6, Black hits b2 once your bishop has left c1, and you must know the answer.',
      'Playing "by system" without watching Black\'s plan makes the game slow and planless.',
      'Black can chase or trade the f4-bishop (...Nh5, ...Bd6), and then your setup loses its point.',
    ],
    suits: 'Players who want a safe, low-theory White opening and like to save time on the clock.',
  },
  // lines[0] is the main line.
  lines: [...mainLines, ...otherLines, ...avoidLines],
  mistakes,
  /** Black's rarer choices after 1.d4 d5 2.Bf4, then Black's other first moves. The common
   *  ones (2...c5, 2...Bf5, 2...e6, 1...Nf6 with ...e6 or ...g6) are in the core lines. */
  defences: ['d5-nc6', 'd5-nf6-bf5', 'd5-g6', 'd5-nh5', 'oth-nf6-c5', 'oth-e6', 'oth-c5', 'oth-g6', 'oth-d6', 'oth-dutch', 'oth-nc6', 'oth-englund'],
  trapsToAvoid: avoidThemes,
  cheatSheet,
  keyPositions,
  modelGames,
  structures,
};
