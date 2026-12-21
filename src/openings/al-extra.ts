// The Alapin Sicilian: traps to avoid (your own mistakes), the cheat sheet and key positions for Train.
import type { KeyPosition, Line, MistakeTheme } from './types.ts';

/** Trap lines where YOU go wrong (listed in avoidThemes). They live in al-main.ts and al-other.ts. */
export const avoidLines: Line[] = [];

/** Black's mistakes you punish, grouped by idea. */
export const mistakes: MistakeTheme[] = [
  {
    id: 'al-queen-centre',
    title: 'The queen in the centre',
    idea: 'early-queen',
    text: 'In the Alapin Black\'s queen comes out early (...Qxd5, ...Qa5+), and every one of your developing moves can hit it. When Black takes one of your pieces, ask first whether the queen is still attacked; when Black gives check, ask what else the queen was guarding.',
    lines: ['d5-trap-bxf3', 'd5-trap-queen', 'nf6-trap-qa5'],
  },
  {
    id: 'al-d4-grab',
    title: 'Grabbing d4: the hidden lines',
    idea: 'discovered-attack',
    text: 'Your d4-pawn often looks loose, but something is hiding behind it: your queen behind the d3-bishop, or Black\'s queen behind a knight you can take with check. Grabbing it with the queen loses the queen to Bb5+, Bxd7+ or Bxc6+.',
    lines: ['d5-trap-nxd4', 'nf6-trap-nxd4', 'oth-nc6-qxd4'],
  },
  {
    id: 'al-qa4',
    title: 'Qa4+: the open diagonal',
    idea: 'pin',
    text: 'With your c-pawn on c3, the d1–a4 diagonal is open for your queen. A Black knight left loose on e4 or b4, or a piece on the a4–e8 diagonal, can be hit by Qa4+: the check comes first, and the loose piece falls after it.',
    lines: ['oth-d6-nxe4', 'oth-d6-nb4'],
  },
];

/** Your own mistakes to avoid, grouped by idea. */
export const avoidThemes: MistakeTheme[] = [
  {
    id: 'al-loose',
    title: 'Loose pieces',
    idea: 'tempo',
    text: 'Gaining time against Black\'s queen only works with a protected piece. A bishop on c4 that the queen can simply take, or a knight blocking a check where it is pinned and can be taken, just loses material.',
    lines: ['d5-trap-bc4', 'nf6-trap-nc3'],
  },
  {
    id: 'al-b2',
    title: 'Who guards b2?',
    idea: 'early-queen',
    text: 'With Black\'s queen on b6, your c1-bishop is often the only guard of b2. Move it, even to defend d4, and ...Qxb2 hits the a1-rook and c3 as well. Play a3, Be2 or b3 first.',
    lines: ['oth-e6-be3'],
  },
  {
    id: 'al-not-ready',
    title: 'Attacks that aren\'t ready',
    idea: 'initiative',
    text: 'Habits from other openings (Bxf7+ from the Italian, a flashy Bh6, an e5 push) fail when the rest of your pieces aren\'t ready, or when the piece or pawn you moved was guarding something. Before you attack, check what your pieces protect and who supports the attacker.',
    lines: ['nf6-trap-bxf7', 'nf6-trap-bh6', 'oth-d6-e5'],
  },
];

export const cheatSheet: string[] = [
  'Play 2.c3 to prepare d4. When Black takes on d4, take back with the c-pawn: you keep two pawns in the centre, and c3 is free for your knight.',
  'Against 2...d5: 3.exd5 Qxd5 4.d4, Nf3, Be2 or Bd3, castle. After ...cxd4 cxd4, Nc3 comes with tempo on the queen.',
  'Against 2...Nf6: 3.e5 Nd5 4.d4. The e5-pawn gives you space; chase the knight with Bc4 and pin the c6-knight with Bb5.',
  'With the isolated d-pawn, keep the pieces on: Qd3 and Bc2 aim at h7, a knight goes to e5, and d4–d5 comes when your rooks are on d1 and e1.',
  'Against everything else, play d4 and take back with the c-pawn. Before the c1-bishop moves, check b2; and remember Qa4+: the d1–a4 diagonal is open.',
];

export const keyPositions: KeyPosition[] = [
  {
    id: 'kp-nc3-tempo',
    at: { line: 'main', ply: 16 },
    question: 'Black has traded on d4, and the c3-square is free again. How do you use it?',
    answers: ['Nc3'],
    explain: 'Nc3 develops with tempo on Black\'s queen. This is why the queen on d5 was never a worry: as soon as c3 is free, your knight chases it.',
    ideas: ['tempo', 'development'],
    marks: ['b1c3', 'c3d5'],
  },
  {
    id: 'kp-battery',
    at: { line: 'main', ply: 22 },
    question: 'Black\'s king is on g8, and only the f6-knight guards h7. What is your plan?',
    answers: ['Qd3'],
    explain: 'Qd3 puts the queen behind the c2-bishop on the b1–h7 diagonal. Now anything that removes or drives away the f6-knight leaves h7 hanging: the typical attack with the isolated d-pawn.',
    ideas: ['iqp', 'initiative'],
    marks: ['d3h7', 'f6'],
  },
  {
    id: 'kp-bxc6',
    at: { line: 'nf6', ply: 26 },
    question: 'Bh6 looks strong. Is it?',
    answers: ['Bxc6'],
    explain: 'No: Bh6? Qxd4 loses the pawn, because the c6-knight attacks d4. Take that attacker first with Bxc6, and Black is left with doubled c-pawns.',
    ideas: ['trades'],
    marks: ['b5c6', 'c6d4:red'],
  },
  {
    id: 'kp-still-hanging',
    at: { line: 'd5-trap-queen', ply: 22 },
    question: 'Black took your knight on f3. What do you take?',
    answers: ['Nxd5'],
    explain: 'Black\'s queen was still hanging on d5. Take it first with Nxd5; recapturing on f3 by habit lets the queen escape.',
    ideas: ['early-queen'],
    marks: ['c3d5'],
  },
  {
    id: 'kp-defend-e4',
    at: { line: 'oth-d6', ply: 6 },
    question: 'Black attacks e4 with the knight. How do you defend it?',
    answers: ['Bd3', 'dxc5'],
    explain: 'e5 doesn\'t work here, because the d6-pawn takes it, and Nc3 is impossible with your pawn on c3. So the bishop defends e4 from d3.',
    ideas: ['development'],
    marks: ['f6e4:red', 'f1d3'],
  },
  {
    id: 'kp-qa4-check',
    at: { line: 'oth-d6-nb4', ply: 12 },
    question: 'Black\'s knight attacks your bishop. What is the strongest reply?',
    answers: ['Qa4+'],
    explain: 'Qa4+ gives check and attacks the knight on b4 at the same time. After ...Nc6, d5 hits the pinned knight.',
    ideas: ['pin'],
    marks: ['d1a4', 'a4b4'],
  },
  {
    id: 'kp-b2',
    at: { line: 'oth-e6', ply: 10 },
    question: 'Black\'s queen on b6 hits d4 and b2. How do you continue?',
    answers: ['a3'],
    explain: 'a3 prepares b4 and keeps your c1-bishop at home, where it guards b2. Be3? looks natural, but then ...Qxb2 wins a pawn and attacks your rook.',
    ideas: ['early-queen'],
    marks: ['b6b2:red', 'c1b2'],
  },
  {
    id: 'kp-d4-now',
    at: { line: 'oth-qa5', ply: 12 },
    question: 'You have castled. Is it time for d4?',
    answers: ['d4'],
    explain: 'Yes: with your king castled, the c3-pawn is no longer pinned against e1 by the queen on a5, so it can take back on d4 and you get the full centre.',
    ideas: ['center', 'pin'],
    marks: ['d2d4', 'a5e1'],
  },
];
