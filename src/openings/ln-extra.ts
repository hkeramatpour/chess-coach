// The London System: mistakes to exploit, traps to avoid, the cheat sheet, key positions and structures.
import type { KeyPosition, Line, MistakeTheme, Structure } from './types.ts';

/** Trap lines where YOU go wrong (listed in avoidThemes). They live in ln-main.ts and ln-other.ts. */
export const avoidLines: Line[] = [];

/** Black's mistakes you punish, grouped by idea. */
export const mistakes: MistakeTheme[] = [
  {
    id: 'ln-b2-queen',
    title: 'The greedy queen on b2',
    idea: 'early-queen',
    text: 'When Black\'s queen grabs your b2-pawn before Black has developed, the c7-square is left bare. Your knight jumps to b5 or d5, the f4-bishop also watches c7, and a fork on c7 wins the rook. Rb1 then cuts off the queen\'s way home.',
    lines: ['d5-c5-qb6', 'oth-e6-qb6'],
  },
  {
    id: 'ln-bishop-sees',
    title: 'What the London bishop sees',
    idea: 'counting',
    text: 'Your bishop on f4 (or g3) watches c7 and e5 from the first moves. A queen on c7 can be taken, and a pawn or knight on e5 that is guarded only by the d8-queen, or by nothing, falls to dxe5 or Nxe5 followed by Bxe5. Count the guards of e5 every time Black puts something there.',
    lines: ['d5-bf5-qc7', 'd5-e5', 'oth-kid-e5', 'oth-nc6-ne5'],
  },
  {
    id: 'ln-who-takes',
    title: 'Who takes back?',
    idea: 'trades',
    text: 'A move that is good in one line can lose a piece in another. ...Bd6 offering the bishop trade is fine when the queen is on d8; with the queen on b6, nothing takes back after Bxd6.',
    lines: ['oth-nf6-bd6'],
  },
  {
    id: 'ln-king',
    title: 'Weakening the king',
    idea: 'initiative',
    text: 'Castling into your open h-file, pushing ...g5 or ...f5 and ...g5 in front of the king: each opens a line to it. Then Bxh7+, Nxg5 or Qh5+ win material or take away castling. Look for checks and captures near Black\'s king whenever its pawns move.',
    lines: ['d5-e6-oo', 'd5-nh5-g5', 'oth-dutch-g5'],
  },
];

/** Your own mistakes to avoid, grouped by idea. */
export const avoidThemes: MistakeTheme[] = [
  {
    id: 'ln-guard-b2',
    title: 'Guard b2',
    idea: 'early-queen',
    text: 'Once your bishop has left c1 for f4, only the queen guards b2. When Black\'s queen lands on b6, ask "what guards b2?" before every move. Usually the answer is Qb3, Qc2 or Qc1; a natural developing move like Bd3 can drop two pawns.',
    lines: ['d5-c5-bd3'],
  },
  {
    id: 'ln-count',
    title: 'Count before you jump or push',
    idea: 'counting',
    text: 'Ne5 needs e5 defended as often as it is attacked, and the e3–e4 break needs e4 covered as often as Black hits it. The Greek gift (Bxh7+) needs the f6-knight gone and ...Qxg5 impossible. Count first: the London is slow, so there is always time to prepare.',
    lines: ['d5-qc7-ne5', 'd5-bxh7', 'oth-kid-e4'],
  },
  {
    id: 'ln-pins',
    title: 'Pins and queens deep in your camp',
    idea: 'pin',
    text: 'After ...Bg4 the f3-knight is pinned and no longer really guards e5, so ...e5 comes with gain of time. And when Black\'s queen sits deep in your camp, look at every square it can reach (c1, a1, c3) before you "attack" it: a careless move can lose a rook or allow mate.',
    lines: ['oth-nc6-e3', 'oth-englund-bc3'],
  },
];

export const cheatSheet: string[] = [
  'Bishop to f4 before e3, then Nf3, c3, Bd3, Nbd2 and castle. If ...Bd6 or ...Nh5 comes, keep the bishop (Bg3, Bh2, Bg5); if Black takes on g3, take back hxg3 for the h-file.',
  'When Black\'s queen lands on b6, guard b2 first: Qb3, Qc2 or Qc1.',
  'Against ...g6 and ...d6 setups, play h3 early, so the bishop can drop to h2 when ...Nh5 or ...e5 hits it.',
  'When Black plays ...c5 or ...Nc6 without a pawn on d5, push d4–d5: you gain space with tempo.',
  'Count e5 before Ne5, and e4 before the e3–e4 break. Play Bxh7+ only when the f6-knight is gone and ...Qxg5 doesn\'t defend.',
];

export const keyPositions: KeyPosition[] = [
  {
    id: 'kp-e4-break',
    at: { line: 'main', ply: 20 },
    question: 'Black has three pieces aimed at e5. What is your plan?',
    answers: ['e4'],
    explain: 'Ne5 would lose a pawn: e5 is attacked three times and you can\'t defend it enough. Break with e3–e4 instead: your queen, the d2-knight and the d3-bishop all support it, and the centre opens while your pieces are ready.',
    ideas: ['pawn-break', 'counting'],
    marks: ['e3e4', 'c6e5:red', 'd6e5:red', 'c7e5:red'],
  },
  {
    id: 'kp-guard-b2',
    at: { line: 'd5-c5', ply: 8 },
    question: 'Black\'s queen on b6 attacks your b2-pawn. What now?',
    answers: ['Qb3', 'Qc1'],
    explain: 'Guard b2 first. Qb3 defends it and offers a queen trade: after ...Qxb3 axb3 your rook gets the half-open a-file. A natural move like Bd3? lets ...Qxb2 win two pawns.',
    ideas: ['early-queen'],
    marks: ['d1b3', 'b6b2:red'],
  },
  {
    id: 'kp-greek-gift',
    at: { line: 'd5-e6-oo', ply: 12 },
    question: 'Black has just castled, into your open h-file. Can you win something?',
    answers: ['Bxh7+'],
    explain: 'Bxh7+! The h1-rook guards the bishop through the open h-file, so ...Kxh7 is illegal. After ...Nxh7, Qh5 attacks the knight and the king, and you win material.',
    ideas: ['half-open-file', 'initiative'],
    marks: ['d3h7', 'h1h7', 'd1h5'],
  },
  {
    id: 'kp-pawn-fork',
    at: { line: 'd5-e5', ply: 16 },
    question: 'Black pushes ...e5. What do you play?',
    answers: ['dxe5'],
    explain: 'dxe5 forks the d6-bishop and the f6-knight. After the trades on e5, you are a piece up: the f4-bishop was watching e5 all along.',
    ideas: ['counting'],
    marks: ['d4e5', 'e5d6', 'e5f6'],
  },
  {
    id: 'kp-h3',
    at: { line: 'oth-kid', ply: 10 },
    question: 'Black has played ...d6 and is ready for ...e5 or ...Nh5 against your bishop. What now?',
    answers: ['h3'],
    explain: 'h3 gives the bishop the h2-square. When ...e5 or ...Nh5 hits it, it drops back to h2 and keeps its diagonal, and you keep the bishop pair.',
    ideas: ['prophylaxis'],
    marks: ['f4h2', 'f6h5:red'],
  },
  {
    id: 'kp-kid-e5',
    at: { line: 'oth-kid-e5', ply: 10 },
    question: 'Black has pushed ...e5 before castling or playing ...Nbd7. What do you play?',
    answers: ['dxe5'],
    explain: 'After dxe5 dxe5 Qxd8+ Kxd8 Bxe5 you have won a pawn, and Black\'s king can no longer castle. The e5-pawn was guarded only by the queen.',
    ideas: ['counting', 'trades'],
    marks: ['d4e5', 'f4e5'],
  },
  {
    id: 'kp-qc2',
    at: { line: 'oth-nf6', ply: 8 },
    question: 'Black\'s queen on b6 hits b2. What now?',
    answers: ['Qc2', 'Qb3'],
    explain: 'Guard b2 before any developing move. Qc2 does it and also supports the e3–e4 break later; Qb3 offers the queen trade.',
    ideas: ['early-queen'],
    marks: ['d1c2', 'b6b2:red'],
  },
  {
    id: 'kp-who-takes',
    at: { line: 'oth-nf6-bd6', ply: 14 },
    question: 'Black offers the bishop trade, as in your main line. Take it?',
    answers: ['Bxd6'],
    explain: 'Yes: Black\'s queen is on b6, not d8, so nothing takes back on d6. You win a piece.',
    ideas: ['trades', 'counting'],
    marks: ['f4d6'],
  },
];

export const structures: Structure[] = [
  {
    id: 'st-pyramid',
    name: 'The London pyramid against ...c5 and ...e6',
    at: { line: 'main', ply: 20 },
    howYouGetThere: '1.d4 d5 2.Bf4 Nf6 3.e3 e6 4.Nf3 c5 5.c3',
    yourPlan: 'Keep d4–e3–c3 solid, then break with e3–e4 (Qe2, Nbd2 and Bd3 behind it), or put a knight on e5 when e5 is safe there.',
    theirPlan: 'Black gains queenside space with ...c4, hits b2 with ...Qb6, or plays ...e5 when it is well prepared.',
    marks: ['e3e4', 'f3e5', 'c5c4:red', 'e6e5:red'],
    ideas: ['pawn-chain', 'pawn-break'],
  },
  {
    id: 'st-h-file',
    name: 'After ...Bxg3 hxg3: the half-open h-file',
    at: { line: 'd5-e6', ply: 11 },
    howYouGetThere: '1.d4 d5 2.Bf4 e6 3.e3 Bd6 4.Bg3 Bxg3 5.hxg3',
    yourPlan: 'Your rook on h1 already looks at h7. Bd3 and Qc2 (or Qh5) aim there too, and g3–g4–g5 can chase the f6-knight. Don\'t hurry to castle short: the h-file is your attacking line.',
    theirPlan: 'Black keeps the king in the centre or castles carefully, and counters in the centre with ...c5 and ...Qb6.',
    marks: ['h1h7', 'g3g4', 'g4g5', 'c5d4:red'],
    ideas: ['half-open-file'],
  },
  {
    id: 'st-kid',
    name: 'The King\'s Indian setup: d4 against ...e5',
    at: { line: 'oth-kid', ply: 17 },
    howYouGetThere: '1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Nf3 O-O 5.Be2 d6 6.h3 Nbd7 7.O-O Qe8 8.c3 e5 9.Bh2',
    yourPlan: 'Keep the tension and keep the bishop on h2, pointing at e5. If Black takes on d4, take back with a pawn; if Black pushes ...e4, play Nd2 and c4 against the centre.',
    theirPlan: 'Black plays ...exd4 or ...e4, and the g7-bishop presses on d4 and the long diagonal.',
    marks: ['h2e5', 'c3c4', 'e5d4:red', 'e5e4:red'],
    ideas: ['fianchetto', 'tension', 'prophylaxis'],
  },
];
