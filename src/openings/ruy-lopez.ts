// The Ruy Lopez, for White. Every line is checked with Stockfish (scripts/check-openings.ts).
import type { Opening } from './types.ts';
import { mainLines } from './rl-main.ts';
import { otherLines } from './rl-other.ts';
import { avoidLines, avoidThemes, cheatSheet, keyPositions, mistakes, structures } from './rl-extra.ts';
import { modelGames } from './rl-games.ts';

export const ruyLopez: Opening = {
  id: 'ruy-lopez',
  name: 'Ruy Lopez',
  side: 'white',
  exploreFrom: 4,
  tagline:
    'After 1.e4 e5 2.Nf3 Nc6, 3.Bb5 attacks the knight that guards e5. The pressure lasts: castle, Re1, c3 and d4 build a big centre, and the slow knight trip to g3 prepares a kingside attack.',
  card: {
    structure:
      'Your pawns on e4, d4 and c3 against Black\'s e5 and d6. Black usually holds e5, so the centre stays closed, and you have more space. In the Exchange Variation (4.Bxc6) you get four pawns against three on the kingside, and Black has doubled c-pawns.',
    yourPlan:
      'Castle, Re1 to guard e4, then c3, h3 (against ...Bg4) and d4. Keep the light bishop with Ba4–b3–c2, bring the b1-knight round to g3 (Nbd2–f1–g3), and push d4–d5 or attack on the kingside when the centre is fixed.',
    theirPlan:
      'Black chases your bishop with ...a6 and ...b5, gains queenside space with ...c5 and ...Na5, and hits your centre with ...exd4 or ...d5. Some defences (the Berlin, the Open, the Schliemann) avoid the slow game.',
    strongWhen:
      'You are patient: the pressure on e5 and your extra space last a long time, and Black must defend carefully for many moves.',
    weakWhen:
      'You take on e5 before it is really attacked (...Qd4 wins it back), forget about your bishop on b3 (the Noah\'s Ark trap), or meet Black\'s sharp sidelines without knowing them.',
  },
  profile: {
    moves: '1.e4 e5 2.Nf3 Nc6 3.Bb5',
    style: 'Classical pressure: a slow, strategic squeeze',
    theory: 'a lot',
    strengths: [
      'Lasting pressure: Bb5 attacks the knight that guards e5, and the pressure on Black\'s centre lasts into the middlegame.',
      'The richest plans of all the 1.e4 e5 openings: the c3 and d4 centre, the knight trip Nbd2–f1–g3, space on the kingside.',
      'Sound and ambitious: world champions have played it for 150 years.',
      'The Exchange Variation (4.Bxc6) gives a simple endgame plan with the better pawn structure.',
    ],
    weaknesses: [
      'A lot of theory: Black has many defences (the Berlin, the Open, the Marshall, the Schliemann, the Bird…).',
      'Slow: the real fight starts late, and against a well-prepared opponent it is equal.',
      'Your bishop can get trapped if you are careless (the Noah\'s Ark trap with ...b5 and ...c4).',
      'Gambits like the Schliemann (3...f5) and the Marshall need concrete knowledge.',
    ],
    suits: 'Patient players who like slow strategic pressure and want an opening to grow with for years.',
  },
  // lines[0] is the main line.
  lines: [...mainLines, ...otherLines, ...avoidLines],
  mistakes,
  /** Black's rarer defences: the other third moves, then the rarer 3...a6 lines. */
  defences: ['oth-classical', 'oth-steinitz', 'oth-bird', 'oth-schliemann', 'oth-g6', 'oth-nge7', 'oth-bb4', 'a6-steinitz', 'a6-b5-bc5', 'a6-b5-bb7'],
  trapsToAvoid: avoidThemes,
  cheatSheet,
  keyPositions,
  modelGames,
  structures,
};
