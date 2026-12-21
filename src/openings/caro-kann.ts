// The Caro-Kann Defence, for Black. Every line is checked with Stockfish (scripts/check-openings.ts).
// White chooses the variation at move 2 or 3; each choice is a line of its own with an `often`
// (how common it is at club level), and each main choice leaves a pawn structure (ck-extra.ts).
import type { Opening } from './types.ts';
import { classicalLines } from './ck-classical.ts';
import { advanceLines } from './ck-advance.ts';
import { exchangeLines } from './ck-exchange.ts';
import { otherLines } from './ck-other.ts';
import { avoidThemes, cheatSheet, keyPositions, mistakes, structures } from './ck-extra.ts';
import { modelGames } from './ck-games.ts';

export const caroKann: Opening = {
  id: 'caro-kann',
  name: 'Caro-Kann Defence',
  side: 'black',
  tagline:
    'Answer 1.e4 with 1...c6 and 2...d5: a solid centre, the light bishop out to f5 before ...e6, and a position with no weaknesses that White has to break down.',
  card: {
    structure:
      'Your pawns on c6 and d5 (later c6 and e6) give you a solid centre with no holes. Unlike the French Defence, your light-squared bishop gets out to f5 or g4 before ...e6 closes the door. What you get depends on White\'s third move: the Classical (3.Nc3 or 3.Nd2), the Advance (3.e5) or the Exchange (3.exd5).',
    yourPlan:
      'Bishop out first, then ...e6, ...Nd7, ...Ngf6 and castle. Trade pieces, because your position gets better the more pieces come off, and free yourself later with ...c5 or ...e5. Against the Advance, attack the d4-pawn; against the Exchange, play the minority attack with ...b5–b4.',
    theirPlan:
      'White has a little more space. White chases your bishop with h4, g4 or Nh4, hits b7 with Qb3 once the bishop has left c8, and in the Advance gains space on the kingside with f4, g4 and h4.',
    strongWhen:
      'You like solid, sound positions, you are happy to trade pieces, and you know where your bishop goes before you play ...e6.',
    weakWhen:
      'You play on autopilot: the main tricks against the Caro-Kann are h4–h5 or g4 trapping the bishop, and Qb3 winning b7. Count your bishop\'s squares and look at b7 every time.',
  },
  profile: {
    moves: '1.e4 c6',
    style: 'Solid and sound: a safe pawn wall, then counterattack',
    theory: 'some',
    strengths: [
      'Very solid: ...c6 and ...d5 give you a firm centre with no weak squares, and your king is rarely attacked early.',
      'Your light bishop gets out to f5 before ...e6, so you avoid the French\'s problem piece.',
      'Good endgames: your pawn structure is usually healthier than White\'s.',
      'Each of White\'s choices has a clear plan for you: ...c5 against the Advance, a reversed Carlsbad in the Exchange.',
    ],
    weaknesses: [
      'A bit passive: White gets more space, and you often wait for White to overreach.',
      'The Advance with g4 or h4 and the Fantasy (3.f3) are sharp and need concrete moves.',
      'Winning takes patience: many games become equal and slow.',
      'After ...Bf5 your b7-pawn is often loose (Qb3 ideas).',
    ],
    suits: 'Players who want a safe, sound answer to 1.e4 and are happy to win slowly in the middlegame or the endgame.',
  },
  // lines[0] (the first of classicalLines) is the main line: the Classical Variation.
  lines: [...classicalLines, ...advanceLines, ...exchangeLines, ...otherLines],
  mistakes,
  /** White's other tries (rarer moves), shown on "White's other tries". */
  defences: [
    'ck-bd3', 'ck-qf3', 'ck-nc5',
    'adv-g4', 'adv-h4', 'adv-nc3-g4', 'fantasy-main',
    'exch-c3',
    'oth-nc3-qf3', 'oth-nf3-exd5', 'oth-d3', 'oth-bc4-bb3', 'oth-c4',
    'oth-qh5', 'oth-qf3', 'oth-f4', 'oth-b3', 'oth-bd3',
  ],
  trapsToAvoid: avoidThemes,
  cheatSheet,
  keyPositions,
  modelGames,
  structures,
};
