// The Alapin Sicilian (1.e4 c5 2.c3), for White: your answer to the Sicilian, next to the Italian.
// Every line is checked with Stockfish (scripts/check-openings.ts).
import type { Opening } from './types.ts';
import { mainLines } from './al-main.ts';
import { otherLines } from './al-other.ts';
import { avoidLines, avoidThemes, cheatSheet, keyPositions, mistakes } from './al-extra.ts';
import { modelGames } from './al-games.ts';

export const alapin: Opening = {
  id: 'alapin',
  name: 'Alapin Sicilian',
  side: 'white',
  exploreFrom: 2,
  tagline:
    'Your answer to the Sicilian (1...c5), next to the Italian: 2.c3 prepares d4, so you keep two pawns in the centre, and the game turns into open central positions with clear plans, often with your isolated d-pawn and a kingside attack.',
  card: {
    structure:
      'With c3 and d4 you aim for pawns on e4 and d4. Against 2...d5 the e-pawns are traded, and after ...cxd4 cxd4 you usually have an isolated pawn on d4; against 2...Nf6 your pawn goes to e5 and gives you space.',
    yourPlan:
      'd4, Nf3, Bd3 or Be2, castle, then Nc3 with tempo when Black\'s queen is on d5. With the isolated pawn: Qd3 and Bc2 aim at h7, a knight to e5, rooks on d1 and e1, and d4–d5 at the right moment.',
    theirPlan:
      'Black brings the queen out early (...Qxd5, ...Qa5, ...Qb6) to hit your centre and b2, blockades d5 with a knight, and trades pieces to make your isolated pawn a target in the endgame.',
    strongWhen:
      'You develop quickly and keep the pieces on the board: the isolated pawn gives you space and open lines for an attack.',
    weakWhen:
      'You trade pieces without need, or leave b2 and loose pieces where Black\'s early queen can collect them.',
  },
  profile: {
    moves: '1.e4 c5 2.c3',
    style: 'Central and active: a big centre, often your isolated d-pawn',
    theory: 'some',
    strengths: [
      'It avoids the huge theory of the Open Sicilian: after 2.c3 the game is on your terms.',
      'You get two pawns in the centre, or one active isolated d-pawn, and easy development.',
      'The isolated d-pawn gives you open lines and a ready-made attack: the Qd3 and Bc2 battery at h7, a knight on e5.',
      'Clear plans that repeat: d4, Nf3, Bd3, castle, Nc3, then attack.',
    ],
    weaknesses: [
      'Against 2...d5 and 2...Nf6 Black is fine with correct play: the position is equal, not better for you.',
      'In the endgame the isolated pawn is a weakness, so every trade helps Black.',
      'c3 takes the best square from your knight, and Black\'s early queen (...Qxd5, ...Qa5, ...Qb6) hits b2 and loose pieces.',
      'It is less ambitious than the Open Sicilian: no sharp race against Black\'s king.',
    ],
    suits: '1.e4 players who want a sound, clear answer to the Sicilian without pages of theory.',
  },
  // lines[0] is the main line.
  lines: [...mainLines, ...otherLines, ...avoidLines],
  mistakes,
  /** Black's other defences (rarer second moves), shown on "Their other defences". */
  defences: ['oth-e6', 'oth-nc6', 'oth-nc6-cxd4', 'oth-d6', 'oth-g6', 'oth-e5', 'oth-qa5', 'oth-b6', 'oth-a6'],
  trapsToAvoid: avoidThemes,
  cheatSheet,
  keyPositions,
  modelGames,
};
