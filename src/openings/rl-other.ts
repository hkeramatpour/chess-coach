// The Ruy Lopez: Black's other third moves (3...Nf6 Berlin, 3...Bc5, 3...d6, 3...Nd4, 3...f5, 3...g6, 3...Nge7).
// See ruy-lopez.ts and types.ts for the format. "You" are White.
import type { Line } from './types.ts';

export const otherLines: Line[] = [
  // ---------------------------------------------------------------- 3...Nf6: the Berlin, 4.d3
  {
    id: 'oth-berlin',
    name: '3...Nf6 4.d3: the Berlin, keeping the queens on',
    kind: 'branch',
    from: { line: 'main', ply: 5 },
    often: 'common',
    summary:
      'Black attacks e4 at once with the Berlin: you defend it with 4.d3, build c3, h3 and Re1, and bring the knight round by d2 and f1, a calm game with the queens on.',
    plan:
      'The pawn structure tells the plan: your c3–d3–e4 against Black\'s d6–e5 is a slow, "little" centre, like the quiet lines of your Italian. Nobody can break through quickly, so the better pieces win. Finish the knight trip Nbd2–f1–g3 (it eyes f5), keep the bishop on c2 aimed at the kingside, and when everything is ready push d3–d4 (with the rook on e1 and the knight on g3, your e4-pawn is safe). Black plays ...c6 and ...d5 or ...Ng6–f4. The engine calls it about equal (+0.1 to +0.3): a long game in which your pieces have more room.',
    moves: [
      {
        san: 'Nf6',
        why: 'The Berlin Defence: Black develops and attacks your e4-pawn at once, instead of asking the bishop a question with ...a6.',
        ideas: ['development'],
        marks: ['f6e4:red'],
        deeper:
          'The Berlin became famous when Kramnik used it to beat Kasparov in their 2000 world championship match. It is very solid. Its main line is a queenless endgame (see "4.O-O Nxe4: the Berlin endgame"); with 4.d3 you keep the queens and a normal middlegame instead.',
      },
      {
        san: 'd3',
        why: 'Defend e4 with a pawn. Simple and solid: your centre is safe, and now Bxc6 followed by Nxe5 becomes a real threat.',
        ideas: ['center'],
        marks: ['d3e4', 'b5c6', 'f3e5'],
        whyNot: [
          {
            san: 'O-O',
            alsoGood: true,
            text: 'The main move and just as good for the engine, but after 4...Nxe4 5.d4 Nd6 the queens come off and you reach the famous Berlin endgame, which needs a lot of technique. See "4.O-O Nxe4: the Berlin endgame".',
          },
        ],
        deeper:
          'Why does Bxc6 and Nxe5 threaten now? With e4 guarded by a pawn, Black\'s usual answer ...Qd4 can no longer win your e4-pawn back. But careful: it can still hit f2 if a black bishop is on c5. See "5.Bxc6 dxc6 6.Nxe5?? the queen comes to d4".',
      },
      {
        san: 'Bc5',
        why: 'Black\'s most active square for the bishop: it aims at f2, next to your king.',
        ideas: ['development'],
        marks: ['c5f2:red'],
      },
      {
        san: 'c3',
        why: 'Prepare d4 for later, which would hit the c5-bishop. The pawn also gives your bishop a retreat on c2 and a4.',
        ideas: ['center'],
        marks: ['c3d4', 'd4c5'],
        whyNot: [
          {
            san: 'Bxc6',
            alsoGood: true,
            text: 'Fine, but after 5...dxc6 the e5-pawn is still not yours: 6.Nxe5?? Qd4 hits the knight and threatens mate on f2. See "5.Bxc6 dxc6 6.Nxe5?? the queen comes to d4".',
          },
        ],
      },
      {
        san: 'O-O',
        why: 'Black castles and keeps the d-pawn free for ...d5 or ...d6.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'You castle too. Your king is safe before the centre opens.',
        ideas: ['castle'],
      },
      {
        san: 'd6',
        why: 'Black defends e5 with a pawn. Now the e5-pawn is safe for good.',
        marks: ['d6e5'],
      },
      {
        san: 'h3',
        why: 'Keep the c8-bishop off g4, where it would pin your f3-knight. The same small move as in your Closed Ruy.',
        ideas: ['prophylaxis', 'pin'],
        marks: ['h3g4', 'c8g4:red'],
      },
      {
        san: 'a6',
        why: 'Black asks the bishop at last: take the knight or step back.',
        marks: ['a6b5:red'],
      },
      {
        san: 'Ba4',
        why: 'Keep the bishop. Your c3-pawn gives it the c2-square later, as in the Closed Ruy.',
        marks: ['a4c2'],
      },
      {
        san: 'Ba7',
        why: 'Black tucks the bishop on a7, out of reach of a d4-push or a b4-pawn.',
        marks: ['a7f2:red'],
      },
      {
        san: 'Re1',
        why: 'The rook guards e4 and frees f1 for your knight.',
        marks: ['e1e4', 'b1d2', 'd2f1'],
      },
      {
        san: 'Ne7',
        why: 'Black\'s knight heads for g6, the kingside: the slow, manoeuvring game has begun.',
        marks: ['e7g6'],
      },
      {
        san: 'Bc2',
        why: 'Tuck the bishop on c2, where nothing can chase it, still aimed at the kingside.',
        marks: ['c2h7'],
      },
      {
        san: 'Ng6',
        why: 'Black\'s knight arrives on g6, eyeing f4.',
        marks: ['g6f4:red'],
      },
      {
        san: 'Nbd2',
        why: 'Start the knight trip Nbd2–f1–g3, just as in the Closed Ruy.',
        ideas: ['knight-tour', 'development'],
        marks: ['b1d2', 'd2f1', 'f1g3'],
      },
    ],
  },

  // ---------------------------------------------------------------- 4.O-O Nxe4: the Berlin endgame
  {
    id: 'oth-berlin-endgame',
    name: '4.O-O Nxe4: the Berlin endgame',
    kind: 'alternative',
    from: { line: 'oth-berlin', ply: 6 },
    summary:
      'The main line of the Berlin: after 4.O-O Nxe4 5.d4 Nd6 the queens come off at once and you get a long, technical endgame. Sound, but not your style yet: play 4.d3 instead.',
    plan:
      'Look at the position: queens gone, Black\'s king on d8 can\'t castle, but Black has the two bishops and no weaknesses. You have the kingside majority (four pawns against three, as in the Exchange Variation), and your plan would be h3, Rd1, Nc3 and slowly pushing the kingside pawns. The engine calls it equal, and strong players have spent years learning it. That is why this course plays 4.d3: same opening, but the queens stay on and the game stays a normal middlegame where plans count more than endgame technique.',
    moves: [
      {
        san: 'O-O',
        why: 'Castle and leave e4 hanging, as in the main line: if Black takes, you open the centre with d4 or Re1.',
        ideas: ['castle'],
      },
      {
        san: 'Nxe4',
        why: 'Black takes the pawn. In the Berlin this is the main move, not a mistake.',
        marks: ['f6e4'],
      },
      {
        san: 'd4',
        why: 'Open the centre and get ready to win the pawn back.',
        ideas: ['center'],
        marks: ['d4e5'],
        whyNot: [
          {
            san: 'Re1',
            alsoGood: true,
            text: 'Also good: hit the knight at once. After 5...Nd6 6.Nxe5 the pawn comes back and the queens stay on, but Black\'s position is very solid.',
          },
        ],
      },
      {
        san: 'Nd6',
        why: 'The knight retreats and attacks your b5-bishop.',
        marks: ['d6b5:red'],
      },
      {
        san: 'Bxc6',
        why: 'Take the knight before the bishop is chased again.',
        ideas: ['trades'],
      },
      {
        san: 'dxc6',
        why: 'Black takes back towards the centre and opens the d-file for the queen.',
      },
      {
        san: 'dxe5',
        why: 'Win the pawn back with tempo: the d6-knight is attacked.',
        ideas: ['tempo'],
        marks: ['e5d6'],
      },
      {
        san: 'Nf5',
        why: 'The knight finds a good square. Now the queens face each other on the open d-file.',
        marks: ['d8d1:red'],
      },
      {
        san: 'Qxd8+',
        why: 'The queens come off, and Black\'s king must take back: it loses the right to castle.',
        ideas: ['trades'],
      },
      {
        san: 'Kxd8',
        why: 'The Berlin endgame. Black\'s king stays in the middle, but without queens it is quite safe there.',
        marks: ['d8'],
      },
    ],
  },

  // ---------------------------------------------------------------- 6.Nxe5?? (avoid)
  {
    id: 'oth-berlin-nxe5',
    name: '5.Bxc6 dxc6 6.Nxe5?? the queen comes to d4',
    kind: 'trap',
    from: { line: 'oth-berlin', ply: 8 },
    summary:
      'With e4 guarded you take on c6 and grab e5, but 6...Qd4 hits the knight and threatens mate on f2 with the c5-bishop: you lose the knight.',
    plan:
      'Don\'t do this! You are a knight down for a pawn (engine: about −4.5). The lesson: before you take a pawn, look at what Black\'s queen can do next, not only at what defends the pawn. With a black bishop on c5, the f2-square is always a target, and ...Qd4 hits f2 and your knight on e5 at once. In "3...Nf6 4.d3: the Berlin, keeping the queens on" you play 5.c3 and the knight stays home until the f2-square is safe.',
    moves: [
      {
        san: 'Bxc6',
        why: 'You take the knight, the only defender of e5.',
        ideas: ['trades'],
        marks: ['b5c6', 'c6e5'],
      },
      {
        san: 'dxc6',
        why: 'Black takes back and opens the d-file for the queen.',
        marks: ['d8d4:red'],
      },
      {
        san: 'Nxe5',
        mistake: true,
        why: 'It looks safe: e4 is guarded by d3, so ...Qd4 can\'t win it. But the queen has another target.',
        marks: ['f3e5', 'c5f2:red'],
      },
      {
        san: 'Qd4',
        why: 'The queen attacks the e5-knight and, with the c5-bishop behind it, threatens ...Qxf2 mate. You can\'t meet both.',
        ideas: ['early-queen', 'fork-trick'],
        marks: ['d4e5:red', 'd4f2:red', 'c5f2:red'],
      },
      {
        san: 'Qe2',
        why: 'The only way to stop mate: the queen guards f2. But the knight falls.',
        marks: ['e2f2'],
      },
      {
        san: 'Qxe5',
        why: 'Black takes the knight. You got one pawn for it.',
        marks: ['e5'],
      },
    ],
  },

  // ---------------------------------------------------------------- the Mortimer trap (avoid)
  {
    id: 'oth-mortimer',
    name: '4.d3 Ne7 5.Nxe5? the Mortimer trap',
    kind: 'trap',
    from: { line: 'oth-berlin', ply: 7 },
    summary:
      'Black\'s knight leaves c6 and offers the e5-pawn: after 5.Nxe5? c6 your bishop must move, and ...Qa5+ forks your king and the e5-knight.',
    plan:
      'Don\'t do this! You lose the knight (engine: about −2.8). The lesson: a pawn that is suddenly offered for free deserves a second look. Ask what Black\'s last move made possible: here ...Ne7 freed the c-pawn to chase your bishop and opened the a5–e1 diagonal for the queen. Against 4...Ne7 just carry on with c3, O-O and Nbd2 (or Nc3): the knight on e7 is clumsy, and you are a little better.',
    moves: [
      {
        san: 'Ne7',
        why: 'An odd-looking move: the knight leaves c6, and the e5-pawn is left without a defender. It is a bait.',
        marks: ['c6e7', 'e5'],
      },
      {
        san: 'Nxe5',
        mistake: true,
        why: 'You grab the free pawn. But now the e5-knight is loose, and your bishop on b5 can be chased.',
        marks: ['f3e5'],
      },
      {
        san: 'c6',
        why: 'Black attacks the bishop with a pawn. Wherever it goes, ...Qa5+ is coming.',
        ideas: ['tempo'],
        marks: ['c6b5:red', 'd8a5:red'],
      },
      {
        san: 'Ba4',
        mistake: true,
        why: 'The natural retreat. It walks straight into the fork.',
        marks: ['d8a5:red'],
        deeper:
          'The engine\'s best try is 6.Nxf7, giving the knight for two pawns: you are still worse, but less so. There is no good square for the bishop that also saves the knight.',
      },
      {
        san: 'Qa5+',
        why: 'A fork: the queen checks your king and attacks the e5-knight. After you deal with the check, ...Qxe5 wins the knight.',
        ideas: ['early-queen'],
        marks: ['a5e1:red', 'a5e5:red'],
      },
    ],
  },

  // ---------------------------------------------------------------- 3...Bc5: the Classical
  {
    id: 'oth-classical',
    name: '3...Bc5 4.c3: the Classical Defence',
    kind: 'branch',
    from: { line: 'main', ply: 5 },
    often: 'sometimes',
    summary:
      'Black puts the bishop on c5, aimed at f2: you play c3 and d4, gaining the centre with tempo on the bishop.',
    plan:
      'You have the classical Ruy centre: c3, d4 and e4. Black\'s bishop on b6 presses on d4, so keep d4 defended at all times (the c3-pawn, the f3-knight, the queen) and count before you allow trades there. If Black plays ...exd4, take back with the c-pawn: two pawns side by side. Then the usual Ruy plan: Nbd2 (or Nc3 after cxd4), Bc2 or Bxc6 when e5 hangs, Be3 to trade off Black\'s strong bishop, and d4–d5 to gain space when it shuts the b6-bishop out.',
    moves: [
      {
        san: 'Bc5',
        why: 'The Classical Defence: the bishop goes to its most active square, aimed at f2 next to your king.',
        ideas: ['development'],
        marks: ['c5f2:red'],
      },
      {
        san: 'c3',
        why: 'Prepare d4, which will hit the bishop with a pawn. It also keeps the c6-knight off d4.',
        ideas: ['center', 'tempo'],
        marks: ['c3d4', 'd4c5'],
        whyNot: [
          {
            san: 'O-O',
            alsoGood: true,
            text: 'Just as good: castle first. If Black plays 4...Nd4, take it (5.Nxd4 Bxd4) and then c3 and d4 hit the bishop again.',
          },
        ],
        deeper:
          'There is also a trick, 4.Nxe5 Nxe5 5.d4: the pawn forks the bishop and knight and wins the piece back. It is playable, but after 5...a6 or 5...c6 Black\'s pieces get active and the game is messy. c3 and d4 is the calm, Ruy-like plan.',
      },
      {
        san: 'Nf6',
        why: 'Black develops and attacks e4.',
        ideas: ['development'],
        marks: ['f6e4:red'],
      },
      {
        san: 'O-O',
        why: 'Castle first. If Black grabs e4 with ...Nxe4, you have Qe2 or d4 to win it back with a lead in development.',
        ideas: ['castle'],
        whyNot: [
          {
            san: 'd4',
            alsoGood: true,
            text: 'The engine\'s favourite, but after 5...exd4 6.e5 Ne4 the game gets sharp and concrete. Castling first keeps it simple.',
          },
        ],
        deeper:
          'After 5...Nxe4 6.Qe2 (or 6.d4) the e-file opens towards Black\'s uncastled king, and the engine gives you a small edge. Black usually castles first.',
      },
      {
        san: 'O-O',
        why: 'Black castles too.',
        ideas: ['castle'],
      },
      {
        san: 'd4',
        why: 'The centre, with tempo: the pawn attacks the c5-bishop.',
        ideas: ['center', 'tempo'],
        marks: ['d4c5', 'd4e5'],
      },
      {
        san: 'Bb6',
        why: 'The bishop steps back but keeps pressing on d4 and f2.',
        marks: ['b6d4:red', 'b6f2:red'],
      },
      {
        san: 'Re1',
        why: 'The rook guards e4. Now Bxc6 followed by dxe5 or Nxe5 is a real idea, so Black must look after e5.',
        marks: ['e1e4', 'b5c6'],
      },
      {
        san: 'd6',
        why: 'Black defends e5 with a pawn.',
        marks: ['d6e5'],
      },
      {
        san: 'h3',
        why: 'Keep the c8-bishop off g4: the f3-knight guards d4, and a pin on it would make d4 weak.',
        ideas: ['prophylaxis', 'pin'],
        marks: ['h3g4', 'f3d4'],
        deeper:
          'Count the pressure on d4: Black attacks it with the e5-pawn, the c6-knight and the b6-bishop; you defend it with the c3-pawn, the f3-knight and the queen. A ...Bg4 pin would take one defender away. See "8...exd4 9.cxd4 Nxd4?? count before you take".',
      },
    ],
  },

  // ---------------------------------------------------------------- 9...Nxd4?? (punish)
  {
    id: 'oth-classical-nxd4',
    name: '8...exd4 9.cxd4 Nxd4?? count before you take',
    kind: 'trap',
    from: { line: 'oth-classical', ply: 15 },
    summary:
      'Black opens the centre and grabs your d4-pawn with the knight: but d4 is defended as often as it is attacked, and after 10.Nxd4 Black loses a piece.',
    plan:
      'You have won a piece (engine: about +3.5). If Black goes on with 10...Bxd4, 11.Qxd4 and you are a whole piece up for a pawn. Otherwise just keep the knight on d4 safe, finish development (Nc3, Be3, Bc2) and trade pieces. The lesson works for you too: count attackers and defenders before you take on a defended square.',
    moves: [
      {
        san: 'exd4',
        why: 'Black opens the centre.',
        marks: ['e5d4'],
      },
      {
        san: 'cxd4',
        why: 'Take back with the c-pawn: two pawns side by side in the centre, d4 and e4.',
        ideas: ['center'],
        marks: ['c3d4', 'd4', 'e4'],
      },
      {
        san: 'Nxd4',
        mistake: true,
        why: 'Black takes the pawn with the knight. Count first: d4 was attacked twice (knight, bishop) and defended twice (knight, queen).',
        ideas: ['counting'],
        marks: ['c6d4:red', 'b6d4:red', 'f3d4', 'd1d4'],
      },
      {
        san: 'Nxd4',
        why: 'Take the knight. If ...Bxd4, your queen takes the bishop: Black gave two pieces for a knight and a pawn.',
        ideas: ['counting'],
        marks: ['f3d4', 'd1d4'],
      },
    ],
  },

  // ---------------------------------------------------------------- 3...d6: the old Steinitz
  {
    id: 'oth-steinitz',
    name: '3...d6 4.d4: the old Steinitz Defence',
    kind: 'branch',
    from: { line: 'main', ply: 5 },
    often: 'sometimes',
    summary:
      'Black defends e5 with ...d6 at once: you hit it with 4.d4, develop fast, and keep more space after Black gives up the centre with ...exd4.',
    plan:
      'Black has given up the centre: your e4-pawn against Black\'s d6-pawn, and a knight on d4. That is more space for you, and Black\'s pieces stand behind the d6-pawn. Keep the space: the bishop on f1 guards your king and leaves room for the knights; then Nf5 or f4, Bf4 or Be3, and a slow kingside push. Avoid easy trades: Black, cramped, wants them. If the knights trade on d4, take back with the queen and centralise it.',
    moves: [
      {
        san: 'd6',
        why: 'The old Steinitz Defence: Black defends e5 with a pawn at once. Solid, but a little passive: the f8-bishop is shut in.',
        marks: ['d6e5'],
      },
      {
        san: 'd4',
        why: 'Attack e5 at once. Black can\'t keep the pawn on e5 for long: the pin on c6 makes it hard to defend.',
        ideas: ['center'],
        marks: ['d4e5', 'b5c6'],
        deeper:
          'If Black takes at once (4...exd4 5.Nxd4), the plan is the same: Nc3, O-O, Re1, and your extra space.',
      },
      {
        san: 'Bd7',
        why: 'Black unpins the c6-knight, so that it can move and defend e5.',
        ideas: ['development'],
        marks: ['d7c6'],
      },
      {
        san: 'Nc3',
        why: 'Develop and add a guard to e4.',
        ideas: ['development'],
        marks: ['c3e4'],
      },
      {
        san: 'Nf6',
        why: 'Black develops and attacks e4.',
        ideas: ['development'],
        marks: ['f6e4:red'],
      },
      {
        san: 'O-O',
        why: 'Castle. e4 is defended by the c3-knight.',
        ideas: ['castle'],
      },
      {
        san: 'Be7',
        why: 'Black develops and prepares to castle.',
        ideas: ['castle'],
      },
      {
        san: 'Re1',
        why: 'The rook guards e4 a second time. Now your threat is real: Bxc6 and dxe5 wins the e5-pawn.',
        marks: ['e1e4', 'b5c6', 'd4e5'],
        deeper:
          'This is why Black usually gives up the centre now with ...exd4. If Black castles instead, the famous Tarrasch trap begins: see "7...O-O: the Tarrasch trap".',
      },
      {
        san: 'exd4',
        why: 'Black gives up the centre before you take on e5.',
        marks: ['e5d4'],
      },
      {
        san: 'Nxd4',
        why: 'Take back with the knight: it stands strongly in the centre, and you have more space.',
        ideas: ['center', 'space'],
        marks: ['d4', 'e4'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'Bf1',
        why: 'The bishop has done its job on b5. On f1 it guards your king and leaves Black cramped: there is no trade to free Black\'s game.',
        marks: ['f1'],
        whyNot: [
          {
            san: 'Bxc6',
            alsoGood: true,
            text: 'Also fine: trade and keep the simple space advantage. Keeping the bishop leaves Black more cramped.',
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- the Tarrasch trap (punish)
  {
    id: 'oth-tarrasch',
    name: '7...O-O: the Tarrasch trap',
    kind: 'trap',
    from: { line: 'oth-steinitz', ply: 13 },
    summary:
      'Black castles and lets you win the e5-pawn; after a natural ...Bxe4 and ...Bc5+, a quiet Bg5 wins material: the famous Tarrasch trap.',
    plan:
      'You are winning (engine: about +4.5). After 16...Rd5 17.Be7 your bishop forks the f8-rook and the c5-knight, and c4 next chases the d5-rook: Black loses a piece or the exchange. Collect the material, trade the rest and win the endgame. Even without the trap, 7...O-O lost a pawn: after 11.Nxe5 you are a clean pawn up.',
    moves: [
      {
        san: 'O-O',
        why: 'Natural, but it ignores your threat: Bxc6 and dxe5 now win the e5-pawn.',
        ideas: ['castle'],
        marks: ['b5c6:red', 'd4e5:red'],
      },
      {
        san: 'Bxc6',
        why: 'Remove a defender of e5.',
        ideas: ['trades'],
      },
      {
        san: 'Bxc6',
        why: 'Black takes back with the bishop.',
      },
      {
        san: 'dxe5',
        why: 'Attack the f6-knight and open the d-file.',
        ideas: ['tempo'],
        marks: ['e5f6'],
      },
      {
        san: 'dxe5',
        why: 'Black takes back. Now the queens face each other on the open d-file.',
      },
      {
        san: 'Qxd8',
        why: 'Trade queens first, so that Black\'s queen can\'t join the fight for e4 and e5.',
        ideas: ['trades'],
      },
      {
        san: 'Raxd8',
        why: 'Black takes back with the rook.',
      },
      {
        san: 'Nxe5',
        why: 'Win the pawn. Black can get it back with trades on e4, but watch where the last black piece lands.',
        marks: ['f3e5', 'c6e4:red', 'f6e4:red', 'c3e4'],
      },
      {
        san: 'Bxe4',
        dubious: true,
        why: 'Black tries to win the pawn back by trading on e4. It looks clever, but it walks into the trap.',
        marks: ['c6e4'],
      },
      {
        san: 'Nxe4',
        why: 'Take back.',
      },
      {
        san: 'Nxe4',
        why: 'Black takes again, and now your rook can take the knight… or can it?',
        marks: ['e1e4'],
      },
      {
        san: 'Nd3',
        why: 'The knight steps off the e-file. Now your rook attacks the e4-knight, and the knight is pinned: if it moves, Rxe7 takes the bishop behind it.',
        ideas: ['pin'],
        marks: ['e1e4', 'e4e7'],
      },
      {
        san: 'f5',
        why: 'Black defends the knight with a pawn.',
        marks: ['f5e4'],
      },
      {
        san: 'f3',
        why: 'Attack the pinned knight with a pawn. It can\'t stay on e4 forever.',
        ideas: ['pin', 'tempo'],
        marks: ['f3e4'],
      },
      {
        san: 'Bc5+',
        mistake: true,
        why: 'Black finds a check to save the knight. It is the natural move, and it loses.',
        marks: ['c5g1:red'],
      },
      {
        san: 'Nxc5',
        why: 'Take the bishop.',
      },
      {
        san: 'Nxc5',
        why: 'Black takes back. It looks like Black has escaped…',
      },
      {
        san: 'Bg5',
        why: 'The quiet killer: the bishop attacks the d8-rook. If it goes to d5, Be7 forks the f8-rook and the c5-knight, and c4 chases the rook again.',
        ideas: ['tempo'],
        marks: ['g5d8', 'g5e7', 'e7f8', 'e7c5'],
        deeper:
          'The trap is named after Siegbert Tarrasch. Its lesson is general: a piece that can be hit by pawns and by a bishop on one diagonal after another (d8, then f8 and c5) runs out of squares.',
      },
    ],
  },

  // ---------------------------------------------------------------- 4...Bg4 and the back rank (avoid)
  {
    id: 'oth-bg4-mate',
    name: '4...Bg4 5.dxe5 … 8.Nxe5?? mate on d1',
    kind: 'trap',
    from: { line: 'oth-steinitz', ply: 7 },
    summary:
      'After 4...Bg4 you trade queens and take on c6, but grabbing the e5-pawn with 8.Nxe5?? lets 8...Rd1 mate: the bishop on g4 covers e2 and d1.',
    plan:
      'Don\'t do this! It is mate. The lesson: when the queens come off, look at your back rank. Your king on e1 had no free square (f1 covered by the rook, e2 and d1 covered by the g4-bishop, d2 by the rook), and the f3-knight was the piece that blocked the bishop. Here 8.Be3 keeps a slight edge. Against 4...Bg4 the engine\'s favourite is 5.d5: the pinned c6-knight is attacked, and Black must give up the bishop pair or play ...a6 and ...b5.',
    moves: [
      {
        san: 'Bg4',
        why: 'Black pins your f3-knight to the queen: the knight that attacks e5.',
        ideas: ['pin'],
        marks: ['g4d1:red', 'f3e5'],
      },
      {
        san: 'dxe5',
        why: 'Open the d-file and trade queens: then Bxc6+ removes the only defender of the e5-pawn.',
        whyNot: [
          {
            san: 'd5',
            alsoGood: true,
            text: 'The engine\'s first choice: the pawn attacks the c6-knight, which is pinned to Black\'s king. Black must play ...a6 and ...b5 or lose the knight.',
          },
        ],
      },
      {
        san: 'dxe5',
        why: 'Black takes back. The queens face each other.',
      },
      {
        san: 'Qxd8+',
        why: 'Trade queens with check.',
        ideas: ['trades'],
      },
      {
        san: 'Rxd8',
        why: 'Black takes back with the rook, which now rules the d-file.',
        marks: ['d8d1:red'],
      },
      {
        san: 'Bxc6+',
        why: 'Take the knight with check: now e5 has no defender left.',
        marks: ['c6e5'],
      },
      {
        san: 'bxc6',
        why: 'Black takes back. The e5-pawn is free… but look at d1 first.',
        marks: ['d8d1:red', 'g4d1:red'],
      },
      {
        san: 'Nxe5',
        mistake: true,
        why: 'You grab the pawn. But the knight was blocking the g4-bishop: now it covers e2 and d1, and your king has no square.',
        marks: ['g4e2:red', 'd8d1:red'],
      },
      {
        san: 'Rd1#',
        why: 'Mate on the back rank. The rook is protected by the bishop, and the king can\'t escape.',
        marks: ['d8d1:red', 'g4d1:red'],
      },
    ],
  },

  // ---------------------------------------------------------------- 3...Nd4: the Bird
  {
    id: 'oth-bird',
    name: '3...Nd4 4.Nxd4: Bird\'s Defence',
    kind: 'branch',
    from: { line: 'main', ply: 5 },
    often: 'sometimes',
    summary:
      'Black jumps into d4 and offers a knight trade: you take, castle, and then remove Black\'s d4-pawn with c3, for a nice centre.',
    plan:
      'Black has a pawn on d4 that cramps your c3-knight and d-pawn. Your plan: castle, Re1, then c3 to trade it off (after cxd4 or ...dxc3, your d-pawn comes to d4 for a pawn centre). Your bishop on c4 eyes f7, and Black\'s king is still in the centre: keep the e-file in mind. The engine gives you a small edge (+0.3): Black\'s pawn structure is a little awkward, and you develop faster.',
    moves: [
      {
        san: 'Nd4',
        why: 'Bird\'s Defence: the knight jumps forward, offering to trade, and dodges your bishop\'s pressure.',
        marks: ['c6d4', 'd4f3:red'],
      },
      {
        san: 'Nxd4',
        why: 'Trade knights. The black pawn that takes back ends up on d4, where it blocks Black\'s own pieces too.',
        ideas: ['trades'],
        whyNot: [
          {
            san: 'Nxe5',
            text: 'Greedy: 4...Qg5 attacks the knight and your g2-pawn, and the b5-bishop is hanging to ...Nxb5 as well. See "4.Nxe5?? Qg5: greed in the Bird".',
          },
        ],
      },
      {
        san: 'exd4',
        why: 'Black takes back: now there is a black pawn on d4, in your half of the board.',
        marks: ['d4', 'd4c3:red'],
      },
      {
        san: 'O-O',
        why: 'Castle. The e-file may open soon, so your king leaves the centre first.',
        ideas: ['castle'],
      },
      {
        san: 'c6',
        why: 'Black chases your bishop.',
        marks: ['c6b5:red'],
      },
      {
        san: 'Bc4',
        why: 'The bishop goes to its best diagonal, aimed at f7.',
        marks: ['c4f7'],
      },
      {
        san: 'Nf6',
        why: 'Black develops and attacks e4.',
        ideas: ['development'],
        marks: ['f6e4:red'],
      },
      {
        san: 'Re1',
        why: 'The rook defends e4 and lines up on the e-file, where Black\'s king still stands.',
        marks: ['e1e4', 'e1e8'],
      },
      {
        san: 'd6',
        why: 'Black opens the bishop\'s diagonal and covers e5.',
        marks: ['d6e5'],
      },
      {
        san: 'c3',
        why: 'Attack the d4-pawn: you want to trade it and put your own pawn on d4.',
        ideas: ['pawn-break', 'center'],
        marks: ['c3d4'],
      },
    ],
  },

  // ---------------------------------------------------------------- 7...Nxe4?? (punish)
  {
    id: 'oth-bird-nxe4',
    name: '7...Nxe4?? the rook was guarding e4',
    kind: 'trap',
    from: { line: 'oth-bird', ply: 13 },
    summary:
      'In the Bird, Black grabs your e4-pawn with the knight even though the e1-rook defends it: Rxe4+ wins a piece with check.',
    plan:
      'You are a piece up (engine: about +4.5). Black\'s king is still in the centre on an open e-file: keep it there. Develop with d3 and Bf4 or Qf3, double rooks on the e-file if you can, and trade pieces. A piece up, simple moves win.',
    moves: [
      {
        san: 'Nxe4',
        mistake: true,
        why: 'Black takes the pawn. Count: e4 was attacked once (the knight) and defended once (the rook). Taking just loses the knight.',
        ideas: ['counting'],
        marks: ['f6e4', 'e1e4'],
      },
      {
        san: 'Rxe4+',
        why: 'Take the knight, with check: the e-file is open all the way to Black\'s king.',
        ideas: ['counting'],
        marks: ['e1e4', 'e4e8'],
      },
    ],
  },

  // ---------------------------------------------------------------- 4.Nxe5?? (avoid)
  {
    id: 'oth-bird-nxe5',
    name: '4.Nxe5?? Qg5: greed in the Bird',
    kind: 'trap',
    from: { line: 'oth-bird', ply: 6 },
    summary:
      'You grab e5 instead of taking on d4: 4...Qg5 attacks the knight and g2, and your b5-bishop is hanging to the d4-knight.',
    plan:
      'Don\'t do this! You lose a piece (engine: about −3.5). The lesson: before you take, look at what is loose. Your b5-bishop had no defender, and the d4-knight was attacking it all along; the knight on e5 is loose too, and the queen hits both e5 and g2. The calm 4.Nxd4 in "3...Nd4 4.Nxd4: Bird\'s Defence" removes the d4-knight first.',
    moves: [
      {
        san: 'Nxe5',
        mistake: true,
        why: 'The pawn looks free. But the knight on d4 attacks your b5-bishop, and now your e5-knight is loose too.',
        marks: ['d4b5:red', 'f3e5'],
      },
      {
        san: 'Qg5',
        why: 'The queen attacks the e5-knight and the g2-pawn at once, and ...Nxb5 is still threatened.',
        ideas: ['early-queen'],
        marks: ['g5e5:red', 'g5g2:red', 'd4b5:red'],
      },
      {
        san: 'Ng4',
        why: 'The knight escapes and blocks the queen\'s path to g2. But nothing can save the b5-bishop as well.',
        marks: ['d4b5:red'],
      },
      {
        san: 'Qxb5',
        why: 'Black takes the bishop: a piece up.',
        marks: ['b5'],
      },
    ],
  },

  // ---------------------------------------------------------------- 3...f5: the Schliemann
  {
    id: 'oth-schliemann',
    name: '3...f5 4.d3: the Schliemann Gambit, calmly',
    kind: 'branch',
    from: { line: 'main', ply: 5 },
    often: 'sometimes',
    summary:
      'Black attacks your centre with the gambit ...f5: you calmly defend with 4.d3, take back on e4 with the pawn, and aim your bishop at the weak e6 and g8 squares.',
    plan:
      'Black\'s ...f5 opened the a2–g8 diagonal towards Black\'s king: your bishop on c4 now stops Black from castling short (it covers g8). Use it: Bg5 pins the f6-knight, Nd5 jumps into the hole, and Qd3 or Qe2 connects your rooks. Black\'s e5-pawn is a target too: Nh4–f5 or Bxf6 followed by Nd5 can win the fight for d5. Keep your e4-pawn well defended and don\'t open the f-file for Black\'s rook. The engine gives you a small, pleasant edge (+0.5).',
    moves: [
      {
        san: 'f5',
        why: 'The Schliemann Gambit: Black attacks your e4-pawn with the f-pawn, ready to open the f-file for an attack.',
        ideas: ['gambit', 'counter-center'],
        marks: ['f5e4:red', 'f8f1:red'],
      },
      {
        san: 'd3',
        why: 'Defend e4 with a pawn. Simple and sound: you don\'t need to learn the sharp theory, and if Black takes on e4 the d-pawn takes back.',
        ideas: ['center'],
        marks: ['d3e4'],
        whyNot: [
          {
            san: 'Nc3',
            alsoGood: true,
            text: 'The main line and just as good, but it leads to sharp, concrete lines (4...fxe4 5.Nxe4 d5 6.Nxe5) that you would need to know move by move.',
          },
          {
            san: 'exf5',
            text: 'Taking the pawn invites 4...e4: the f3-knight is chased and Black gets a strong centre and quick development. The engine prefers Black there.',
          },
        ],
      },
      {
        san: 'fxe4',
        why: 'Black trades the f-pawn for your e-pawn and opens the f-file.',
        marks: ['f8f1:red'],
      },
      {
        san: 'dxe4',
        why: 'Take back. Your e4-pawn is solid again, and your queen sees the d-file.',
        marks: ['e4', 'd1d8'],
      },
      {
        san: 'Nf6',
        why: 'Black develops and attacks e4.',
        ideas: ['development'],
        marks: ['f6e4:red'],
      },
      {
        san: 'O-O',
        why: 'Castle: your king is safe, and if Black grabs e4 now, the e-file opens towards Black\'s king.',
        ideas: ['castle'],
        deeper:
          'Your e4-pawn looks loose, but taking it is a mistake: Qe2 hits the knight on the open e-file. See "6...Nxe4? the e-file opens".',
      },
      {
        san: 'Bc5',
        why: 'Black develops the bishop to its active square, aimed at f2.',
        ideas: ['development'],
        marks: ['c5f2:red'],
      },
      {
        san: 'Nc3',
        why: 'Develop and add a guard to e4. The knight can jump to d5 later.',
        ideas: ['development'],
        marks: ['c3e4', 'c3d5'],
      },
      {
        san: 'd6',
        why: 'Black defends e5 and opens the c8-bishop.',
        marks: ['d6e5'],
      },
      {
        san: 'Bc4',
        why: 'The bishop moves to the diagonal Black opened with ...f5: it covers g8, so Black can\'t castle short.',
        ideas: ['f7', 'castle'],
        marks: ['c4g8', 'c4f7'],
      },
    ],
  },

  // ---------------------------------------------------------------- 6...Nxe4? (punish)
  {
    id: 'oth-schliemann-nxe4',
    name: '6...Nxe4? the e-file opens',
    kind: 'trap',
    from: { line: 'oth-schliemann', ply: 11 },
    summary:
      'Black grabs your e4-pawn while the king is still on e8: 7.Qe2 hits the knight on the open file, and after Bxc6 and Nxe5 you win the pawn back with a big attack.',
    plan:
      'You are clearly better (engine: about +2.4): you have the pawn back, Black\'s king can\'t castle easily and the e-file is open towards it. Bring the rook to e1, keep the knight on e5 (it hits c6 and g6), and look for checks on the e-file. Trade queens only if it wins material: with the queens on, Black\'s king is the target.',
    moves: [
      {
        san: 'Nxe4',
        mistake: true,
        why: 'Black takes the pawn. But Black\'s king is still on e8, and the e-file is now open between your queen and it.',
        marks: ['f6e4', 'e8:red'],
      },
      {
        san: 'Qe2',
        why: 'Attack the knight and put the queen on the e-file, aimed at Black\'s king.',
        ideas: ['initiative'],
        marks: ['e2e4', 'e2e8'],
      },
      {
        san: 'Nf6',
        why: 'The knight goes back.',
      },
      {
        san: 'Bxc6',
        why: 'Remove the defender of e5.',
        ideas: ['trades'],
        marks: ['c6e5'],
      },
      {
        san: 'dxc6',
        why: 'Black takes back and opens the d-file.',
      },
      {
        san: 'Nxe5',
        why: 'Win the pawn back. Your queen and knight are both on the e-file in front of Black\'s king, and the knight threatens Nxc6 with a discovered attack.',
        ideas: ['discovered-attack'],
        marks: ['e2e8', 'e5c6'],
      },
    ],
  },

  // ---------------------------------------------------------------- 3...g6
  {
    id: 'oth-g6',
    name: '3...g6 4.c3: the fianchetto',
    kind: 'branch',
    from: { line: 'main', ply: 5 },
    often: 'sometimes',
    summary:
      'Black wants the bishop on g7, aimed at your centre: you play c3 and d4, and the bishop bites on your pawns.',
    plan:
      'The g7-bishop looks at d4 and the long diagonal, so keep d4 strongly defended (c3, the f3-knight, the queen) or decide the tension with dxe5 or d5 when it suits you. Then Nbd2 and Re1, as in the Closed Ruy. Black\'s kingside fianchetto has made the dark squares f6 and h6 a little weak: Bg5 or Bh6 ideas come later. The engine gives you a small edge (+0.4).',
    moves: [
      {
        san: 'g6',
        why: 'Black prepares ...Bg7: the bishop will aim at your centre along the long diagonal.',
        ideas: ['fianchetto'],
        marks: ['f8g7', 'g7d4:red'],
      },
      {
        san: 'c3',
        why: 'Prepare d4, so that the g7-bishop runs into a strong pawn centre.',
        ideas: ['center'],
        marks: ['c3d4'],
      },
      {
        san: 'a6',
        why: 'Black asks your bishop what it wants.',
        marks: ['a6b5:red'],
      },
      {
        san: 'Ba4',
        why: 'Keep the bishop, as in the main line.',
        whyNot: [
          {
            san: 'Bxc6',
            alsoGood: true,
            text: 'Also fine: after 5...dxc6 Black\'s pawns are doubled, and with d4 coming the g7-bishop can\'t hit much.',
          },
        ],
      },
      {
        san: 'd6',
        why: 'Black defends e5 with a pawn.',
        marks: ['d6e5'],
      },
      {
        san: 'd4',
        why: 'The centre: c3, d4 and e4.',
        ideas: ['center'],
        marks: ['c3d4', 'd4e5'],
      },
      {
        san: 'Bd7',
        why: 'Black unpins the c6-knight.',
        ideas: ['development'],
      },
      {
        san: 'O-O',
        why: 'Castle, and get ready for Re1 and Nbd2.',
        ideas: ['castle'],
      },
      {
        san: 'Bg7',
        why: 'The bishop arrives on the long diagonal, aimed at d4.',
        marks: ['g7d4:red'],
      },
    ],
  },

  // ---------------------------------------------------------------- 3...Nge7
  {
    id: 'oth-nge7',
    name: '3...Nge7 4.O-O: the Cozio',
    kind: 'branch',
    from: { line: 'main', ply: 5 },
    often: 'rare',
    summary:
      'Black puts the knight on e7 to keep c6 defended twice: you castle, play c3 and d4, and Black\'s pieces get in each other\'s way.',
    plan:
      'The centre is open and you have a lead in development; Black\'s king is still on e8. Bring the queenside pieces out quickly (Nc3, Bg5 or Bf4), keep the rook on the e-file, and use your d4-pawn: it gives you space and the e5-square. Black\'s d5-knight is a good piece but can be hit by Nc3 and Bc4.',
    moves: [
      {
        san: 'Nge7',
        why: 'The Cozio Defence: the knight defends c6 a second time, so that Bxc6 never wins e5. But it blocks the f8-bishop.',
        marks: ['e7c6', 'f8e7:red'],
      },
      {
        san: 'O-O',
        why: 'Castle and keep developing. Black is slower to castle.',
        ideas: ['castle'],
      },
      {
        san: 'g6',
        why: 'Black prepares ...Bg7 to free the kingside.',
        ideas: ['fianchetto'],
        marks: ['f8g7'],
      },
      {
        san: 'c3',
        why: 'Prepare d4, your usual Ruy plan.',
        ideas: ['center'],
        marks: ['c3d4'],
      },
      {
        san: 'Bg7',
        why: 'The bishop comes to g7, aimed at the centre.',
        marks: ['g7d4:red'],
      },
      {
        san: 'd4',
        why: 'Take the centre.',
        ideas: ['center'],
        marks: ['d4e5'],
      },
      {
        san: 'exd4',
        why: 'Black takes, opening the long diagonal for the g7-bishop.',
      },
      {
        san: 'cxd4',
        why: 'Take back with the c-pawn and keep two pawns in the centre.',
        ideas: ['center'],
        marks: ['d4', 'e4'],
      },
      {
        san: 'd5',
        why: 'Black hits your centre at once.',
        ideas: ['counter-center'],
        marks: ['d5e4:red'],
      },
      {
        san: 'exd5',
        why: 'Take the pawn and open the e-file towards Black\'s uncastled king.',
        marks: ['e1e8'],
        whyNot: [
          {
            san: 'e5',
            alsoGood: true,
            text: 'Also good: keep the centre closed and take space. Opening the e-file is more direct while Black\'s king is in the middle.',
          },
        ],
      },
      {
        san: 'Nxd5',
        why: 'Black takes back with the knight, a strong central square.',
      },
      {
        san: 'Re1+',
        why: 'Check on the open e-file: Black must block or move the king, and castling gets harder.',
        ideas: ['initiative'],
        marks: ['e1e8'],
      },
    ],
  },

  // ---------------------------------------------------------------- 3...Bb4
  {
    id: 'oth-bb4',
    name: '3...Bb4 4.c3: the bishop is chased',
    kind: 'branch',
    from: { line: 'main', ply: 5 },
    often: 'rare',
    summary:
      'Black copies your bishop move with 3...Bb4: 4.c3 chases it at once, and you build the c3–d4 centre with tempo.',
    plan:
      'Black\'s bishop on a5 is far from the kingside and does nothing against your centre. Castle, play d4, and take back with the c-pawn if Black takes. Black\'s best is ...d5 to fight for the centre; answer with e5 and take space. The engine gives you an easy game (about +0.3 to +0.5). Black\'s other odd third moves are similar: 3...Qf6 or 3...Qe7 bring the queen out early, so develop (O-O, c3, d4) and use the queen as a target for your minor pieces.',
    moves: [
      {
        san: 'Bb4',
        why: 'A strange square: the bishop does nothing on b4, and your c-pawn will chase it with tempo.',
        marks: ['b4', 'c2c3'],
      },
      {
        san: 'c3',
        why: 'Chase the bishop and prepare d4. You gain a tempo.',
        ideas: ['tempo', 'center'],
        marks: ['c3b4', 'c3d4'],
      },
      {
        san: 'Ba5',
        why: 'The bishop steps back but keeps aiming at your king along the a5–e1 diagonal.',
        marks: ['a5e1:red'],
      },
      {
        san: 'O-O',
        why: 'Castle: the bishop on a5 no longer aims at your king.',
        ideas: ['castle'],
      },
      {
        san: 'Nge7',
        why: 'Black develops the knight to e7, defending c6 a second time.',
        ideas: ['development'],
      },
      {
        san: 'd4',
        why: 'Take the centre.',
        ideas: ['center'],
        marks: ['d4e5'],
      },
      {
        san: 'exd4',
        why: 'Black takes.',
      },
      {
        san: 'cxd4',
        why: 'Take back with the c-pawn: two pawns side by side in the centre.',
        ideas: ['center'],
        marks: ['d4', 'e4'],
      },
    ],
  },
];
