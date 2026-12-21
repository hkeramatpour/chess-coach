// The Ruy Lopez: mistakes to exploit, traps to avoid, the cheat sheet, key positions and structures.
import type { KeyPosition, Line, MistakeTheme, Structure } from './types.ts';

/** Trap lines where YOU go wrong (listed in avoidThemes). They live in rl-main.ts and rl-other.ts. */
export const avoidLines: Line[] = [];

/** Black's mistakes you punish, grouped by idea. */
export const mistakes: MistakeTheme[] = [
  {
    id: 'rl-e5-defender',
    title: 'The defender of e5',
    idea: 'trades',
    text: 'Your b5-bishop attacks the c6-knight, the only piece that guards e5. Once Re1 guards your e4-pawn, Bxc6 and Nxe5 really win a pawn, because ...Qd4 no longer gets it back. If Black ignores the threat (no ...b5 or ...d6), take the pawn.',
    lines: ['a6-castle-early'],
  },
  {
    id: 'rl-count',
    title: 'Count before you take',
    idea: 'counting',
    text: 'A pawn that looks free is often defended as many times as it is attacked. When Black grabs it, the piece that took is lost. Count the attackers and defenders on the square, and take back when the count is on your side.',
    lines: ['oth-classical-nxd4', 'oth-bird-nxe4'],
  },
  {
    id: 'rl-centre-king',
    title: 'The king left in the centre',
    idea: 'initiative',
    text: 'In the sharper defences Black grabs material or trades in the centre while the king is still on e8. Then the open e-file, a check, or a pin on the king turns Black\'s extra pawn into lost material. Bring a rook or the queen to the e-file and look for checks.',
    lines: ['oth-schliemann-nxe4', 'oth-tarrasch'],
  },
  {
    id: 'rl-d-file-pin',
    title: 'Pins in the Open Ruy',
    idea: 'pin',
    text: 'In the Open Ruy Black\'s d5-pawn is the only guard of the e4-knight. When Black\'s queen stands behind the pawn on the d-file, the pawn is pinned and can no longer guard anything: Rxe4 wins a piece.',
    lines: ['a6-open-qd7'],
  },
  {
    id: 'rl-sortie',
    title: 'Knight sorties near your king',
    idea: 'tempo',
    text: 'An early ...Ng4 with ...h5 is bait: Black hopes you take the knight and open the h-file. Don\'t. Chase it with h3 if you like, then build the centre with c3 and d4: the knight on g4 is out of play and Black has lost time.',
    lines: ['a6-ng4'],
  },
];

/** Your own mistakes to avoid, grouped by idea. */
export const avoidThemes: MistakeTheme[] = [
  {
    id: 'rl-grab-e5',
    title: 'Look at the queen before you grab e5',
    idea: 'early-queen',
    text: 'A pawn on e5 that suddenly looks free is often bait. After Nxe5, Black\'s queen comes out with a double attack: ...Qd4 (with the c5-bishop hitting f2), ...Qg5 (the knight and g2), or ...Qa5+ (a check and a loose bishop). Before you take, ask what Black\'s queen can hit next.',
    lines: ['oth-berlin-nxe5', 'oth-mortimer', 'oth-bird-nxe5'],
  },
  {
    id: 'rl-noahs-ark',
    title: 'The trapped bishop on b3',
    idea: 'trapped-piece',
    text: 'With Black\'s pawns on a6 and b5, your b3-bishop has few squares left, and ...c5–c4 can take the last ones. This is the Noah\'s Ark trap. Play c3 before d4, so the bishop always has c2 to come back to, and don\'t let Black win d4 with tempo.',
    lines: ['a6-noahs-ark'],
  },
  {
    id: 'rl-own-king',
    title: 'Opening lines to your own king',
    idea: 'castle',
    text: 'Taking a piece next to your king, or moving the piece that blocked a line, can open a file or a rank for Black\'s rooks and queen. Taking the g4-knight opens the h-file, and moving the f3-knight after the queens come off can leave your back rank open to ...Rd1 mate.',
    lines: ['a6-ng4-take', 'oth-bg4-mate'],
  },
];

export const cheatSheet: string[] = [
  '3.Bb5 attacks the defender of e5, but e5 is not really attacked until Re1 guards e4: before that, Bxc6 and Nxe5 runs into ...Qd4.',
  'The Closed Ruy plan: castle, Re1, c3 before d4, h3 against ...Bg4, Bc2 when ...Na5 hits the bishop, then the knight trip Nbd2–f1–g3.',
  'Keep the b3-bishop safe: with Black\'s pawns on a6 and b5, ...c5–c4 can trap it. c3 gives it the way back to c2.',
  'Against the Berlin (3...Nf6), play 4.d3: it keeps the queens on and avoids the 4.O-O Nxe4 endgame.',
  'Against gambits and odd moves (3...f5, 3...Nd4, 3...Bc5), stay calm: defend e4, castle, then c3 and d4. Before you grab e5, check what Black\'s queen can hit next.',
];

export const keyPositions: KeyPosition[] = [
  {
    id: 'kp-re1',
    at: { line: 'main', ply: 10 },
    question: 'Black has developed the bishop to e7. How do you make Bxc6 and Nxe5 a real threat?',
    answers: ['Re1'],
    explain: 'Re1 guards your e4-pawn. Now Bxc6 and Nxe5 wins a pawn, because ...Qd4 can no longer hit the knight and the e4-pawn together. Black has to spend a move on e5 with ...b5 or ...d6.',
    ideas: ['trades'],
    marks: ['e1e4', 'b5c6', 'f3e5'],
  },
  {
    id: 'kp-h3',
    at: { line: 'main', ply: 16 },
    question: 'Black has castled. What small move comes before d4?',
    answers: ['h3'],
    explain: 'h3 stops ...Bg4, which would pin the f3-knight. That knight guards d4, so after d4 a pin would let Black press the centre. One quiet move now makes d4 safe later.',
    ideas: ['prophylaxis', 'pin'],
    marks: ['h3g4', 'c8g4:red'],
  },
  {
    id: 'kp-bc2',
    at: { line: 'main', ply: 18 },
    question: 'The a5-knight attacks your bishop. Where does it go?',
    answers: ['Bc2'],
    explain: 'c3 made room for the bishop on c2. From there it is safe from the queenside pawns and still aims at h7 for a later kingside attack. Don\'t give it up for the knight.',
    ideas: ['trapped-piece'],
    marks: ['b3c2', 'c2h7'],
  },
  {
    id: 'kp-e5-hangs',
    at: { line: 'a6-castle-early', ply: 12 },
    question: 'Black castled instead of defending e5. Can you win something?',
    answers: ['Bxc6'],
    explain: 'Take the defender, then the pawn: Bxc6 and Nxe5. Black\'s usual answer ...Qd4 fails, because your Re1 guards e4 and the knight retreats with the pawn won.',
    ideas: ['trades', 'counting'],
    marks: ['b5c6', 'f3e5'],
  },
  {
    id: 'kp-berlin-d3',
    at: { line: 'oth-berlin', ply: 6 },
    question: 'Black attacks your e4-pawn with the Berlin (3...Nf6). What is the simple answer?',
    answers: ['d3', 'O-O'],
    explain: '4.d3 defends e4 with a pawn and keeps the queens on the board: a calm game with the usual Ruy plans (c3, h3, Re1, Nbd2–f1–g3). 4.O-O is also fine, but after 4...Nxe4 you reach the famous Berlin endgame, which is not what a beginner wants.',
    ideas: ['center'],
    marks: ['d3e4', 'f6e4:red'],
  },
  {
    id: 'kp-berlin-not-e5',
    at: { line: 'oth-berlin-nxe5', ply: 10 },
    question: 'You have taken on c6. Is the e5-pawn free now?',
    answers: ['O-O', 'Qe2', 'Be3'],
    explain: 'Not yet. 6.Nxe5? Qd4 attacks the knight and threatens mate on f2 with the c5-bishop. Castle (or guard the knight first), and e5 stays a target for later.',
    ideas: ['early-queen', 'counting'],
    marks: ['d8d4:red', 'c5f2:red'],
  },
  {
    id: 'kp-count-d4',
    at: { line: 'oth-classical-nxd4', ply: 18 },
    question: 'Black has just taken your d4-pawn with the knight. What now?',
    answers: ['Nxd4'],
    explain: 'Count: your knight and queen attack d4, and only Black\'s b6-bishop defends it, so after Nxd4 Bxd4 Qxd4 Black has lost a piece for a pawn. Always count before you decide a pawn is free.',
    ideas: ['counting'],
    marks: ['f3d4', 'd1d4'],
  },
  {
    id: 'kp-bird',
    at: { line: 'oth-bird', ply: 6 },
    question: 'Black\'s knight jumps to d4. Grab e5, or trade?',
    answers: ['Nxd4'],
    explain: 'Trade: Nxd4 exd4, then castle and remove the d4-pawn with c3. 4.Nxe5? looks like a free pawn, but ...Qg5 attacks the knight and g2 at once, and your b5-bishop is loose too.',
    ideas: ['early-queen', 'trades'],
    marks: ['f3d4', 'd8g5:red'],
  },
];

export const structures: Structure[] = [
  {
    id: 'st-closed',
    name: 'The Closed Ruy: c3–d4–e4 against d6–e5',
    at: { line: 'main', ply: 21 },
    howYouGetThere: '3...a6 4.Ba4 Nf6 5.O-O Be7 6.Re1 b5 7.Bb3 d6 8.c3 O-O 9.h3 Na5 10.Bc2 c5 11.d4',
    yourPlan: 'Keep the centre (if Black takes on d4, take back with the c-pawn), bring the knight round with Nbd2–f1–g3, and push d4–d5 when it gains space. Then the kingside is yours: Nh2–g4, Qf3 or f4 ideas.',
    theirPlan: 'Black takes on d4 and presses down the c-file, or prepares ...d5 to open the centre while your knight is still travelling.',
    marks: ['c3d4', 'd4d5', 'c5d4:red'],
    ideas: ['center', 'knight-tour'],
  },
  {
    id: 'st-exchange',
    name: 'The Exchange Ruy: four against three on the kingside',
    at: { line: 'a6-exchange' },
    howYouGetThere: '3...a6 4.Bxc6 dxc6 5.O-O f6 6.d4 exd4 7.Nxd4',
    yourPlan: 'Trade pieces: every trade brings the endgame closer, where your four kingside pawns can make a passed pawn and Black\'s doubled c-pawns can\'t. Bring your king to the centre, then push f4 and e5.',
    theirPlan: 'Black keeps pieces on and uses the two bishops and the open lines to stay active, because a pure pawn endgame is bad for Black.',
    marks: ['f2f4', 'e4e5', 'c7', 'c5'],
    ideas: ['trades'],
  },
  {
    id: 'st-berlin-d3',
    name: 'The Berlin with 4.d3: a little centre',
    at: { line: 'oth-berlin' },
    howYouGetThere: '3...Nf6 4.d3 Bc5 5.c3 O-O 6.O-O d6',
    yourPlan: 'c3–d3–e4 against d6–e5 is slow and closed, so the better-placed pieces win. Play h3, Re1, Bc2 and Nbd2–f1–g3, then push d3–d4 once e4 is safe.',
    theirPlan: 'Black manoeuvres with ...a6, ...Ba7 and ...Ne7–g6, aiming for ...d5 or a knight on f4.',
    marks: ['d3d4', 'b1d2', 'd2f1', 'f1g3', 'd6d5:red', 'g6f4:red'],
    ideas: ['knight-tour', 'prophylaxis'],
  },
];
