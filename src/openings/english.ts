// The English Opening, for White. Every line is checked with Stockfish (scripts/check-openings.ts).
import type { Opening } from './types.ts';
import { mainLines } from './en-main.ts';
import { otherLines } from './en-other.ts';
import { avoidLines, avoidThemes, cheatSheet, keyPositions, mistakes, structures } from './en-extra.ts';
import { modelGames } from './en-games.ts';

export const english: Opening = {
  id: 'english',
  name: 'English Opening',
  side: 'white',
  tagline:
    'Start with 1.c4, put your bishop on the long diagonal with g3 and Bg2, and play on the queenside with b4–b5: a Sicilian with colours reversed and a move more.',
  card: {
    structure:
      'Your c-pawn fights for d5 from the side, and the fianchetto (g3, Bg2) guards your king and aims down the long diagonal. Black often takes the centre with ...e5, and after ...d5 and cxd5 you get the half-open c-file against Black\'s centre pawns.',
    yourPlan:
      'Nc3, g3, Bg2, then Nf3 (or e3 and Nge2 against closed setups), castle and d3. Then Rb1, a3 and b4–b5 to push Black\'s knight away from the centre, and pressure on b7 and d5 with the Bg2.',
    theirPlan:
      'Black takes the centre with ...e5 and ...d5, trades your g2-bishop with ...Be6, ...Qd7 and ...Bh3, or attacks your king with ...f5–f4.',
    strongWhen:
      'You like slow manoeuvring and pressure on the queenside, and your opponent plays the centre without knowing the plans: the long diagonal and b4–b5 grow stronger every move.',
    weakWhen:
      'You push d4 or take on e5 before counting, or give up the g2-bishop: then Black has the centre and the long diagonal is empty.',
  },
  profile: {
    moves: '1.c4',
    style: 'Flexible flank opening: a reversed Sicilian',
    theory: 'some',
    strengths: [
      'Hard for Black to prepare against: you fight for d5 from the side and keep many options open.',
      'It is a Sicilian with colours reversed and an extra move: the plans that work for Black in the Sicilian work for you with a tempo more.',
      'The fianchetto (g3, Bg2) puts your bishop on the long diagonal, and your king is safe behind it.',
      'Strategic, slow-building positions with few early tactics against you.',
    ],
    weaknesses: [
      'Less direct: you don\'t take the centre with pawns early, so Black gets a fair share of it.',
      'Many transpositions: Black can steer into Queen\'s Gambit or King\'s Indian structures, so you need to know those too.',
      'The plans are less obvious than after 1.e4 or 1.d4, and it is easy to drift.',
      'Black\'s active setups (the reversed Dragon with ...d5, the ...f5 Dutch setups) need care.',
    ],
    suits: 'Patient players who like manoeuvring and want something different from what their opponents expect.',
  },
  // lines[0] is the main line.
  lines: [...mainLines, ...otherLines, ...avoidLines],
  mistakes,
  /** Black's rarer second moves after 1...e5, then Black's other first moves. */
  defences: ['e5-bb4-2', 'e5-d6', 'e5-f5', 'oth-nf6-e6', 'oth-nf6-d5', 'oth-c6', 'oth-g6', 'oth-f5', 'oth-d5', 'oth-b6'],
  trapsToAvoid: avoidThemes,
  cheatSheet,
  keyPositions,
  modelGames,
  structures,
};
