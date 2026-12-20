// The Italian Game: traps to avoid (your own mistakes), the cheat sheet, and key positions for Train.
// See types.ts for the format and italian.ts for the lessons these refer to.
import type { KeyPosition, Line, MistakeTheme } from './types.ts';

/** Lines that show a mistake of yours (marked `mistake: true`) and how the opponent punishes it. */
export const avoidLines: Line[] = [
  {
    id: 'avoid-ng5-bc5',
    name: '4.Ng5? against 3...Bc5: the queen takes',
    kind: 'trap',
    from: { line: 'main', ply: 6 },
    moves: [
      {
        san: 'Ng5',
        mistake: true,
        why: 'It looks like the 4.Ng5 attack you know from the Two Knights, with knight and bishop both aiming at f7. But Black has no knight on f6 this time, so the road from d8 to g5 is wide open.',
        ideas: ['f7'],
        marks: ['g5f7', 'c4f7', 'd8g5:red'],
        deeper:
          'In the Two Knights (3...Nf6), the f6-knight stands on the d8–g5 diagonal and blocks Black\'s queen, so 4.Ng5 is a real attack. Move that knight away, and the same move simply hangs a piece. Before you copy a move from another line, check what is different in this position.',
      },
      {
        san: 'Qxg5',
        why: 'The queen simply takes the knight. And from g5 it also attacks your g2 pawn, with the rook on h1 behind it.',
        marks: ['g5g2:red'],
      },
      {
        san: 'O-O',
        why: 'The best you can do now: castling guards g2 with the king. You are a piece down for nothing (the engine says about −5.5).',
        ideas: ['castle'],
      },
    ],
    plan: 'The lesson: a knight jump to g5 needs the g5-square to be safe. Before playing Ng5, look along the d8–g5 diagonal: if nothing blocks Black\'s queen, the knight just hangs. Against 3...Bc5, play the slow plan: 4.c3, d3 and castle.',
    summary: 'Against 3...Bc5 there is no knight on f6, so 4.Ng5? just hangs the knight to ...Qxg5.',
  },
  {
    id: 'avoid-bxf7',
    name: '4.Bxf7+? Kxf7 5.Ng5+? a sacrifice that fails',
    kind: 'trap',
    from: { line: 'main', ply: 6 },
    moves: [
      {
        san: 'Bxf7+',
        mistake: true,
        why: 'A popular trick at club level: give the bishop, pull the king out, then check with the knight. It wins a pawn and a lot of excitement, but not the piece back.',
        ideas: ['f7'],
        marks: ['c4f7', 'f7'],
        deeper:
          'A sacrifice is only good if you can count what you get back. Here the follow-up 5.Ng5+ fails to ...Qxg5, and the "best" follow-up, 5.Nxe5+ (the Jerome Gambit), still leaves Black clearly winning in the engine\'s eyes (about −3). The king on f7 is uncomfortable, but Black has a whole extra piece to defend it with.',
      },
      {
        san: 'Kxf7',
        why: 'Black takes. The king is exposed, but you have no pieces ready to attack it.',
      },
      {
        san: 'Ng5+',
        mistake: true,
        why: 'The planned follow-up: check, and then Qf3+ or Qh5+. But g5 is guarded by Black\'s queen on d8, because no knight stands on f6.',
        marks: ['d8g5:red'],
      },
      {
        san: 'Qxg5',
        why: 'The queen takes the knight. Black is now a full piece up and the queen also hits g2.',
        marks: ['g5g2:red'],
      },
      {
        san: 'O-O',
        why: 'Castle to guard g2. You have given two pieces for a pawn (the engine says about −7).',
        ideas: ['castle'],
      },
    ],
    plan: 'The lesson: before you sacrifice on f7, find the move that wins the material back, and check that the square you need (here g5) is safe. If you can\'t name the follow-up, don\'t sacrifice: develop with c3, d3 and O-O instead.',
    summary: '4.Bxf7+? Kxf7 5.Ng5+? loses a second piece: Black\'s queen on d8 covers g5.',
  },
  {
    id: 'avoid-early-nxe5',
    name: '5.Nxe5? the pin is real (Legal\'s trap too early)',
    kind: 'trap',
    from: { line: 'legal', ply: 8 },
    moves: [
      {
        san: 'Nxe5',
        mistake: true,
        why: 'You remember Legal\'s trap and play the queen sacrifice at once, without h3 first. But with the bishop still on g4, Black has a better answer than taking your queen.',
        ideas: ['pin'],
        marks: ['g4d1:red', 'f3e5'],
      },
      {
        san: 'Nxe5',
        why: 'Black takes the knight, not the queen. Now Black\'s bishop still attacks your queen, and the knight on e5 attacks your c4-bishop and guards the g4-bishop.',
        ideas: ['pin'],
        marks: ['g4d1:red', 'e5c4:red', 'e5g4'],
        whyNot: [
          {
            san: 'Bxd1',
            text: 'This is what you hoped for: 6.Bxf7+ Ke7 7.Nd5# is Legal\'s mate, because your c3-knight is ready to jump to d5.',
          },
        ],
      },
      {
        san: 'Bb5+',
        why: 'Your queen and your bishop are both attacked. A check buys you one move: the bishop gets out of the knight\'s reach first.',
        ideas: ['tempo'],
      },
      {
        san: 'c6',
        why: 'Black blocks and attacks the bishop again.',
        marks: ['c6b5:red'],
      },
      {
        san: 'Be2',
        why: 'The bishop steps in front of your queen and offers a trade, which ends the attack on d1.',
        marks: ['g4e2:red'],
      },
      {
        san: 'Bxe2',
        why: 'Black trades.',
      },
      {
        san: 'Qxe2',
        why: 'Take back. Both your queen and your king are safe now, but count: you gave a knight for a pawn (the engine says about −4).',
      },
    ],
    plan: 'The lesson: a pin is only "fake" when the bishop has nowhere good to stand after you break it. In the real Legal\'s trap you play h3 first: then the bishop sits on h5, where your queen can take it (6.Nxe5! Nxe5 7.Qxh5). With the bishop on g4, it is defended by the e5-knight. Ask h3 the question first, and break the pin only when the bishop is on h5.',
    summary: 'With the bishop still on g4, 5.Nxe5? loses a piece to 5...Nxe5!: play h3 first, and Nxe5 only works against ...Bh5.',
  },
  {
    id: 'avoid-traxler',
    name: '4...Bc5!? the Traxler: 6.Kxf2? and 7.Ke1??',
    kind: 'trap',
    from: { line: 'ng5', ply: 7 },
    moves: [
      {
        san: 'Bc5',
        mistake: true,
        why: 'The Traxler counter-attack: Black ignores f7 completely and aims the bishop at your f2. The engine says it is unsound (you should be clearly better), but it is full of traps for White.',
        marks: ['c5f2:red'],
        deeper:
          'Named after Karel Traxler, a Czech priest who played it in 1890. Strong players still use it in fast games, because White has to find several exact moves. When your opponent offers chaos, you don\'t have to accept all of it: look for the calmest move that keeps your advantage.',
      },
      {
        san: 'Nxf7',
        why: 'You take the bait: the knight forks the queen on d8 and the rook on h8.',
        ideas: ['f7'],
        marks: ['f7d8', 'f7h8'],
        whyNot: [
          {
            san: 'Bxf7+',
            alsoGood: true,
            text: 'The engine\'s favourite, and the calmer way: 5.Bxf7+ Ke7 and the bishop drops back to c4, b3 or d5. You have won a pawn, Black\'s king can\'t castle, and none of the wild tricks below exist.',
          },
        ],
      },
      {
        san: 'Bxf2+',
        why: 'Black doesn\'t care about the fork. The bishop sacrifices itself to drag your king forward.',
        marks: ['f2:red'],
      },
      {
        san: 'Kxf2',
        mistake: true,
        why: 'The natural move: take the bishop. But it pulls your king onto the open f-file, and Black\'s knight takes e4 with check. 6.Kf1! keeps the king away from the checks, and you stay better (the engine says about +1).',
        ideas: ['castle'],
        marks: ['f6e4:red'],
      },
      {
        san: 'Nxe4+',
        why: 'Check, and the queen gets ready to come to h4 with more checks.',
        marks: ['e4f2:red', 'd8h4:red'],
      },
      {
        san: 'Ke1',
        mistake: true,
        why: 'Back home looks safe, but it walks straight into a queen check on h4. 7.Kg1 was the way to hold: the engine calls that position equal.',
        marks: ['d8h4:red'],
      },
      {
        san: 'Qh4+',
        why: 'Check. 8.Kf1 runs into ...Qf2 mate, and 8.Ke2 is mated in a few moves too.',
        marks: ['h4e1:red', 'f2:red'],
      },
      {
        san: 'g3',
        why: 'The only move that doesn\'t get mated: block the check with the pawn.',
      },
      {
        san: 'Nxg3',
        why: 'The knight sacrifices itself on g3 to open the h-file towards your rook.',
        marks: ['g3h1:red'],
      },
      {
        san: 'hxg3',
        why: 'Taking is the engine\'s choice; the other moves lose even more.',
      },
      {
        san: 'Qxh1+',
        why: 'The queen wins your rook, with check.',
        marks: ['h1e1:red'],
      },
      {
        san: 'Bf1',
        why: 'Block the check with the bishop.',
      },
    ],
    plan: 'Count: Black has given a bishop and a knight, but has won your rook and three pawns, and your king is stuck in the middle while your f7-knight is far from home. The engine says Black is winning (about −8). The lesson: when Black sacrifices on f2, ask which king move keeps you out of the checks (here 6.Kf1!). If you don\'t want this chaos, play 4.d3 instead of 4.Ng5.',
    summary: 'After 4.Ng5 Bc5!? 5.Nxf7 Bxf2+, taking with the king walks into checks: 6.Kf1! is the safe answer.',
  },
  {
    id: 'avoid-nxf7-castled',
    name: '10.Nxf7? two pieces for a rook',
    kind: 'trap',
    from: { line: 'main', ply: 16 },
    moves: [
      {
        san: 'Ng5',
        why: 'Not a mistake yet, but a move without a plan: f7 is defended by the rook and the king, so the knight attacks nothing it can win.',
        marks: ['g5f7', 'c4f7', 'f8f7:red'],
      },
      {
        san: 'h6',
        why: 'Black kicks the knight. The natural answer is to go back to f3: you lost a move, nothing more.',
        marks: ['h6g5:red'],
      },
      {
        san: 'Nxf7',
        mistake: true,
        why: 'Instead of retreating, you take on f7, hoping the f7 sacrifice works again. It doesn\'t: after the trades you have a rook and a pawn for two pieces, and Black\'s king is perfectly safe. (10.Nf3, back home, only cost a move: the position stays about level.)',
        ideas: ['f7'],
      },
      {
        san: 'Rxf7',
        why: 'Black takes the knight.',
      },
      {
        san: 'Bxf7+',
        why: 'You take the rook with check…',
      },
      {
        san: 'Kxf7',
        why: '…and the king takes your bishop. Count: you have a rook and a pawn (5 + 1), Black has a knight and a bishop (3 + 3).',
      },
    ],
    plan: 'The count says "equal", but the engine says Black is clearly better (about −2.5). In the middlegame two minor pieces are usually much stronger than a rook: they attack together, while your rook has no open file to use. And your attack is over: the king on f7 is perfectly safe. The lesson: f7 is only weak while just the king defends it. Once Black has castled, the rook on f8 guards it too.',
    summary: '10.Nxf7? gives a knight and a bishop for a rook and a pawn: once Black has castled, f7 is no longer weak.',
  },
];

/** Your own common mistakes, grouped by idea. Lines may come from avoidLines or from italian.ts. */
export const avoidThemes: MistakeTheme[] = [
  {
    id: 'f7-too-soon',
    title: 'Attacking f7 when it isn\'t weak',
    idea: 'f7',
    text: 'f7 is only weak while nothing but the king defends it. When Black\'s queen still sees g5 (no knight on f6), or Black has castled and the rook guards f7, Ng5 and Bxf7+ win nothing: you just give pieces away. Count attackers and defenders before you go for f7.',
    lines: ['avoid-ng5-bc5', 'avoid-bxf7', 'avoid-nxf7-castled'],
  },
  {
    id: 'grab-e5',
    title: 'Grabbing the e5 pawn',
    idea: 'pin',
    text: 'Nxe5 is tempting because the pawn looks free. But if your f3-knight is pinned to your queen, or Black left e5 hanging on purpose, it is your knight that gets lost. Before you take, ask: what does Black\'s last move attack, and what happens to my queen?',
    lines: ['blackburne-trap', 'avoid-early-nxe5'],
  },
  {
    id: 'king-walk',
    title: 'Taking with the king',
    idea: 'castle',
    text: 'When Black sacrifices on f2 to pull your king out, taking with the king can be the real mistake: Black\'s queen and knights arrive with checks. Look for the king move that stays out of the checks first, even if it means not taking.',
    lines: ['avoid-traxler'],
  },
];

/** The few things to remember about the Italian. */
export const cheatSheet: string[] = [
  'Build first, strike later: c3, d3, castle, then a4, h3 and Re1. The b1-knight walks d2–f1–g3, and only then do you open the centre with d4.',
  'Play h3 before Black can use g4: it stops the ...Bg4 pin and ...Ng4 jumps. If Black pins anyway, keep developing; the pin is a nuisance, not a danger.',
  'Your c4-bishop aims at f7, but f7 is only weak while just the king guards it. Before Ng5 or Bxf7+, check that g5 is safe from Black\'s queen and that you win something back.',
  'When Black attacks early (...Ng4, ...Nd4, ...Qf6), don\'t grab: develop with tempo, kick the pieces back, and hit the centre with d4.',
  'Before Nxe5, ask what Black\'s last move attacks. A knight pinned to your queen by a bishop on g4 is really pinned: play h3 first.',
  'Other first moves: against 1...c5 play c3 and d4; against the French and Caro-Kann push e5, then defend d4 with c3, Nf3 and Be3.',
];

/** "What would you play here, and why?" positions for Train. */
export const keyPositions: KeyPosition[] = [
  {
    id: 'kp-h6-fork',
    at: { line: 'ng5-ignore', ply: 8 },
    question: 'Black has just attacked your knight with 4...h6. Where should it go?',
    answers: ['Nxf7'],
    explain: 'Black forgot f7. 5.Nxf7 forks the queen on d8 and the rook on h8, and you win at least the exchange and a pawn. Whenever Black\'s queen and rook are still at home and f7 is only defended by the king, look at Nxf7.',
    ideas: ['f7'],
    marks: ['f7d8', 'f7h8'],
  },
  {
    id: 'kp-nxe4-d4',
    at: { line: 'ng5-nxe4', ply: 10 },
    question: 'Black\'s king had to go to e7. Your g5-knight can take the e4-knight: is that the best move?',
    answers: ['d4'],
    explain: '6.d4! first. If you take at once (6.Nxe4), Black\'s king takes your f7-bishop and the danger is gone. After 6.d4 every threat stays: the c1-bishop now looks at g5, and ...Nxg5 runs into Bxg5+ with the queen on d8 behind the king.',
    ideas: ['initiative', 'center'],
    marks: ['d4e5', 'c1g5'],
  },
  {
    id: 'kp-legal',
    at: { line: 'legal', ply: 10 },
    question: 'Black has kept the pin with 5...Bh5. Is your knight really pinned?',
    answers: ['Nxe5'],
    explain: 'No: 6.Nxe5! If Black takes your queen, 6...Bxd1 7.Bxf7+ Ke7 8.Nd5 is mate (Legal\'s mate). If Black takes the knight instead, 6...dxe5 7.Qxh5 wins a pawn, because on h5 the bishop is no longer defended. This only works with the bishop on h5, not on g4.',
    ideas: ['pin', 'f7'],
    marks: ['e5f7', 'c4f7', 'c3d5'],
  },
  {
    id: 'kp-nd4',
    at: { line: 'blackburne', ply: 6 },
    question: 'Black has played 3...Nd4, leaving the e5 pawn with no defender. What do you do?',
    answers: ['Nxd4', 'O-O', 'Nc3'],
    explain: '4.Nxd4 trades off the knight and leaves Black with a lonely pawn on d4 and wasted time. What you must not do is 4.Nxe5?: 4...Qg5! attacks your knight and g2 at once. A pawn left hanging on purpose is usually bait.',
    ideas: ['trades', 'tempo'],
    marks: ['f3d4', 'd8g5:red'],
  },
  {
    id: 'kp-qb3',
    at: { line: 'qb3', ply: 8 },
    question: 'Black\'s light-squared bishop has just left c8 to pin your knight. What has it stopped defending?',
    answers: ['Qb3', 'd4'],
    explain: '5.Qb3! hits b7, which only that bishop was guarding, and lines up with your c4-bishop against f7. Black can\'t defend both comfortably, and 5...Bxf3?? even loses to 6.Bxf7+ Ke7 7.Qe6 mate. (5.d4 is just as good and keeps Qb3 in reserve.)',
    ideas: ['f7', 'pin'],
    marks: ['b3b7', 'c4f7', 'b7', 'f7'],
  },
  {
    id: 'kp-ng4',
    at: { line: 'ng4', ply: 10 },
    question: 'Black\'s knight and bishop are both aiming at f2. How do you answer?',
    answers: ['d4'],
    explain: '6.d4! Strike in the centre: the pawn attacks the c5-bishop and blocks its line to f2, so Black\'s attack disappears and you get a big centre with gain of time. Castling also defends f2, but it lets Black off the hook: answer a flank attack with a central break.',
    ideas: ['counter-center', 'tempo'],
    marks: ['d4c5', 'g4f2:red', 'c5f2:red'],
  },
  {
    id: 'kp-a4',
    at: { line: 'main', ply: 12 },
    question: 'Black has played 6...a6. What is Black planning on the queenside, and how do you meet it?',
    answers: ['a4', 'Bb3', 'Re1'],
    explain: '...a6 prepares ...b5, kicking your c4-bishop with a gain of space. 7.a4 takes b5 away from Black, so your bishop keeps its diagonal. Retreating at once with 7.Bb3 is fine too, and 7.Re1 is a normal developing move.',
    ideas: ['prophylaxis', 'space'],
    marks: ['a4b5', 'b5'],
  },
  {
    id: 'kp-nf1',
    at: { line: 'main', ply: 20 },
    question: 'Your d2-knight blocks your c1-bishop and is doing little. Where should it go?',
    answers: ['Nf1', 'b4', 'Qb3'],
    explain: '11.Nf1, on its way to g3. The knight trip d2–f1–g3 frees the c1-bishop and brings the knight to the kingside, where it eyes f5 and h5. Only once your pieces are placed do you think about d4. (b4 and Qb3 are fine too, but the knight still has to make this trip later.)',
    ideas: ['knight-tour', 'development'],
    marks: ['d2f1', 'f1g3', 'f5'],
  },
  {
    id: 'kp-pin-calm',
    at: { line: 'bg4-pin', ply: 14 },
    question: 'Black has pinned your knight and kept the pin with 7...Bh5. Do you have to break it now?',
    answers: ['Nbd2', 'a4', 'Re1'],
    explain: 'No. Keep developing: 8.Nbd2, then Re1 and Nf1–g3, which kicks the h5-bishop without weakening your king. The pin only matters if Black can add pressure on f3, and you have plenty of time. Pushing g4 is possible but double-edged: Black can sacrifice on g4 and attack your king.',
    ideas: ['pin', 'development', 'knight-tour'],
    marks: ['h5d1:red', 'b1d2', 'g3h5'],
  },
  {
    id: 'kp-alapin-e5',
    at: { line: 'sicilian-alapin', ply: 4 },
    question: 'Black attacks e4, and after 2.c3 your knight can\'t use c3 to defend it. What now?',
    answers: ['e5'],
    explain: '3.e5! The pawn steps forward with a gain of time: Black\'s knight must move again, and your pawn on e5 takes d6 and f6 away from Black\'s pieces. Then d4 builds the big centre that 2.c3 prepared.',
    ideas: ['tempo', 'space'],
    marks: ['e5f6', 'd2d4'],
  },
  {
    id: 'kp-french-a3',
    at: { line: 'french-advance', ply: 10 },
    question: 'Black attacks d4 three times (pawn, knight and queen). You defend it three times. What is your plan now?',
    answers: ['a3', 'Be2', 'Bd3'],
    explain: '6.a3 prepares b4: you gain space on the queenside and attack c5, the pawn that hits your d4. If Black closes with ...c4, the pressure on d4 is gone and you can turn to the kingside. (6.Be2 is solid; 6.Bd3 sets a trap: if Black wins d4, Bb5+ wins the queen.)',
    ideas: ['pawn-chain', 'space'],
    marks: ['b2b4', 'c5d4:red'],
  },
  {
    id: 'kp-caro-be3',
    at: { line: 'caro-advance', ply: 10 },
    question: 'Black hits the base of your chain with 5...c5. How do you keep d4 safe?',
    answers: ['Be3', 'O-O', 'c3'],
    explain: '6.Be3 adds a defender to d4 and develops. If Black takes on d4, you take back with the knight, and it hits the f5-bishop with a gain of time. In both the French and the Caro-Kann Advance, the fight is about d4: keep it defended and Black\'s counterplay has nowhere to go.',
    ideas: ['pawn-chain', 'tempo'],
    marks: ['e3d4', 'c5d4:red'],
  },
];
