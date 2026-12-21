// The English Opening: mistakes to exploit, traps to avoid, the cheat sheet, key positions and structures.
import type { KeyPosition, Line, MistakeTheme, Structure } from './types.ts';

/** Trap lines where YOU go wrong (listed in avoidThemes). They live in en-main.ts and en-other.ts. */
export const avoidLines: Line[] = [];

/** Black's mistakes you punish, grouped by idea. */
export const mistakes: MistakeTheme[] = [
  {
    id: 'en-d5-guards',
    title: 'Count the guards on d5',
    idea: 'counting',
    text: 'After ...d5 and cxd5, a Black piece or pawn on d5 is hit by your c3-knight and, once it arrives, the g2-bishop. Two attackers against one defender: a natural developing move like ...Nc6 or ...Bg7 that leaves d5 guarded only once simply loses it.',
    lines: ['e5-hang', 'oth-nf6-bg7', 'e5-d5early', 'e5-nxe4'],
  },
  {
    id: 'en-guard-walks',
    title: 'What did that move stop guarding?',
    idea: 'tempo',
    text: 'When a Black knight jumps forward or a pawn pushes past your pieces, ask what it was doing before. The c6-knight that goes to d4 no longer guards e5, and a pawn that pushes to e4 can be taken by the c3-knight. Take what was left behind.',
    lines: ['e5-nd4', 'e5-e4'],
  },
  {
    id: 'en-early-queen',
    title: 'The queen out too early',
    idea: 'early-queen',
    text: 'After 1...d5 2.cxd5 Qxd5 3.Nc3 the queen has to move again, and every square it goes to can be hit by another developing move. Each hit is a free move for you: take the centre with d4 and e4 while Black keeps moving the queen.',
    lines: ['oth-d5-qe5'],
  },
  {
    id: 'en-false-pin',
    title: 'The pin that isn\'t a pin',
    idea: 'discovered-attack',
    text: 'Black\'s queen on a5 seems to pin your c3-knight, but with your bishop on d2 behind it, the knight is free to move. If Black takes on e4, Nxe4 uncovers the bishop against the queen, and the piece Black took is lost.',
    lines: ['oth-d5-bxe4'],
  },
];

/** Your own mistakes to avoid, grouped by idea. */
export const avoidThemes: MistakeTheme[] = [
  {
    id: 'en-count-push',
    title: 'Count before you capture or push',
    idea: 'counting',
    text: 'Nxe5 looks free, and d4 looks natural, but count first: e5 is guarded by the c6-knight, and d4 is often attacked by a pawn, a knight and the g7-bishop while only your queen guards it. Prepare d4 with Nf3, e3 or Rb1 before you play it.',
    lines: ['e5-nxe5', 'e5-d4', 'oth-c5-d4'],
  },
  {
    id: 'en-long-diagonal',
    title: 'Your bishop and the long diagonal',
    idea: 'fianchetto',
    text: 'The g2-bishop is the heart of the English: don\'t trade it for a knight, or Black gets the two bishops and the light squares around your king. And before g3, look down the a8–h1 diagonal: if a Black bishop on b7 sees your h1-rook, g3 loses the rook.',
    lines: ['e5-bxc6', 'oth-b6-g3'],
  },
];

export const cheatSheet: string[] = [
  'The setup against almost anything: Nc3, g3, Bg2, then Nf3 (or e3 and Nge2 against closed setups), castle, d3. If Black plays ...e6 and ...d5, play d4: you are in your Queen\'s Gambit.',
  'After ...d5 and cxd5 Nxd5, play Bg2: the d5-knight is attacked twice and has to move.',
  'Your plan is on the queenside: Rb1, a3 and b4–b5 push Black\'s c6-knight away from the centre.',
  'Before g3, look down the long diagonal (a bishop on b7 against your h1-rook). Before d4, count who attacks d4.',
  'Keep the g2-bishop: don\'t trade it for a knight, and meet ...Qd7 and ...Bh3 with care.',
];

export const keyPositions: KeyPosition[] = [
  {
    id: 'kp-bg2',
    at: { line: 'main', ply: 8 },
    question: 'Black\'s knight has taken back on d5. How do you make it move again?',
    answers: ['Bg2', 'Nf3'],
    explain: 'Bg2 puts a second attacker on d5: the c3-knight and the bishop against the queen alone. Black has to move the knight or trade it, and your bishop is already on its best diagonal.',
    ideas: ['fianchetto', 'counting'],
    marks: ['f1g2', 'g2d5', 'c3d5'],
  },
  {
    id: 'kp-queenside',
    at: { line: 'main', ply: 16 },
    question: 'Both sides have castled. What is your plan?',
    answers: ['a3', 'Be3'],
    explain: 'Prepare b4–b5. a3 makes sure b4 is safe, then b5 pushes the c6-knight away from e5 and d4, and your Bg2 looks at the queenside. This is the Sicilian plan with colours reversed.',
    ideas: ['space', 'fianchetto'],
    marks: ['a2a3', 'b2b4', 'b4b5'],
  },
  {
    id: 'kp-nd4-nxe5',
    at: { line: 'e5-nd4', ply: 18 },
    question: 'Black\'s knight jumped to d4. What did it stop guarding?',
    answers: ['Nxe5'],
    explain: 'The c6-knight was the guard of e5. Now that it has jumped to d4, Nxe5 just wins a pawn.',
    ideas: ['counting'],
    marks: ['f3e5'],
  },
  {
    id: 'kp-e4-take',
    at: { line: 'e5-e4', ply: 12 },
    question: 'Black pushes ...e4 and attacks your f3-knight. What now?',
    answers: ['Nxe4'],
    explain: 'Take something instead of running away: the c3-knight takes the e4-pawn, because the f3-knight is attacked but the pawn is not defended. Moving the knight to g5 would lose it to ...Qxg5.',
    ideas: ['counting'],
    marks: ['c3e4'],
  },
  {
    id: 'kp-e4-anyway',
    at: { line: 'oth-d5', ply: 12 },
    question: 'Black\'s bishop is on f5 to stop e4. Can you push it anyway?',
    answers: ['e4'],
    explain: 'Yes. Your d2-bishop stands behind the c3-knight, so the queen on a5 no longer pins it. If Black takes on e4, Nxe4 uncovers the bishop against the queen and wins the piece back with interest.',
    ideas: ['discovered-attack', 'center'],
    marks: ['e2e4', 'd2a5'],
  },
  {
    id: 'kp-d5-twice',
    at: { line: 'oth-nf6-bg7', ply: 10 },
    question: 'Black has just played ...Bg7. What do you see?',
    answers: ['Nxd5'],
    explain: 'The d5-knight is attacked twice (Nc3 and Bg2) and was defended only by the queen. Nxd5 wins it: after ...Qxd5, Bxd5.',
    ideas: ['counting'],
    marks: ['c3d5', 'g2d5'],
  },
  {
    id: 'kp-b6-g3',
    at: { line: 'oth-b6', ply: 4 },
    question: 'Your usual move is g3. Is it safe here?',
    answers: ['e4', 'Nf3', 'd4'],
    explain: 'No: g3 opens the diagonal from b7 to your h1-rook, and ...Bxh1 wins it. Block the diagonal first (e4 or Nf3), then fianchetto later if you want.',
    ideas: ['fianchetto'],
    marks: ['b7h1:red'],
  },
  {
    id: 'kp-symmetrical-d4',
    at: { line: 'oth-c5', ply: 12 },
    question: 'Black has copied every move. How do you use your extra move?',
    answers: ['d4'],
    explain: 'Break first in the centre: d4 is now guarded by the f3-knight and the queen, so it is safe. In a symmetrical position the side that breaks first usually gets the initiative.',
    ideas: ['pawn-break', 'initiative'],
    marks: ['d2d4'],
  },
];

export const structures: Structure[] = [
  {
    id: 'st-reversed-dragon',
    name: 'The reversed Dragon: your c-file and long diagonal against ...e5',
    at: { line: 'main', ply: 23 },
    howYouGetThere: '1.c4 e5 2.Nc3 Nf6 3.g3 d5 4.cxd5 Nxd5 5.Bg2 Nb6',
    yourPlan: 'Play on the queenside: b4–b5 pushes the c6-knight away, your rooks use the half-open c-file, and both bishops look down the long diagonals at b7 and e5.',
    theirPlan: 'Black holds e5 with ...f6, then ...Qd7 and ...Bh3 to trade your g2-bishop, or ...f5–f4 against your king.',
    marks: ['b5c6', 'g2b7', 'b2e5', 'e6h3:red', 'f7f5:red'],
    ideas: ['fianchetto', 'space'],
  },
  {
    id: 'st-closed',
    name: 'The closed English: queenside against kingside',
    at: { line: 'e5-nc6' },
    howYouGetThere: '1.c4 e5 2.Nc3 Nc6 3.g3 g6 4.Bg2 Bg7 5.d3 d6 6.e3 f5',
    yourPlan: 'Keep the centre closed and play on the queenside: Rb1, a3, b4–b5. The knight goes to e2 so the f-pawn and the g2-bishop stay free.',
    theirPlan: 'Black plays on the kingside with ...f4 or ...g5, aiming at your king.',
    marks: ['b4b5', 'b1b7', 'f5f4:red'],
    ideas: ['pawn-break', 'space'],
  },
  {
    id: 'st-symmetrical',
    name: 'The Symmetrical English, opened: your c4-pawn against d6',
    at: { line: 'oth-c5', ply: 18 },
    howYouGetThere: '1.c4 c5 2.Nc3 Nc6 3.g3 g6 4.Bg2 Bg7 5.Nf3 Nf6 6.O-O O-O 7.d4 cxd4 8.Nxd4 Nxd4 9.Qxd4 d6',
    yourPlan: 'The queen leaves the long diagonal for d3, then Bd2, b3 and the rooks to c1 and d1. Your Bg2 hits b7, and Nd5 trades off Black\'s f6-knight, a defender of the king.',
    theirPlan: 'Black hits c4 with ...Be6, uses the c-file with ...Qa5 and ...Rc8, and the g7-bishop\'s diagonal.',
    marks: ['g2b7', 'c3d5', 'd3d6', 'g7b2:red', 'e6c4:red'],
    ideas: ['fianchetto', 'half-open-file'],
  },
];
