// The Slav Defence: White's other second moves after 1.d4 d5 (the London, 2.Nf3, the Colle,
// 2.Bg5, 2.Nc3, 2.e4). See slav.ts. Every line is checked with Stockfish.
// Against all of them you keep the same Slav/Caro-Kann setup: ...Nf6, ...c6, the light bishop
// out (f5 or g4) BEFORE ...e6, ...Nbd7, ...Be7/...Bd6, castle.
import type { Line } from './types.ts';

export const otherLines: Line[] = [
  // ---------------------------------------------------------------- 2.Bf4: the London
  {
    id: 'oth-london',
    name: '2.Bf4: the London System',
    kind: 'branch',
    from: { line: 'main', ply: 2 },
    often: 'very common',
    summary:
      'The London: you play your usual setup, ...Nf6, ...c6, ...Bf5 before ...e6, trade the light bishops when White plays Bd3, and meet e4 by taking and trading knights: solid and equal.',
    moves: [
      {
        san: 'Bf4',
        why: 'The London System: White brings the dark-squared bishop out BEFORE e3, so it isn\'t shut in. It is the most popular way to avoid the Queen\'s Gambit at club level.',
        ideas: ['development', 'bad-bishop'],
        marks: ['c1f4', 'f4c7:red'],
        deeper:
          'Look at what this means: White does with the c1-bishop exactly what you do with your c8-bishop in the Slav and the Caro-Kann. Get it out first, then build the pawn chain behind it. The London player then plays e3, Nf3, Bd3, Nbd2, c3 and castles, often the same moves every game.',
      },
      {
        san: 'Nf6',
        why: 'Your knight develops to its best square, guards d5 and stops e4. It also keeps your options open: if White plays c4 later, ...c6 gives you a Slav.',
        ideas: ['development', 'center'],
        marks: ['f6d5', 'f6e4'],
        whyNot: [
          {
            san: 'c6',
            alsoGood: true,
            text: 'Just as good, and often the same position after ...Nf6 a move later. You know it from your "Against everything else" course.',
          },
        ],
      },
      {
        san: 'e3',
        why: 'White starts the London pyramid: e3 supports d4 and opens the f1-bishop.',
        ideas: ['pawn-chain'],
        marks: ['e3d4', 'f1d3'],
      },
      {
        san: 'c6',
        why: 'The Slav move: c6 supports d5, keeps the c8–h3 diagonal open for your bishop, and opens the d8–a5 diagonal, so your queen can reach b6 one day and hit b2.',
        ideas: ['center', 'bad-bishop'],
        marks: ['c6d5', 'c8f5', 'd8b6'],
        deeper:
          'Why is b2 interesting? In most openings the c1-bishop guards b2. In the London it has left for f4, so b2 is only guarded if White remembers it. That\'s the idea behind ...Qb6 in the London lines: see "6...Qb6 7.Be2? The b2-pawn falls".',
      },
      {
        san: 'Nf3',
        why: 'White develops the knight and covers e5.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Bf5',
        why: 'Your light bishop comes out BEFORE ...e6, the same rule as in your Caro-Kann. Now both sides have a good bishop outside the pawn chain.',
        ideas: ['bad-bishop', 'development'],
        marks: ['c8f5', 'f5b1'],
        deeper:
          'If you play ...e6 first, your c8-bishop is shut in behind the pawns on d5 and e6 for a long time: that is the bad bishop of the Queen\'s Gambit Declined. Out on f5, it fights for e4 and for the b1–h7 diagonal White wants for Bd3.',
      },
      {
        san: 'Bd3',
        why: 'White offers to trade the light-squared bishops: the London player\'s Bd3 always wants the b1–h7 diagonal, toward your king.',
        ideas: ['trades'],
        marks: ['d3f5:red', 'd3h7:red'],
      },
      {
        san: 'Bxd3',
        why: 'You take. Trading pieces makes a solid position even safer, and White\'s queen has to take back.',
        ideas: ['trades'],
        marks: ['f5d3'],
        whyNot: [
          {
            san: 'e6',
            alsoGood: true,
            text: 'Also good, and the engine likes it: if Bxf5, exf5 and your doubled f-pawns control e4. But the simple trade is easier to play.',
          },
        ],
      },
      {
        san: 'Qxd3',
        why: 'White takes back with the queen, which now looks at h7 and helps the e4 push.',
        marks: ['d3h7:red', 'e3e4:red'],
      },
      {
        san: 'e6',
        why: 'Now the wall: ...e6 backs up d5 and opens the way for your f8-bishop. Your light bishop is already traded, so nothing is shut in.',
        ideas: ['development'],
        marks: ['e6d5', 'f8e7'],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
        marks: ['g1'],
      },
      {
        san: 'Nbd7',
        why: 'Your knight goes to d7, as in every Slav setup: it supports ...e5 and ...c5 later, and it can recapture on f6 if White trades knights there.',
        ideas: ['development'],
        marks: ['d7e5', 'd7f6'],
      },
      {
        san: 'Nbd2',
        why: 'White\'s last minor piece comes out. From d2 the knight supports e4, White\'s main idea in the London.',
        ideas: ['development'],
        marks: ['d2e4:red'],
      },
      {
        san: 'Be7',
        why: 'You finish developing, and you castle next. On e7 the bishop is safe: no e4–e5 push can fork it with your f6-knight.',
        ideas: ['development', 'prophylaxis'],
        marks: ['f8e7', 'e8g8'],
        whyNot: [
          {
            san: 'e5',
            text: 'Too early: dxe5 and White\'s bishop on f4 and knight on f3 both hold the pawn on e5, while it hits your f6-knight. You lose a pawn. See "8...e5? The London bishop watches e5".',
          },
        ],
        deeper:
          'Why not ...Bd6, offering to trade the dark bishops? It is playable, and White may well take on d6. But ...Be7 never runs into tricks with e4–e5, and that matters more than a tiny bit of activity.',
      },
      {
        san: 'e4',
        why: 'White pushes e4 to gain space in the centre and open lines toward your kingside.',
        ideas: ['center', 'space'],
        marks: ['e4d5:red', 'e4e5:red'],
      },
      {
        san: 'dxe4',
        why: 'You take, before White can push e5 and cramp you. The centre opens, and pieces get traded.',
        ideas: ['tension', 'trades'],
        marks: ['d5e4'],
      },
      {
        san: 'Nxe4',
        why: 'White takes back with the knight.',
        marks: ['d2e4'],
      },
      {
        san: 'Nxe4',
        why: 'Trade knights: every trade takes away an attacker from your king, and you have less space, so you want fewer pieces on the board.',
        ideas: ['trades'],
        marks: ['f6e4'],
      },
      {
        san: 'Qxe4',
        why: 'White\'s queen takes back and lands in the centre.',
        marks: ['e4'],
      },
      {
        san: 'Nf6',
        why: 'Your d7-knight steps to f6 and attacks the queen, so you gain a move, and the knight guards your king again.',
        ideas: ['tempo', 'development'],
        marks: ['f6e4', 'f6h7'],
      },
    ],
    plan:
      'A calm, equal position. Castle next, then free your game with ...c5 (or ...Qa5/...Qb6 and ...Rfd8): you have no weaknesses and a solid pawn wall. White\'s plans in the London are Ne5 with f4 (a kingside attack), c3 with Qc2, or this e4 push; if White plays Ne5 instead of e4, trade it with ...Nxe5 and hit the centre with ...c5.',
  },
  {
    id: 'oth-london-c4',
    name: '2.Bf4 with c4 and Qb3',
    kind: 'branch',
    from: { line: 'oth-london', ply: 8 },
    often: 'common',
    summary:
      'London players often add c4 and Qb3 against b7: you guard it with ...Qc8 (not ...Qc7, which the f4-bishop hits), and when Nh4 chases your bishop, let White take on g6: you get an open h-file.',
    moves: [
      {
        san: 'c4',
        why: 'White adds c4, as in a Queen\'s Gambit: it attacks d5, and it prepares Qb3 against b7, which your bishop no longer guards.',
        ideas: ['tension'],
        marks: ['c4d5:red', 'd1b3:red'],
      },
      {
        san: 'e6',
        why: 'You support d5 a second time and open the f8-bishop. Your light bishop is already out, so ...e6 costs nothing.',
        ideas: ['center', 'development'],
        marks: ['e6d5', 'f8b4'],
      },
      {
        san: 'Nc3',
        why: 'White develops and puts a third attacker on d5.',
        ideas: ['development'],
        marks: ['c3d5:red'],
      },
      {
        san: 'Nbd7',
        why: 'Your knight develops toward the centre and keeps an eye on e5 and c5.',
        ideas: ['development'],
        marks: ['d7e5', 'd7c5'],
        whyNot: [
          {
            san: 'Qb6',
            alsoGood: true,
            text: 'Also good: the queen hits b2 (the London bishop has left c1). White must react; if White forgets, you win a pawn: see "6...Qb6 7.Be2? The b2-pawn falls".',
          },
        ],
      },
      {
        san: 'Qb3',
        why: 'The queen attacks b7. With your bishop on f5, nothing guards it.',
        ideas: ['early-queen'],
        marks: ['b3b7:red'],
      },
      {
        san: 'Qc8',
        why: 'Your queen guards b7 from c8. It is a quiet move, but it keeps everything safe and leaves the c8–h3 diagonal open for your bishop to come home if needed.',
        ideas: ['prophylaxis'],
        marks: ['c8b7', 'b3b7:red'],
        whyNot: [
          {
            san: 'Be7',
            text: 'A mistake: you develop and forget b7. Qxb7 wins a pawn and the queen keeps attacking c6 and your rook. See "7...Be7? Forgetting b7".',
          },
          {
            san: 'Qc7',
            text: 'A blunder: White\'s bishop on f4 takes the queen, Bxc7. In the London, c7 is never a square for your queen.',
          },
        ],
        deeper:
          'In the Queen\'s Gambit order (see "4.e3 Bf5 5.Qb3: the queen hits b7") you meet Qb3 with ...Qb6, and after c5 your queen drops back to c7. Here the bishop on f4 covers c7, so after ...Qb6 c5! the queen can\'t drop back to c7, and trading on b3 gives White space and the a-file. ...Qc8 avoids all that.',
      },
      {
        san: 'Nh4',
        why: 'White chases your bishop, hoping to win the bishop pair.',
        ideas: ['tempo'],
        marks: ['h4f5:red', 'h4g6:red'],
      },
      {
        san: 'Bg6',
        why: 'The bishop steps back to g6, where it is guarded by the h7-pawn. If White takes it, you take back toward the centre with the h-pawn.',
        marks: ['f5g6', 'h7g6'],
        whyNot: [
          {
            san: 'Be4',
            alsoGood: true,
            text: 'Also good, the engine\'s choice: the bishop blocks the e-file and dares White to win it with f3. ...Bg6 is simpler.',
          },
        ],
      },
      {
        san: 'Nxg6',
        why: 'White takes the bishop: now White has the two bishops.',
        ideas: ['trades'],
        marks: ['h4g6'],
      },
      {
        san: 'hxg6',
        why: 'You take back with the h-pawn, toward the centre. Your rook on h8 now has an open h-file, and your pawns on g6, g7 and f7 still guard your king well.',
        ideas: ['half-open-file'],
        marks: ['h7g6', 'h8h2'],
        deeper:
          'You know this from the Caro-Kann: when White takes a bishop on g6, ...hxg6 opens the h-file for your rook. Against a White king on g1 the rook on h8 can become an attacker, and the h2-pawn becomes a target.',
      },
    ],
    plan:
      'A solid position: White has the bishop pair, you have an open h-file and no weaknesses. Continue with ...Be7, ...dxc4 when White\'s bishop comes to d3 or e2 (so it has to spend a move taking back), then ...Nd5 or ...Nb6 and castle. Your freeing breaks are ...c5 and ...e5.',
  },
  {
    id: 'oth-london-b7',
    name: '7...Be7? Forgetting b7',
    kind: 'trap',
    from: { line: 'oth-london-c4', ply: 13 },
    often: 'common',
    summary:
      'You develop normally while White\'s queen sits on b3: your bishop has left c8, so Qxb7 wins a pawn and the queen keeps attacking c6 and your rook on a8.',
    moves: [
      {
        san: 'Be7',
        why: 'A natural developing move, but it ignores White\'s last move: the queen on b3 attacks b7, and your bishop on f5 no longer guards it.',
        mistake: true,
        ideas: ['early-queen'],
        marks: ['b3b7:red'],
      },
      {
        san: 'Qxb7',
        why: 'White takes the pawn. The queen now attacks c6 and stares at your a8-rook; Nb5 ideas against c7 come next.',
        ideas: ['early-queen'],
        marks: ['b7c6:red', 'b7a8:red'],
      },
    ],
    plan:
      'You are a pawn down and your queenside is loose. Next time: when your light bishop has left c8 and White\'s queen reaches b3, guard b7 first (...Qc8, ...Qb6, or ...Qc7 when no bishop hits c7). Before every setup move, ask: what does White\'s last move attack?',
  },
  {
    id: 'oth-london-be2',
    name: '6...Qb6 7.Be2? The b2-pawn falls',
    kind: 'trap',
    from: { line: 'oth-london-c4', ply: 11 },
    often: 'sometimes',
    summary:
      'Your queen hits b2, and White develops on autopilot with Be2: ...Qxb2 wins a pawn, and after Na4 the check ...Bb4+ and ...Qc2 keep you a clear pawn up.',
    moves: [
      {
        san: 'Qb6',
        why: 'Your queen goes to b6 and attacks b2. In the London the c1-bishop has left, so b2 has lost its natural guard.',
        ideas: ['early-queen'],
        marks: ['b6b2', 'f4c1:red'],
      },
      {
        san: 'Be2',
        why: 'White develops as if nothing happened, and leaves b2 hanging.',
        mistake: true,
        marks: ['b6b2:red'],
      },
      {
        san: 'Qxb2',
        why: 'You take the pawn. Now your queen attacks the c3-knight and the a1-rook at the same time.',
        ideas: ['early-queen'],
        marks: ['b2c3', 'b2a1'],
      },
      {
        san: 'Na4',
        why: 'The best try: the knight escapes and attacks your queen.',
        marks: ['a4b2:red'],
      },
      {
        san: 'Bb4+',
        why: 'Check first! Your bishop comes out with gain of time and White\'s king is disturbed before your queen retreats.',
        ideas: ['tempo', 'development'],
        marks: ['b4e1'],
      },
      {
        san: 'Kf1',
        why: 'White\'s king steps aside and gives up castling.',
        marks: ['f1'],
      },
      {
        san: 'Qc2',
        why: 'Your queen finds a safe square and offers a queen trade, which suits you: you are a pawn up.',
        ideas: ['trades'],
        marks: ['c2d1'],
      },
      {
        san: 'Qxc2',
        why: 'White trades queens.',
        ideas: ['trades'],
      },
      {
        san: 'Bxc2',
        why: 'You take back with the bishop, which now attacks the knight on a4.',
        marks: ['c2a4'],
      },
    ],
    plan:
      'A clean extra pawn in a queenless position: White\'s king is stuck on f1 and the a4-knight is loose. Keep the bishop safe (...Be7 when a3 hits it), develop with ...Nbd7, ...Ke7 and ...Rhc8, and trade pieces: every trade makes the extra pawn count more.',
  },
  {
    id: 'oth-london-e5',
    name: '8...e5? The London bishop watches e5',
    kind: 'trap',
    from: { line: 'oth-london', ply: 15 },
    often: 'common',
    summary:
      'You push ...e5 to free your game before preparing it: dxe5 hits your f6-knight, the f4-bishop and f3-knight hold the e5-pawn, and taking it back with ...Nxe5 loses a piece.',
    moves: [
      {
        san: 'e5',
        why: 'It looks like the right freeing break, but it isn\'t prepared: White\'s bishop on f4 and knight on f3 both watch e5.',
        mistake: true,
        marks: ['f4e5:red', 'f3e5:red'],
      },
      {
        san: 'dxe5',
        why: 'White takes, and the pawn on e5 now attacks your f6-knight.',
        marks: ['e5f6:red'],
      },
      {
        san: 'Nxe5',
        why: 'The natural recapture, but count: the e5-square is attacked by White\'s knight and bishop and defended only by your knight.',
        mistake: true,
        marks: ['f3e5:red', 'f4e5:red'],
      },
      {
        san: 'Nxe5',
        why: 'White takes the knight, and nothing of yours can take back: you are a piece down.',
        marks: ['f3e5'],
      },
    ],
    plan:
      'The lesson: in the London, e5 belongs to White\'s bishop and knight. Prepare ...e5 (with ...Qc7, ...Re8 and ...Bd6 to trade the f4-bishop), or play ...c5 instead, which no White piece is watching. Before a pawn break, count attackers and defenders on the square.',
  },
  // ---------------------------------------------------------------- 2.Nf3
  {
    id: 'oth-nf3',
    name: '2.Nf3 and 3.e3: quiet development',
    kind: 'branch',
    from: { line: 'main', ply: 2 },
    often: 'very common',
    summary:
      'White develops quietly with Nf3 and e3: your bishop comes to f5 before White\'s reaches d3, you trade it, play ...c6 before ...e6 (so Qb5+ never hits b7), and meet e4 by taking.',
    moves: [
      {
        san: 'Nf3',
        why: 'White develops the knight first and keeps every plan open: c4 (a Queen\'s Gambit), Bf4 (the London) or e3 (the Colle).',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Nf6',
        why: 'You develop too and keep your options open. If White plays 3.c4, ...c6 brings you back to the Slav.',
        ideas: ['development'],
        marks: ['f6e4'],
        deeper:
          'Your answers to White\'s third move: 3.c4 c6 4.Nc3 is exactly the main line (see "Main line: 4.Nc3 dxc4 5.a4 Bf5"), and 3.c4 c6 4.e3 Bf5 is "4.e3: the quiet Slav". 3.Bf4 c6 is the London (see "2.Bf4: the London System"), and 3.g3 is "2.Nf3 and 3.g3: the fianchetto". One setup answers all of them.',
        whyNot: [
          {
            san: 'c6',
            alsoGood: true,
            text: 'Just as good: after 3.c4 Nf6 you are in the Slav too.',
          },
        ],
      },
      {
        san: 'e3',
        why: 'A quiet move: White supports d4 and opens the f1-bishop for Bd3.',
        ideas: ['pawn-chain'],
        marks: ['e3d4', 'f1d3'],
      },
      {
        san: 'Bf5',
        why: 'Your light bishop comes out BEFORE ...e6, and before White\'s bishop reaches d3, so you take the b1–h7 diagonal first.',
        ideas: ['bad-bishop', 'development'],
        marks: ['c8f5', 'f5b1'],
        deeper:
          'If White now plays 4.c4 c6, you have the Slav with ...Bf5 already in: see "4.e3: the quiet Slav". Order matters here: if you want the bishop on f5, it has to come out now, because once White\'s bishop stands on d3, ...Bf5 just hangs (see "3...Bf5?? into the bishop on d3").',
      },
      {
        san: 'Bd3',
        why: 'White offers to trade bishops, as the London players do.',
        ideas: ['trades'],
        marks: ['d3f5:red'],
      },
      {
        san: 'Bxd3',
        why: 'You trade. White\'s queen has to come out to take back.',
        ideas: ['trades'],
        marks: ['f5d3'],
      },
      {
        san: 'Qxd3',
        why: 'White takes back with the queen. Look where it points: b5 and h7.',
        marks: ['d3b5:red', 'd3h7:red'],
      },
      {
        san: 'c6',
        why: 'The Slav move, at the right moment: it takes b5 away from White\'s queen. Your bishop has gone, so b7 has no guard; with ...c6, Qb5+ is no longer possible.',
        ideas: ['prophylaxis', 'center'],
        marks: ['c6b5', 'c6d5'],
        deeper:
          '...e6 first is also playable, but then Qb5+ checks your king and hits b7 at the same moment, and you have to find an answer (...Qd7 or ...c6). Playing ...c6 first takes the trick away before it exists: that is prophylaxis.',
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
        marks: ['g1'],
      },
      {
        san: 'e6',
        why: 'Your pawn wall is complete, and the f8-bishop is free to come out.',
        ideas: ['development'],
        marks: ['e6d5', 'f8e7'],
      },
      {
        san: 'Nbd2',
        why: 'White prepares e4 with the knight\'s help.',
        ideas: ['development'],
        marks: ['d2e4:red'],
      },
      {
        san: 'Nbd7',
        why: 'Your knight to d7, as always: it supports ...e5 and ...c5 later.',
        ideas: ['development'],
        marks: ['d7e5', 'd7c5'],
      },
    ],
    plan:
      'The same position as against the London, with White\'s bishop still on c1. White\'s plan is e4; when it comes, take (...dxe4), trade knights, and put your knight back on f6 with gain of time against the queen. Finish with ...Be7 and castle, then free your game with ...c5 or ...e5.',
  },
  {
    id: 'oth-nf3-g3',
    name: '2.Nf3 and 3.g3: the fianchetto',
    kind: 'branch',
    from: { line: 'oth-nf3', ply: 4 },
    often: 'sometimes',
    summary:
      'White fianchettoes the light bishop (a Catalan or King\'s Indian Attack setup): you play ...c6, ...Bf5, ...e6, ...Be7, castle, and meet Nh4 with ...Be4, trading off White\'s best bishop.',
    moves: [
      {
        san: 'g3',
        why: 'White prepares Bg2: the bishop will aim down the long diagonal at your queenside.',
        ideas: ['fianchetto'],
        marks: ['f1g2', 'g2b7:red'],
      },
      {
        san: 'c6',
        why: 'Your Slav pawn: it supports d5 and blunts the long diagonal, so the g2-bishop will bite on granite.',
        ideas: ['center', 'fianchetto'],
        marks: ['c6d5', 'g2d5:red'],
      },
      {
        san: 'Bg2',
        why: 'The bishop takes the long diagonal.',
        ideas: ['fianchetto'],
        marks: ['g2d5:red'],
      },
      {
        san: 'Bf5',
        why: 'Your light bishop comes out before ...e6, as always.',
        ideas: ['bad-bishop', 'development'],
        marks: ['c8f5'],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
        marks: ['g1'],
      },
      {
        san: 'e6',
        why: 'The wall is complete and your f8-bishop can come out.',
        ideas: ['development'],
        marks: ['e6d5'],
      },
      {
        san: 'c4',
        why: 'White hits d5 with the c-pawn: a Catalan-style position.',
        ideas: ['tension'],
        marks: ['c4d5:red'],
      },
      {
        san: 'Be7',
        why: 'You develop and get ready to castle. On e7 the bishop is solid and safe.',
        ideas: ['development'],
        marks: ['f8e7', 'e8g8'],
      },
      {
        san: 'Nc3',
        why: 'White develops and adds pressure on d5.',
        ideas: ['development'],
        marks: ['c3d5:red'],
      },
      {
        san: 'O-O',
        why: 'You castle: your king is safe behind an unbroken wall of pawns.',
        ideas: ['castle'],
        marks: ['g8'],
      },
      {
        san: 'Nh4',
        why: 'White chases your bishop, hoping to win the bishop pair.',
        ideas: ['tempo'],
        marks: ['h4f5:red'],
      },
      {
        san: 'Be4',
        why: 'The bishop jumps to e4, right in front of White\'s g2-bishop. If White trades it, your knight takes back on e4 with a strong central post.',
        ideas: ['trades'],
        marks: ['f5e4', 'e4g2'],
        whyNot: [
          {
            san: 'Bg6',
            alsoGood: true,
            text: 'Also playable: after Nxg6 hxg6 you get the open h-file. ...Be4 is a little more active.',
          },
        ],
      },
    ],
    plan:
      'If Nxe4, take back with the knight and keep it in the centre; if f3, drop the bishop back to g6. Then ...Nbd7 and the freeing breaks ...c5 or ...dxc4 followed by ...c5. White\'s g2-bishop is strong on the long diagonal: your c6–d5 pawns keep it quiet, so don\'t move them without a reason.',
  },
  // ---------------------------------------------------------------- 2.e3: the Colle
  {
    id: 'oth-colle',
    name: '2.e3 and 3.Bd3: the Colle',
    kind: 'branch',
    from: { line: 'main', ply: 2 },
    often: 'common',
    summary:
      'In the Colle White\'s bishop reaches d3 first, so ...Bf5 would hang: you put the bishop on g4 instead, pinning the f3-knight, and take on e4 the moment White pushes it.',
    moves: [
      {
        san: 'e3',
        why: 'The Colle System: White supports d4 and opens the f1-bishop first, leaving the c1-bishop behind the pawns for now.',
        ideas: ['pawn-chain'],
        marks: ['e3d4', 'f1d3'],
      },
      {
        san: 'Nf6',
        why: 'You develop and guard d5. White\'s bishop is coming to d3, so you don\'t rush your light bishop yet.',
        ideas: ['development'],
        marks: ['f6d5', 'f6e4'],
      },
      {
        san: 'Bd3',
        why: 'White\'s bishop takes the b1–h7 diagonal first, and now it covers f5.',
        ideas: ['development'],
        marks: ['d3f5:red', 'd3h7:red'],
      },
      {
        san: 'c6',
        why: 'Your Slav pawn: it supports d5 and gives your queen the d8–a5 diagonal. You wait with the bishop until White\'s knight comes to f3.',
        ideas: ['center'],
        marks: ['c6d5'],
        whyNot: [
          {
            san: 'Bf5',
            text: 'A blunder: White\'s bishop on d3 simply takes it, Bxf5, and nothing of yours can take back. See "3...Bf5?? into the bishop on d3".',
          },
        ],
      },
      {
        san: 'Nf3',
        why: 'White develops the knight.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Bg4',
        why: 'The bishop comes out to g4 instead of f5 and pins the f3-knight to White\'s queen. Still outside the pawn wall, still before ...e6.',
        ideas: ['pin', 'bad-bishop'],
        marks: ['g4f3', 'f3d1'],
        deeper:
          'The knight on f3 supports e4 and e5, White\'s two favourite pushes in the Colle. Pinning it makes both harder. If White plays h3, you can take on f3 (giving the bishop for the knight is fine here) or keep the pin with ...Bh5.',
      },
      {
        san: 'Nbd2',
        why: 'White develops and prepares e4.',
        ideas: ['development'],
        marks: ['d2e4:red'],
      },
      {
        san: 'e6',
        why: 'Your wall is complete and the f8-bishop is free.',
        ideas: ['development'],
        marks: ['e6d5'],
      },
      {
        san: 'c3',
        why: 'The Colle triangle: c3, d4, e3. White makes d4 rock-solid before pushing e4.',
        ideas: ['pawn-chain'],
        marks: ['c3d4'],
      },
      {
        san: 'Nbd7',
        why: 'The knight to d7, as always: it supports ...e5 and can recapture on f6.',
        ideas: ['development'],
        marks: ['d7e5'],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
        marks: ['g1'],
      },
      {
        san: 'Bd6',
        why: 'Your last minor piece comes out to its most active square, aiming at h2.',
        ideas: ['development'],
        marks: ['f8d6', 'd6h2'],
      },
      {
        san: 'e4',
        why: 'White pushes e4: the Colle\'s big idea. Look closely: e4–e5 next would fork your bishop on d6 and your knight on f6.',
        ideas: ['center'],
        marks: ['e4e5:red', 'e5d6:red', 'e5f6:red'],
      },
      {
        san: 'Nxe4',
        why: 'You take at once, before e5 can fork anything. Trading in the centre also takes the punch out of White\'s attack.',
        ideas: ['trades', 'fork-trick'],
        marks: ['f6e4'],
        whyNot: [
          {
            san: 'O-O',
            text: 'A blunder: e4–e5 forks your bishop on d6 and knight on f6, and you lose a piece. See "8...O-O?? The e4–e5 fork".',
          },
        ],
      },
      {
        san: 'Nxe4',
        why: 'White takes back with the knight.',
        marks: ['d2e4'],
      },
      {
        san: 'dxe4',
        why: 'You take back with the pawn, and now it attacks White\'s bishop.',
        ideas: ['tempo'],
        marks: ['d5e4', 'e4d3'],
      },
      {
        san: 'Bxe4',
        why: 'White\'s bishop takes the pawn.',
        marks: ['d3e4'],
      },
      {
        san: 'O-O',
        why: 'Now you castle: nothing can fork you any more, and your pieces are all developed.',
        ideas: ['castle'],
        marks: ['g8'],
      },
    ],
    plan:
      'An equal, quiet position. Put a rook on e8, keep your bishop pinning the f3-knight (if h3, ...Bh5 or ...Bxf3), and prepare ...e5 or ...c5 to challenge d4. The c6-pawn keeps White\'s e4-bishop from biting on b7.',
  },
  {
    id: 'oth-colle-bf5',
    name: '3...Bf5?? into the bishop on d3',
    kind: 'trap',
    from: { line: 'oth-colle', ply: 5 },
    often: 'common',
    summary:
      'You play the Slav\'s ...Bf5 on autopilot while White\'s bishop already stands on d3: Bxf5 wins your bishop for nothing.',
    moves: [
      {
        san: 'Bf5',
        why: 'Your usual setup move, but here it is a blunder: White\'s bishop on d3 already covers f5, and nothing of yours guards that square.',
        mistake: true,
        ideas: ['bad-bishop'],
        marks: ['d3f5:red'],
      },
      {
        san: 'Bxf5',
        why: 'White takes the bishop, and you can\'t take back: you are a piece down.',
        marks: ['d3f5'],
      },
    ],
    plan:
      'A setup is a plan, not a list to play blindly. ...Bf5 is right when it gets there first or is guarded; when White\'s bishop is already on d3, play ...c6 and ...Bg4 after Nf3 instead.',
  },
  {
    id: 'oth-colle-fork',
    name: '8...O-O?? The e4–e5 fork',
    kind: 'trap',
    from: { line: 'oth-colle', ply: 15 },
    often: 'common',
    summary:
      'White pushes e4 and you castle by habit: e4–e5 forks your bishop on d6 and knight on f6, and you lose a piece.',
    moves: [
      {
        san: 'O-O',
        why: 'Castling is usually a good move, but here it ignores White\'s threat: the e4-pawn wants to go to e5.',
        mistake: true,
        ideas: ['fork-trick'],
        marks: ['e4e5:red'],
      },
      {
        san: 'e5',
        why: 'The pawn attacks your bishop on d6 and your knight on f6 at the same time. You can save only one of them.',
        ideas: ['fork-trick'],
        marks: ['e5d6:red', 'e5f6:red'],
      },
    ],
    plan:
      'You lose a piece for a pawn. The lesson: when your bishop is on d6 and your knight on f6, a White pawn on e4 is a fork waiting to happen. Take on e4 at once (...Nxe4 or ...dxe4), or put the bishop on e7 or c7 beforehand.',
  },
  // ---------------------------------------------------------------- 2.Bg5
  {
    id: 'oth-bg5',
    name: '2.Bg5: the bishop goes first',
    kind: 'branch',
    from: { line: 'main', ply: 2 },
    often: 'sometimes',
    summary:
      'White\'s bishop jumps to g5 and leaves b2 without its guard: you ask it with ...h6, play ...c6 and ...Qb6 against b2, then ...Bf5, ...Nd7 and ...e6.',
    moves: [
      {
        san: 'Bg5',
        why: 'White develops the dark bishop at once and attacks e7. It looks aggressive, but the bishop has left b2 without a guard.',
        ideas: ['development'],
        marks: ['g5e7:red', 'c1b2:red'],
      },
      {
        san: 'h6',
        why: 'You ask the bishop what it wants: it must take a step back or decide where to live. The h6-pawn also gives your king an escape square later.',
        ideas: ['tempo'],
        marks: ['h6g5'],
      },
      {
        san: 'Bh4',
        why: 'The bishop keeps the pin-to-come on e7 and the d8–h4 diagonal.',
        marks: ['h4e7:red'],
      },
      {
        san: 'c6',
        why: 'The Slav pawn: it supports d5 and opens the way for your queen to b6.',
        ideas: ['center'],
        marks: ['c6d5', 'd8b6'],
      },
      {
        san: 'Nf3',
        why: 'White develops the knight.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Qb6',
        why: 'Your queen attacks b2. White\'s bishop is far away on h4, so White has to spend a move guarding it.',
        ideas: ['early-queen', 'tempo'],
        marks: ['b6b2'],
        deeper:
          'This is a standard idea whenever White\'s dark bishop leaves c1 early: the London, the Trompowsky and here. Your queen isn\'t in danger on b6, because White has no piece that can attack it easily. Watch out only for c4–c5 pushes and Qb3 offers to trade.',
      },
      {
        san: 'e3',
        why: 'White develops and opens the f1-bishop, quietly offering the b2-pawn.',
        ideas: ['gambit'],
        marks: ['f1d3'],
      },
      {
        san: 'Bf5',
        why: 'Your light bishop comes out before ...e6, as always, and you keep the b2 threat for later.',
        ideas: ['bad-bishop', 'development'],
        marks: ['c8f5', 'b6b2'],
        whyNot: [
          {
            san: 'Qxb2',
            alsoGood: true,
            text: 'Also good, the engine likes it: you win a pawn, but after Nbd2 and Rb1 your queen gets chased around the queenside. ...Bf5 keeps it simple.',
          },
        ],
      },
      {
        san: 'Qc1',
        why: 'White\'s queen guards b2 from c1.',
        ideas: ['prophylaxis'],
        marks: ['c1b2'],
      },
      {
        san: 'Nd7',
        why: 'The knight comes to d7 first, so your other knight can go to f6 without being pinned and doubled by Bxf6 with ...exf6 or ...gxf6.',
        ideas: ['development'],
        marks: ['d7f6'],
      },
      {
        san: 'c4',
        why: 'White hits d5 with the c-pawn.',
        ideas: ['tension'],
        marks: ['c4d5:red'],
      },
      {
        san: 'e6',
        why: 'You support d5 again and open the f8-bishop.',
        ideas: ['center', 'development'],
        marks: ['e6d5'],
      },
      {
        san: 'Nc3',
        why: 'White develops and adds pressure on d5.',
        ideas: ['development'],
        marks: ['c3d5:red'],
      },
      {
        san: 'Ngf6',
        why: 'Your last knight comes out. If Bxf6, you take back with the d7-knight and keep your pawns healthy.',
        ideas: ['development'],
        marks: ['g8f6', 'd7f6'],
      },
    ],
    plan:
      'Next ...Be7 and castle. If White plays c5, drop the queen back to d8 or c7 (the bishop is on h4, not f4, so c7 is safe) and break with ...e5 or ...b6. If White trades on f6, take back with the d7-knight. Your position is solid and equal.',
  },
  {
    id: 'oth-bg5-nc3',
    name: '5.Nc3? The b2-pawn and the knight',
    kind: 'trap',
    from: { line: 'oth-bg5', ply: 8 },
    often: 'sometimes',
    summary:
      'White develops with Nc3 and forgets b2: ...Qxb2 wins a pawn and attacks the c3-knight and the a1-rook at once, and White\'s king has to walk to d2.',
    moves: [
      {
        san: 'Nc3',
        why: 'A natural developing move, but it ignores your queen on b6: b2 is unguarded, and so is the c3-knight behind it.',
        mistake: true,
        marks: ['b6b2:red'],
      },
      {
        san: 'Qxb2',
        why: 'You take, and now your queen attacks the c3-knight (with check if it takes there) and the rook on a1.',
        ideas: ['early-queen', 'fork-trick'],
        marks: ['b2c3', 'b2a1'],
      },
      {
        san: 'Kd2',
        why: 'White\'s best try: the king guards the knight, but it will never castle now.',
        marks: ['d2c3'],
      },
      {
        san: 'Nf6',
        why: 'You develop and bring a defender to your kingside. You are a pawn up and White\'s king stands in the middle of the board.',
        ideas: ['development'],
        marks: ['g8f6'],
      },
      {
        san: 'Rb1',
        why: 'White\'s rook chases your queen.',
        marks: ['b1b2:red'],
      },
      {
        san: 'Qa3',
        why: 'The queen steps back to safety and still watches the c3-knight.',
        marks: ['a3c3'],
      },
    ],
    plan:
      'A pawn up, and White\'s king can\'t castle. Develop fast: ...Nbd7, ...e6, ...Bb4 or ...Be7, then castle and open lines toward White\'s king. Keep an eye on your queen: don\'t let it get trapped on the a-file.',
  },
  // ---------------------------------------------------------------- 2.Nc3: the Veresov and the Jobava
  {
    id: 'oth-nc3',
    name: '2.Nc3 Nf6 3.Bg5: the Veresov',
    kind: 'branch',
    from: { line: 'main', ply: 2 },
    often: 'sometimes',
    summary:
      'White develops the knight to c3 and pins with Bg5: you play ...c6, ...h6 and ...Qb6 against b2, then the usual ...Bf5, trading bishops when White plays Bd3.',
    moves: [
      {
        san: 'Nc3',
        why: 'White develops the queen\'s knight in front of the c-pawn and prepares e4.',
        ideas: ['development'],
        marks: ['c3e4:red'],
      },
      {
        san: 'Nf6',
        why: 'You develop and stop e4.',
        ideas: ['development'],
        marks: ['f6e4'],
      },
      {
        san: 'Bg5',
        why: 'The Veresov: the bishop pins your knight to the e7-pawn and the queen behind it, hoping for f3 and e4.',
        ideas: ['pin'],
        marks: ['g5f6:red'],
      },
      {
        san: 'c6',
        why: 'The Slav pawn: it supports d5 and opens the d8–a5 diagonal. With White\'s bishop gone from c1, your queen has a target on b2.',
        ideas: ['center'],
        marks: ['c6d5', 'd8b6'],
      },
      {
        san: 'e3',
        why: 'White supports d4 and opens the f1-bishop.',
        ideas: ['development'],
        marks: ['f1d3'],
      },
      {
        san: 'h6',
        why: 'You ask the bishop to decide: take on f6 (giving you the bishop pair) or step back to h4.',
        ideas: ['tempo'],
        marks: ['h6g5'],
      },
      {
        san: 'Bh4',
        why: 'White keeps the bishop.',
        marks: ['h4f6:red'],
      },
      {
        san: 'Qb6',
        why: 'Your queen hits b2: White\'s dark bishop has left c1, and if ...Qxb2 comes, the c3-knight hangs too.',
        ideas: ['early-queen'],
        marks: ['b6b2', 'b2c3'],
        deeper:
          'A natural mistake here is Nf3?, developing and forgetting b2: ...Qxb2 attacks the c3-knight and the a1-rook, and after Na4 Qa3 you are a clean pawn up. The same trick works after 2.Bg5: see "5.Nc3? The b2-pawn and the knight".',
      },
      {
        san: 'Rb1',
        why: 'White guards b2 with the rook.',
        ideas: ['prophylaxis'],
        marks: ['b1b2'],
      },
      {
        san: 'Bf5',
        why: 'Your light bishop comes out before ...e6, as always.',
        ideas: ['bad-bishop', 'development'],
        marks: ['c8f5'],
      },
      {
        san: 'Bd3',
        why: 'White offers to trade bishops.',
        ideas: ['trades'],
        marks: ['d3f5:red'],
      },
      {
        san: 'Bxd3',
        why: 'You trade.',
        ideas: ['trades'],
        marks: ['f5d3'],
      },
      {
        san: 'Qxd3',
        why: 'White takes back with the queen.',
        marks: ['d3h7:red'],
      },
      {
        san: 'e6',
        why: 'Your wall is complete and the f8-bishop is free.',
        ideas: ['development'],
        marks: ['e6d5'],
      },
      {
        san: 'Nf3',
        why: 'White develops the last knight.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Nbd7',
        why: 'Your knight to d7, as always: if White takes on f6, it takes back and your pawns stay healthy.',
        ideas: ['development'],
        marks: ['d7f6'],
      },
    ],
    plan:
      'Next ...Be7 (or ...Bb4, pinning the c3-knight) and castle. Then the freeing breaks ...c5 or ...e5. White\'s knight on c3 blocks the c-pawn, so White has no c4 break: the queenside is quiet, and your queen on b6 is well placed.',
  },
  {
    id: 'oth-jobava',
    name: '2.Nc3 Nf6 3.Bf4: the Jobava London',
    kind: 'branch',
    from: { line: 'oth-nc3', ply: 4 },
    often: 'sometimes',
    summary:
      'The Jobava London puts the knight on c3 and the bishop on f4, eyeing Nb5 against c7: ...c6 takes b5 away, then you play the usual ...Bf5, ...e6, ...Nbd7 and ...Be7.',
    moves: [
      {
        san: 'Bf4',
        why: 'The Jobava London: the bishop and the knight together point at c7. White threatens Nb5 and Nxc7+.',
        ideas: ['development'],
        marks: ['f4c7:red', 'c3b5:red'],
      },
      {
        san: 'c6',
        why: 'The Slav pawn does a second job here: it covers b5, so White\'s knight can\'t jump in there. c7 is safe for good.',
        ideas: ['prophylaxis', 'center'],
        marks: ['c6b5', 'c6d5'],
        deeper:
          'Other moves work too (...e6, ...a6, ...Bf5 with ...Na6 against Nb5), but each one needs you to remember the Nb5 trick. ...c6 is your normal move anyway and kills the trick before it starts. See "3...Bf5 4.Nb5 e6?? The knight jumps to c7".',
      },
      {
        san: 'e3',
        why: 'White supports d4 and opens the f1-bishop.',
        ideas: ['development'],
        marks: ['f1d3'],
      },
      {
        san: 'Bf5',
        why: 'Your light bishop comes out before ...e6, the same as against the London.',
        ideas: ['bad-bishop', 'development'],
        marks: ['c8f5'],
      },
      {
        san: 'Bd3',
        why: 'White offers to trade the light bishops.',
        ideas: ['trades'],
        marks: ['d3f5:red'],
      },
      {
        san: 'Bxd3',
        why: 'You take: a trade is welcome.',
        ideas: ['trades'],
        marks: ['f5d3'],
      },
      {
        san: 'Qxd3',
        why: 'White takes back with the queen.',
        marks: ['d3h7:red'],
      },
      {
        san: 'e6',
        why: 'Your wall is complete and the f8-bishop is free.',
        ideas: ['development'],
        marks: ['e6d5'],
      },
      {
        san: 'Nf3',
        why: 'White develops the last knight.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Nbd7',
        why: 'Your knight to d7, as always.',
        ideas: ['development'],
        marks: ['d7e5'],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
        marks: ['g1'],
      },
      {
        san: 'Be7',
        why: 'You finish developing, safe from any e4–e5 fork, and castle next.',
        ideas: ['development', 'prophylaxis'],
        marks: ['f8e7', 'e8g8'],
        whyNot: [
          {
            san: 'Bb4',
            alsoGood: true,
            text: 'Also good, the engine\'s choice: the bishop pins the c3-knight and may take it. ...Be7 is the simpler, safer square.',
          },
        ],
      },
    ],
    plan:
      'The same plans as against the London: castle, and if White plays e4, take (...dxe4) and trade knights. Your freeing breaks are ...c5 and ...e5. White\'s knight on c3 blocks the c-pawn, so there is no c4 and no Qb3 pressure.',
  },
  {
    id: 'oth-jobava-nb5',
    name: '3...Bf5 4.Nb5 e6?? The knight jumps to c7',
    kind: 'trap',
    from: { line: 'oth-jobava', ply: 5 },
    often: 'sometimes',
    summary:
      'Without ...c6, White\'s Nb5 aims at c7 together with the f4-bishop: a natural ...e6 misses it, and Nxc7+ forks your king and the a8-rook.',
    moves: [
      {
        san: 'Bf5',
        why: 'Your bishop comes out, a reasonable move, but now b5 is open to White\'s knight.',
        ideas: ['development'],
        marks: ['c8f5', 'c3b5:red'],
      },
      {
        san: 'Nb5',
        why: 'The knight jumps to b5. Together with the f4-bishop it attacks c7 twice; your queen guards it only once.',
        ideas: ['fork-trick'],
        marks: ['b5c7:red', 'f4c7:red'],
      },
      {
        san: 'e6',
        why: 'The usual setup move, but it doesn\'t answer the threat on c7.',
        mistake: true,
        marks: ['b5c7:red'],
      },
      {
        san: 'Nxc7+',
        why: 'The knight takes on c7 with check and forks your king and the a8-rook.',
        ideas: ['fork-trick'],
        marks: ['c7e8:red', 'c7a8:red'],
      },
      {
        san: 'Ke7',
        why: 'Your king has to move (taking with the queen loses the queen to Bxc7).',
        marks: ['e7'],
      },
      {
        san: 'Nxa8',
        why: 'White takes the rook: you are a full exchange and a pawn down.',
        marks: ['c7a8'],
      },
    ],
    plan:
      'The lesson: count attackers and defenders on c7 whenever White\'s knight can reach b5. After 4.Nb5, ...Na6 guards c7 a second time and holds everything. Even simpler: play ...c6 on move 3, and b5 is never available.',
  },
  // ---------------------------------------------------------------- 2.e4: the Blackmar–Diemer Gambit
  {
    id: 'oth-bdg',
    name: '2.e4: the Blackmar–Diemer Gambit',
    kind: 'branch',
    from: { line: 'main', ply: 2 },
    often: 'sometimes',
    summary:
      'White gives a pawn for fast development: you take it, play ...c6 (your Slav pawn), pin the f3-knight with ...Bg4, trade it, and keep a solid extra pawn with ...e6 and ...Nbd7.',
    moves: [
      {
        san: 'e4',
        why: 'The Blackmar–Diemer Gambit: White offers the e-pawn to open lines quickly and attack.',
        ideas: ['gambit'],
        marks: ['e4d5'],
      },
      {
        san: 'dxe4',
        why: 'You take the pawn. White wants to give it, and you are happy to accept: it is a real extra pawn if you develop sensibly.',
        ideas: ['gambit'],
        marks: ['d5e4'],
      },
      {
        san: 'Nc3',
        why: 'White develops and attacks the e4-pawn.',
        ideas: ['development'],
        marks: ['c3e4:red'],
      },
      {
        san: 'Nf6',
        why: 'You guard the e4-pawn with a developing move.',
        ideas: ['development'],
        marks: ['f6e4'],
      },
      {
        san: 'f3',
        why: 'The point of the gambit: White offers a second pawn to open the f-file for a rook and get fast development.',
        ideas: ['gambit'],
        marks: ['f3e4:red', 'f1f8:red'],
      },
      {
        san: 'exf3',
        why: 'You take again. Now White has to spend a move taking back, and you are a clean pawn up.',
        ideas: ['gambit'],
        marks: ['e4f3'],
      },
      {
        san: 'Nxf3',
        why: 'White takes back with the knight and has fast development and the half-open f-file for the pawn.',
        ideas: ['development', 'half-open-file'],
        marks: ['f1f7:red'],
      },
      {
        san: 'c6',
        why: 'Your Slav pawn: it keeps White\'s knight off b5, guards d5 for your pieces, and opens the d8–a5 diagonal for your queen.',
        ideas: ['prophylaxis', 'center'],
        marks: ['c6b5', 'c6d5', 'd8a5'],
        deeper:
          'Against gambits, the simplest rule is: develop, castle, and give a pawn back if you need to. White\'s play depends on quick threats against f7 and h7; every trade you make weakens them.',
      },
      {
        san: 'Bd3',
        why: 'White\'s bishop aims at h7, toward your future castled king, and covers f5.',
        ideas: ['development'],
        marks: ['d3h7:red', 'd3f5:red'],
      },
      {
        san: 'Bg4',
        why: 'Your light bishop comes out to g4 and pins the f3-knight, one of White\'s main attackers.',
        ideas: ['pin', 'development'],
        marks: ['g4f3', 'f3d1'],
        whyNot: [
          {
            san: 'Bf5',
            text: 'A blunder: White\'s bishop on d3 covers f5, and nothing of yours guards it. Bxf5 wins a piece.',
          },
        ],
      },
      {
        san: 'h3',
        why: 'White asks the bishop to decide.',
        ideas: ['tempo'],
        marks: ['h3g4:red'],
      },
      {
        san: 'Bxf3',
        why: 'You take the knight: it was White\'s best attacker, and trades help the side with the extra pawn.',
        ideas: ['trades'],
        marks: ['g4f3'],
        whyNot: [
          {
            san: 'Bh5',
            text: 'A mistake: g4 and later g5 chase the bishop with gain of time and open lines toward your king. Trade while you can.',
          },
        ],
      },
      {
        san: 'Qxf3',
        why: 'White\'s queen takes back and eyes b7 and f7.',
        marks: ['f3b7:red', 'f3f7:red'],
      },
      {
        san: 'e6',
        why: 'The wall: ...e6 shuts White\'s queen out of f7 and opens your f8-bishop.',
        ideas: ['development', 'prophylaxis'],
        marks: ['e6f7', 'f8b4'],
        whyNot: [
          {
            san: 'Qxd4',
            alsoGood: true,
            text: 'Also good, the engine\'s first choice: you take a second pawn. But your queen gets chased by Be3 and White gets even more development. ...e6 is calmer.',
          },
        ],
      },
      {
        san: 'Be3',
        why: 'White guards d4 and prepares to castle queenside.',
        ideas: ['development'],
        marks: ['e3d4'],
      },
      {
        san: 'Nbd7',
        why: 'Your knight develops and keeps the f6-knight company. Next ...Bb4 or ...Be7 and castle.',
        ideas: ['development'],
        marks: ['d7f6'],
      },
    ],
    plan:
      'You are a pawn up with a solid position. Develop with ...Bb4 (pinning the c3-knight) or ...Be7, castle, and trade pieces when you can. White will castle queenside and throw pawns at your king (g4–g5): keep the knights near your king, and answer with ...c5 or ...e5 to hit back in the centre.',
  },
  {
    id: 'oth-bdg-f3',
    name: '3.f3: the gambit without Nc3',
    kind: 'branch',
    from: { line: 'oth-bdg', ply: 4 },
    often: 'rare',
    summary:
      'When White offers the second pawn at once with 3.f3, you hit back with ...e5: the queens come off, White\'s king is stuck in the centre, and your pieces come out with checks.',
    moves: [
      {
        san: 'f3',
        why: 'White offers the second pawn at once.',
        ideas: ['gambit'],
        marks: ['f3e4:red'],
      },
      {
        san: 'e5',
        why: 'A counter-punch in the centre: you attack d4 and open the d8–h4 diagonal for your queen. Taking on f3 was fine too, but ...e5 is the strongest.',
        ideas: ['counter-center'],
        marks: ['e5d4', 'd8h4'],
        deeper:
          'Why not 3...Nf6, defending the pawn? It\'s fine as well. But ...e5 uses the fact that White\'s f3-push weakened the e1–h4 diagonal: if White carelessly takes on e4, ...Qh4+ wins a rook. See "4.fxe4? Qh4+ and the rook on h1".',
      },
      {
        san: 'dxe5',
        why: 'White\'s best: take on e5 and offer the queen trade.',
        marks: ['d4e5'],
      },
      {
        san: 'Qxd1+',
        why: 'You trade queens with check. White\'s king has to take back and loses the right to castle.',
        ideas: ['trades'],
        marks: ['d8d1'],
      },
      {
        san: 'Kxd1',
        why: 'The king takes back and stays in the middle.',
        marks: ['d1'],
      },
      {
        san: 'Nc6',
        why: 'You develop and attack the e5-pawn.',
        ideas: ['development'],
        marks: ['c6e5'],
      },
      {
        san: 'fxe4',
        why: 'White takes your e4-pawn, so the material is level again.',
        marks: ['f3e4'],
      },
      {
        san: 'Bg4+',
        why: 'Check! Your bishop comes out with gain of time against the king in the middle.',
        ideas: ['tempo', 'development'],
        marks: ['g4d1'],
      },
      {
        san: 'Nf3',
        why: 'White blocks with the knight.',
        marks: ['f3'],
      },
      {
        san: 'O-O-O+',
        why: 'Another check: you castle queenside and your rook lands on the open d-file, right in front of White\'s king.',
        ideas: ['castle', 'tempo'],
        marks: ['d8d1'],
      },
      {
        san: 'Nd2',
        why: 'White blocks the check.',
        marks: ['d2'],
      },
      {
        san: 'Nxe5',
        why: 'You win the e5-pawn back, and your knight hits the pinned f3-knight.',
        ideas: ['pin'],
        marks: ['e5f3'],
      },
    ],
    plan:
      'You have the better endgame: White\'s king is stuck in the centre, the d2-knight is pinned, and your pieces are faster. Develop with ...Nf6 and ...Bc5, put a rook on e8 against the e4-pawn, and use the pin on f3.',
  },
  {
    id: 'oth-bdg-qh4',
    name: '4.fxe4? Qh4+ and the rook on h1',
    kind: 'trap',
    from: { line: 'oth-bdg-f3', ply: 6 },
    often: 'sometimes',
    summary:
      'After 3.f3 e5, White takes back on e4 by habit: ...Qh4+ and ...Qxe4+ fork the king and the h1-rook.',
    moves: [
      {
        san: 'fxe4',
        why: 'The natural recapture, but White\'s f-pawn has left the e1–h4 diagonal, and the king is open.',
        mistake: true,
        marks: ['d8h4:red'],
      },
      {
        san: 'Qh4+',
        why: 'Check! Your queen uses the diagonal the f-pawn opened, and it also eyes the e4-pawn.',
        ideas: ['early-queen', 'tempo'],
        marks: ['h4e1', 'h4e4'],
      },
      {
        san: 'g3',
        why: 'Blocking with the pawn looks natural, but it opens the long diagonal to the rook on h1.',
        mistake: true,
        marks: ['e4h1:red'],
      },
      {
        san: 'Qxe4+',
        why: 'Your queen takes the pawn with check and attacks the h1-rook at the same time: a fork.',
        ideas: ['fork-trick'],
        marks: ['e4e1', 'e4h1'],
      },
      {
        san: 'Qe2',
        why: 'White blocks the check.',
        marks: ['e2'],
      },
      {
        san: 'Qxh1',
        why: 'You take the rook: you are a whole rook up.',
        marks: ['e4h1'],
      },
    ],
    plan:
      'A rook up. Get your queen back to safety (White\'s pieces will try to trap it on h1), develop quickly, castle, and trade pieces. The pattern to remember: when White pushes the f-pawn early, the e1–h4 diagonal to White\'s king is open.',
  },
];
