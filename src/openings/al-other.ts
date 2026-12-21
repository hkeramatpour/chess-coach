// The Alapin Sicilian: Black's other second moves (2...e6, 2...d6, 2...Nc6, 2...g6, 2...e5, 2...Qa5, ...).
// See alapin.ts and types.ts for the format. "You" are White.
import type { Line } from './types.ts';

export const otherLines: Line[] = [
  // ---------------------------------------------------------------- 2...e6: the French Advance
  {
    id: 'oth-e6',
    name: '2...e6: 3.d4 d5 4.e5, a French Advance',
    kind: 'branch',
    from: { line: 'main', ply: 3 },
    often: 'very common',
    summary:
      'Black plays ...e6 and ...d5 like a French: you push e5 and reach the French Advance you know from the Italian, with c3 already played.',
    plan:
      'This is exactly the position of "1...e6 French: the Advance (3.e5)" from your Italian course, reached by another road. The centre is locked, so play on the kingside, where e5 gives you space: Be2, h4–h5, Nf1–g3, castling when it suits you. Black plays on the queenside (...Na5–b3, ...Bd7, sometimes ...O-O-O). Keep an eye on d4 and b2: your Rb1 next covers b2 and steps away from a ...Nb3 fork.',
    moves: [
      {
        san: 'e6',
        why: 'Black prepares ...d5 to attack your e4-pawn, from behind a solid wall of pawns. It is the French Defence idea with the c-pawn already on c5.',
        marks: ['e6d5:red'],
        deeper:
          'Players who like the French often answer 2.c3 this way, because they know that after ...d5 and e5 the game turns into a French Advance, their home ground. It is your home ground too: you studied that structure in the Italian course.',
      },
      {
        san: 'd4',
        why: 'The plan of 2.c3: two pawns side by side in the centre. If Black takes on d4, the c3-pawn takes back.',
        ideas: ['center'],
        marks: ['c3d4', 'd4', 'e4'],
      },
      {
        san: 'd5',
        why: 'Black attacks e4, and the e6-pawn supports d5.',
        marks: ['d5e4:red'],
      },
      {
        san: 'e5',
        why: 'The Advance: the pawn steps past the attack and takes space. On e5 it takes f6 from Black\'s knight. Now it is a French Advance in which your c3 is already played: d4 is supported for good.',
        ideas: ['space', 'pawn-chain'],
        marks: ['e5f6', 'e5d6', 'c3d4'],
        deeper:
          'Your chain is c3–d4–e5, and Black will attack its base, d4, with ...Nc6, ...Qb6 and ...Ne7–f5. As in the Italian course: count attackers and defenders on d4 after every move. 4.exd5 exd5 is also playable (a symmetrical, quiet game in which Black\'s c8-bishop is free), but e5 gives you space and a clear plan.',
      },
      {
        san: 'Nc6',
        why: 'Develops and adds a second attacker on d4.',
        ideas: ['development'],
        marks: ['c6d4:red', 'c5d4:red'],
      },
      {
        san: 'Nf3',
        why: 'Develops and defends d4 (and e5). Now d4 has three defenders: the c3-pawn, the knight and the queen.',
        ideas: ['development'],
        marks: ['f3d4', 'f3e5', 'd1d4'],
        whyNot: [
          {
            san: 'Bd3',
            text: 'Natural, but too early: 5...cxd4 6.cxd4 Nxd4 and the pawn is lost, because your own bishop on d3 blocks the queen from defending d4.',
          },
        ],
      },
      {
        san: 'Qb6',
        why: 'The queen adds a third attacker on d4 and eyes your b2-pawn, which your c1-bishop is guarding.',
        marks: ['b6d4:red', 'b6b2:red'],
      },
      {
        san: 'a3',
        why: 'The same move as in your French Advance: it prepares b4, to attack c5 (the pawn that hits d4), and takes b4 from Black\'s pieces.',
        ideas: ['prophylaxis'],
        marks: ['b2b4', 'b4c5'],
        whyNot: [
          {
            san: 'Be2',
            alsoGood: true,
            text: 'Also good (the engine\'s first choice): develop and castle first.',
          },
          {
            san: 'Be3',
            text: 'Defends d4 a fourth time, but the bishop has left c1 and nothing guards b2 any more: 6...Qxb2. See "6.Be3? the b2-pawn left alone".',
          },
        ],
      },
      {
        san: 'c4',
        why: 'Black closes the queenside so that b4 no longer attacks c5. The price: the pressure on d4 is gone, and the centre is locked.',
        marks: ['c4b3', 'c4d3'],
      },
      {
        san: 'Nbd2',
        why: 'Develops and already attacks c4. Later the knight can go to f1 and g3, toward the kingside where your space is.',
        ideas: ['development'],
        marks: ['d2c4', 'd2f1'],
        whyNot: [
          {
            san: 'b4',
            text: 'Black takes en passant, 7...cxb3, and your a3 and c3 pawns are left weak.',
          },
        ],
      },
    ],
  },
  {
    id: 'oth-e6-be3',
    name: '6.Be3? the b2-pawn left alone',
    kind: 'trap',
    from: { line: 'oth-e6', ply: 10 },
    summary:
      'You defend d4 with 6.Be3?, but the bishop was the only guard of b2: 6...Qxb2 wins a pawn and hits your a1-rook and c3.',
    plan:
      'Too late: you are a pawn down and the queen on b2 attacks the a1-rook and the c3-pawn. The engine finds only a messy fight (giving up the rook for quick development), with Black better. The lesson: before you move the c1-bishop with Black\'s queen on b6, ask "who guards b2 now?" In the main line, 6.a3 (with b4 next) or 6.Be2 keeps everything safe.',
    moves: [
      {
        san: 'Be3',
        mistake: true,
        why: 'It looks solid: a fourth defender of d4. But the bishop was guarding b2, and the queen on b6 looks straight at it.',
        marks: ['b6b2:red', 'c1e3'],
      },
      {
        san: 'Qxb2',
        why: 'Black takes the pawn. Now the queen attacks the a1-rook, and next the c3-pawn.',
        ideas: ['early-queen'],
        marks: ['b2a1:red', 'b2c3:red'],
        deeper:
          'An early queen on b6 is the classic way to punish a careless c1-bishop in openings with d4 and c3: the queen hits d4 and b2 at the same time. In the Advance French, the Caro-Kann Advance and the London System, b2 is the pawn to check every time the c1-bishop wants to move. Usually a3, Qb3 or Qc2 come first, or b3 to take the pawn out of the queen\'s line.',
      },
    ],
  },

  // ---------------------------------------------------------------- 2...d6
  {
    id: 'oth-d6',
    name: '2...d6: 3.d4 Nf6 4.Bd3',
    kind: 'branch',
    from: { line: 'main', ply: 3 },
    often: 'common',
    summary:
      'Black plays a quiet ...d6 and ...Nf6: you build the centre with d4, defend e4 with Bd3, and after ...cxd4 cxd4 you have the ideal two-pawn centre.',
    plan:
      'The pawns now look like a French Advance where Black\'s light bishop got out first (as in your Caro-Kann). Play h3 to ask the g4-bishop what it wants (if ...Bh5, g4 chases it again, and after ...Bg6 you trade it off with Bxg6), castle, and use your space on the kingside. Black will attack your centre with ...Qb6 (watch b2!), ...Nb4 against the d3-bishop, and ...f6. With your c3-pawn gone, the knight now has its best square on c3.',
    moves: [
      {
        san: 'd6',
        why: 'A quiet move: Black prepares ...Nf6 without allowing e5 to hit the knight with tempo.',
        marks: ['d6e5:red'],
        deeper:
          'This is a clever answer to 2.c3: after 2...Nf6 you would push 3.e5 and chase the knight, but with a pawn on d6, e5 can simply be taken. Black pays for it with a slower game, and you get a free hand in the centre.',
      },
      {
        san: 'd4',
        why: 'The plan of 2.c3: two pawns in the centre, and the c3-pawn ready to take back on d4.',
        ideas: ['center'],
        marks: ['c3d4', 'd4', 'e4'],
      },
      {
        san: 'Nf6',
        why: 'Black attacks e4. You can\'t defend it with Nc3, because your own pawn stands on c3.',
        marks: ['f6e4:red'],
      },
      {
        san: 'Bd3',
        why: 'Defends e4 with a piece and develops toward the kingside. The d-pawn is already on d4, so the bishop blocks nothing.',
        ideas: ['development'],
        marks: ['d3e4'],
        whyNot: [
          {
            san: 'e5',
            text: 'The push that works against 2...Nf6 fails here: 4...dxe5 5.dxe5 Qxd1+ 6.Kxd1 Ng4 and the e5-pawn falls. See "4.e5? the push that loses a pawn".',
          },
          {
            san: 'dxc5',
            alsoGood: true,
            text: 'Also fine, and it sets a trap: if Black grabs 4...Nxe4?, 5.Qa4+ wins the knight. See "4...Nxe4? 5.Qa4+, the check that wins a knight".',
          },
        ],
      },
      {
        san: 'Nc6',
        why: 'Black develops and hits d4 a second time.',
        ideas: ['development'],
        marks: ['c6d4:red', 'c5d4:red'],
      },
      {
        san: 'Nf3',
        why: 'Develops and defends d4. Your king is now one move from castling.',
        ideas: ['development', 'castle'],
        marks: ['f3d4'],
        whyNot: [
          {
            san: 'd5',
            alsoGood: true,
            text: 'The engine\'s favourite: it gains space and kicks the knight. Good too, but it closes the centre and gives Black\'s knights the c5 and e5 squares.',
          },
        ],
      },
      {
        san: 'cxd4',
        why: 'Black trades the c-pawn for your d-pawn, the main Sicilian idea.',
      },
      {
        san: 'cxd4',
        why: 'Take back with the c-pawn: pawns on d4 and e4, the ideal centre that 2.c3 was played for. The c3-square is free again for your knight.',
        ideas: ['center'],
        marks: ['d4', 'e4', 'b1c3'],
      },
      {
        san: 'Bg4',
        why: 'Black pins your f3-knight to the queen. The knight is a defender of d4, so the pin adds pressure on your centre.',
        ideas: ['pin'],
        marks: ['g4d1:red', 'f3d4'],
      },
      {
        san: 'Be3',
        why: 'Defends d4 again, so the pin costs you nothing: if Black ever takes on f3, d4 still has the bishop and the queen behind it.',
        ideas: ['development'],
        marks: ['e3d4'],
        whyNot: [
          {
            san: 'd5',
            alsoGood: true,
            text: 'Also good: it chases the c6-knight and gains space. After 7...Bxf3 8.Qxf3 Ne5 9.Bb5+ the game is sharp but fine for you.',
          },
        ],
        deeper:
          'Moving the c1-bishop leaves b2 without its guard. Here the engine finds no way for Black to win it, but check b2 every time before this bishop moves: see "6.Be3? the b2-pawn left alone" for what happens when you don\'t.',
      },
      {
        san: 'd5',
        why: 'Black hits e4 a second time: the d5-pawn and the f6-knight attack it, and only your bishop defends it.',
        marks: ['d5e4:red', 'f6e4:red'],
      },
      {
        san: 'e5',
        why: 'Push with tempo: the f6-knight has to move, and your pawns form a chain from d4 to e5, with lots of space on the kingside.',
        ideas: ['tempo', 'space', 'pawn-chain'],
        marks: ['e5f6', 'd4e5'],
      },
      {
        san: 'Nd7',
        why: 'The knight steps back, to attack e5 later with ...f6 or to come to b6 or b8.',
        marks: ['d7e5:red'],
      },
      {
        san: 'Nc3',
        why: 'Your knight reaches its best square, now that the c-pawn has gone. It hits d5, the base of Black\'s pawns.',
        ideas: ['development'],
        marks: ['c3d5'],
      },
      {
        san: 'e6',
        why: 'Black supports d5 and opens the f8-bishop. The structure is now a French Advance, but with Black\'s light bishop outside the pawn chain.',
        marks: ['e6d5'],
      },
    ],
  },
  {
    id: 'oth-d6-nxe4',
    name: '4...Nxe4? 5.Qa4+, the check that wins a knight',
    kind: 'trap',
    from: { line: 'oth-d6', ply: 6 },
    summary:
      'After 4.dxc5, Black grabs the e4-pawn with 4...Nxe4?: 5.Qa4+ checks and attacks the knight at the same time.',
    plan:
      'You are a knight up for a pawn (the engine says about +4). Develop calmly (Nf3, Be2 or Bd3, O-O) and trade pieces: the fewer pieces on the board, the easier the extra knight wins. Remember the pattern: in the Alapin the c-pawn has left c2, so the d1–a4 diagonal is open, and Qa4+ hits anything loose on the fifth or fourth rank.',
    moves: [
      {
        san: 'dxc5',
        why: 'Takes on c5 and opens the d-file. It also leaves e4 without its defender, on purpose: the pawn is bait.',
        marks: ['d4c5', 'e4:yellow'],
      },
      {
        san: 'Nxe4',
        mistake: true,
        why: 'Black grabs the pawn. The knight on e4 looks safe, but nothing defends it.',
        marks: ['f6e4'],
      },
      {
        san: 'Qa4+',
        why: 'Check, and the queen attacks the e4-knight along the fourth rank at the same time. Black can block the check, but can\'t save the knight too.',
        marks: ['a4e8', 'a4e4'],
        deeper:
          'A double attack: one move, two threats. The check comes first, so Black has no time for the second one. This only works because your c-pawn moved to c3: the d1–a4 diagonal is open. In the Alapin, keep that diagonal in mind whenever a Black piece stands undefended on a4–e8 or on the fourth rank.',
      },
      {
        san: 'Nc6',
        why: 'Black blocks the check with the knight. Any block leaves e4 hanging.',
      },
      {
        san: 'Qxe4',
        why: 'Take the knight. You are a piece up for a pawn.',
        marks: ['e4'],
      },
      {
        san: 'd5',
        why: 'Black hits your queen to gain a little time.',
        marks: ['d5e4:red'],
      },
    ],
  },
  {
    id: 'oth-d6-nb4',
    name: '6...Nb4? 7.Qa4+, the pinned knight',
    kind: 'trap',
    from: { line: 'oth-d6', ply: 11 },
    summary:
      'Black attacks your d3-bishop with 6...Nb4?, but the knight is loose: 7.Qa4+ Nc6 8.d5 hits the pinned knight and wins it.',
    plan:
      'The knight on a5 is trapped and your b-pawn takes it next move. Black\'s best is to give it for a pawn (10...Nc6 11.dxc6), and you are a piece up: the engine says about +5. Develop, castle, and trade pieces. Remember the pattern: with your c-pawn gone from c2, Qa4+ hits any loose piece on the a4–e8 diagonal or the fourth rank.',
    moves: [
      {
        san: 'Nb4',
        mistake: true,
        why: 'Black attacks your d3-bishop, hoping to trade it. But on b4 the knight has no defender.',
        marks: ['b4d3:red'],
      },
      {
        san: 'Qa4+',
        why: 'Check, and the queen attacks the b4-knight at the same time.',
        marks: ['a4e8', 'a4b4'],
        whyNot: [
          {
            san: 'Bb5+',
            text: 'Safe and natural, but it lets Black off: 7...Bd7 and the knight is fine. Qa4+ wins material.',
          },
        ],
      },
      {
        san: 'Nc6',
        why: 'The knight comes back to block the check. Now it stands between your queen and Black\'s king: it is pinned.',
        ideas: ['pin'],
        marks: ['a4e8'],
      },
      {
        san: 'd5',
        why: 'Attack the pinned piece with a pawn. The knight can\'t move away, because your queen would then give check.',
        ideas: ['pin'],
        marks: ['d5c6', 'a4c6'],
        deeper:
          'A pinned piece cannot run, so attack it with something cheaper. That is the most common way pins win material: the queen on a4 holds the knight, the pawn on d5 hits it.',
      },
      {
        san: 'Qa5+',
        why: 'Black offers a queen trade with check, hoping to unpin the knight.',
      },
      {
        san: 'Qxa5',
        why: 'Take the queen: Black has to take back with the knight, and the knight lands on the edge.',
        ideas: ['trades'],
      },
      {
        san: 'Nxa5',
        why: 'Black takes back. The knight on a5 has very few squares.',
        marks: ['a5'],
      },
      {
        san: 'b4',
        why: 'Attacks the knight, and it has nowhere to go: c4 is covered by your bishop, b3 by your a-pawn, c6 by your d5-pawn, and b7 is blocked by Black\'s own pawn.',
        ideas: ['trapped-piece'],
        marks: ['b4a5', 'd3c4', 'd5c6', 'a2b3'],
      },
    ],
  },
  {
    id: 'oth-d6-e5',
    name: '4.e5? the push that loses a pawn',
    kind: 'trap',
    from: { line: 'oth-d6', ply: 6 },
    summary:
      'Against 2...d6 the e5 push doesn\'t work: 4.e5? dxe5 5.dxe5 Qxd1+ 6.Kxd1 Ng4 and the e5-pawn falls, with your king stuck in the centre.',
    plan:
      'You are a pawn down and your king can\'t castle: the engine gives Black almost a pawn and a half. Fight on with development (Nf3, Bf4, Nbd2), but the lesson is the point: a pawn push needs support. Against 2...Nf6 the e5 push gains time, because nothing attacks e5; with a pawn on d6, Black simply takes it. Play 4.Bd3 instead.',
    moves: [
      {
        san: 'e5',
        mistake: true,
        why: 'The habit from 2...Nf6 lines: push with tempo against the knight. But here Black\'s d6-pawn attacks e5.',
        marks: ['d6e5:red'],
      },
      {
        san: 'dxe5',
        why: 'Black simply takes the pawn.',
      },
      {
        san: 'dxe5',
        why: 'You take back, but now the d-file is open and the queens face each other.',
        marks: ['d8d1:red'],
      },
      {
        san: 'Qxd1+',
        why: 'Black trades queens with check, so your king has to take back.',
      },
      {
        san: 'Kxd1',
        why: 'Forced. Your king has moved and can\'t castle any more.',
        marks: ['d1'],
      },
      {
        san: 'Ng4',
        why: 'The knight attacks e5 (and f2 behind it). Without the queen and with no pawn to support it, e5 can\'t be held.',
        marks: ['g4e5:red', 'g4f2:red'],
      },
      {
        san: 'Ke1',
        why: 'You save f2 and the king steps back. There is no good way to keep e5.',
        marks: ['e1f2'],
      },
      {
        san: 'Nxe5',
        why: 'Black wins the pawn.',
        marks: ['e5'],
      },
    ],
  },

  // ---------------------------------------------------------------- 2...Nc6
  {
    id: 'oth-nc6',
    name: '2...Nc6: 3.d4 d5, back to the 2...d5 lines',
    kind: 'branch',
    from: { line: 'main', ply: 3 },
    often: 'very common',
    summary:
      'Black develops the knight first: after 3.d4 d5 4.exd5 Qxd5 5.Nf3 Nf6 you are in the 2...d5 world again, in "5...Nc6: the knight hits d4".',
    plan:
      'This is the same position as "5...Nc6: the knight hits d4", reached in another order: follow its plan. Castle, take back cxd4 when Black trades, and hit the queen with Nc3 as soon as the c3-square is free. Then the isolated d-pawn middlegame: Bg5 (or Be3), rooks to c1 and d1, a knight jump to e5, and the d4–d5 break at the right moment.',
    moves: [
      {
        san: 'Nc6',
        why: 'Black develops and puts a second piece on d4, the square you want for your pawn.',
        ideas: ['development'],
        marks: ['c6d4:red', 'c5d4:red'],
      },
      {
        san: 'd4',
        why: 'Your plan doesn\'t change: d4, with the c3-pawn ready to take back.',
        ideas: ['center'],
        marks: ['c3d4'],
        deeper:
          'If Black takes at once (3...cxd4 4.cxd4) you have the ideal centre: see "3...cxd4: the ideal centre and the isolated pawn".',
      },
      {
        san: 'd5',
        why: 'Black hits e4 at once, like in the 2...d5 main line. It is the engine\'s favourite move here.',
        marks: ['d5e4:red'],
      },
      {
        san: 'exd5',
        why: 'Take it: Black has to take back with the queen, and an early queen can be chased later.',
        ideas: ['early-queen'],
        marks: ['e4d5'],
      },
      {
        san: 'Qxd5',
        why: 'Black takes back with the queen, which looks at d4 and a2.',
        marks: ['d5d4:red', 'd5a2:red'],
      },
      {
        san: 'Nf3',
        why: 'Develops and defends d4, which is attacked three times (pawn, knight, queen) and defended three times (pawn, knight, queen).',
        ideas: ['development'],
        marks: ['f3d4'],
        whyNot: [
          {
            san: 'dxc5',
            alsoGood: true,
            text: 'The engine\'s first choice: 5...Qxd1+ 6.Kxd1 trades queens into a quiet endgame. Fine, but it gives up the big centre you play 2.c3 for.',
          },
        ],
      },
      {
        san: 'Nf6',
        why: 'Black develops the other knight. This is now exactly the 2...d5 main line with 5...Nc6, just with the moves in another order.',
        ideas: ['development'],
        deeper:
          'Transpositions like this are common: the same position can be reached by different move orders. Learn the positions and the plans, not only the move orders, and you will recognise them wherever they come from.',
      },
      {
        san: 'Be2',
        why: 'The same calm move as in "5...Nc6: the knight hits d4": the bishop gets out of the way for castling and stands ready against a ...Bg4 pin.',
        ideas: ['development', 'castle'],
        marks: ['e2f3'],
      },
    ],
  },
  {
    id: 'oth-nc6-cxd4',
    name: '3...cxd4: the ideal centre and the isolated pawn',
    kind: 'branch',
    from: { line: 'oth-nc6', ply: 5 },
    often: 'common',
    summary:
      'Black trades at once with 3...cxd4: you get the ideal centre, and after ...d5 and the queen recapture, Nc3 develops with tempo against an isolated d-pawn game.',
    plan:
      'Your d4-pawn is isolated: the plan of the 2...d5 main line. Keep pieces on and use the space: Be3, a3 and Qb3 (hitting b7), Rc1, a knight to e5 when the pin is gone, and later the d4–d5 break when your rooks support it. Watch for ...Bxf3: if Black ever gives the bishop for your knight, look at what your bishop or queen hits next. And keep an eye on b2 when the c1-bishop leaves, with Black\'s queen on a5.',
    moves: [
      {
        san: 'cxd4',
        why: 'Black trades straight away, before you can keep the tension.',
      },
      {
        san: 'cxd4',
        why: 'Take back with the pawn: the ideal centre, pawns on d4 and e4. The c3-square is free again for your knight.',
        ideas: ['center'],
        marks: ['d4', 'e4', 'b1c3'],
      },
      {
        san: 'd5',
        why: 'Black hits e4 before you can play Nc3 to defend it.',
        marks: ['d5e4:red'],
      },
      {
        san: 'exd5',
        why: 'Take it. After ...Qxd5 your knight will hit the queen from c3.',
        ideas: ['early-queen'],
        marks: ['e4d5'],
      },
      {
        san: 'Qxd5',
        why: 'Black takes back with the queen. Your d4-pawn has no pawn neighbours: it is isolated.',
        ideas: ['iqp'],
        marks: ['d5d4:red'],
      },
      {
        san: 'Nf3',
        why: 'Develops and defends d4.',
        ideas: ['development'],
        marks: ['f3d4'],
        whyNot: [
          {
            san: 'Nc3',
            text: 'Hits the queen, but leaves d4 hanging: 6...Qxd4 and the pawn is gone. Defend d4 first, chase the queen next move.',
          },
        ],
      },
      {
        san: 'Bg4',
        why: 'Black pins the knight to your queen: the knight is a defender of d4.',
        ideas: ['pin'],
        marks: ['g4d1:red', 'f3d4'],
      },
      {
        san: 'Be2',
        why: 'Breaks the pin: if Black takes on f3, the bishop takes back and the queen stays home guarding d4.',
        ideas: ['pin', 'development'],
        marks: ['e2f3'],
      },
      {
        san: 'e6',
        why: 'Black opens the f8-bishop and gets ready to castle.',
        ideas: ['development'],
      },
      {
        san: 'O-O',
        why: 'King safety first. The d4-pawn is defended by the knight and by the queen, which looks straight down the open d-file.',
        ideas: ['castle'],
        marks: ['g1'],
        whyNot: [
          {
            san: 'Nc3',
            alsoGood: true,
            text: 'Also good, and the engine\'s first choice: chase the queen at once. Castling first is simpler.',
          },
        ],
      },
      {
        san: 'Nf6',
        why: 'Black develops and covers d5.',
        ideas: ['development'],
        marks: ['f6d5'],
      },
      {
        san: 'Nc3',
        why: 'Develops with tempo: the knight attacks the queen. This is why the c3-square matters: as soon as the c-pawn has gone, the knight uses it.',
        ideas: ['tempo', 'early-queen'],
        marks: ['c3d5'],
      },
      {
        san: 'Qa5',
        why: 'The queen steps aside to a5, where it watches c3 and the fifth rank.',
        marks: ['a5c3:red'],
      },
      {
        san: 'h3',
        why: 'Asks the bishop: take on f3 (and give you the bishop pair) or retreat. It also gives your king an escape square for later.',
        ideas: ['prophylaxis'],
        marks: ['h3g4'],
      },
      {
        san: 'Bh5',
        why: 'Black keeps the pin.',
        marks: ['h5d1:red'],
      },
    ],
  },
  {
    id: 'oth-nc6-qxd4',
    name: '9...Qxd4?? 10.Bxc6+, the guard removed with check',
    kind: 'trap',
    from: { line: 'oth-nc6-cxd4', ply: 15 },
    summary:
      'Black gives up the bishop with 8...Bxf3 and grabs d4 with 9...Qxd4??: 10.Bxc6+ takes the knight that guards the queen, with check, and 11.Qxd4 wins it.',
    plan:
      'You have won the queen for a bishop (the engine says about +9). Develop the rest (Nc3, Be3, rooks to the centre) and trade pieces. Remember the pattern: when an enemy piece is defended only once, look for a capture of that defender with check.',
    moves: [
      {
        san: 'Bxf3',
        dubious: true,
        why: 'Black trades the bishop for your knight to remove a defender of d4. But your bishop takes back with tempo.',
        marks: ['g4f3'],
      },
      {
        san: 'Bxf3',
        why: 'Take back with the bishop. Now it attacks the queen on d5 and, behind it, the c6-knight.',
        marks: ['f3d5', 'f3c6'],
      },
      {
        san: 'Qxd4',
        mistake: true,
        why: 'Black saves the queen and grabs the d4-pawn. It looks safe: your queen attacks d4, but the c6-knight guards it. That knight is the only guard, though, and your bishop can take it with check.',
        marks: ['d1d4', 'c6d4:red', 'f3c6'],
      },
      {
        san: 'Bxc6+',
        why: 'Takes the knight, the queen\'s only defender, with check. Black must answer the check, and then your queen takes on d4.',
        marks: ['c6e8', 'd1d4'],
        deeper:
          'This is called removing the defender: you don\'t attack the queen directly, you take away the piece that protects it. Because the capture comes with check, Black has no time to move the queen. Before you grab a pawn with your queen, count its defenders and ask whether one of them can be taken with check.',
      },
      {
        san: 'bxc6',
        why: 'Black takes back.',
      },
      {
        san: 'Qxd4',
        why: 'Take the queen.',
        marks: ['d4'],
      },
    ],
  },

  // ---------------------------------------------------------------- 2...g6
  {
    id: 'oth-g6',
    name: '2...g6: 3.d4 cxd4 4.cxd4, the dragon-style setup',
    kind: 'branch',
    from: { line: 'main', ply: 3 },
    often: 'common',
    summary:
      'Black fianchettoes with ...g6 and ...Bg7: you take the ideal centre with d4 and cxd4, put the knight on c3 and castle, and keep d4 well defended.',
    plan:
      'You have the classic big centre against a fianchetto. Keep d4 solid (Be3, the f3-knight, the queen), and play for space: Qd2 or Qb3 (hitting b7), Rc1 on the half-open c-file, and in the right moment e5 or the d5 push we just played, which chases Black\'s knight. Black\'s plan is to pile up on d4 (the g7-bishop, ...Nc6, ...Bxf3) and play ...Qa5, ...Rc8 on the c-file. Count the attackers on d4 before every move.',
    moves: [
      {
        san: 'g6',
        why: 'Black prepares ...Bg7: from g7 the bishop will aim down the long diagonal at d4 and b2.',
        ideas: ['fianchetto'],
        marks: ['f8g7:red', 'g7d4:red'],
      },
      {
        san: 'd4',
        why: 'The plan of 2.c3: the big centre. The bishop on g7 will hit d4, so your pawns must stand solid.',
        ideas: ['center'],
        marks: ['c3d4'],
      },
      {
        san: 'cxd4',
        why: 'Black trades the c-pawn for your d-pawn.',
        deeper:
          'Black\'s most precise move is 3...d5, attacking e4 at once: then 4.e5 gives a French Advance kind of position, where Black\'s g7-bishop bites on your d4–e5 chain. The plan is the same: hold d4, gain space.',
      },
      {
        san: 'cxd4',
        why: 'The ideal centre: pawns on d4 and e4, and the c3-square free for your knight.',
        ideas: ['center'],
        marks: ['d4', 'e4', 'b1c3'],
        deeper:
          'If Black now plays 4...d5, push 5.e5: Black\'s g7-bishop runs into your pawn chain. Be careful afterwards with a pin on your f3-knight (...Nc6 and ...Bg4): the knight defends d4, so think about what is left on d4 if it gets taken.',
      },
      {
        san: 'Bg7',
        why: 'The bishop takes its diagonal and attacks d4.',
        ideas: ['fianchetto'],
        marks: ['g7d4:red'],
      },
      {
        san: 'Nc3',
        why: 'The knight comes to its best square, now free: it defends e4 and d5.',
        ideas: ['development'],
        marks: ['c3e4', 'c3d5'],
        whyNot: [
          {
            san: 'Be3',
            text: 'Defends d4, but too early: 5...d5! hits e4, and with no knight on c3 your centre gets shaky.',
          },
        ],
      },
      {
        san: 'd6',
        why: 'Black keeps the pawns modest: ...d6 controls e5 and opens the c8-bishop.',
        marks: ['d6e5'],
      },
      {
        san: 'Nf3',
        why: 'Develops and adds a defender to d4.',
        ideas: ['development'],
        marks: ['f3d4'],
      },
      {
        san: 'Nf6',
        why: 'Black develops and hits e4, which your c3-knight defends.',
        ideas: ['development'],
        marks: ['f6e4:red', 'c3e4'],
      },
      {
        san: 'Be2',
        why: 'A calm developing move: out of the way for castling, and ready to take back on f3 if Black pins the knight.',
        ideas: ['development', 'castle'],
        marks: ['e2f3'],
      },
      {
        san: 'O-O',
        why: 'Black castles behind the fianchetto.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'You castle too. Your centre is in place; now it\'s about d4.',
        ideas: ['castle'],
      },
      {
        san: 'Bg4',
        why: 'Black pins the f3-knight, one of d4\'s defenders, and may take it to weaken d4.',
        ideas: ['pin'],
        marks: ['g4d1:red', 'f3d4'],
      },
      {
        san: 'Be3',
        why: 'Another defender of d4. If the f3-knight goes, d4 is still safe.',
        ideas: ['development'],
        marks: ['e3d4'],
      },
      {
        san: 'Nc6',
        why: 'Black adds a third attacker on d4: the knight, the g7-bishop, and the g4-bishop that can take its defender.',
        marks: ['c6d4:red', 'g7d4:red'],
      },
      {
        san: 'd5',
        why: 'Push with tempo: the c6-knight is attacked and must move, and the d4-square is no longer a target. You gain space in the centre.',
        ideas: ['tempo', 'space'],
        marks: ['d5c6'],
        whyNot: [
          {
            san: 'Qb3',
            alsoGood: true,
            text: 'The engine likes it a little more: it hits b7 and keeps the tension. d5 is simpler and just as good for a human.',
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- 2...e5
  {
    id: 'oth-e5',
    name: '2...e5: 3.Nf3 Nc6 4.Bc4 and the d5 hole',
    kind: 'branch',
    from: { line: 'main', ply: 3 },
    often: 'sometimes',
    summary:
      'Black blocks d4 with ...e5: you switch to an Italian setup (Nf3, Bc4, d3, O-O) and aim at the hole on d5.',
    plan:
      'Play it like a slow Italian: Nbd2–f1–e3 (or g3), a4 and Bb3 to keep the bishop on the a2–g8 diagonal, h3 against ...Bg4, and Bg5 to trade the f6-knight, the main guard of d5. A knight on d5 can never be chased by a pawn, because Black\'s c- and e-pawns have passed it. Later the d3–d4 break, prepared by everything else, opens the game when you\'re ready.',
    moves: [
      {
        san: 'e5',
        why: 'Black blocks your d4 plan: c5 and e5 both guard d4. The cost is a hole on d5: no Black pawn can ever cover it again.',
        marks: ['c5d4:red', 'e5d4:red', 'd5'],
        deeper:
          'A square that the enemy\'s pawns can no longer attack is called a hole, or an outpost if you can use it. Here d5 is perfect for your pieces: a knight there would be attacked only by Black\'s pieces, which can be traded off.',
      },
      {
        san: 'Nf3',
        why: 'Develops and attacks e5. Since d4 is hard to play now, you develop first.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Nc6',
        why: 'Black defends e5 and develops.',
        ideas: ['development'],
        marks: ['c6e5'],
      },
      {
        san: 'Bc4',
        why: 'The Italian bishop: it aims at f7 and at d5, the hole.',
        ideas: ['development', 'f7'],
        marks: ['c4f7', 'c4d5'],
      },
      {
        san: 'Nf6',
        why: 'Black develops and hits e4.',
        ideas: ['development'],
        marks: ['f6e4:red'],
      },
      {
        san: 'd3',
        why: 'Defends e4 and opens the c1-bishop. As in the slow Italian, you build first and break later.',
        ideas: ['development'],
        marks: ['d3e4', 'c1g5'],
        whyNot: [
          {
            san: 'Ng5',
            alsoGood: true,
            text: 'The engine\'s choice, as in the Two Knights: hit f7. After 5...d5 6.exd5 Na5 it gets sharp and theoretical. And 6...Nxd5 7.Nxf7? is not the Fried Liver you know: after 7...Kxf7 the engine calls it equal.',
          },
          {
            san: 'Nxe5',
            text: 'Wins nothing: 5...Nxe5 and you\'ve given a knight for a pawn.',
          },
        ],
      },
      {
        san: 'Be7',
        why: 'Black develops and gets ready to castle.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'Your king goes to safety.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'Black castles too.',
        ideas: ['castle'],
      },
      {
        san: 'Re1',
        why: 'The rook defends e4, so your knight on f3 is free, and it frees f1 for the knight\'s trip to e3 or g3.',
        marks: ['e1e4', 'f1'],
      },
      {
        san: 'd6',
        why: 'Black supports e5 and opens the c8-bishop.',
        marks: ['d6e5'],
      },
      {
        san: 'Nbd2',
        why: 'The knight starts its trip: d2, f1, then e3, from where it can jump to d5.',
        ideas: ['knight-tour'],
        marks: ['d2f1', 'f1e3', 'e3d5'],
      },
    ],
  },

  // ---------------------------------------------------------------- 2...Qa5
  {
    id: 'oth-qa5',
    name: '2...Qa5: the queen that pins c3',
    kind: 'branch',
    from: { line: 'main', ply: 3 },
    often: 'sometimes',
    summary:
      'Black\'s queen comes out at once to a5, so that d4 can\'t be taken back with the pinned c3-pawn: you develop and castle first, and play d4 afterwards.',
    plan:
      'You have the e5–d4 space and a French Advance kind of position, and Black\'s queen on a5 does little. Develop with Nc3 (the c3-square is free again), Bd2 or Be3, and a3 and b4 to chase the queen later. Watch b2 whenever your c1-bishop leaves, and remember that ...Nb4 or ...Qb4 can come once the queen sits on the a5–e1 diagonal.',
    moves: [
      {
        san: 'Qa5',
        why: 'An odd-looking move with a point: the queen looks along a5–e1. Once your d2-pawn moves to d4, the c3-pawn will be pinned to your king.',
        ideas: ['early-queen'],
        marks: ['a5e1:red', 'c3'],
        deeper:
          'If you push 3.d4 at once, 3...cxd4 and the c3-pawn cannot take back: it is pinned. The engine says you are still fine (4.Nf3 or 4.Bd2), but the big centre is gone. That is why you develop and castle first: once your king has left e1, the pin is gone and d4 works as usual.',
      },
      {
        san: 'Nf3',
        why: 'Develops and prepares to castle quickly. With the king off e1, the queen\'s pin trick disappears.',
        ideas: ['development', 'castle'],
        marks: ['f3d4'],
      },
      {
        san: 'Nc6',
        why: 'Black develops and keeps an eye on d4.',
        ideas: ['development'],
        marks: ['c6d4:red'],
      },
      {
        san: 'Be2',
        why: 'A modest developing move to castle at once. On e2 the bishop doesn\'t block your d-pawn.',
        ideas: ['development', 'castle'],
        marks: ['e1g1'],
      },
      {
        san: 'e6',
        why: 'Black opens the f8-bishop and prepares ...d5.',
        marks: ['e6d5'],
      },
      {
        san: 'O-O',
        why: 'Your king is safe, and the c3-pawn is no longer pinned to anything.',
        ideas: ['castle'],
        marks: ['a5e1'],
      },
      {
        san: 'Nf6',
        why: 'Black develops and attacks e4.',
        ideas: ['development'],
        marks: ['f6e4:red'],
      },
      {
        san: 'e5',
        why: 'Push with tempo: the knight must move, and e5 takes f6 and d6 from Black\'s pieces.',
        ideas: ['tempo', 'space'],
        marks: ['e5f6', 'e5d6'],
      },
      {
        san: 'Nd5',
        why: 'The knight goes to its best square in the centre.',
        marks: ['d5'],
      },
      {
        san: 'd4',
        why: 'Now d4 works: your king has castled, so the c3-pawn is free to take back on d4.',
        ideas: ['center'],
        marks: ['c3d4', 'd4'],
      },
      {
        san: 'cxd4',
        why: 'Black trades on d4.',
      },
      {
        san: 'cxd4',
        why: 'Take back with the pawn: pawns on d4 and e5, lots of space, and the c3-square is free for your knight.',
        ideas: ['center', 'space'],
        marks: ['d4', 'e5', 'b1c3'],
      },
    ],
  },

  // ---------------------------------------------------------------- 2...b6
  {
    id: 'oth-b6',
    name: '2...b6: the queenside fianchetto',
    kind: 'branch',
    from: { line: 'main', ply: 3 },
    often: 'rare',
    summary:
      'Black plays ...b6 and ...Bb7 to hit e4: you play d4, defend e4 with Bd3 and Nc3, and keep the big centre.',
    plan:
      'Your centre stands, and e4 is well defended by the bishop and the c3-knight. Castle, put the queen on e2, and think about d5 or e5 to gain more space. Black\'s b7-bishop bites on e4: as long as it is defended, the bishop has nothing to do.',
    moves: [
      {
        san: 'b6',
        why: 'Black prepares ...Bb7 to attack your e4-pawn from far away.',
        ideas: ['fianchetto'],
        marks: ['c8b7:red', 'b7e4:red'],
      },
      {
        san: 'd4',
        why: 'Take the centre as usual.',
        ideas: ['center'],
        marks: ['c3d4'],
      },
      {
        san: 'Bb7',
        why: 'The bishop hits e4.',
        marks: ['b7e4:red'],
      },
      {
        san: 'Bd3',
        why: 'Defends e4 with a piece. Your d-pawn is already on d4, so the bishop blocks nothing.',
        ideas: ['development'],
        marks: ['d3e4'],
        whyNot: [
          {
            san: 'd5',
            alsoGood: true,
            text: 'The engine\'s choice: it blocks the b7-bishop\'s diagonal with a pawn. Good, but sharper: 4...Nf6 5.Bd3 c4!? is a gambit you then have to know.',
          },
        ],
      },
      {
        san: 'cxd4',
        why: 'Black trades on d4.',
      },
      {
        san: 'cxd4',
        why: 'The ideal centre, with c3 free for the knight.',
        ideas: ['center'],
        marks: ['d4', 'e4', 'b1c3'],
      },
      {
        san: 'e6',
        why: 'Black opens the f8-bishop.',
      },
      {
        san: 'Nf3',
        why: 'Develops toward castling.',
        ideas: ['development'],
        marks: ['e1g1'],
      },
      {
        san: 'Nf6',
        why: 'Black hits e4 a second time.',
        marks: ['f6e4:red', 'b7e4:red'],
      },
      {
        san: 'Nc3',
        why: 'A second defender of e4, on the square the c-pawn freed for it.',
        ideas: ['development'],
        marks: ['c3e4'],
      },
    ],
  },

  // ---------------------------------------------------------------- 2...a6
  {
    id: 'oth-a6',
    name: '2...a6: 3.d4 and the isolated pawn',
    kind: 'branch',
    from: { line: 'main', ply: 3 },
    often: 'rare',
    summary:
      'Black waits with ...a6: you play d4 and, after ...cxd4 cxd4 d5 exd5 Nxd5, develop quickly with Nf3, Bc4 and O-O around an isolated d-pawn.',
    plan:
      'The isolated d-pawn middlegame, as in the main line: Nc3 (hitting the d5-knight), Qe2 or Qd3, Re1 or Rd1, and Bb3 to keep the bishop aimed at d5 and f7. Your pieces are freer than Black\'s; keep them on the board and look for the d4–d5 break or a knight on e5.',
    moves: [
      {
        san: 'a6',
        why: 'A waiting move: it stops Bb5 and prepares ...b5 some day.',
        marks: ['a6b5'],
      },
      {
        san: 'd4',
        why: 'Take the centre.',
        ideas: ['center'],
        marks: ['c3d4'],
      },
      {
        san: 'cxd4',
        why: 'Black trades on d4.',
      },
      {
        san: 'cxd4',
        why: 'The ideal centre.',
        ideas: ['center'],
        marks: ['d4', 'e4'],
      },
      {
        san: 'd5',
        why: 'Black hits e4 at once.',
        marks: ['d5e4:red'],
      },
      {
        san: 'exd5',
        why: 'Take it. If Black takes back with the queen, Nc3 chases it at once, because c3 is free.',
        ideas: ['early-queen'],
        marks: ['b1c3'],
      },
      {
        san: 'Nf6',
        why: 'Black prefers to take back with the knight, so the queen doesn\'t get chased.',
        marks: ['f6d5'],
      },
      {
        san: 'Nf3',
        why: 'Develops and defends d4.',
        ideas: ['development'],
        marks: ['f3d4'],
      },
      {
        san: 'Nxd5',
        why: 'Black takes back the pawn. Your d4-pawn is isolated.',
        ideas: ['iqp'],
        marks: ['d4'],
      },
      {
        san: 'Bc4',
        why: 'Develops with a threat to the d5-knight, and aims at f7.',
        ideas: ['development', 'iqp'],
        marks: ['c4d5', 'c4f7'],
      },
      {
        san: 'e6',
        why: 'Black supports the knight.',
        marks: ['e6d5'],
      },
      {
        san: 'O-O',
        why: 'King safe. Next Nc3, Qe2 and Re1: the classical isolated-pawn setup.',
        ideas: ['castle'],
      },
    ],
  },
];
