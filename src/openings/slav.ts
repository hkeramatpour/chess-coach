// The Slav Defence, for Black against 1.d4: the Caro-Kann's twin (...d5, ...c6, ...Bf5 before ...e6).
// Every line is checked with Stockfish (scripts/check-openings.ts). White chooses the variation;
// each choice is a line with an `often`, and each main choice leaves a pawn structure (sl-extra.ts).
import type { Opening } from './types.ts';
import { mainLines } from './sl-main.ts';
import { exchangeLines } from './sl-exchange.ts';
import { otherLines } from './sl-other.ts';
import { avoidThemes, cheatSheet, keyPositions, mistakes, structures } from './sl-extra.ts';
import { modelGames } from './sl-games.ts';

export const slav: Opening = {
  id: 'slav',
  name: 'Slav Defence',
  side: 'black',
  covers: ['1.d4'],
  tagline:
    'Answer 1.d4 with ...d5 and ...c6: the Caro-Kann\'s twin. The c-pawn holds d5, the light bishop comes out to f5 before ...e6, and you get a solid position with no weaknesses.',
  card: {
    structure:
      'Your pawns on d5 and c6 (later c6, d5 and e6) form a solid wall. Unlike the Queen\'s Gambit Declined, your light-squared bishop gets out to f5 or g4 before ...e6 closes the door. What you get depends on White: the main line with 4.Nc3 dxc4, the quiet 4.e3, the symmetrical Exchange Slav (3.cxd5), or a system like the London without c4 at all.',
    yourPlan:
      'Bishop out first, then ...e6, ...Nbd7, ...Bd6, ...Be7 or ...Bb4, and castle. Trade the light bishops when White offers, take the c-file in the Exchange, and free yourself later with ...c5 or ...e5.',
    theirPlan:
      'White hits b7 with Qb3 once your bishop has left c8, chases the bishop with Nh4, and in the main line wins the c4-pawn back and gains space with e4.',
    strongWhen:
      'You like solid positions and clear plans, you are happy to trade pieces, and you check b7 every time the bishop has left c8.',
    weakWhen:
      'You play ...Bf5 on autopilot: Qb3 against b7, Nh4 against the bishop, and ...b5 at the wrong moment are the main ways to lose material.',
  },
  profile: {
    moves: '1.d4 d5 2.c4 c6',
    style: 'Solid: the Caro-Kann\'s twin against 1.d4',
    theory: 'some',
    strengths: [
      'You hold d5 with a pawn and keep the light bishop free: ...Bf5 or ...Bg4 before ...e6.',
      'The same ideas as your Caro-Kann, so the two openings help each other.',
      'The same setup works against the London, the Colle and White\'s other quiet systems.',
      'Sound: you rarely get a bad position out of the opening.',
    ],
    weaknesses: [
      'After ...Bf5 your b7-pawn is a target for White\'s queen on b3.',
      'The Exchange Slav is symmetrical and drawish: it is hard to win against a careful opponent.',
      'In the main line (4.Nc3 dxc4 5.a4) White has the centre for a while, and you must know the moves.',
      'Gambits (the Blackmar–Diemer) and an early Qb3 need concrete answers.',
    ],
    suits: 'Players who like solid structures and want one family of ideas against both 1.e4 (Caro-Kann) and 1.d4.',
  },
  // lines[0] is the main line.
  lines: [...mainLines, ...exchangeLines, ...otherLines],
  mistakes,
  /** White's other tries (rarer moves), shown on "White's other tries". */
  defences: [
    'm-e4', 'main-ne5', 'main-nh6', 'main-qb3', 'main-qc2', 'main-e3-cxd5',
    'three-bg5', 'three-e3-qb3', 'three-qb3', 'three-qc2',
    'oth-nf3-g3', 'oth-bg5', 'oth-nc3', 'oth-jobava', 'oth-bdg', 'oth-bdg-f3',
  ],
  trapsToAvoid: avoidThemes,
  cheatSheet,
  keyPositions,
  modelGames,
  structures,
};
