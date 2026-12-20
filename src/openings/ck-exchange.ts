// The Caro-Kann Defence, for Black: the Exchange Variation (3.exd5 cxd5) and the Panov Attack (4.c4).
// See caro-kann.ts. Every line is checked with Stockfish.
import type { Line } from './types.ts';

export const exchangeLines: Line[] = [
  // ---------------------------------------------------------------- The Exchange Variation
  {
    id: 'exch-main',
    name: '3.exd5: the Exchange Variation',
    kind: 'branch',
    from: { line: 'main', ply: 4 },
    often: 'very common',
    summary:
      'White trades on d5 and gets the Carlsbad structure of the Queen\'s Gambit with colours reversed: you develop with ...Nc6, ...Nf6 and ...Bg4 before ...e6, guard b7 against Qb3 with ...Qd7, and later run your own minority attack with ...b5–b4.',
    moves: [
      {
        san: 'exd5',
        why: 'White trades the e-pawn for your d-pawn. The centre opens a little, and nobody has to worry about a pawn chain any more.',
        ideas: ['center'],
        marks: ['e4d5'],
        deeper:
          'Many club players choose the Exchange because it looks simple and safe. It is: the position is symmetrical-looking and quiet. But it gives you an easy game too, because you already know this structure from the other side (see the next move).',
      },
      {
        san: 'cxd5',
        why: 'Take back with the c-pawn: your d5-pawn stays in the centre, and the c-file opens for your rook and queen.',
        ideas: ['half-open-file', 'carlsbad'],
        marks: ['c6d5', 'c8c1'],
        deeper:
          'Look at the pawns: White has a2, b2, d4 (and soon c3); you have a7, b7, d5 (and soon e6). That is the Carlsbad structure from your Queen\'s Gambit, Exchange Variation, with the colours reversed. In the Queen\'s Gambit YOU had the half-open c-file and the minority attack b4–b5. Now Black has them: your a- and b-pawns can march against White\'s three queenside pawns (...b5–b4), and your rooks use the c-file. White gets what Black had there: the half-open e-file, the e5 square and chances on the kingside.',
      },
      {
        san: 'Bd3',
        why: 'White\'s most common set-up: the bishop aims at h7, toward your kingside, and it watches f5, so your usual ...Bf5 is not possible here.',
        ideas: ['development'],
        marks: ['d3h7:red', 'd3f5:red'],
      },
      {
        san: 'Nc6',
        why: 'Develops and hits d4. From c6 the knight also watches b4 and e5, the squares White\'s pieces want.',
        ideas: ['development'],
        marks: ['c6d4', 'c6e5'],
        whyNot: [
          {
            san: 'Nf6',
            alsoGood: true,
            text: 'Just as good, and often the same position a move later. ...Nc6 first puts pressure on d4 straight away.',
          },
        ],
      },
      {
        san: 'c3',
        why: 'White backs up d4 with a pawn and keeps your knight off b4. Now White\'s pawns stand on c3 and d4: your Queen\'s Gambit pawns, turned around.',
        ideas: ['carlsbad'],
        marks: ['c3d4', 'c6b4:red'],
      },
      {
        san: 'Nf6',
        why: 'The second knight comes out. It guards d5 and the h7-pawn, and it covers g4, so your bishop can go there next.',
        ideas: ['development'],
        marks: ['f6d5', 'f6h7', 'f6g4'],
        whyNot: [
          {
            san: 'Bg4',
            text: 'A blunder: the queen on d1 sees g4 (e2 and f3 are empty), and Qxg4 wins the bishop. Put the knight on f6 first: then g4 is guarded.',
          },
          {
            san: 'Qc7',
            alsoGood: true,
            text: 'Also good: the queen stops Bf4 for a moment. But developing a knight first is simpler.',
          },
        ],
      },
      {
        san: 'Bf4',
        why: 'White\'s bishop takes the good diagonal, aiming at b8 and c7 and controlling e5.',
        ideas: ['development'],
        marks: ['f4b8:red', 'f4e5'],
      },
      {
        san: 'Bg4',
        why: 'Your light-squared bishop comes out BEFORE ...e6, so it ends up outside the pawn chain. On g4 it hits White\'s queen on d1: White has to answer.',
        ideas: ['bad-bishop', 'development', 'tempo'],
        marks: ['c8g4', 'g4d1'],
        whyNot: [
          {
            san: 'Bf5',
            text: 'A blunder, and an easy one to make because ...Bf5 is the Caro-Kann move everywhere else. Here White\'s bishop on d3 hits f5 and nothing guards it: Bxf5 wins a piece. See "6...Bf5?? The bishop on f5 hangs".',
          },
          {
            san: 'e6',
            alsoGood: true,
            text: 'Playable and solid, but your bishop stays shut in behind the e6-pawn for a long time. Get it out first, then build the wall.',
          },
        ],
        deeper:
          'This is the same rule as in the other Caro-Kann lines: the c8-bishop comes out before ...e6. Your pawns will stand on d5 and e6, both light squares, and a bishop behind them is a bad bishop. Outside the chain, on g4, it is a good piece. Watch out: ...Bg4 attacks the queen, so check White\'s reply. Several natural moves (7.h3??, 7.Nd2??) simply lose the queen: see "7.h3?? The queen was attacked".',
      },
      {
        san: 'Qb3',
        why: 'The queen steps out of the pin and attacks b7 and d5. Your bishop left c8, so b7 has lost its guard: this is White\'s main trick in the Exchange.',
        ideas: ['early-queen'],
        marks: ['b3b7:red', 'b3d5:red'],
      },
      {
        san: 'Qd7',
        why: 'The queen guards b7 along the seventh rank and stays near the centre. Nothing is loose any more.',
        marks: ['d7b7', 'b3b7:red'],
        whyNot: [
          {
            san: 'Na5',
            alsoGood: true,
            text: 'Also good: the knight hits the queen. After Qa4+ Bd7 Qc2 the knight goes back to c6, and both sides have used some moves. ...Qd7 is the calmer way.',
          },
          {
            san: 'e6',
            text: 'It forgets b7: Qxb7 wins a pawn, and White\'s queen is in your camp. See "7...e6? The b7-pawn".',
          },
          {
            san: 'Qc7',
            text: 'A blunder: White\'s bishop on f4 takes the queen, Bxc7.',
          },
        ],
        deeper:
          'Why not ...Qb6, offering a queen trade? It is playable, but after Qxb6 axb6 your pawns are doubled. ...Qd7 keeps everything solid. Note that ...Qd7 works here because White\'s knight is still on g1: in lines where it stands on f3, Ne5 would hit the queen and the bishop at once, and ...Qc8 is safer (see "4.Bf4: the London-style set-up").',
      },
      {
        san: 'Nd2',
        why: 'White develops the queen\'s knight. It goes to d2, not c3, because the c3-pawn is there.',
        ideas: ['development'],
      },
      {
        san: 'e6',
        why: 'Now the wall: ...e6 backs up d5 and opens the way for your f8-bishop. Your bishop on g4 is already outside.',
        ideas: ['development', 'carlsbad'],
        marks: ['e6d5', 'f8d6'],
      },
      {
        san: 'Ngf3',
        why: 'White\'s last minor piece comes out. The knight wants to jump to e5.',
        ideas: ['development'],
        marks: ['f3e5:red'],
      },
      {
        san: 'Bd6',
        why: 'You offer to trade the dark-squared bishops. White\'s bishop on f4 is a strong piece that controls e5; trading it makes White\'s kingside play weaker.',
        ideas: ['trades', 'development'],
        marks: ['d6f4'],
        whyNot: [
          {
            san: 'Bxf3',
            alsoGood: true,
            text: 'Also fine: you take the knight before it reaches e5. But it gives White the bishop pair; ...Bd6 first keeps more options.',
          },
        ],
      },
      {
        san: 'Bxd6',
        why: 'White trades bishops.',
        ideas: ['trades'],
      },
      {
        san: 'Qxd6',
        why: 'Take back with the queen. From d6 it watches e5 and the kingside.',
        marks: ['d6e5'],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'You castle too. Your king is safe, your pieces are out, and you have a clear plan on the queenside.',
        ideas: ['castle'],
        marks: ['a8b8', 'b7b5', 'b5b4'],
      },
    ],
    plan:
      'Now the plan from the Queen\'s Gambit, from the other side: ...Rab8, then ...b5 and ...b4 (the minority attack), to leave White a weak pawn on c3 or on d4. Your rooks go to the c- and b-files. White plays on the kingside and on e5 (Ne5, Rae1, f4): trade the e5-knight with ...Bxf3 or ...Nxe5 when it is safe, and keep a knight on f6 to guard h7. The engine sees White a tiny bit better: that\'s normal for Black, and your position is solid.',
  },
  {
    id: 'exch-minority',
    name: 'The minority attack: ...b5 and ...b4',
    kind: 'branch',
    from: { line: 'exch-main', ply: 22 },
    often: 'common',
    summary:
      'The middlegame of the Exchange: White jumps to e5, you trade bishops on f5, and your b-pawn runs to b4 to break up White\'s queenside, the minority attack you know from the Queen\'s Gambit.',
    moves: [
      {
        san: 'Rfe1',
        why: 'White\'s rook takes the half-open e-file, White\'s side of the Carlsbad structure. It also backs up a knight on e5.',
        ideas: ['half-open-file'],
        marks: ['e1e5:red'],
      },
      {
        san: 'Rab8',
        why: 'The signal for the minority attack: the rook stands behind the b-pawn before it moves. It also guards b7.',
        ideas: ['minority-attack'],
        marks: ['b8b7', 'b7b5'],
        whyNot: [
          {
            san: 'b5',
            text: 'Too early: nothing guards b5, and Bxb5 takes the pawn for free. Put the rook behind the pawn first, as in the Queen\'s Gambit: then the b5-pawn is guarded.',
          },
          {
            san: 'Rfc8',
            alsoGood: true,
            text: 'Also good: the rook takes the c-file at once. ...Rab8 prepares ...b5 first.',
          },
        ],
      },
      {
        san: 'Ne5',
        why: 'The knight jumps to the outpost and attacks your bishop on g4.',
        marks: ['e5g4:red', 'e5c6:red'],
      },
      {
        san: 'Bf5',
        why: 'The bishop steps away and offers a trade of the light-squared bishops. White\'s d3-bishop is White\'s best attacker against your king.',
        ideas: ['trades'],
        marks: ['f5d3'],
        whyNot: [
          {
            san: 'Nxe5',
            text: 'A blunder: dxe5 and the pawn forks your queen and your knight. See "13...Nxe5?? The pawn fork on e5".',
          },
          {
            san: 'Bh5',
            alsoGood: true,
            text: 'Also good: the bishop keeps its place on the d1–h5 diagonal. ...Bf5 trades off White\'s attacking bishop.',
          },
        ],
      },
      {
        san: 'Bxf5',
        why: 'White trades bishops.',
        ideas: ['trades'],
      },
      {
        san: 'exf5',
        why: 'Take back with the e-pawn. Your new pawn on f5 keeps White\'s pieces out of e4 and away from your king.',
        marks: ['f5e4'],
        deeper:
          'Your pawns are now a7, b7, d5, f7, f5. The queenside is still the Carlsbad picture: your two pawns (a7, b7) against White\'s three (a2, b2, c3). That is exactly what a minority attack needs.',
      },
      {
        san: 'Nd3',
        why: 'The knight retreats to a safe square, where it watches b4, c5 and f4.',
        marks: ['d3b4', 'd3c5'],
      },
      {
        san: 'b5',
        why: 'The minority attack starts. The b-pawn runs to b4 to hit c3.',
        ideas: ['minority-attack', 'pawn-break'],
        marks: ['b5b4', 'b4c3'],
      },
      {
        san: 'Nf3',
        why: 'White brings the other knight toward e5.',
        marks: ['f3e5:red'],
      },
      {
        san: 'b4',
        why: 'Your pawn hits c3. Whatever White does, something gets weak: if cxb4, the d4-pawn is left isolated; if you get to take on c3, the b-file opens and b2 becomes a target for your rook.',
        ideas: ['minority-attack', 'pawn-break'],
        marks: ['b4c3', 'd4'],
      },
      {
        san: 'Nfe5',
        why: 'White puts a knight on e5 again and ignores your pawn.',
        marks: ['e5c6:red'],
      },
      {
        san: 'bxc3',
        why: 'You take on c3. The b-file is now open for your rook on b8, and White\'s b2-pawn is a target.',
        ideas: ['minority-attack', 'half-open-file'],
        marks: ['b8b2'],
        whyNot: [
          {
            san: 'Nxe5',
            text: 'A blunder: dxe5 forks your queen and your knight on f6, just as before. When White has a pawn on d4 and you have pieces on d6 and f6, never invite dxe5.',
          },
        ],
      },
      {
        san: 'Qxc3',
        why: 'White takes back with the queen.',
      },
      {
        san: 'Nb4',
        why: 'The knight jumps forward. It hits the d3-knight and the a2-pawn, and it can land on c2 or d5 later.',
        marks: ['b4d3', 'b4a2'],
      },
    ],
    plan:
      'Your rooks belong on the b- and c-files (...Rfc8, ...Rb6) and your knight on b4 or e4. Trade knights when White offers it; in an endgame White\'s queenside pawns are easier to attack than your d5-pawn. White will look for play on e5 and on the kingside: keep a piece near your king (the f6-knight guards h7). The engine calls it about equal.',
  },
  {
    id: 'exch-nf3',
    name: '4.Nf3: the knight first',
    kind: 'branch',
    from: { line: 'exch-main', ply: 6 },
    often: 'common',
    summary:
      'White develops the knight first: you play the same moves (...Nc6, ...Bg4, ...Nf6, ...e6, ...Bd6), trade the dark bishops and castle, and the plan is again ...b5–b4.',
    moves: [
      {
        san: 'Nf3',
        why: 'White develops the king\'s knight first, toward e5.',
        ideas: ['development'],
        marks: ['f3e5:red'],
      },
      {
        san: 'Nc6',
        why: 'Develops and hits d4, as in the main line.',
        ideas: ['development'],
        marks: ['c6d4'],
      },
      {
        san: 'Bd3',
        why: 'White puts the bishop on its favourite diagonal, toward h7.',
        ideas: ['development'],
        marks: ['d3h7:red'],
      },
      {
        san: 'Bg4',
        why: 'The bishop comes out before ...e6 and pins the knight to White\'s queen. Here it is safe on g4: the f3-knight stands between it and the queen.',
        ideas: ['pin', 'bad-bishop'],
        marks: ['g4f3', 'g4d1'],
        whyNot: [
          {
            san: 'Bf5',
            text: 'Not here either: the bishop on d3 takes it, Bxf5, and nothing takes back. With a white bishop on d3, your bishop goes to g4.',
          },
        ],
      },
      {
        san: 'c3',
        why: 'White backs up d4 and keeps your knight out of b4.',
        ideas: ['carlsbad'],
        marks: ['c3d4'],
      },
      {
        san: 'Nf6',
        why: 'Your second knight comes out. It guards d5 and h7.',
        ideas: ['development'],
        marks: ['f6d5', 'f6h7'],
        whyNot: [
          {
            san: 'Qc7',
            alsoGood: true,
            text: 'Just as good: the queen keeps White\'s bishop off f4 and eyes h2. A strong player\'s move; ...Nf6 is the simple one.',
          },
        ],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
      },
      {
        san: 'e6',
        why: 'Your wall goes up now that the bishop is outside: d5 is backed up and the f8-bishop is free.',
        ideas: ['development', 'carlsbad'],
        marks: ['e6d5', 'f8d6'],
      },
      {
        san: 'Bf4',
        why: 'White\'s bishop takes the b8–h2 diagonal.',
        ideas: ['development'],
        marks: ['f4b8:red'],
      },
      {
        san: 'Bd6',
        why: 'Offer the trade of the dark-squared bishops: White\'s f4-bishop is a good piece that controls e5.',
        ideas: ['trades'],
        marks: ['d6f4'],
      },
      {
        san: 'Bxd6',
        why: 'White trades.',
        ideas: ['trades'],
      },
      {
        san: 'Qxd6',
        why: 'Take back with the queen, which now watches e5.',
        marks: ['d6e5'],
      },
      {
        san: 'Nbd2',
        why: 'White develops the last piece.',
        ideas: ['development'],
      },
      {
        san: 'O-O',
        why: 'You castle. The position is almost the same as in the main Exchange line.',
        ideas: ['castle'],
        marks: ['b7b5', 'b5b4'],
      },
    ],
    plan:
      'The same plan as in the main line: ...Rab8 and ...b5–b4, rooks to the b- and c-files. If White\'s knight jumps to e5, trade it or move the g4-bishop away (...Bf5 or ...Bh5); don\'t allow dxe5 forks against your d6-queen and f6-knight. Different move orders, same position: know the plan, not just the moves.',
  },
  {
    id: 'exch-bf4',
    name: '4.Bf4: the London-style set-up',
    kind: 'branch',
    from: { line: 'exch-main', ply: 6 },
    often: 'common',
    summary:
      'White plays Bf4, Nf3, c3, Nbd2 and Qb3: you answer ...Nc6, ...Nf6, ...Bg4 and ...e6, guard b7 with ...Qc8 (not ...Qd7, which runs into Ne5), and castle.',
    moves: [
      {
        san: 'Bf4',
        why: 'White develops the bishop to f4 at once, a set-up many players also use with 1.d4 (the London System).',
        ideas: ['development'],
        marks: ['f4b8:red'],
      },
      {
        san: 'Nc6',
        why: 'Develops and hits d4.',
        ideas: ['development'],
        marks: ['c6d4'],
      },
      {
        san: 'Nf3',
        why: 'White develops the knight, which guards d4 and eyes e5.',
        ideas: ['development'],
        marks: ['f3e5:red'],
      },
      {
        san: 'Nf6',
        why: 'Your knight comes out and guards d5.',
        ideas: ['development'],
        marks: ['f6d5'],
      },
      {
        san: 'c3',
        why: 'White backs up d4: the Carlsbad pawns again.',
        ideas: ['carlsbad'],
        marks: ['c3d4'],
      },
      {
        san: 'Bg4',
        why: 'The bishop gets outside the pawn chain before ...e6, and it pins the knight to the queen.',
        ideas: ['bad-bishop', 'pin'],
        marks: ['g4f3', 'g4d1'],
        whyNot: [
          {
            san: 'Bf5',
            alsoGood: true,
            text: 'Just as good here: White\'s bishop is not on d3, so f5 is safe for now. If White plays Bd3 later, you can trade or step back to g6.',
          },
        ],
      },
      {
        san: 'Nbd2',
        why: 'White develops and guards the f3-knight a second time.',
        ideas: ['development'],
      },
      {
        san: 'e6',
        why: 'The wall goes up behind your bishop. It also opens the f8-bishop.',
        ideas: ['development'],
        marks: ['e6d5', 'f8e7'],
      },
      {
        san: 'Qb3',
        why: 'White\'s queen hits b7, the pawn your bishop left behind.',
        ideas: ['early-queen'],
        marks: ['b3b7:red'],
      },
      {
        san: 'Qc8',
        why: 'The queen guards b7 from c8, out of the way of White\'s knight.',
        marks: ['c8b7'],
        whyNot: [
          {
            san: 'Qd7',
            text: 'Not here: Ne5! hits your queen and your bishop on g4 at once. The queen must step away and still guard b7, and then f3, g4 and h4 hunt your bishop. In the main Exchange line ...Qd7 was fine only because White\'s knight was not on f3 yet.',
          },
          {
            san: 'Qb6',
            alsoGood: true,
            text: 'Also playable: you offer a queen trade. After Qxb6 axb6 your pawns are doubled but the a-file opens for your rook. ...Qc8 keeps the pawns healthy.',
          },
        ],
      },
      {
        san: 'h3',
        why: 'White asks your bishop what it wants to do.',
        marks: ['h3g4:red'],
      },
      {
        san: 'Bh5',
        why: 'Keep the pin: the bishop stays on the d1–h5 diagonal and can go to g6 later.',
        ideas: ['pin'],
        marks: ['h5d1'],
        whyNot: [
          {
            san: 'Bxf3',
            alsoGood: true,
            text: 'Also fine: you trade it for the knight. But the bishop is a good piece outside your pawn chain; keep it while you can.',
          },
        ],
      },
      {
        san: 'Be2',
        why: 'White develops the bishop and breaks the pin.',
        ideas: ['development'],
      },
      {
        san: 'Be7',
        why: 'Develops the last minor piece and prepares castling.',
        ideas: ['development', 'castle'],
        marks: ['e8g8'],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'You castle too. Everything is developed and your position is solid.',
        ideas: ['castle'],
        marks: ['b7b5'],
      },
    ],
    plan:
      'Your queenside plan is the same as in every Exchange line: ...a6 and ...b5, then ...b4 against c3, with rooks on the b- and c-files. If White\'s knight lands on e5, trade it (...Nxe5 is fine when no dxe5 fork hits two of your pieces). ...Nh5 can chase the f4-bishop. The position is equal.',
  },
  {
    id: 'exch-c3',
    name: '4.c3: the pawn first',
    kind: 'branch',
    from: { line: 'exch-main', ply: 6 },
    often: 'sometimes',
    summary:
      'White backs up d4 first with 4.c3: develop with ...Nc6, ...Nf6, ...Bg4 and ...e6, and the game runs into the 4.Bd3 or 4.Bf4 set-ups.',
    moves: [
      {
        san: 'c3',
        why: 'White backs up d4 before developing and keeps your knight out of b4.',
        ideas: ['carlsbad'],
        marks: ['c3d4'],
      },
      {
        san: 'Nc6',
        why: 'Develops and hits d4, as always.',
        ideas: ['development'],
        marks: ['c6d4'],
      },
      {
        san: 'Bf4',
        why: 'White\'s bishop takes the b8–h2 diagonal.',
        ideas: ['development'],
        marks: ['f4b8:red'],
        deeper:
          '5.Bd3 Nf6 6.Bf4 Bg4 brings you to the main Exchange line, just in another order. 5.Bf4 heads for the London-style set-up.',
      },
      {
        san: 'Nf6',
        why: 'Your king\'s knight comes out and guards d5 and h7.',
        ideas: ['development'],
        marks: ['f6d5'],
      },
      {
        san: 'Nf3',
        why: 'White develops the knight.',
        ideas: ['development'],
      },
      {
        san: 'Bg4',
        why: 'Bishop out before ...e6, pinning the knight to the queen.',
        ideas: ['bad-bishop', 'pin'],
        marks: ['g4f3', 'g4d1'],
      },
      {
        san: 'Nbd2',
        why: 'White develops.',
        ideas: ['development'],
      },
      {
        san: 'e6',
        why: 'The wall goes up. This is exactly the position of "4.Bf4: the London-style set-up", reached in another order.',
        ideas: ['development'],
        marks: ['e6d5'],
      },
    ],
    plan:
      'Continue as in the 4.Bf4 line: if Qb3, guard b7 with ...Qc8 (not ...Qd7, because Ne5 hits queen and bishop); then ...Be7 or ...Bd6, castle, and start the minority attack with ...a6, ...b5 and ...b4.',
  },

  // ---------------------------------------------------------------- The Panov Attack
  {
    id: 'panov-main',
    name: '4.c4: the Panov Attack',
    kind: 'branch',
    from: { line: 'exch-main', ply: 6 },
    often: 'common',
    summary:
      'White hits d5 with 4.c4 and, after the trades on d5, is left with an isolated d4-pawn: you blockade d5 with a knight, trade pieces, and play against the lonely pawn.',
    moves: [
      {
        san: 'c4',
        why: 'An aggressive move: White attacks d5 again and wants open lines and quick development.',
        ideas: ['center', 'initiative'],
        marks: ['c4d5:red'],
        deeper:
          'After the coming trades on d5, White\'s d4-pawn will have no pawns on the c- or e-file beside it: an isolated queen\'s pawn (IQP). In the middlegame it gives White space and open lines for an attack; in the endgame it is a weakness. So your plan is simple to say: trade pieces and blockade the square in front of it.',
      },
      {
        san: 'Nf6',
        why: 'Develops and guards d5 a second time.',
        ideas: ['development'],
        marks: ['f6d5'],
        whyNot: [
          {
            san: 'dxc4',
            alsoGood: true,
            text: 'Playable too: after Bxc4 White has an isolated d-pawn here as well. But White\'s bishop gets to c4 with gain of time; developing first is simpler.',
          },
        ],
      },
      {
        san: 'Nc3',
        why: 'White adds a third attacker on d5.',
        ideas: ['development'],
        marks: ['c3d5:red'],
      },
      {
        san: 'e6',
        why: 'The pawn guards d5 and opens the f8-bishop. Here you develop the kingside quickly: White\'s play is in the centre.',
        ideas: ['development'],
        marks: ['e6d5', 'f8e7'],
        whyNot: [
          {
            san: 'Nc6',
            alsoGood: true,
            text: 'Just as good, but sharper: after Nf3 Bg4 cxd5 Nxd5 Qb3 you must know the next moves exactly (...Bxf3 and ...e6). ...e6 keeps it simple.',
          },
          {
            san: 'Bg4',
            text: 'The bishop leaves b7 unguarded, and Qb3 hits b7 and d5 at once. See "5...Bg4? Qb3 hits b7 and d5".',
          },
        ],
        deeper:
          'In the Panov your light-squared bishop doesn\'t have to come out before ...e6: Qb3 would punish it (b7 and d5 are both hit). Your bishop will come out later, to d7 or b7 after ...b6.',
      },
      {
        san: 'Nf3',
        why: 'White develops the king\'s knight.',
        ideas: ['development'],
      },
      {
        san: 'Be7',
        why: 'Develops the bishop and prepares castling. Your king will be safe before the centre opens.',
        ideas: ['development', 'castle'],
        marks: ['e8g8'],
        whyNot: [
          {
            san: 'Bb4',
            alsoGood: true,
            text: 'Just as good: the bishop pins the c3-knight. ...Be7 is the calm, simple square.',
          },
        ],
      },
      {
        san: 'cxd5',
        why: 'White trades on d5.',
        marks: ['c4d5'],
      },
      {
        san: 'Nxd5',
        why: 'Take back with the knight. The d4-pawn is now isolated, and your knight sits on d5, the square in front of it, where no pawn can ever chase it.',
        ideas: ['iqp'],
        marks: ['d5', 'd4'],
        whyNot: [
          {
            san: 'exd5',
            alsoGood: true,
            text: 'Also fine: you get a symmetrical position with equal pawns. But ...Nxd5 leaves White with the isolated pawn, which gives you a clear plan.',
          },
        ],
      },
      {
        san: 'Bd3',
        why: 'White puts the bishop on the diagonal toward h7, the usual attacking set-up with an isolated pawn.',
        ideas: ['development'],
        marks: ['d3h7:red'],
      },
      {
        san: 'Nc6',
        why: 'Develops and hits d4: an isolated pawn has no pawn to defend it, only pieces.',
        ideas: ['iqp', 'development'],
        marks: ['c6d4'],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'You castle. Your knight on f6 has left, so keep an eye on h7: White\'s bishop on d3 looks at it.',
        ideas: ['castle'],
        marks: ['d3h7:red'],
      },
      {
        san: 'Re1',
        why: 'White\'s rook takes the open e-file and gets ready to swing toward your king.',
        ideas: ['half-open-file'],
        marks: ['e1e6:red'],
      },
      {
        san: 'Bf6',
        why: 'The bishop hits d4 and guards the kingside. Now three of your pieces press on the isolated pawn.',
        ideas: ['iqp'],
        marks: ['f6d4', 'c6d4'],
      },
    ],
    plan:
      'Play against the isolated pawn: keep a piece on d5 (the knight, and later ...b6 and ...Bb7 to back it up), trade pieces whenever you can (every trade makes White\'s attack weaker and the d4-pawn weaker), and bring your queen and rooks to the d-file. White wants to attack your king with Bc2, Qd3 and a rook lift, or to push d5: watch h7 and keep d5 blocked. The position is equal.',
  },
  {
    id: 'panov-c5',
    name: '7.c5: White grabs space on the queenside',
    kind: 'branch',
    from: { line: 'panov-main', ply: 12 },
    often: 'sometimes',
    summary:
      'White pushes 7.c5 and b4 to grab queenside space: you castle, hit the chain with ...b6, put a knight on e4 and trade White\'s good bishop with ...Ba6.',
    moves: [
      {
        san: 'c5',
        why: 'White pushes past d5 and builds a chain on the queenside (b4 will come). No isolated pawn now, but the d4-pawn becomes the base of a chain.',
        ideas: ['space', 'pawn-chain'],
        marks: ['c5b6:red', 'd4'],
      },
      {
        san: 'O-O',
        why: 'First the king: your kingside is ready, and White has spent time on pawn moves.',
        ideas: ['castle'],
        whyNot: [
          {
            san: 'b6',
            alsoGood: true,
            text: 'Just as good: you hit the chain at once. Castling first is never wrong here.',
          },
        ],
      },
      {
        san: 'b4',
        why: 'White backs up c5 with the b-pawn.',
        ideas: ['pawn-chain'],
        marks: ['b4c5'],
      },
      {
        san: 'b6',
        why: 'Attack the chain: ...b6 hits c5. If White takes on b6, your rook gets the b-file.',
        ideas: ['pawn-chain', 'pawn-break'],
        marks: ['b6c5'],
      },
      {
        san: 'a3',
        why: 'White backs up b4.',
        ideas: ['pawn-chain'],
        marks: ['a3b4'],
      },
      {
        san: 'bxc5',
        why: 'You open the b-file for your rook.',
        ideas: ['half-open-file'],
        marks: ['b6c5', 'a8b8'],
      },
      {
        san: 'bxc5',
        why: 'White takes back with the pawn and keeps the space.',
      },
      {
        san: 'Ne4',
        why: 'The knight jumps to a strong square in the centre. White has no pawn that can chase it (the f-pawn is far away), and it hits c3 and c5.',
        marks: ['e4c3', 'e4c5'],
      },
      {
        san: 'Bd2',
        why: 'White guards c3.',
        ideas: ['development'],
      },
      {
        san: 'Bf6',
        why: 'The bishop hits d4, the base of White\'s chain. Without d4, the c5-pawn has no friend.',
        ideas: ['pawn-chain'],
        marks: ['f6d4', 'd4c5'],
      },
      {
        san: 'Bd3',
        why: 'White develops the bishop toward h7.',
        ideas: ['development'],
        marks: ['d3h7:red'],
      },
      {
        san: 'Ba6',
        why: 'You offer to trade the light-squared bishops. Your bishop is the one shut in by the pawns on d5 and e6; White\'s is the attacker.',
        ideas: ['trades', 'bad-bishop'],
        marks: ['a6d3'],
      },
      {
        san: 'Bxa6',
        why: 'White trades.',
        ideas: ['trades'],
      },
      {
        san: 'Nxa6',
        why: 'Take back with the knight, which can come back to c7 or b8 and then to c6.',
        marks: ['a6c7'],
      },
    ],
    plan:
      'Put a rook on b8 (the open file), hit d4 with ...Nc6, and keep your knight on e4. White\'s pawns on c5 and d4 have no pawn behind them now: if d4 falls, c5 falls too. The engine calls it equal.',
  },

  // ---------------------------------------------------------------- White's mistakes you punish
  {
    id: 'exch-queen',
    name: '7.h3?? The queen was attacked',
    kind: 'trap',
    from: { line: 'exch-main', ply: 12 },
    often: 'sometimes',
    summary:
      'After 6...Bg4 White\'s queen on d1 is attacked. If White plays a natural move like 7.h3 or 7.Nd2 without seeing it, ...Bxd1 wins the queen.',
    moves: [
      {
        san: 'h3',
        why: 'The usual move against a bishop on g4: "ask the bishop". But the bishop is not pinning anything here: it is attacking White\'s queen through the empty e2 and f3 squares.',
        mistake: true,
        marks: ['g4d1'],
        deeper:
          '7.Nd2?? loses the queen the same way. White must move the queen (Qb3, Qc2) or block (Nf3, Ne2, f3). Always ask: what does the opponent\'s last move attack?',
      },
      {
        san: 'Bxd1',
        why: 'Take the queen.',
        marks: ['g4d1'],
      },
      {
        san: 'Kxd1',
        why: 'White takes back with the king. You have won a queen for a bishop.',
      },
      {
        san: 'e6',
        why: 'Calm development: ...e6 opens your f8-bishop. No need to hurry; you are far ahead.',
        ideas: ['development'],
        marks: ['f8d6'],
      },
      {
        san: 'Nf3',
        why: 'White develops.',
      },
      {
        san: 'Bd6',
        why: 'Offer the trade of the dark-squared bishops. When you are ahead, every trade brings you closer to a won endgame.',
        ideas: ['trades'],
        marks: ['d6f4'],
      },
    ],
    plan: 'You are a queen for a bishop up. Castle, trade pieces, and use your queen and rooks against White\'s king in the centre. Don\'t rush: safety first, then trades.',
  },
  {
    id: 'exch-pin',
    name: '8.Nf3? Into the pin',
    kind: 'trap',
    from: { line: 'exch-main', ply: 14 },
    often: 'sometimes',
    summary:
      'White develops 8.Nf3, walking into your g4-bishop: ...Bxf3 wrecks White\'s kingside pawns, and ...Nh5–f4 attacks the holes.',
    moves: [
      {
        san: 'Nf3',
        why: 'A natural developing move, but the queen has left d1, so after ...Bxf3 White can only take back with the g-pawn.',
        mistake: true,
        marks: ['g4f3'],
        deeper:
          'With the knight on d2 first (8.Nd2), White can take back on f3 with the knight. Here only gxf3 is possible.',
      },
      {
        san: 'Bxf3',
        why: 'Take the knight at once. You must: if you wait, Ne5 hits your queen and your bishop together.',
        ideas: ['trades'],
        marks: ['g4f3'],
      },
      {
        san: 'gxf3',
        why: 'White takes back with the g-pawn. White\'s kingside pawns are now split (f2, f3, h2), and the king will never be fully safe there.',
        marks: ['f2', 'f3', 'h2'],
      },
      {
        san: 'e6',
        why: 'Build the wall and open your f8-bishop.',
        ideas: ['development'],
        marks: ['f8d6'],
      },
      {
        san: 'Nd2',
        why: 'White develops.',
        ideas: ['development'],
      },
      {
        san: 'Nh5',
        why: 'The knight hits the f4-bishop and heads for f4, a hole in White\'s camp that no pawn can attack any more.',
        ideas: ['knight-tour'],
        marks: ['h5f4'],
      },
      {
        san: 'Be3',
        why: 'The bishop steps back.',
      },
      {
        san: 'Bd6',
        why: 'Develops and guards f4 for your knight.',
        ideas: ['development'],
        marks: ['d6f4', 'h5f4'],
      },
    ],
    plan:
      'Put the knight on f4, castle (short or long), and use the weak pawns on f3 and h2. White\'s king has no good home: on the kingside the pawns are broken, in the centre it\'s in the way. The engine sees you clearly better.',
  },
  {
    id: 'panov-greek',
    name: '10.Bxh7+? The Greek gift that doesn\'t work',
    kind: 'trap',
    from: { line: 'panov-main', ply: 18 },
    often: 'sometimes',
    summary:
      'White sacrifices the bishop on h7 hoping for Ng5+ and Qh5, but your e7-bishop guards g5: ...Bxg5, and you end up two pieces for a pawn ahead.',
    moves: [
      {
        san: 'Bxh7+',
        why: 'White gives the bishop to open your king, the famous "Greek gift". It works only if the knight can safely jump to g5 next.',
        mistake: true,
        marks: ['d3h7:red', 'f3g5:red'],
      },
      {
        san: 'Kxh7',
        why: 'Take the bishop. Before you do, check g5: your bishop on e7 guards it.',
        marks: ['e7g5'],
      },
      {
        san: 'Ng5+',
        why: 'The knight checks, and White hopes for Qh5 next.',
        marks: ['g5h7:red', 'd1h5:red'],
      },
      {
        san: 'Bxg5',
        why: 'The bishop takes the knight. Now White has given two pieces for a pawn.',
        marks: ['e7g5'],
      },
      {
        san: 'Nxd5',
        why: 'White takes your d5-knight to win something back.',
      },
      {
        san: 'exd5',
        why: 'Take back. You are two pieces up for a pawn.',
      },
      {
        san: 'Qh5+',
        why: 'The queen checks your king.',
        marks: ['h5h7:red'],
      },
      {
        san: 'Bh6',
        why: 'Block the check with the bishop. Your king is safe, and White has no more pieces to attack with.',
        marks: ['h6'],
      },
    ],
    plan:
      'You are two pieces for a pawn up. Bring the queen and rooks out (...Qf6 or ...Qd6, ...Rh8 ideas), play ...Kg8 when it suits you, and trade pieces. The lesson for both sides: the Greek gift needs g5 safe for the knight.',
  },

  // ---------------------------------------------------------------- Your own mistakes to avoid
  {
    id: 'exch-bf5',
    name: '6...Bf5?? The bishop on f5 hangs',
    kind: 'trap',
    from: { line: 'exch-main', ply: 11 },
    often: 'common',
    summary:
      'The Caro-Kann reflex ...Bf5 loses a piece in the Exchange: White\'s bishop on d3 takes it, and nothing takes back. With a white bishop on d3, your bishop goes to g4.',
    moves: [
      {
        san: 'Bf5',
        why: 'The move you play in almost every other Caro-Kann line. But here White\'s bishop on d3 attacks f5, and no piece of yours guards it.',
        mistake: true,
        marks: ['d3f5:red'],
      },
      {
        san: 'Bxf5',
        why: 'White takes the bishop for free.',
        marks: ['d3f5'],
      },
      {
        san: 'Qb6',
        why: 'The best try: the queen hits b2, to win at least a pawn back.',
        marks: ['b6b2'],
      },
      {
        san: 'Nd2',
        why: 'White develops and lets b2 go.',
      },
      {
        san: 'Qxb2',
        why: 'You take the pawn.',
        marks: ['b2'],
      },
      {
        san: 'Ne2',
        why: 'White keeps developing.',
      },
      {
        san: 'e6',
        why: 'Your pawn hits the bishop on f5, but you are still a piece for a pawn down.',
        marks: ['e6f5'],
      },
    ],
    plan:
      'You are a piece for a pawn down. The lesson: before ...Bf5, ask "what guards f5?". In the Exchange, White\'s bishop on d3 controls f5, and your bishop belongs on g4 (after ...Nf6, so that g4 is guarded).',
  },
  {
    id: 'exch-b7',
    name: '7...e6? The b7-pawn',
    kind: 'trap',
    from: { line: 'exch-main', ply: 13 },
    often: 'common',
    summary:
      'After 7.Qb3 the routine 7...e6? forgets that your bishop left b7 unguarded: Qxb7 wins a pawn and the queen gets into your camp. Guard b7 with ...Qd7 (or hit the queen with ...Na5).',
    moves: [
      {
        san: 'e6',
        why: 'The usual wall, but it ignores White\'s threat: the queen on b3 attacks b7, and the c8-bishop that guarded it is on g4.',
        mistake: true,
        marks: ['b3b7:red'],
      },
      {
        san: 'Qxb7',
        why: 'White takes the pawn. The queen now hits your knight on c6 and the rook on a8.',
        marks: ['b7c6:red', 'b7a8:red'],
      },
      {
        san: 'Rc8',
        why: 'The rook steps off the long diagonal and guards c6.',
        marks: ['c8c6'],
      },
      {
        san: 'Nd2',
        why: 'White develops.',
      },
      {
        san: 'Nh5',
        why: 'You chase the f4-bishop to get something back.',
        marks: ['h5f4'],
      },
      {
        san: 'Bb5',
        why: 'White pins your c6-knight against the rook. Your pieces are tied up and you are a pawn down.',
        ideas: ['pin'],
        marks: ['b5c6:red', 'c6c8:red'],
      },
    ],
    plan:
      'You are a pawn down with a tied-up position. The lesson: when your c8-bishop leaves, b7 loses its guard, and Qb3 is White\'s standard way to hit it. After Qb3, look at b7 first: ...Qd7 or ...Na5.',
  },
  {
    id: 'exch-fork',
    name: '13...Nxe5?? The pawn fork on e5',
    kind: 'trap',
    from: { line: 'exch-minority', ply: 25 },
    often: 'common',
    summary:
      'Taking White\'s e5-knight with your c6-knight looks like a fair trade, but dxe5 forks your queen on d6 and your knight on f6, and you lose a piece.',
    moves: [
      {
        san: 'Nxe5',
        why: 'It looks like a simple trade. But look at where White takes back: the d4-pawn lands on e5, next to your queen on d6 and your knight on f6.',
        mistake: true,
        marks: ['d4e5:red'],
      },
      {
        san: 'dxe5',
        why: 'The pawn forks your queen and your knight. The rook on e1 guards it, so you can\'t take it.',
        marks: ['e5d6:red', 'e5f6:red', 'e1e5:red'],
      },
      {
        san: 'Qe7',
        why: 'The queen has to move; the knight is lost.',
      },
      {
        san: 'exf6',
        why: 'White takes the knight.',
      },
      {
        san: 'Qxf6',
        why: 'You win back a pawn, but you are a piece for a pawn down.',
      },
    ],
    plan:
      'You are a piece for a pawn down. The lesson: in the Exchange, your queen often stands on d6 and a knight on f6, two squares a pawn on e5 attacks at once. Before ...Nxe5, ask what dxe5 hits. Move the g4-bishop instead (...Bf5 or ...Bh5).',
  },
  {
    id: 'panov-bg4',
    name: '5...Bg4? Qb3 hits b7 and d5',
    kind: 'trap',
    from: { line: 'panov-main', ply: 9 },
    often: 'sometimes',
    summary:
      'In the Panov the bishop can\'t come out early: after 5...Bg4? 6.Qb3 hits b7 and d5 at once, and you lose a pawn.',
    moves: [
      {
        san: 'Bg4',
        why: 'The Caro-Kann habit of getting the bishop out early. But it leaves b7 without a guard, and White\'s c4-pawn already hits d5: one queen move attacks both.',
        mistake: true,
        marks: ['d1b3:red'],
      },
      {
        san: 'Qb3',
        why: 'The queen attacks b7 and d5 together. You can\'t guard both.',
        marks: ['b3b7:red', 'b3d5:red', 'c4d5:red'],
      },
      {
        san: 'Qb6',
        why: 'The best try: you offer a queen trade and guard b7.',
        marks: ['b6b3'],
      },
      {
        san: 'cxd5',
        why: 'White takes d5 instead.',
        marks: ['d5'],
      },
      {
        san: 'Qxb3',
        why: 'You trade queens.',
      },
      {
        san: 'axb3',
        why: 'White takes back. White keeps the extra pawn on d5.',
        marks: ['d5'],
      },
    ],
    plan:
      'You are a clean pawn down in an endgame. The lesson: in the Panov, play ...e6 and ...Be7 first and castle; your light-squared bishop comes out later. Whenever your c8-bishop leaves, check b7.',
  },
];
