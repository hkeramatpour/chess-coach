// The London System: Black's other first moves (1...Nf6, 1...e6, 1...c5, 1...f5, 1...g6/d6, 1...Nc6).
// See london.ts and types.ts for the format. "You" are White. Every line is checked with Stockfish.
import type { Line } from './types.ts';

export const otherLines: Line[] = [
  // ---------------------------------------------------------------- 1...Nf6 2.Bf4 e6
  {
    id: 'oth-nf6',
    name: '1...Nf6 2.Bf4 e6 3.e3 c5 4.c3 Qb6 5.Qc2: Black waits with ...d5',
    kind: 'branch',
    from: { line: 'main', ply: 1 },
    often: 'very common',
    summary:
      'Black starts with the knight and hits b2 with ...Qb6 before playing ...d5: you guard b2 with Qc2, build the usual setup, and the game runs back into your main line.',
    plan: 'This is close to your main line, with one difference: Black\'s queen is on b6 and yours on c2. Qc2 is a good square here: it guards b2 along the second rank and, together with the d3-bishop, looks at h7. The plan is the same as in the main line: castle, then the e3–e4 break with the knight, bishop and queen behind it. If Black plays ...Nh5, your bishop drops to h2. If Black ever plays ...c4, your bishop steps back to e2 and the e4 break gets even stronger.',
    moves: [
      {
        san: 'Nf6',
        why: 'The most flexible answer: Black develops, stops your e4, and keeps every pawn move open until Black sees your setup.',
        ideas: ['development'],
        marks: ['f6e4:red', 'f6d5'],
      },
      {
        san: 'Bf4',
        why: 'The London bishop comes out, as always, before e3 shuts it in. Against 1...Nf6 you play the same moves as against 1...d5.',
        ideas: ['development', 'bad-bishop'],
        marks: ['c1f4', 'f4c7', 'f4e5'],
        whyNot: [
          {
            san: 'c4',
            alsoGood: true,
            text: 'Your Queen\'s Gambit way, and the engine\'s slight favourite. It is fine (see your Queen\'s Gambit against 1...Nf6), but the London is chosen so that you can play one setup against everything.',
          },
        ],
        deeper:
          'Black now chooses. 2...d5 3.e3 e6 4.Nf3 c5 5.c3 is simply your main line. 2...g6 is the King\'s Indian setup: see "1...Nf6 2.Bf4 g6: the King\'s Indian setup and h3". 2...c5 hits d4 at once: see "1...Nf6 2.Bf4 c5 3.d5: take space, and the b2-gambit". Against 2...b6 (and ...Bb7) you play the same setup, e3, Nf3, h3, Bd3, Nbd2 and castle; Black\'s bishop on b7 looks at e4, so the e3–e4 break needs more preparation (Qe2, a rook on e1).',
      },
      {
        san: 'e6',
        why: 'Black opens the f8-bishop. Black keeps ...d5, ...b6 and ...c5 all possible.',
        ideas: ['development'],
        marks: ['f8b4:red', 'f8d6:red'],
      },
      {
        san: 'e3',
        why: 'Support d4 and open the f1-bishop: the second stone of your pyramid.',
        ideas: ['pawn-chain'],
        marks: ['e3d4', 'f1d3'],
      },
      {
        san: 'c5',
        why: 'Black hits your d4-pawn from the side, the main way to fight the London.',
        ideas: ['counter-center'],
        marks: ['c5d4:red'],
      },
      {
        san: 'c3',
        why: 'The pyramid: c3 supports d4, so after ...cxd4 you take back with a pawn and keep your centre.',
        ideas: ['pawn-chain'],
        marks: ['c3d4', 'e3d4'],
        whyNot: [
          {
            san: 'Nf3',
            alsoGood: true,
            text: 'Just as good: the order of Nf3 and c3 hardly matters here.',
          },
        ],
      },
      {
        san: 'Qb6',
        why: 'The London\'s known weak spot: Black\'s queen attacks b2. Your c1-bishop is on f4, so only your queen can defend b2.',
        ideas: ['early-queen'],
        marks: ['b6b2:red'],
      },
      {
        san: 'Qc2',
        why: 'Defend b2 along the second rank. On c2 the queen also watches e4, so it helps your e3–e4 break later, and it looks along the diagonal toward h7.',
        marks: ['c2b2', 'c2e4', 'c2h7'],
        whyNot: [
          {
            san: 'Qb3',
            alsoGood: true,
            text: 'Also good, the answer you know from "2...c5 3.e3 Nc6 4.c3 Qb6 5.Qb3: the b2-pawn": it offers a queen trade. Qc2 keeps the queens on and supports e4.',
          },
        ],
        deeper:
          'The engine\'s first choice is the surprising 5.Na3!?, which lets Black take on d4 and brings the knight to c4 with tempo on the queen. It is good but needs concrete play; Qc2 is the simple London answer. Never answer ...Qb6 with a "natural" developing move like Bd3 or Nd2 without asking "what guards b2?"',
      },
      {
        san: 'd5',
        why: 'Black puts a pawn on d5 after all. From now on the position looks like your main line.',
        ideas: ['center'],
        marks: ['d5e4:red'],
      },
      {
        san: 'Nd2',
        why: 'The knight goes to d2, as in the main line: it supports e4 and leaves c3 for the pawn.',
        ideas: ['development', 'pawn-break'],
        marks: ['d2e4'],
      },
      {
        san: 'Nc6',
        why: 'Black brings a second attacker to d4.',
        ideas: ['development'],
        marks: ['c6d4:red', 'c5d4:red'],
      },
      {
        san: 'Ngf3',
        why: 'The second knight comes out: it guards d4 and the e5-square and prepares castling.',
        ideas: ['development'],
        marks: ['f3d4', 'f3e5'],
      },
      {
        san: 'Be7',
        why: 'Black develops the bishop quietly. (The usual ...Bd6 would lose a piece here: see "7...Bd6?? 8.Bxd6: the queen is not on d8".)',
        ideas: ['development'],
      },
      {
        san: 'h3',
        why: 'The London escape square: if Black plays ...Nh5 to hunt your bishop, it drops back to h2 and stays on its diagonal.',
        ideas: ['prophylaxis'],
        marks: ['f4h2', 'f6h5:red'],
        whyNot: [
          {
            san: 'Bd3',
            alsoGood: true,
            text: 'Also fine, and it comes next anyway. h3 first makes ...Nh5 harmless.',
          },
        ],
      },
      {
        san: 'O-O',
        why: 'Black castles. The h7-pawn is the point your pieces will aim at.',
        ideas: ['castle'],
        marks: ['h7:red'],
      },
      {
        san: 'Bd3',
        why: 'The bishop goes to its best square: with the queen on c2 behind it, it points at h7, and it supports the e4 break.',
        ideas: ['development', 'pawn-break'],
        marks: ['d3h7', 'c2h7', 'd3e4'],
      },
    ],
  },
  {
    id: 'oth-nf6-bd6',
    name: '7...Bd6?? 8.Bxd6: the queen is not on d8',
    kind: 'trap',
    from: { line: 'oth-nf6', ply: 13 },
    summary:
      'Black offers the usual bishop trade with ...Bd6, but the queen has gone to b6: after Bxd6 nothing can take back, and you are a piece up.',
    plan: 'You are a whole piece up. Keep your pieces protected (Black will try ...cxd4 and knight jumps to win something back), castle and trade pieces. The lesson works both ways: a move that is good in one position (...Bd6 in your main line, where the queen on d8 takes back) can lose a piece when one piece has moved. Always ask "who takes back?"',
    moves: [
      {
        san: 'Bd6',
        why: 'The usual way to fight the London bishop. But in the main line the queen on d8 takes back on d6; here the queen is on b6.',
        mistake: true,
        marks: ['d6f4:red'],
      },
      {
        san: 'Bxd6',
        why: 'Take the bishop. Nothing can take back on d6: the queen is on b6 and the e7-square is empty. You win a piece.',
        marks: ['f4d6'],
      },
    ],
  },

  // ---------------------------------------------------------------- 1...Nf6 2.Bf4 g6 (King's Indian setup)
  {
    id: 'oth-kid',
    name: '1...Nf6 2.Bf4 g6: the King\'s Indian setup and h3',
    kind: 'branch',
    from: { line: 'oth-nf6', ply: 3 },
    often: 'common',
    summary:
      'Black fianchettoes and prepares ...e5: you build the pyramid, play h3 so the bishop can drop to h2, add c3, and answer ...e5 with Bh2, keeping your bishop.',
    plan: 'The centre is tense: your d4-pawn against Black\'s e5-pawn. Don\'t hurry to release it: bring the last pieces out (Nbd2, Qc2) and let Black decide. If Black takes on d4, take back with a pawn and your h2-bishop bites on d6 and c7. If Black pushes ...e4, the f3-knight goes to d2 and you gain space on the queenside with c4 (and a4–a5 against ...b6). Black\'s g7-bishop presses on d4 along the long diagonal, so keep d4 well protected.',
    moves: [
      {
        san: 'g6',
        why: 'Black prepares ...Bg7, the King\'s Indian setup: the bishop will look along the long diagonal at your d4-pawn and b2.',
        ideas: ['fianchetto'],
        marks: ['g7d4:red', 'g7b2:red'],
      },
      {
        san: 'e3',
        why: 'The pyramid starts as always: e3 supports d4 and opens your f1-bishop.',
        ideas: ['pawn-chain'],
        marks: ['e3d4'],
        whyNot: [
          {
            san: 'c4',
            alsoGood: true,
            text: 'The engine\'s favourite, and a real King\'s Indian. Fine, but it is a different opening with a lot of theory; the London setup is enough.',
          },
        ],
      },
      {
        san: 'Bg7',
        why: 'The fianchetto: the bishop aims at d4 and, further along, at b2.',
        ideas: ['fianchetto'],
        marks: ['g7d4:red'],
      },
      {
        san: 'Nf3',
        why: 'Develop the knight: it guards d4, a point the g7-bishop aims at, and the e5-square, where Black wants to push a pawn.',
        ideas: ['development'],
        marks: ['f3d4', 'f3e5'],
      },
      {
        san: 'O-O',
        why: 'Black castles quickly, as King\'s Indian players do.',
        ideas: ['castle'],
      },
      {
        san: 'Be2',
        why: 'A quiet, solid square for the bishop. On d3 it would aim at a wall (the g6-pawn), so e2 is just as useful and safe from ...e5–e4 forks.',
        ideas: ['development', 'castle'],
      },
      {
        san: 'd6',
        why: 'Black prepares ...e5, the King\'s Indian break against your centre and your f4-bishop.',
        ideas: ['pawn-break'],
        marks: ['e7e5:red', 'd6e5:red'],
      },
      {
        san: 'h3',
        why: 'The key London move against this setup: it gives your bishop the h2-square. If Black plays ...Nh5 or ...e5 to hit the bishop, it drops to h2 and stays on the same diagonal.',
        ideas: ['prophylaxis'],
        marks: ['f4h2', 'h2b8'],
        whyNot: [
          {
            san: 'O-O',
            alsoGood: true,
            text: 'Playable, but now 6...Nh5 hits your bishop and it has no good home: after ...Nxf4 exf4 Black gets the bishop pair. The engine says the position stays about equal, but h3 keeps your best piece.',
          },
        ],
      },
      {
        san: 'Nbd7',
        why: 'Black brings a second piece to e5, preparing ...e5 so that after dxe5 Black can take back with the knight.',
        ideas: ['development'],
        marks: ['d7e5:red'],
      },
      {
        san: 'O-O',
        why: 'Castle first, then react. Your king is safe, and h3 has already prepared a home for the bishop.',
        ideas: ['castle'],
        deeper:
          'A tempting mistake here is 7.e4?, the London break. But nothing supports e4 yet, and the f6-knight takes it: see "7.e4? The break without support". In the main line you play e4 only after Nbd2, Bd3 and Qe2 are behind it.',
      },
      {
        san: 'Qe8',
        why: 'Black prepares ...e5 carefully: the queen will support the e5-pawn, so that dxe5 dxe5 doesn\'t lose it.',
        marks: ['e8e5:red'],
      },
      {
        san: 'c3',
        why: 'Make d4 rock-solid before ...e5 comes: after ...exd4 you can take back with a pawn.',
        ideas: ['pawn-chain'],
        marks: ['c3d4'],
      },
      {
        san: 'e5',
        why: 'The King\'s Indian break, now well prepared: the pawn attacks your bishop and your d4-pawn.',
        ideas: ['pawn-break', 'counter-center'],
        marks: ['e5f4:red', 'e5d4:red'],
      },
      {
        san: 'Bh2',
        why: 'The bishop steps back to the square h3 prepared. It stays on the same diagonal, pressing on e5.',
        ideas: ['prophylaxis'],
        marks: ['h2e5', 'f4h2'],
        deeper:
          'Compare with "5...e5? 6.dxe5: the queen trade that wins e5": there Black pushed ...e5 with nothing behind it and lost a pawn. Here Black prepared it with ...Nbd7 and ...Qe8, so you keep the tension and let Black decide. If Black plays ...exd4, take back with a pawn (exd4 or cxd4) and your h2-bishop sees d6 and c7. If Black plays ...e4, the knight goes to d2 and your plan becomes c4 on the queenside.',
      },
    ],
  },
  {
    id: 'oth-kid-e5',
    name: '5...e5? 6.dxe5: the queen trade that wins e5',
    kind: 'trap',
    from: { line: 'oth-kid', ply: 7 },
    summary:
      'Black pushes ...e5 before castling and before ...Nbd7: dxe5 dxe5 Qxd8+ Kxd8 Bxe5, and you win a pawn while Black\'s king loses the right to castle.',
    plan: 'You are a clean pawn up, and Black\'s king is stuck in the centre. Without queens, that king is not in danger, so just develop (Nbd2, Bd3 or Bc4, castle on either side) and use the extra pawn. The lesson: ...e5 is Black\'s main idea, but it only works when Black can take back on e5 with a piece.',
    moves: [
      {
        san: 'd6',
        why: 'Black prepares ...e5 before castling.',
        ideas: ['pawn-break'],
        marks: ['e7e5:red'],
      },
      {
        san: 'h3',
        why: 'As always against this setup: give your bishop the h2-square.',
        ideas: ['prophylaxis'],
        marks: ['f4h2'],
      },
      {
        san: 'e5',
        why: 'Black pushes at once. But after the pawns are traded on e5, the only piece that can take back is the queen on d8, and yours is facing it on the d-file.',
        mistake: true,
        ideas: ['pawn-break'],
        marks: ['e5f4:red', 'd1d8'],
      },
      {
        san: 'dxe5',
        why: 'Take the pawn. Now the d-file opens between the two queens.',
        ideas: ['trades'],
        marks: ['d4e5', 'd1d8'],
      },
      {
        san: 'dxe5',
        why: 'Black takes back, but this pawn on e5 is defended only by the queen on d8.',
        marks: ['e5:red'],
      },
      {
        san: 'Qxd8+',
        why: 'Trade queens with check: Black must take back with the king, and the e5-pawn loses its only defender.',
        ideas: ['trades'],
        marks: ['d1d8'],
      },
      {
        san: 'Kxd8',
        why: 'The king takes. Black can no longer castle.',
      },
      {
        san: 'Bxe5',
        why: 'Your bishop takes the pawn. You are a pawn up and Black\'s king is stuck in the middle.',
        marks: ['f4e5'],
      },
      {
        san: 'Nc6',
        why: 'Black develops and attacks your bishop.',
        marks: ['c6e5:red'],
      },
      {
        san: 'Bc3',
        why: 'The bishop steps back but stays on the long diagonal, where it blocks Black\'s g7-bishop.',
        marks: ['c3g7'],
      },
    ],
  },
  {
    id: 'oth-kid-e4',
    name: '7.e4? The break without support',
    kind: 'trap',
    from: { line: 'oth-kid', ply: 12 },
    summary:
      'You play the London e4 break too early: nothing defends the pawn, and the f6-knight simply takes it.',
    plan: 'You are a pawn down for nothing. Castle, develop (Nbd2, c3) and look for active play, but the lesson is simple: before you push e3–e4, count who attacks e4 and who defends it. In the main line, e4 comes after Nbd2, Bd3 and Qe2 (three defenders).',
    moves: [
      {
        san: 'e4',
        why: 'The London break, played by reflex. But e4 is attacked by the f6-knight and defended by nothing: the f3-knight doesn\'t cover e4, and the queen and bishop are not behind it.',
        mistake: true,
        ideas: ['pawn-break'],
        marks: ['f6e4:red'],
      },
      {
        san: 'Nxe4',
        why: 'Black takes the pawn for free.',
        marks: ['f6e4'],
      },
      {
        san: 'O-O',
        why: 'Castle and get on with the game a pawn down. Your knight can come to d2 to hit the e4-knight.',
        ideas: ['castle'],
      },
    ],
  },

  // ---------------------------------------------------------------- 1...Nf6 2.Bf4 c5
  {
    id: 'oth-nf6-c5',
    name: '1...Nf6 2.Bf4 c5 3.d5: take space, and the b2-gambit',
    kind: 'branch',
    from: { line: 'oth-nf6', ply: 3 },
    often: 'common',
    summary:
      'Black hits d4 at once: you push past with d5, and if Black grabs b2 with ...Qb6 and ...Qxb2 you develop with tempo (Nc3, Bd2) and build a big centre with e4 and f4.',
    plan: 'You have given the b2-pawn for time and a big centre: pawns on d5, e4 and f4, and Black\'s queen has spent three moves. Develop fast (Nf3, Bd3 or Bc4, O-O) and use the half-open b-file with Rb1 against b7. The breaks are e4–e5, to open lines toward Black\'s king, and f4–f5. Black\'s plan is to finish development and use the extra pawn; don\'t let the game slow down.',
    moves: [
      {
        san: 'c5',
        why: 'Black attacks d4 before you have played e3 or c3, and opens the d8–b6 diagonal for the queen.',
        ideas: ['counter-center'],
        marks: ['c5d4:red', 'd8b6:red'],
      },
      {
        san: 'd5',
        why: 'Push past the c5-pawn: your d5-pawn takes space and cramps Black\'s pieces. Without a black pawn on d5, this is the strongest answer.',
        ideas: ['space'],
        marks: ['d4d5', 'd5c6', 'd5e6'],
        whyNot: [
          {
            san: 'e3',
            alsoGood: true,
            text: 'The quieter London way, also fine. But after 3...Qb6 the b2-pawn is attacked again and passive defences like Qc1 are poor (the engine shows Black better after 4.Qc1). 3.d5 takes space instead.',
          },
        ],
        deeper:
          'Same idea as "1...c5 2.d5: the Benoni push": when Black plays ...c5 without ...d5, your d-pawn can step forward with gain of space. Black\'s other tries here are ...d6, ...e6 or ...g6; then Nc3 and e4 give you a big centre.',
      },
      {
        san: 'Qb6',
        why: 'Black uses the open diagonal: the queen attacks b2, as against every London.',
        ideas: ['early-queen'],
        marks: ['b6b2:red'],
      },
      {
        san: 'Nc3',
        why: 'Develop and leave b2: if Black takes it, your pieces come out with gain of time against the queen.',
        ideas: ['development', 'gambit'],
        marks: ['b6b2:red', 'c3e4'],
        whyNot: [
          {
            san: 'Bc1',
            alsoGood: true,
            text: 'Safe: the bishop goes home to guard b2, and the engine says it is fine. But it undevelops your best piece; Nc3 is more active.',
          },
        ],
      },
      {
        san: 'Qxb2',
        why: 'Black takes the pawn. This is not a mistake, it is a real gambit for you: the queen is far from home and must keep moving.',
        ideas: ['early-queen', 'gambit'],
        marks: ['b6b2'],
      },
      {
        san: 'Bd2',
        why: 'The bishop protects the c3-knight, which the queen was attacking, and now Rb1 is a threat to chase the queen.',
        ideas: ['tempo'],
        marks: ['d2c3', 'a1b1'],
      },
      {
        san: 'Qb6',
        why: 'The queen goes back before Rb1 hits it.',
      },
      {
        san: 'e4',
        why: 'Now the centre: e4 supports d5 and opens your f1-bishop. Your pawns on d5 and e4 take a lot of space.',
        ideas: ['center', 'space'],
        marks: ['e4d5', 'f1c4'],
      },
      {
        san: 'd6',
        why: 'Black stops e4–e5 for now.',
        marks: ['d6e5:red'],
      },
      {
        san: 'f4',
        why: 'A third pawn joins in: f4 supports the e5 push, which would chase the f6-knight. Your pawns are the compensation for b2.',
        ideas: ['space', 'initiative'],
        marks: ['f4e5', 'e4e5'],
      },
    ],
  },

  // ---------------------------------------------------------------- 1...c5
  {
    id: 'oth-c5',
    name: '1...c5 2.d5: the Benoni push',
    kind: 'branch',
    from: { line: 'main', ply: 1 },
    often: 'common',
    summary:
      'Black hits d4 at move one: you push d5 to grab space, then Nc3, e4, Nf3 and castle, a big centre without any b2-worries.',
    plan: 'Your d5-pawn is a wedge in Black\'s position. Keep it there: e4 supports it, and your pieces (Nc3, Nf3, Be2) defend it. Castle, then plan e4–e5 to open lines, or a4 and Nd2–c4 to put pressure on d6. Black\'s plans are ...e6 to attack d5, ...b5 on the queenside, or ...e5 to close the centre; against ...e5, play on the kingside with f4.',
    moves: [
      {
        san: 'c5',
        why: 'Black attacks your d4-pawn at once, the Benoni idea.',
        ideas: ['counter-center'],
        marks: ['c5d4:red'],
      },
      {
        san: 'd5',
        why: 'Push past: d5 takes space and the c6- and e6-squares from Black. Nothing attacks it yet.',
        ideas: ['space'],
        marks: ['d4d5', 'd5c6', 'd5e6'],
        whyNot: [
          {
            san: 'c3',
            text: 'Keeps the London pyramid, but after 2...cxd4 3.cxd4 the position is symmetrical and dull, and the engine prefers d5 clearly.',
          },
        ],
        deeper:
          'If Black closes the centre with 2...e5, play 3.e4 d6 4.Nc3 and Nf3: you have more space and the engine gives you about +1. Black\'s pieces have little room behind the pawns, and your later plan is f4 or a4 with Nc4.',
      },
      {
        san: 'Nf6',
        why: 'Black develops and attacks your d5-pawn.',
        ideas: ['development'],
        marks: ['f6d5:red'],
      },
      {
        san: 'Nc3',
        why: 'Defend d5 and develop, and the knight also stops ...b5 by covering that square.',
        ideas: ['development'],
        marks: ['c3d5', 'c3b5'],
      },
      {
        san: 'd6',
        why: 'Black opens the c8-bishop and prepares ...g6 and ...Bg7.',
        ideas: ['development'],
      },
      {
        san: 'e4',
        why: 'Now e4 supports d5 and opens the f1-bishop. Your two centre pawns take a lot of space.',
        ideas: ['center', 'space'],
        marks: ['e4d5'],
      },
      {
        san: 'g6',
        why: 'Black fianchettoes, so that the g7-bishop presses on the long diagonal.',
        ideas: ['fianchetto'],
      },
      {
        san: 'Nf3',
        why: 'Develop and prepare castling. The knight also covers e5.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Bg7',
        why: 'The bishop looks along the long diagonal toward your c3-knight.',
        ideas: ['fianchetto'],
      },
      {
        san: 'Be2',
        why: 'A safe square for the bishop: it prepares castling and doesn\'t block anything.',
        ideas: ['development', 'castle'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'You castle too. You have more space and a clear plan: e4–e5 when it is ready, or a4 and Nd2–c4.',
        ideas: ['castle'],
      },
    ],
  },

  // ---------------------------------------------------------------- 1...e6
  {
    id: 'oth-e6',
    name: '1...e6 2.Bf4 c5 3.e3: back into the main line',
    kind: 'branch',
    from: { line: 'main', ply: 1 },
    often: 'common',
    summary:
      'Black starts with ...e6: you play your usual setup and, after ...c5, ...Nc6, ...d5 and ...Nf6, you reach the main line by another move order.',
    plan: 'This is exactly the main line after 7.Bg3: castle, Bd3, Qe2 and the e3–e4 break. The lesson of the line: Black can choose the order of the moves, but the London setup doesn\'t change. Watch only for ...Qb6 against b2, and for ...Qxb2 tricks when you have played Nc3 (see "3...Qb6 4.Nc3 Qxb2? 5.Nb5: the c7-fork").',
    moves: [
      {
        san: 'e6',
        why: 'A flexible move: Black opens the f8-bishop and keeps ...d5, ...Nf6, ...c5 and even ...f5 possible.',
        ideas: ['development'],
      },
      {
        san: 'Bf4',
        why: 'The usual London bishop. Black hasn\'t played ...d5 yet, so this move works against everything Black might do.',
        ideas: ['development', 'bad-bishop'],
        marks: ['c1f4'],
        whyNot: [
          {
            san: 'e4',
            alsoGood: true,
            text: 'The engine\'s favourite, and a French Defence after 2...d5. You know the French ideas from your Italian notes, but it is a new opening; the London is the simple choice.',
          },
        ],
        deeper:
          'If Black now plays 2...d5, you are in "2...e6 3.e3 Bd6 4.Bg3 Bxg3 5.hxg3: the open h-file" after 3.e3. After 2...Nf6 3.e3 you are in "1...Nf6 2.Bf4 e6 3.e3 c5 4.c3 Qb6 5.Qc2: Black waits with ...d5". After 2...f5 it is a Dutch: see "1...f5 2.Bf4: the Dutch and the e5-square".',
      },
      {
        san: 'c5',
        why: 'Black hits d4 from the side.',
        ideas: ['counter-center'],
        marks: ['c5d4:red'],
      },
      {
        san: 'e3',
        why: 'Support d4 with a pawn, as always.',
        ideas: ['pawn-chain'],
        marks: ['e3d4'],
        deeper:
          'If Black answers 3...Qb6 at once, 4.Nc3! sets a trap: see "3...Qb6 4.Nc3 Qxb2? 5.Nb5: the c7-fork".',
      },
      {
        san: 'Nc6',
        why: 'Black adds a second attacker on d4.',
        ideas: ['development'],
        marks: ['c6d4:red'],
      },
      {
        san: 'Nf3',
        why: 'Develop and guard d4 once more.',
        ideas: ['development'],
        marks: ['f3d4', 'f3e5'],
      },
      {
        san: 'd5',
        why: 'Black finally takes the centre with ...d5.',
        ideas: ['center'],
      },
      {
        san: 'c3',
        why: 'The pyramid is complete: d4 is defended by three pawns and pieces.',
        ideas: ['pawn-chain'],
        marks: ['c3d4'],
      },
      {
        san: 'Nf6',
        why: 'Black develops the last minor piece on the kingside.',
        ideas: ['development'],
      },
      {
        san: 'Nbd2',
        why: 'The knight goes to d2 to support e4, as in the main line.',
        ideas: ['development', 'pawn-break'],
        marks: ['d2e4'],
      },
      {
        san: 'Bd6',
        why: 'Black offers the bishop trade.',
        marks: ['d6f4:red'],
      },
      {
        san: 'Bg3',
        why: 'Keep your bishop. This position is the main line after 7.Bg3: you are home.',
        ideas: ['half-open-file'],
        marks: ['f4g3', 'h2g3'],
      },
    ],
  },
  {
    id: 'oth-e6-qb6',
    name: '3...Qb6 4.Nc3 Qxb2? 5.Nb5: the c7-fork',
    kind: 'trap',
    from: { line: 'oth-e6', ply: 5 },
    summary:
      'Black grabs b2 with the queen: Nb5 threatens Nc7+ (the f4-bishop also hits c7) and Rb1 traps the queen\'s path home, so Black loses the a8-rook.',
    plan: 'You win the exchange (a rook for a knight) and Black\'s queen is still in danger. Get the knight out of a8 if you can (Black\'s king and pieces will try to trap it), castle and develop: a rook up, simple play wins.',
    moves: [
      {
        san: 'Qb6',
        why: 'The queen comes out early to hit b2.',
        ideas: ['early-queen'],
        marks: ['b6b2:red'],
      },
      {
        san: 'Nc3',
        why: 'Develop and leave b2 hanging on purpose: if the queen takes it, your knight jumps to b5 and the c7-square is attacked twice.',
        ideas: ['development', 'early-queen'],
        marks: ['c3b5', 'f4c7'],
      },
      {
        san: 'Qxb2',
        why: 'Greed: the queen takes the pawn, but c7 and Black\'s queenside are left without defenders.',
        mistake: true,
        ideas: ['early-queen'],
        marks: ['b6b2'],
      },
      {
        san: 'Nb5',
        why: 'The knight threatens Nc7+, forking the king and the a8-rook, and your f4-bishop supports it. Rb1 is also coming to chase the queen.',
        ideas: ['tempo'],
        marks: ['b5c7', 'f4c7', 'c7a8', 'c7e8'],
        deeper:
          'You know a close cousin of this trap: "3...Qb6?! 4.Nc3! Qxb2? 5.Nxd5" in the 1...d5 lines. The pattern is the same: Black\'s queen leaves the queenside, and your knight plus the f4-bishop land on c7.',
      },
      {
        san: 'Nc6',
        why: 'Black develops but doesn\'t stop the fork.',
      },
      {
        san: 'Rb1',
        why: 'Chase the queen first: it must leave b2, and it has only a2 left.',
        ideas: ['tempo'],
        marks: ['b1b2'],
      },
      {
        san: 'Qxa2',
        why: 'The queen takes another pawn, but it is far from the action.',
      },
      {
        san: 'Nc7+',
        why: 'The fork: check, and the a8-rook is attacked.',
        ideas: ['tempo'],
        marks: ['c7e8', 'c7a8'],
      },
      {
        san: 'Kd8',
        why: 'The king steps aside, next to your knight, but the f4-bishop protects it.',
        marks: ['f4c7'],
      },
      {
        san: 'Nxa8',
        why: 'Take the rook. You are an exchange up (a rook for two pawns, and your knight may still get out).',
        marks: ['c7a8'],
      },
    ],
  },

  // ---------------------------------------------------------------- 1...g6 / 1...d6
  {
    id: 'oth-g6',
    name: '1...g6 2.Nf3: the Modern setup',
    kind: 'branch',
    from: { line: 'main', ply: 1 },
    often: 'common',
    summary:
      'Black fianchettoes without ...Nf6: you play Nf3 first to slow ...e5, then Bf4, e3, h3 and Bh2, and meet ...e5 by keeping the bishop on its diagonal.',
    plan: 'The e-file is open and your d4-pawn stands against d6. Castle, then c3 to make d4 solid, Re1 to fight for the e-file, and Nbd2. Your h2-bishop presses on d6; Black\'s g7-bishop presses on d4. A later Nbd2–c4 hits d6 again. If Black leaves the e-file, you can take it with Re1 and Qe2.',
    moves: [
      {
        san: 'g6',
        why: 'Black prepares ...Bg7 and keeps the f6-knight at home for now: the Modern Defence.',
        ideas: ['fianchetto'],
        marks: ['g7d4:red'],
      },
      {
        san: 'Nf3',
        why: 'Develop first and cover e5: Black would like to play ...d6 and ...e5 and hit your bishop if it were already on f4.',
        ideas: ['development', 'prophylaxis'],
        marks: ['f3e5'],
        whyNot: [
          {
            san: 'e4',
            alsoGood: true,
            text: 'The engine\'s favourite: 1...g6 lets you take the whole centre. Good, but the Modern then needs its own theory; Nf3 keeps you in the London.',
          },
        ],
        deeper:
          'Against 1...d6 the same 2.Nf3 is the move: see "1...d6 2.Nf3: stop ...e5, then the London". If Black plays ...Nf6 at any point, you reach "1...Nf6 2.Bf4 g6: the King\'s Indian setup and h3".',
      },
      {
        san: 'Bg7',
        why: 'The fianchetto: the bishop aims at d4.',
        ideas: ['fianchetto'],
      },
      {
        san: 'Bf4',
        why: 'The London bishop comes out before e3.',
        ideas: ['development', 'bad-bishop'],
        marks: ['c1f4'],
      },
      {
        san: 'd6',
        why: 'Black prepares ...e5 against your bishop and centre.',
        marks: ['e7e5:red'],
      },
      {
        san: 'e3',
        why: 'The pyramid: e3 supports d4 against the g7-bishop.',
        ideas: ['pawn-chain'],
        marks: ['e3d4'],
      },
      {
        san: 'Nd7',
        why: 'Black supports ...e5 with the knight, so that ...e5 doesn\'t lose a pawn.',
        marks: ['d7e5:red'],
      },
      {
        san: 'h3',
        why: 'Prepare the bishop\'s escape square: after ...e5, Bh2 keeps it on the same diagonal.',
        ideas: ['prophylaxis'],
        marks: ['f4h2'],
      },
      {
        san: 'e5',
        why: 'Black\'s break: the pawn attacks your bishop.',
        ideas: ['pawn-break'],
        marks: ['e5f4:red', 'e5d4:red'],
      },
      {
        san: 'Bh2',
        why: 'The bishop steps back to h2 and keeps pressing on e5.',
        marks: ['h2e5'],
      },
      {
        san: 'exd4',
        why: 'Black opens the e-file.',
      },
      {
        san: 'exd4',
        why: 'Take back with the pawn: d4 stays in the centre and your f1-bishop sees the whole diagonal.',
        ideas: ['center'],
        marks: ['e3d4', 'f1d3'],
      },
      {
        san: 'Ngf6',
        why: 'Black develops the second knight.',
        ideas: ['development'],
      },
      {
        san: 'Bd3',
        why: 'An active square now that the e-pawn is gone: the bishop looks toward Black\'s kingside and prepares castling.',
        ideas: ['development'],
        marks: ['d3g6'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'You castle too. Next: c3, Re1 and Nbd2.',
        ideas: ['castle'],
      },
    ],
  },
  {
    id: 'oth-d6',
    name: '1...d6 2.Nf3: stop ...e5, then the London',
    kind: 'branch',
    from: { line: 'main', ply: 1 },
    often: 'sometimes',
    summary:
      'Black starts with ...d6, aiming for ...e5: Nf3 stops it, and after ...Nf6 and ...g6 you are back in the King\'s Indian setup with h3.',
    plan: 'This is the position of "1...Nf6 2.Bf4 g6: the King\'s Indian setup and h3" after 6.h3: castle, keep the bishop with Bh2 when ...e5 or ...Nh5 comes, and build c3 and Nbd2. The point of this line is the move order: against 1...d6, Nf3 comes before Bf4.',
    moves: [
      {
        san: 'd6',
        why: 'Black prepares ...e5, to fight for the centre with a pawn.',
        marks: ['e7e5:red'],
      },
      {
        san: 'Nf3',
        why: 'The knight covers e5, so ...e5 is not easy. Your bishop can still come to f4 next.',
        ideas: ['development', 'prophylaxis'],
        marks: ['f3e5'],
        whyNot: [
          {
            san: 'Bf4',
            alsoGood: true,
            text: 'Also fine, by the engine almost as good. But then Black can hit the bishop with ...e5 early; Nf3 first is simpler.',
          },
        ],
      },
      {
        san: 'Nf6',
        why: 'Black develops.',
        ideas: ['development'],
      },
      {
        san: 'Bf4',
        why: 'Now the London bishop comes out.',
        ideas: ['development'],
        marks: ['c1f4'],
      },
      {
        san: 'g6',
        why: 'Black chooses the King\'s Indian fianchetto.',
        ideas: ['fianchetto'],
      },
      {
        san: 'e3',
        why: 'The pyramid.',
        ideas: ['pawn-chain'],
        marks: ['e3d4'],
      },
      {
        san: 'Bg7',
        why: 'The bishop takes the long diagonal.',
        ideas: ['fianchetto'],
      },
      {
        san: 'h3',
        why: 'The escape square for the bishop, against ...Nh5 and ...e5.',
        ideas: ['prophylaxis'],
        marks: ['f4h2'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'Be2',
        why: 'Develop and prepare castling. You have reached the King\'s Indian line.',
        ideas: ['development', 'castle'],
      },
    ],
  },

  // ---------------------------------------------------------------- 1...f5 (Dutch)
  {
    id: 'oth-dutch',
    name: '1...f5 2.Bf4: the Dutch and the e5-square',
    kind: 'branch',
    from: { line: 'main', ply: 1 },
    often: 'sometimes',
    summary:
      'Black plays the Dutch with ...f5: you play the London setup with Bd3 and Nbd2, and your knight can use the e5-square, which no black pawn can guard.',
    plan: 'Black\'s ...f5 leaves holes: e5 can no longer be guarded by the f-pawn, and the e8–h5 diagonal to Black\'s king is a little weaker. Your plans: Ne5, maybe supported by f2–f3/f4 or Nd2–f3; c4 to gain space on the queenside; and the e3–e4 break (prepared with Qe2 or Re1) to open lines against the f5-pawn. Black wants ...Ne4, ...d6 and ...e5, or ...Qe8–h5 toward your king.',
    moves: [
      {
        san: 'f5',
        why: 'The Dutch Defence: Black controls e4 with a pawn and wants to attack on the kingside.',
        marks: ['f5e4:red'],
      },
      {
        san: 'Bf4',
        why: 'The London bishop: it watches e5, the square the f5-pawn has left behind.',
        ideas: ['development'],
        marks: ['c1f4', 'f4e5'],
      },
      {
        san: 'Nf6',
        why: 'Black develops and adds control of e4.',
        ideas: ['development'],
        marks: ['f6e4:red'],
      },
      {
        san: 'e3',
        why: 'The pyramid, as always.',
        ideas: ['pawn-chain'],
        marks: ['e3d4'],
      },
      {
        san: 'e6',
        why: 'Black opens the f8-bishop and supports f5.',
        ideas: ['development'],
      },
      {
        san: 'Nf3',
        why: 'Develop and look at e5, the hole in Black\'s camp.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'b6',
        why: 'Black prepares ...Bb7, a second piece aimed at e4.',
        ideas: ['fianchetto'],
      },
      {
        san: 'Bd3',
        why: 'The bishop hits f5 and supports a later e4 break.',
        ideas: ['development', 'pawn-break'],
        marks: ['d3f5', 'e3e4'],
      },
      {
        san: 'Bb7',
        why: 'Black\'s bishop takes the long diagonal toward e4 and g2.',
        ideas: ['fianchetto'],
        marks: ['b7e4:red'],
      },
      {
        san: 'Nbd2',
        why: 'The knight also watches e4 and can go to f3 or c4 later.',
        ideas: ['development'],
        marks: ['d2e4'],
      },
      {
        san: 'Be7',
        why: 'Black prepares castling.',
        ideas: ['development'],
      },
      {
        san: 'h3',
        why: 'A safe home for the bishop (h2) against ...Nh5, and it stops ...Ng4 too.',
        ideas: ['prophylaxis'],
        marks: ['f4h2'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'You castle. Next comes c4, Qe2 or Ne5, as in the plan.',
        ideas: ['castle'],
      },
    ],
  },
  {
    id: 'oth-dutch-g5',
    name: '2...g5? 3.Bxg5: the open e8–h5 diagonal',
    kind: 'trap',
    from: { line: 'oth-dutch', ply: 3 },
    summary:
      'Black chases the bishop with ...g5, but the pawn just hangs: after Bxg5, Black\'s king has no pawn cover, and Qh5+ costs Black the right to castle.',
    plan: 'You are a pawn up and Black\'s king is stuck on f8 with holes all around it. Develop quickly (Nc3, Bd3, Nf3 or Nge2) and attack: the h-file and the e8–h5 diagonal are open toward Black\'s king. The lesson about the Dutch: after ...f5, Black\'s kingside is already weaker, and every extra pawn move there (like ...g5 or ...g6) makes it worse.',
    moves: [
      {
        san: 'g5',
        why: 'Black wants to chase your bishop. But g5 is defended by nothing.',
        mistake: true,
        marks: ['g5f4:red', 'f4g5'],
      },
      {
        san: 'Bxg5',
        why: 'Take the pawn. Now the f- and g-pawns are gone from in front of Black\'s king.',
        marks: ['f4g5'],
      },
      {
        san: 'Bg7',
        why: 'Black develops and looks at your queenside.',
      },
      {
        san: 'e3',
        why: 'Open the way for your queen and bishop.',
        ideas: ['development'],
        marks: ['d1h5', 'f1d3'],
      },
      {
        san: 'Nf6',
        why: 'Black develops the knight, the only piece that guards h5.',
        marks: ['f6h5'],
      },
      {
        san: 'Bxf6',
        why: 'Remove the defender: the knight was guarding h5.',
        ideas: ['trades'],
        marks: ['g5f6'],
      },
      {
        san: 'Bxf6',
        why: 'Black takes back.',
      },
      {
        san: 'Qh5+',
        why: 'Check along the open diagonal: Black\'s king can\'t block with a pawn and must move.',
        ideas: ['tempo'],
        marks: ['h5e8'],
      },
      {
        san: 'Kf8',
        why: 'The king steps aside. It can no longer castle.',
      },
    ],
  },

  // ---------------------------------------------------------------- 1...Nc6
  {
    id: 'oth-nc6',
    name: '1...Nc6 2.Bf4 d6 3.Nf3 Bg4 4.d5: kick the knight',
    kind: 'branch',
    from: { line: 'main', ply: 1 },
    often: 'sometimes',
    summary:
      'Black develops the knight in front of the c-pawn and pins your f3-knight: you push d5 to kick the c6-knight, then build a big centre with c4 and e4.',
    plan: 'Your pawns on c4, d5 and e4 take lots of space, a King\'s Indian-type centre where you have the extra room. Finish development (Be2 or Bd3, O-O), and gain more space on the queenside with b4 and c5, opening lines there. Black\'s play is on the kingside with ...f5. Ask the g4-bishop with h3: it must decide whether to take on f3 or step back.',
    moves: [
      {
        san: 'Nc6',
        why: 'Black develops and waits: ...d5, ...d6 or ...e5 are all possible.',
        ideas: ['development'],
        marks: ['c6d4:red', 'c6e5:red'],
      },
      {
        san: 'Bf4',
        why: 'The London bishop, which also watches e5, the square Black wants for a pawn.',
        ideas: ['development'],
        marks: ['c1f4', 'f4e5'],
        whyNot: [
          {
            san: 'd5',
            alsoGood: true,
            text: 'The engine\'s favourite: kick the knight at once. Also good, but Bf4 keeps your setup, and d5 can come later.',
          },
        ],
        deeper:
          'If Black plays 2...d5, then 3.e3 brings you to "2...Nc6 3.e3 Nf6 4.Nf3 Bg4: the pin on f3" from your 1...d5 lines.',
      },
      {
        san: 'd6',
        why: 'Black prepares ...e5.',
        marks: ['e7e5:red'],
      },
      {
        san: 'Nf3',
        why: 'Cover e5 so that ...e5 is not easy.',
        ideas: ['development', 'prophylaxis'],
        marks: ['f3e5'],
      },
      {
        san: 'Bg4',
        why: 'Black pins your f3-knight to the queen: the knight can\'t move without losing the queen, so it no longer really guards e5.',
        ideas: ['pin'],
        marks: ['g4d1:red', 'e7e5:red'],
      },
      {
        san: 'd5',
        why: 'Kick the knight before Black plays ...e5. The pawn on d5 also takes the c6- and e6-squares.',
        ideas: ['tempo', 'space'],
        marks: ['d4d5', 'd5c6'],
        whyNot: [
          {
            san: 'e3',
            text: 'Natural, but now 4...e5! works because your f3-knight is pinned: see "4.e3? e5! The pinned f3-knight".',
          },
        ],
        deeper:
          'If the knight jumps to e5, it walks into a trap: see "4...Ne5? 5.Nxe5: the knight walks into a pawn".',
      },
      {
        san: 'e5',
        why: 'Black pushes ...e5 anyway: now it attacks your f4-bishop.',
        marks: ['e5f4:red'],
      },
      {
        san: 'Bd2',
        why: 'The bishop steps back to safety. On d2 it can\'t be chased again, and it keeps an eye on the c1–h6 diagonal.',
        marks: ['f4d2'],
        whyNot: [
          {
            san: 'dxe6',
            text: 'Taking en passant gives up your space: after Black takes back on e6, Black develops easily and your centre is gone. The engine says Bd2 is clearly better.',
          },
        ],
      },
      {
        san: 'Nce7',
        why: 'The knight retreats; it will come back via g6 toward the kingside.',
        marks: ['e7g6:red'],
      },
      {
        san: 'c4',
        why: 'More space: the c4-pawn supports d5.',
        ideas: ['space'],
        marks: ['c4d5'],
      },
      {
        san: 'g6',
        why: 'Black prepares ...Bg7 behind the e5-pawn.',
        ideas: ['fianchetto'],
      },
      {
        san: 'Nc3',
        why: 'Develop and support d5 and e4.',
        ideas: ['development'],
        marks: ['c3d5', 'c3e4'],
      },
      {
        san: 'Nf6',
        why: 'Black develops and attacks d5.',
        ideas: ['development'],
      },
      {
        san: 'e4',
        why: 'The big centre is complete: c4, d5, e4. You have more space, and h3 to question the g4-bishop comes next.',
        ideas: ['center', 'space'],
        marks: ['e4d5', 'h2h3'],
      },
    ],
  },
  {
    id: 'oth-nc6-ne5',
    name: '4...Ne5? 5.Nxe5: the knight walks into a pawn',
    kind: 'trap',
    from: { line: 'oth-nc6', ply: 7 },
    summary:
      'Black\'s knight jumps to e5 to keep the pin: you take it, and after ...dxe5 your f4-bishop wins the e5-pawn.',
    plan: 'You are a clean pawn up and Black\'s centre is gone. Continue with e3 or e4, Nc3 and castle; push your e-pawn to support d5 and use the extra pawn. Keep an eye on ...Bb4+ and on the g4-bishop hitting e2.',
    moves: [
      {
        san: 'Ne5',
        why: 'The knight sidesteps the d5-pawn and tries to keep the f3-knight pinned. But e5 is attacked by your knight and your bishop.',
        mistake: true,
        marks: ['f3e5', 'f4e5'],
      },
      {
        san: 'Nxe5',
        why: 'Take the knight. Your knight leaves f3, and the g4-bishop can\'t reach your queen: the e2-pawn blocks the diagonal.',
        marks: ['f3e5', 'g4e2'],
      },
      {
        san: 'dxe5',
        why: 'Black takes back, but now the e5-pawn is attacked by your bishop.',
        marks: ['f4e5'],
      },
      {
        san: 'Bxe5',
        why: 'Win the pawn: you are a pawn up, and your bishop sits in the centre.',
        marks: ['f4e5'],
      },
      {
        san: 'f6',
        why: 'Black chases the bishop.',
        marks: ['f6e5:red'],
      },
      {
        san: 'Bg3',
        why: 'The bishop steps back to safety. Black\'s kingside pawns are loose, and you keep the extra pawn.',
        marks: ['e5g3'],
      },
    ],
  },
  {
    id: 'oth-nc6-e3',
    name: '4.e3? e5! The pinned f3-knight',
    kind: 'trap',
    from: { line: 'oth-nc6', ply: 6 },
    summary:
      'You play the routine e3, and ...e5 hits the f4-bishop: because your f3-knight is pinned, Black opens the e-file, checks on e7, and wrecks your kingside pawns with ...Bxf3.',
    plan: 'Black is a little better: your f-pawns are doubled and your king will find little cover on the kingside. Castle long (Qd2, O-O-O) or keep the king in the centre for now, and use the open g-file for your rook. The lesson: when Black pins the f3-knight, that knight no longer guards e5. Before a routine move, ask what Black\'s pin allows, and push d5 to kick the c6-knight before ...e5 comes.',
    moves: [
      {
        san: 'e3',
        why: 'The routine London move, but it ignores the pin: your f3-knight can\'t stop ...e5 any more, and e3 opens the e-file for a check later.',
        mistake: true,
        marks: ['g4d1:red', 'e7e5:red'],
      },
      {
        san: 'e5',
        why: 'Black pushes: the pawn attacks your bishop and d4.',
        ideas: ['pawn-break'],
        marks: ['e5f4:red', 'e5d4:red'],
      },
      {
        san: 'Bg3',
        why: 'Keep the bishop.',
        marks: ['f4g3'],
      },
      {
        san: 'exd4',
        why: 'Black opens the e-file.',
      },
      {
        san: 'exd4',
        why: 'Take back.',
      },
      {
        san: 'Qe7+',
        why: 'Check on the open e-file.',
        marks: ['e7e1:red'],
      },
      {
        san: 'Be2',
        why: 'Block the check with the bishop.',
      },
      {
        san: 'Bxf3',
        why: 'Black takes the knight: the e2-bishop is pinned to your king, so you can\'t take back with it.',
        ideas: ['pin'],
        marks: ['e7e1:red'],
      },
      {
        san: 'gxf3',
        why: 'You must take back with the g-pawn. Your kingside pawns are broken.',
        marks: ['f3:red', 'f2:red'],
      },
    ],
  },

  // ---------------------------------------------------------------- 1...e5?
  {
    id: 'oth-englund',
    name: '1...e5? 2.dxe5: the Englund Gambit',
    kind: 'branch',
    from: { line: 'main', ply: 1 },
    often: 'rare',
    summary:
      'Black gives a pawn at once to set traps: take it, develop with Nf3 and Bf4, and when Black\'s queen takes b2, Nc3 and Rb1 chase it while your pieces come out.',
    plan: 'You are better: Black\'s queen has spent many moves, your knight on d5 is strong, and c7 is a target. Develop the kingside (e4 or e3, Be2, O-O) and keep your pieces protected; Black\'s only hope is tricks. Watch for checks on b4 and a5 and keep the c3-square covered.',
    moves: [
      {
        san: 'e5',
        why: 'The Englund Gambit: Black gives a pawn, hoping for quick tricks against your queenside.',
        mistake: true,
        ideas: ['gambit'],
        marks: ['d4e5'],
      },
      {
        san: 'dxe5',
        why: 'Take the pawn. It is a free pawn, and you can keep it.',
        marks: ['d4e5'],
      },
      {
        san: 'Nc6',
        why: 'Black attacks the e5-pawn.',
        marks: ['c6e5:red'],
      },
      {
        san: 'Nf3',
        why: 'Defend e5 and develop.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Qe7',
        why: 'The queen attacks e5 again, and prepares ...Qb4+.',
        ideas: ['early-queen'],
        marks: ['e7e5:red', 'e7b4:red'],
      },
      {
        san: 'Bf4',
        why: 'The London bishop defends e5 a second time.',
        ideas: ['development'],
        marks: ['f4e5'],
      },
      {
        san: 'Qb4+',
        why: 'The queen checks and attacks your b2-pawn and the f4-bishop at the same time.',
        ideas: ['early-queen'],
        marks: ['b4b2:red', 'b4f4:red'],
      },
      {
        san: 'Bd2',
        why: 'Block the check with the bishop and hit the queen.',
        ideas: ['tempo'],
        marks: ['d2b4'],
      },
      {
        san: 'Qxb2',
        why: 'Black grabs b2. Now Black\'s queen sits deep in your camp, far from home.',
        dubious: true,
        ideas: ['early-queen'],
        marks: ['b2a1:red', 'b2c1:red'],
      },
      {
        san: 'Nc3',
        why: 'Develop with a threat: Rb1 will chase the queen next. The d2-bishop protects the knight.',
        ideas: ['development', 'tempo'],
        marks: ['a1b1'],
        deeper:
          'The tempting 6.Bc3?? loses at once: see "6.Bc3?? Bb4! The Englund mate trap".',
      },
      {
        san: 'Bb4',
        why: 'Black attacks the c3-knight a second time (bishop and queen). The knight holds on because the d2-bishop defends it.',
        marks: ['b4c3:red', 'b2c3:red'],
      },
      {
        san: 'Rb1',
        why: 'Save the rook with tempo: it attacks the queen.',
        ideas: ['tempo'],
        marks: ['b1b2'],
      },
      {
        san: 'Qa3',
        why: 'The queen escapes to a3.',
      },
      {
        san: 'Nd5',
        why: 'The knight jumps to d5: it attacks the b4-bishop and threatens Nxc7+, forking the king and the a8-rook.',
        ideas: ['tempo'],
        marks: ['d5c7', 'd5b4', 'c7a8', 'c7e8'],
      },
      {
        san: 'Bxd2+',
        why: 'Black trades the bishop with check.',
      },
      {
        san: 'Qxd2',
        why: 'Take back with the queen. The threat of Nxc7+ is still there, and Black\'s queen is far away.',
        marks: ['d5c7'],
      },
    ],
  },
  {
    id: 'oth-englund-bc3',
    name: '6.Bc3?? Bb4! The Englund mate trap',
    kind: 'trap',
    from: { line: 'oth-englund', ply: 10 },
    summary:
      'You attack the queen with Bc3, but ...Bb4! pins the bishop to your king, and the queen threatens both your a1-rook and mate on c1.',
    plan: 'You lose at least the a1-rook. The best is 7.Bd2 Qxa1; and 7.Qd2 Bxc3 8.Qxc3?? is met by 8...Qc1#, mate, so you would have to play 8.Nxc3 Qxa1+. The lesson: when the enemy queen is deep in your camp, look at every square it can reach (c1, a1, c3) before you "attack" it. Nc3 and Rb1 was the safe way.',
    moves: [
      {
        san: 'Bc3',
        why: 'It looks clever: the bishop attacks the queen. But it leaves d2, so the diagonal from b4 to your king on e1 is open.',
        mistake: true,
        marks: ['c3b2', 'f8b4:red'],
      },
      {
        san: 'Bb4',
        why: 'The pin: your c3-bishop now shields your king on e1, so it can\'t take the queen. Black threatens ...Bxc3+ and ...Qxa1, and you can\'t stop both.',
        ideas: ['pin'],
        marks: ['b4e1:red', 'b2c1:red', 'b2a1:red'],
      },
    ],
  },
];
