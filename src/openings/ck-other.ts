// The Caro-Kann Defence, for Black: White's other tries at move 2 (and 3.Bd3), and their traps.
// See caro-kann.ts. Every line is checked with Stockfish.
import type { Line } from './types.ts';

export const otherLines: Line[] = [
  // ---------------------------------------------------------------- 2.Nc3: the Two Knights and friends
  {
    id: 'oth-nc3',
    name: '2.Nc3 d5 3.Nf3: the Two Knights',
    kind: 'branch',
    from: { line: 'main', ply: 2 },
    often: 'common',
    summary:
      'White develops both knights instead of playing d4: pin the f3-knight with ...Bg4, take it after h3, then build a wall with ...e6, ...Nf6, ...Nbd7 and ...Bd6, and castle.',
    moves: [
      {
        san: 'Nc3',
        why: 'White develops a knight and defends e4 before you even attack it. White isn\'t thinking about d4 yet.',
        ideas: ['development'],
        marks: ['c3e4'],
        deeper:
          'If White follows up with 3.d4 you are back in the main line (2.d4 d5 3.Nc3): take on e4 and play ...Bf5. And 3.exd5 cxd5 4.d4 is the Exchange Variation. The moves below are for White players who keep d4 back.',
      },
      {
        san: 'd5',
        why: 'The Caro-Kann move all the same: you hit e4, and the c6-pawn stands ready to take back on d5.',
        ideas: ['counter-center'],
        marks: ['d5e4', 'c6d5'],
      },
      {
        san: 'Nf3',
        why: 'The second knight comes out, and e4 still isn\'t protected by a pawn: White is happy to let you take it, for quick development.',
        ideas: ['development'],
        marks: ['f3e5'],
        deeper:
          'This is the Two Knights Variation. It is very common at club level, because it looks natural: knights out, then the bishops, then castle. White gives up the big pawn centre (d4) for easy piece play.',
      },
      {
        san: 'Bg4',
        why: 'Your light-squared bishop comes out before ...e6, just as in every Caro-Kann. Here it pins the f3-knight to the queen, so the knight can\'t jump to e5.',
        ideas: ['pin', 'bad-bishop', 'development'],
        marks: ['g4d1', 'f3e5:red'],
        whyNot: [
          {
            san: 'dxe4',
            alsoGood: true,
            text: 'Just as good: 4.Nxe4 and you play ...Nf6 or ...Nd7 as in the Classical. ...Bg4 is simpler to learn, because it gives you one clear plan.',
          },
        ],
      },
      {
        san: 'h3',
        why: 'White asks the question at once: take the knight, or step back?',
        ideas: ['tempo'],
        marks: ['h3g4:red'],
      },
      {
        san: 'Bxf3',
        why: 'Take the knight. The bishop has done its job: White\'s queen has to come out to take back, and your bishop pair doesn\'t matter much in this closed centre.',
        ideas: ['trades'],
        marks: ['g4f3'],
        deeper:
          '4...Bh5 keeps the bishop, but White can hunt it with g4 and Ne5 while the light squares around your king (c6, e8) get loose: see "4...Bh5?! The hunt for the bishop". After ...Bxf3 your pawns go to light squares (c6, d5, e6), so the light-squared bishop would have been your "bad" bishop anyway: trading it for a good knight is a fair deal.',
      },
      {
        san: 'Qxf3',
        why: 'White takes back with the queen. Now White has the two bishops, but the queen on f3 is a little exposed.',
        ideas: ['early-queen'],
        marks: ['f3f7:red'],
      },
      {
        san: 'e6',
        why: 'Your bishop is gone, so ...e6 shuts nothing in. It builds a solid wall on d5 and opens the way for the f8-bishop.',
        ideas: ['development', 'center'],
        marks: ['e6d5', 'f8d6'],
        whyNot: [
          {
            san: 'Nf6',
            alsoGood: true,
            text: 'Just as good: the same pieces, another order. ...e6 first keeps d5 rock solid in case White plays exd5.',
          },
        ],
      },
      {
        san: 'd3',
        why: 'White defends e4 with a pawn and opens the c1-bishop. A quiet, flexible move.',
        ideas: ['center'],
        marks: ['d3e4'],
        deeper:
          '6.d4 is the other main move. Then 6...Nf6 7.Bd3 dxe4 8.Nxe4 and the d4-pawn has no defender: the engine likes taking it with ...Qxd4 (the game stays about equal, White gets quick development for it), but simply 8...Nbd7 is fine too.',
      },
      {
        san: 'Nf6',
        why: 'Develops the knight toward the centre. It hits e4 and guards h7 and d5.',
        ideas: ['development'],
        marks: ['f6e4', 'f6h7'],
      },
      {
        san: 'Be2',
        why: 'White develops the bishop and gets ready to castle.',
        ideas: ['development', 'castle'],
        marks: ['e1g1:red'],
      },
      {
        san: 'Nbd7',
        why: 'The other knight comes to d7, where it supports a later ...e5 and can come back to f6 if your first knight is traded.',
        ideas: ['development'],
        marks: ['d7e5', 'd7f6'],
      },
      {
        san: 'O-O',
        why: 'White castles. White has the bishop pair; you have a solid centre and easy development.',
        ideas: ['castle'],
      },
      {
        san: 'Bd6',
        why: 'The bishop takes its best diagonal, toward White\'s king on the kingside. Notice that it also covers g3 and f4: the squares White\'s queen would like to use.',
        ideas: ['development'],
        marks: ['d6h2', 'd6g3'],
        whyNot: [
          {
            san: 'Bc5',
            alsoGood: true,
            text: 'Also good: the bishop is active on c5 too. On d6 it is closer to your king and covers g3, so White\'s queen can\'t simply go to g3 to hit g7.',
          },
        ],
      },
      {
        san: 'd4',
        why: 'White grabs more centre after all, now that the king is safe.',
        ideas: ['center'],
        marks: ['d4e5', 'd4c5'],
      },
      {
        san: 'dxe4',
        why: 'You release the tension: after the trades on e4 the position opens a little, and your pieces have good squares.',
        ideas: ['counter-center', 'trades'],
        marks: ['d5e4'],
      },
      {
        san: 'Nxe4',
        why: 'White takes back with the knight.',
        marks: ['e4'],
      },
      {
        san: 'Nxe4',
        why: 'Trade a pair of knights: each trade gives your remaining pieces more room.',
        ideas: ['trades'],
        marks: ['f6e4'],
      },
      {
        san: 'Qxe4',
        why: 'The queen takes back and stands in the centre.',
        marks: ['e4h7:red'],
      },
      {
        san: 'O-O',
        why: 'Castle. Every piece is out, your king is safe, and your pawns have no weaknesses.',
        ideas: ['castle'],
        marks: ['e8g8'],
      },
    ],
    plan:
      'A calm, equal position. Put your queen on c7, a rook on e8 or d8, and prepare ...e5 (or ...c5) to free your game and open lines for your pieces; the d7-knight can return to f6 to guard the king. White\'s two bishops like open lines, so keep your pawns together and trade pieces when you can.',
  },
  {
    id: 'oth-nc3-qf3',
    name: '2.Nc3 d5 3.Qf3: an early queen',
    kind: 'branch',
    from: { line: 'oth-nc3', ply: 4 },
    often: 'sometimes',
    summary:
      'White brings the queen out to defend e4 and eye f7: take on e4, develop with ...Nd7 and ...Ngf6, and hit the queen with ...Bg4 once your knight guards g4.',
    moves: [
      {
        san: 'Qf3',
        why: 'The queen defends e4 and looks at f7. It is a beginner\'s favourite, but the queen is easy to chase on f3.',
        ideas: ['early-queen'],
        marks: ['f3f7:red', 'f3e4'],
      },
      {
        san: 'dxe4',
        why: 'Take on e4 anyway: White has to take back, and you open the c8–g4 diagonal for your bishop.',
        ideas: ['counter-center'],
        marks: ['d5e4', 'c8g4'],
        deeper:
          'If White takes back with the queen (4.Qxe4), play 4...Nf6: the knight develops and chases the queen again. Every time the queen has to move, you get a free move.',
      },
      {
        san: 'Nxe4',
        why: 'White takes back with the knight, which stands well in the centre.',
        marks: ['e4'],
      },
      {
        san: 'Nd7',
        why: 'Prepares ...Ngf6: if White then trades knights on f6, you take back with the d7-knight and your pawns stay healthy.',
        ideas: ['development'],
        marks: ['d7f6'],
        whyNot: [
          {
            san: 'Bg4',
            text: 'A blunder: it attacks the queen, but nothing guards g4, so the queen simply takes your bishop. Bring a knight to f6 first.',
          },
        ],
      },
      {
        san: 'd4',
        why: 'White takes the centre.',
        ideas: ['center'],
        marks: ['d4'],
      },
      {
        san: 'Ngf6',
        why: 'The second knight comes out and challenges the e4-knight.',
        ideas: ['development', 'trades'],
        marks: ['f6e4'],
      },
      {
        san: 'Nxf6+',
        why: 'White trades knights.',
        ideas: ['trades'],
        marks: ['f6'],
      },
      {
        san: 'Nxf6',
        why: 'You take back with the knight: your pawns stay unbroken, and the knight on f6 now guards g4 and h5.',
        marks: ['f6g4'],
      },
      {
        san: 'c3',
        why: 'White protects d4 with a pawn.',
        marks: ['c3d4'],
      },
      {
        san: 'Bg4',
        why: 'Now ...Bg4 works: the bishop develops with tempo on the queen, and the f6-knight guards it.',
        ideas: ['tempo', 'early-queen'],
        marks: ['g4f3', 'f6g4'],
      },
      {
        san: 'Qg3',
        why: 'The queen moves again.',
        ideas: ['early-queen'],
        marks: ['g3b8:red'],
      },
      {
        san: 'e6',
        why: 'Opens the way for the f8-bishop. Your light-squared bishop is already outside the pawn chain.',
        ideas: ['development'],
        marks: ['f8d6'],
      },
      {
        san: 'Bd3',
        why: 'White develops the bishop.',
        ideas: ['development'],
      },
      {
        san: 'Bd6',
        why: 'The bishop comes out with tempo: it attacks the queen on g3.',
        ideas: ['tempo', 'early-queen'],
        marks: ['d6g3'],
      },
    ],
    plan:
      'White\'s queen is attacked again and will have to move for the third time, while White\'s kingside is still asleep. Castle short, put your queen on c7, and look for ...c5 or ...e5 to open the centre while you are ahead in development. Equal, and easy to play.',
  },

  // ---------------------------------------------------------------- 2.Nf3
  {
    id: 'oth-nf3',
    name: '2.Nf3 d5 3.e5: the knight first',
    kind: 'branch',
    from: { line: 'main', ply: 2 },
    often: 'common',
    summary:
      'White develops the knight first and then pushes e5: pin and take the knight with ...Bg4xf3, then play the Advance plan, ...e6 and ...c5 against d4.',
    moves: [
      {
        san: 'Nf3',
        why: 'White develops the knight first and keeps the choice of d4, Nc3 or e5 for later.',
        ideas: ['development'],
        marks: ['f3e5'],
        deeper:
          'After 2...d5 3.Nc3 you are in the Two Knights (see "2.Nc3 d5 3.Nf3"): the same position by another move order. 3.d4 is the main line, and 3.exd5 is covered below.',
      },
      {
        san: 'd5',
        why: 'Your usual move: hit e4.',
        ideas: ['counter-center'],
        marks: ['d5e4'],
      },
      {
        san: 'e5',
        why: 'White pushes past your d5-pawn and takes space, as in the Advance Variation, but without d4 yet.',
        ideas: ['space', 'pawn-chain'],
        marks: ['e5', 'e5f6:red'],
      },
      {
        san: 'Bg4',
        why: 'The bishop comes out before ...e6 and pins the knight. Without that knight, White will struggle to support e5 and d4.',
        ideas: ['pin', 'bad-bishop'],
        marks: ['g4d1', 'f3e5'],
        whyNot: [
          {
            san: 'Bf5',
            alsoGood: true,
            text: 'Also good: the Advance-style development. ...Bg4 has a clear extra point here: the knight that defends e5 and d4 is pinned and can be taken.',
          },
        ],
      },
      {
        san: 'h3',
        why: 'White chases the bishop.',
        ideas: ['tempo'],
        marks: ['h3g4:red'],
      },
      {
        san: 'Bxf3',
        why: 'Take the knight. In this structure your pawns will stand on light squares (d5, e6), so your light-squared bishop would be your weakest piece: trading it for a good knight is a fair deal.',
        ideas: ['trades', 'bad-bishop'],
        marks: ['g4f3'],
      },
      {
        san: 'Qxf3',
        why: 'White takes back with the queen.',
        marks: ['f3'],
      },
      {
        san: 'e6',
        why: 'Now ...e6 shuts nothing in. Your pawns on d5 and e6 make a wall, and the f8-bishop can come out.',
        ideas: ['pawn-chain'],
        marks: ['e6d5', 'f8b4'],
      },
      {
        san: 'd4',
        why: 'White supports e5 with the d-pawn: an Advance Variation structure.',
        ideas: ['pawn-chain'],
        marks: ['d4e5'],
      },
      {
        san: 'c5',
        why: 'The Advance plan: hit the chain at its base, d4. Without the f3-knight, d4 has fewer defenders.',
        ideas: ['pawn-break', 'pawn-chain'],
        marks: ['c5d4'],
      },
      {
        san: 'c3',
        why: 'White supports d4 with a pawn.',
        ideas: ['pawn-chain'],
        marks: ['c3d4'],
      },
      {
        san: 'Nc6',
        why: 'More pressure on d4: knight and c5-pawn both hit it.',
        ideas: ['development', 'pawn-chain'],
        marks: ['c6d4', 'c5d4'],
      },
      {
        san: 'Bb5',
        why: 'White pins your knight, so it can\'t really attack d4.',
        ideas: ['pin'],
        marks: ['b5e8:red'],
      },
      {
        san: 'cxd4',
        why: 'Trade on d4 first: you open the c-file and keep White\'s pawns guessing.',
        ideas: ['half-open-file'],
        marks: ['c5d4'],
      },
      {
        san: 'cxd4',
        why: 'White takes back with the c-pawn. Now only the queen and pawn structure hold d4.',
        marks: ['d4'],
      },
      {
        san: 'Qb6',
        why: 'The queen joins in: it hits d4 and the b5-bishop at the same time.',
        ideas: ['pawn-chain'],
        marks: ['b6d4', 'b6b5'],
      },
      {
        san: 'Bxc6+',
        why: 'White gives up the bishop for your knight to keep things simple.',
        ideas: ['trades'],
        marks: ['c6'],
      },
      {
        san: 'bxc6',
        why: 'You take back toward the centre. The b-file is now half open for your rook, and your queen keeps pressing on d4 and b2.',
        ideas: ['half-open-file'],
        marks: ['b6b2', 'b6d4'],
      },
    ],
    plan:
      'Develop with ...Ne7 (heading to f5, where it hits d4), ...Be7 and castle. Then use the open files: a rook on b8 or c8, the queen on b6. White\'s pawns on d4 and e5 have lost their knight helper, and d4 is your target.',
  },
  {
    id: 'oth-nf3-exd5',
    name: '2.Nf3 d5 3.exd5: an early exchange',
    kind: 'branch',
    from: { line: 'oth-nf3', ply: 4 },
    often: 'sometimes',
    summary:
      'White trades on d5 at once: take back with the c-pawn, develop with ...Nc6, ...Nf6, ...Bg4 and ...e6, and you have a calm Carlsbad-type position.',
    moves: [
      {
        san: 'exd5',
        why: 'White trades the e-pawn for your d-pawn: a quiet choice.',
        ideas: ['trades'],
        marks: ['e4d5'],
      },
      {
        san: 'cxd5',
        why: 'Take back with the c-pawn. This is why you played ...c6: you keep a pawn in the centre.',
        ideas: ['center'],
        marks: ['c6d5'],
      },
      {
        san: 'd4',
        why: 'White puts a pawn on d4: the structure of the Exchange Variation.',
        ideas: ['center'],
        marks: ['d4'],
      },
      {
        san: 'Nc6',
        why: 'Develops and puts pressure on d4.',
        ideas: ['development'],
        marks: ['c6d4'],
      },
      {
        san: 'c3',
        why: 'White protects d4 with a pawn.',
        marks: ['c3d4'],
      },
      {
        san: 'Nf6',
        why: 'The second knight comes out and guards d5.',
        ideas: ['development'],
        marks: ['f6d5'],
      },
      {
        san: 'Bf4',
        why: 'White develops the bishop to an active square.',
        ideas: ['development'],
        marks: ['f4b8:red'],
      },
      {
        san: 'Bg4',
        why: 'Your bishop comes out before ...e6 and pins the knight: it can\'t go to e5.',
        ideas: ['pin', 'bad-bishop'],
        marks: ['g4d1', 'f3e5:red'],
      },
      {
        san: 'Nbd2',
        why: 'White develops the last knight.',
        ideas: ['development'],
      },
      {
        san: 'e6',
        why: 'Now the f8-bishop can come out, and d5 is well protected.',
        ideas: ['development'],
        marks: ['f8d6'],
      },
      {
        san: 'Bd3',
        why: 'White points the bishop at your kingside.',
        ideas: ['development'],
        marks: ['d3h7:red'],
      },
      {
        san: 'Bd6',
        why: 'Offer a trade of dark-squared bishops: White\'s f4-bishop is a good piece, and trades give your pieces more room.',
        ideas: ['trades'],
        marks: ['d6f4'],
      },
      {
        san: 'Bxd6',
        why: 'White takes.',
        ideas: ['trades'],
      },
      {
        san: 'Qxd6',
        why: 'The queen takes back and stands well on d6, looking at both wings.',
        marks: ['d6h2'],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'You castle too. All your pieces are out, and the position is equal.',
        ideas: ['castle'],
        marks: ['e8g8'],
      },
    ],
    plan:
      'This is the Carlsbad structure reversed, as in the Exchange Variation: you have the half-open c-file, so put a rook on c8 and push ...b5–b4 (the minority attack) to make a weak pawn on c3. White will try the kingside or the e5 square. Keep d5 well protected.',
  },

  // ---------------------------------------------------------------- 2.d3
  {
    id: 'oth-d3',
    name: '2.d3: the King\'s Indian Attack setup',
    kind: 'branch',
    from: { line: 'main', ply: 2 },
    often: 'sometimes',
    summary:
      'White plays slowly with d3, Nd2, Ngf3, g3 and Bg2: take the centre with ...d5 and ...e5, develop with ...Bd6, ...Nf6, ...O-O, ...Re8 and ...Nbd7.',
    moves: [
      {
        san: 'd3',
        why: 'A slow, modest move: White guards e4 with a pawn and keeps the game closed.',
        ideas: ['center'],
        marks: ['d3e4'],
        deeper:
          'This is the King\'s Indian Attack: White plays Nd2, Ngf3, g3, Bg2 and castles, then often pushes e5 and attacks on the kingside. It\'s a setup, not a fight for the centre, so you can take the centre yourself.',
      },
      {
        san: 'd5',
        why: 'Take your share of the centre, as always.',
        ideas: ['center'],
        marks: ['d5e4'],
      },
      {
        san: 'Nd2',
        why: 'White guards e4 again with the knight. It keeps the queen\'s d-file closed, so there is no queen trade.',
        ideas: ['development'],
        marks: ['d2e4'],
      },
      {
        san: 'e5',
        why: 'White isn\'t fighting for the centre, so you take it: pawns on d5 and e5 give you space and free squares for your pieces.',
        ideas: ['center', 'space'],
        marks: ['e5', 'd5'],
        whyNot: [
          {
            san: 'e6',
            alsoGood: true,
            text: 'Also fine and more modest, but it closes in your c8-bishop. With ...e5 the bishop stays free and you get more space.',
          },
        ],
      },
      {
        san: 'Ngf3',
        why: 'The knight develops and hits your e5-pawn.',
        ideas: ['development'],
        marks: ['f3e5:red'],
      },
      {
        san: 'Bd6',
        why: 'Defends e5 and develops. The bishop is well placed behind the pawn.',
        ideas: ['development'],
        marks: ['d6e5'],
      },
      {
        san: 'g3',
        why: 'White prepares Bg2: the bishop will aim along the long diagonal at your centre.',
        ideas: ['fianchetto'],
        marks: ['g3', 'f1g2'],
      },
      {
        san: 'Nf6',
        why: 'Develops the knight; it guards d5 and e4.',
        ideas: ['development'],
        marks: ['f6d5', 'f6e4'],
      },
      {
        san: 'Bg2',
        why: 'The bishop takes the long diagonal.',
        ideas: ['fianchetto'],
        marks: ['g2d5:red'],
      },
      {
        san: 'O-O',
        why: 'Castle early. White\'s plan is often an attack on the kingside, so your king wants to be safe in time.',
        ideas: ['castle'],
        marks: ['e8g8'],
      },
      {
        san: 'O-O',
        why: 'White castles too.',
        ideas: ['castle'],
      },
      {
        san: 'Re8',
        why: 'The rook guards e5 a third time and gets ready for the day the e-file opens.',
        ideas: ['center'],
        marks: ['e8e5'],
      },
      {
        san: 'Re1',
        why: 'White mirrors you on the e-file.',
        marks: ['e1e5:red'],
      },
      {
        san: 'Nbd7',
        why: 'The last minor piece comes out. The knight guards e5 and can go to f8 to cover your king if White attacks.',
        ideas: ['development', 'prophylaxis'],
        marks: ['d7e5', 'd7f8'],
      },
    ],
    plan:
      'A solid, equal game with a nice centre. Keep it with ...Bc7 (a safe square for the bishop), ...a5 to gain space on the queenside, and ...Nf8–g6 if White pushes on the kingside. If White plays exd5, take back with the pawn (...cxd5) and you have a big centre. Don\'t rush ...e4: keep the tension and develop.',
  },

  // ---------------------------------------------------------------- 2.Bc4
  {
    id: 'oth-bc4',
    name: '2.Bc4 d5: the bishop is hit at once',
    kind: 'branch',
    from: { line: 'main', ply: 2 },
    often: 'common',
    summary:
      'White aims the bishop at f7 as in the Italian, but ...d5 attacks it at once: after 3.exd5 cxd5 the bishop has to move, and you get a free, easy game.',
    moves: [
      {
        san: 'Bc4',
        why: 'The Italian bishop: White aims at f7 out of habit. But in the Caro-Kann your ...d5 comes with a hit on c4.',
        ideas: ['f7'],
        marks: ['c4f7:red'],
      },
      {
        san: 'd5',
        why: 'Hit the bishop and the e4-pawn at once. White must deal with both.',
        ideas: ['tempo', 'counter-center'],
        marks: ['d5c4', 'd5e4'],
      },
      {
        san: 'exd5',
        why: 'White takes on d5, so the bishop is no longer attacked by a pawn... for one move.',
        marks: ['e4d5'],
      },
      {
        san: 'cxd5',
        why: 'Take back with the c-pawn. The new d5-pawn attacks the bishop again, and you have a pawn in the centre.',
        ideas: ['tempo', 'center'],
        marks: ['d5c4', 'c6d5'],
      },
      {
        san: 'Bb5+',
        why: 'The bishop moves with check, so at least it doesn\'t lose time.',
        marks: ['b5e8:red'],
      },
      {
        san: 'Bd7',
        why: 'Block with the bishop and offer a trade: White\'s active bishop goes, and your development continues.',
        ideas: ['trades'],
        marks: ['d7b5'],
        whyNot: [
          {
            san: 'Nc6',
            alsoGood: true,
            text: 'Also good: the knight blocks and develops. Then White can take on c6 and damage your pawns, or leave the pin there. ...Bd7 is simpler.',
          },
        ],
      },
      {
        san: 'Bxd7+',
        why: 'White trades bishops.',
        ideas: ['trades'],
      },
      {
        san: 'Nxd7',
        why: 'The knight takes back and develops at the same time.',
        ideas: ['development'],
        marks: ['d7f6'],
      },
      {
        san: 'd4',
        why: 'White puts a pawn on d4: a symmetrical centre.',
        ideas: ['center'],
        marks: ['d4'],
      },
      {
        san: 'Ngf6',
        why: 'The other knight comes out; it guards d5.',
        ideas: ['development'],
        marks: ['f6d5'],
      },
      {
        san: 'Nf3',
        why: 'White develops.',
        ideas: ['development'],
      },
      {
        san: 'e6',
        why: 'Your light-squared bishop is already traded, so ...e6 costs nothing: it frees the f8-bishop and supports d5.',
        ideas: ['development'],
        marks: ['f8d6', 'e6d5'],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
      },
      {
        san: 'Bd6',
        why: 'The bishop takes its best diagonal, toward h2. You castle next.',
        ideas: ['development', 'castle'],
        marks: ['d6h2', 'e8g8'],
      },
    ],
    plan:
      'Castle, put a rook on c8 (the c-file is half open for you) and your queen on c7 or b6. You can play for ...b5–b4 against White\'s queenside, or for ...e5 in the centre. White has nothing special: the position is equal and easy for you.',
  },
  {
    id: 'oth-bc4-bb3',
    name: '2.Bc4 d5 3.Bb3: the bishop retreats',
    kind: 'branch',
    from: { line: 'oth-bc4', ply: 4 },
    often: 'sometimes',
    summary:
      'White keeps the bishop on the a2–g8 diagonal and lets you take on e4: take the pawn, then block the f7 diagonal with ...e6 before anything else when the queen comes to h5.',
    moves: [
      {
        san: 'Bb3',
        why: 'The bishop steps back but keeps aiming at f7. In return, White gives up the e4-pawn: the engine says White has just enough play for it, but you have the easier game.',
        ideas: ['f7'],
        marks: ['b3f7:red'],
      },
      {
        san: 'dxe4',
        why: 'Take the free pawn. But remember the bishop on b3: f7 is now its target.',
        marks: ['d5e4', 'b3f7:red'],
      },
      {
        san: 'Qh5',
        why: 'The queen joins the bishop against f7, which only your king defends. Qxf7 would now be check, and maybe mate.',
        ideas: ['early-queen', 'f7'],
        marks: ['h5f7:red', 'b3f7:red'],
      },
      {
        san: 'e6',
        why: 'Shut the bishop out: the e6-pawn blocks the diagonal to f7, and the f7-pawn is safe for good. The f8-bishop is free too.',
        ideas: ['f7'],
        marks: ['e6', 'b3f7:red'],
        whyNot: [
          {
            san: 'g6',
            alsoGood: true,
            text: 'Also good: it chases the queen. But then f7 is still on the bishop\'s line and you must keep watching it. ...e6 closes the diagonal once and for all.',
          },
          {
            san: 'Nf6',
            text: 'A big mistake, even though it develops and attacks the queen: Qxf7+ wins a pawn and drives your king out. See "3.Bb3 dxe4 4.Qh5 Nf6?? The f7 square".',
          },
        ],
      },
      {
        san: 'Nc3',
        why: 'White develops and attacks the e4-pawn again.',
        ideas: ['development'],
        marks: ['c3e4:red'],
      },
      {
        san: 'Nf6',
        why: 'Now ...Nf6 is safe: f7 is covered by the e6-pawn. The knight develops, guards e4 and hits the queen.',
        ideas: ['development', 'tempo'],
        marks: ['f6h5', 'f6e4'],
      },
      {
        san: 'Qe2',
        why: 'The queen steps back and attacks e4 a second time.',
        marks: ['e2e4:red'],
      },
      {
        san: 'Nbd7',
        why: 'Develops and prepares to meet the knight trade on e4 or f6. You don\'t need to hold the e4-pawn: it was a gift.',
        ideas: ['development'],
        marks: ['d7f6'],
      },
      {
        san: 'Nxe4',
        why: 'White wins the pawn back.',
        marks: ['e4'],
      },
      {
        san: 'Nxe4',
        why: 'Trade knights.',
        ideas: ['trades'],
        marks: ['f6e4'],
      },
      {
        san: 'Qxe4',
        why: 'White takes back. The queen is out again in the middle of the board.',
        ideas: ['early-queen'],
      },
      {
        san: 'Nf6',
        why: 'The knight returns to f6 with tempo: it attacks the queen.',
        ideas: ['tempo'],
        marks: ['f6e4'],
      },
    ],
    plan:
      'The material is equal and you have an easy game. Develop with ...Be7 or ...Bd6 (or ...Bc5), castle short, then play ...c5 or ...b5 to chase the b3-bishop. The engine sees the game as equal: White has moved the queen a lot and has nothing to show for it.',
  },

  // ---------------------------------------------------------------- 2.c4
  {
    id: 'oth-c4',
    name: '2.c4 d5: an early c4',
    kind: 'branch',
    from: { line: 'main', ply: 2 },
    often: 'sometimes',
    summary:
      'White pushes c4 before d4: trade on d5, take back on d5 with the knight (not the queen), develop with ...Nc6 and ...e6, and you have a free game.',
    moves: [
      {
        san: 'c4',
        why: 'White grabs space on d5 before you can play ...d5 in peace.',
        ideas: ['space'],
        marks: ['c4d5:red'],
      },
      {
        san: 'd5',
        why: 'You play it all the same: the c6-pawn supports it.',
        ideas: ['counter-center'],
        marks: ['c6d5', 'd5e4'],
      },
      {
        san: 'exd5',
        why: 'White trades on d5.',
        marks: ['e4d5'],
      },
      {
        san: 'cxd5',
        why: 'Take back with the c-pawn, keeping a pawn in the centre.',
        ideas: ['center'],
        marks: ['c6d5'],
      },
      {
        san: 'cxd5',
        why: 'White trades again. Now you are a pawn down for a moment.',
        marks: ['c4d5'],
        deeper:
          '4.d4 instead is the Panov Attack: after 4...Nf6 5.Nc3 the game becomes the same as 1.e4 c6 2.d4 d5 3.exd5 cxd5 4.c4, where White gets an isolated d-pawn. See the Panov chapter: blockade the d5 square and trade pieces.',
      },
      {
        san: 'Nf6',
        why: 'Develop first: the d5-pawn can\'t be held, and your knight will take it back.',
        ideas: ['development'],
        marks: ['f6d5'],
        whyNot: [
          {
            san: 'Qxd5',
            alsoGood: true,
            text: 'Playable too, but the queen comes out early: Nc3 hits it at once, and White develops with tempo. Taking back with the knight is simpler.',
          },
        ],
      },
      {
        san: 'Nc3',
        why: 'White defends d5 with the knight.',
        ideas: ['development'],
        marks: ['c3d5'],
      },
      {
        san: 'Nxd5',
        why: 'Take it back anyway: the pawn is yours again, and the knight stands well in the centre.',
        marks: ['f6d5'],
      },
      {
        san: 'Nf3',
        why: 'White develops.',
        ideas: ['development'],
      },
      {
        san: 'Nc6',
        why: 'The other knight comes out. It covers d4 and e5, the squares White\'s pieces would like.',
        ideas: ['development'],
        marks: ['c6d4', 'c6e5'],
      },
      {
        san: 'Bb5',
        why: 'White pins your knight.',
        ideas: ['pin'],
        marks: ['b5e8:red'],
      },
      {
        san: 'e6',
        why: 'Opens the f8-bishop so you can castle and end the pin. The d5-knight is now well supported.',
        ideas: ['development', 'castle'],
        marks: ['f8e7', 'e6d5'],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
      },
      {
        san: 'Be7',
        why: 'Develops and gets ready to castle.',
        ideas: ['development', 'castle'],
        marks: ['e8g8'],
      },
      {
        san: 'd4',
        why: 'White puts a pawn on d4: it stands alone, with no pawns on the c- or e-file next to it.',
        ideas: ['iqp'],
        marks: ['d4'],
      },
      {
        san: 'O-O',
        why: 'Castle. White has an isolated d-pawn, and your knight on d5 sits right in front of it.',
        ideas: ['iqp', 'castle'],
        marks: ['d5', 'd4'],
      },
    ],
    plan:
      'The structure of the Panov: White has an isolated d-pawn. Keep your knight on d5 (the blockade), put your rooks on c8 and d8, and trade pieces: the fewer pieces on the board, the weaker the lonely d4-pawn becomes. If White takes on c6, take back with the b-pawn and use the b-file.',
  },

  // ---------------------------------------------------------------- Early queens
  {
    id: 'oth-qh5',
    name: '2.Qh5: the queen comes out on move 2',
    kind: 'branch',
    from: { line: 'main', ply: 2 },
    often: 'sometimes',
    summary:
      'White brings the queen out at once: develop with ...Nf6, which hits the queen, then take the centre with ...e5 and ...d6 and develop with tempo.',
    moves: [
      {
        san: 'Qh5',
        why: 'The queen comes out early, hoping for a quick attack on f7. It doesn\'t threaten anything yet.',
        dubious: true,
        ideas: ['early-queen'],
        marks: ['h5f7:red'],
      },
      {
        san: 'Nf6',
        why: 'Develop with tempo: the knight attacks the queen and the e4-pawn. You don\'t need to defend against anything, so develop and make the queen move again.',
        ideas: ['early-queen', 'tempo', 'development'],
        marks: ['f6h5', 'f6e4'],
        whyNot: [
          {
            san: 'd5',
            alsoGood: true,
            text: 'Fine too, and in the Caro-Kann spirit: after 3.exd5 cxd5 you have a pawn in the centre. ...Nf6 is even better because it gains time on the queen.',
          },
        ],
      },
      {
        san: 'Qh4',
        why: 'The queen steps back but stays active, eyeing your f6-knight.',
        ideas: ['early-queen'],
        marks: ['h4f6:red'],
      },
      {
        san: 'e5',
        why: 'Take the centre. The e5-pawn also takes the f4 and d4 squares from White\'s pieces, and frees your f8-bishop.',
        ideas: ['center'],
        marks: ['e5', 'f8e7'],
        whyNot: [
          {
            san: 'd5',
            alsoGood: true,
            text: 'The usual Caro-Kann move, and playable, but less comfortable: e5 kicks your knight, and with White\'s queen on h4 it has no nice square. ...e5 takes the centre without that problem.',
          },
        ],
      },
      {
        san: 'Nf3',
        why: 'White develops and attacks e5.',
        ideas: ['development'],
        marks: ['f3e5:red'],
      },
      {
        san: 'd6',
        why: 'Protects e5 with a pawn and opens the c8-bishop\'s diagonal toward g4.',
        ideas: ['center'],
        marks: ['d6e5', 'c8g4'],
      },
      {
        san: 'd4',
        why: 'White strikes at your e5-pawn.',
        ideas: ['center'],
        marks: ['d4e5:red'],
      },
      {
        san: 'Nbd7',
        why: 'Guards e5 again with a piece and keeps your centre strong.',
        ideas: ['development'],
        marks: ['d7e5'],
      },
      {
        san: 'Nc3',
        why: 'White develops.',
        ideas: ['development'],
      },
      {
        san: 'Be7',
        why: 'Develops and gets ready to castle. The bishop also breaks the queen\'s line to f6.',
        ideas: ['development', 'castle'],
        marks: ['e7f6', 'e8g8'],
      },
    ],
    plan:
      'Castle short. Then the plan is ...Re8, ...Bf8 and ...h6 (to keep White\'s pieces off g5), or ...exd4 and ...d5 to open the centre. White\'s queen on h4 is out of play and can become a target for your pieces. The engine sees you a little better.',
  },
  {
    id: 'oth-qf3',
    name: '2.Qf3: the queen on f3',
    kind: 'branch',
    from: { line: 'main', ply: 2 },
    often: 'sometimes',
    summary:
      'White puts the queen on f3, eyeing f7: play ...d5 as always, take back on d5 with the pawn, develop ...Nc6 and ...Nf6, and only then hit the queen with ...Bg4.',
    moves: [
      {
        san: 'Qf3',
        why: 'The queen comes out to f3, aiming at f7 and supporting e4.',
        ideas: ['early-queen'],
        marks: ['f3f7:red'],
      },
      {
        san: 'd5',
        why: 'Your usual move: hit e4. White\'s queen move didn\'t threaten anything.',
        ideas: ['counter-center'],
        marks: ['d5e4'],
      },
      {
        san: 'exd5',
        why: 'White takes on d5.',
        marks: ['e4d5'],
      },
      {
        san: 'cxd5',
        why: 'Take back with the c-pawn and keep a pawn in the centre.',
        ideas: ['center'],
        marks: ['c6d5'],
      },
      {
        san: 'd4',
        why: 'White puts a pawn on d4.',
        ideas: ['center'],
        marks: ['d4'],
      },
      {
        san: 'Nc6',
        why: 'Develop and hit d4. The queen on f3 isn\'t going anywhere: chase it when you can do it safely.',
        ideas: ['development'],
        marks: ['c6d4'],
        whyNot: [
          {
            san: 'Bg4',
            text: 'A blunder: it attacks the queen, but nothing guards g4, and the queen simply takes the bishop. See "2.Qf3 d5 3.exd5 cxd5 4.d4 Bg4?? Hitting the queen".',
          },
        ],
      },
      {
        san: 'c3',
        why: 'White protects d4.',
        marks: ['c3d4'],
      },
      {
        san: 'Nf6',
        why: 'The knight develops and now guards g4, so ...Bg4 is ready.',
        ideas: ['development'],
        marks: ['f6g4'],
      },
      {
        san: 'Nd2',
        why: 'White develops the knight.',
        ideas: ['development'],
      },
      {
        san: 'Bg4',
        why: 'Now it works: the bishop develops with tempo on the queen, and the f6-knight protects it.',
        ideas: ['tempo', 'early-queen'],
        marks: ['g4f3', 'f6g4'],
      },
      {
        san: 'Qe3',
        why: 'The queen moves again.',
        ideas: ['early-queen'],
      },
      {
        san: 'e6',
        why: 'Frees the f8-bishop and makes d5 solid.',
        ideas: ['development'],
        marks: ['f8d6'],
      },
      {
        san: 'Bd3',
        why: 'White develops the bishop.',
        ideas: ['development'],
      },
      {
        san: 'Bd6',
        why: 'The bishop takes its best diagonal. You castle next.',
        ideas: ['development', 'castle'],
        marks: ['d6h2', 'e8g8'],
      },
    ],
    plan:
      'Castle, then put a rook on c8 and play ...Qb6 or ...Qc7: the c-file and the b2-pawn are targets. White\'s queen on e3 stands on the e-file, so ...Re8 and a later ...e5 can hit it again. The engine sees you a little better.',
  },

  // ---------------------------------------------------------------- Rare tries
  {
    id: 'oth-f4',
    name: '2.f4 d5 3.e5: a big pawn front',
    kind: 'branch',
    from: { line: 'main', ply: 2 },
    often: 'rare',
    summary:
      'White pushes f4 and e5 to grab space: play it like the Advance, ...Bf5 first, then ...e6, ...c5 and ...Nc6 against d4.',
    moves: [
      {
        san: 'f4',
        why: 'White grabs space on the kingside and will support e5 with the f-pawn.',
        ideas: ['space'],
        marks: ['f4e5'],
      },
      {
        san: 'd5',
        why: 'Hit e4, as always.',
        ideas: ['counter-center'],
        marks: ['d5e4'],
      },
      {
        san: 'e5',
        why: 'White pushes past, as in the Advance.',
        ideas: ['space', 'pawn-chain'],
        marks: ['e5'],
      },
      {
        san: 'Bf5',
        why: 'The bishop comes out before ...e6, as in the Advance.',
        ideas: ['bad-bishop', 'development'],
        marks: ['c8f5'],
      },
      {
        san: 'Nf3',
        why: 'White develops.',
        ideas: ['development'],
      },
      {
        san: 'e6',
        why: 'Now ...e6: your bishop is already outside the wall.',
        ideas: ['pawn-chain'],
        marks: ['e6d5'],
      },
      {
        san: 'd4',
        why: 'White completes a big pawn front: d4, e5, f4.',
        ideas: ['space', 'pawn-chain'],
        marks: ['d4', 'e5', 'f4'],
      },
      {
        san: 'c5',
        why: 'Strike at the base of the chain, d4, just as in the Advance.',
        ideas: ['pawn-break', 'pawn-chain'],
        marks: ['c5d4'],
      },
      {
        san: 'c3',
        why: 'White defends d4.',
        marks: ['c3d4'],
      },
      {
        san: 'Nc6',
        why: 'More pressure on d4.',
        ideas: ['development', 'pawn-chain'],
        marks: ['c6d4'],
      },
      {
        san: 'Be2',
        why: 'White develops and prepares to castle.',
        ideas: ['development'],
      },
      {
        san: 'Qb6',
        why: 'The queen hits d4 and b2.',
        ideas: ['pawn-chain'],
        marks: ['b6d4', 'b6b2'],
      },
    ],
    plan:
      'The Advance plan: pile up on d4 with ...Nh6–f5 or ...Nge7–f5, take on d4 when it helps, and put a rook on c8. White\'s f4-pawn blocks White\'s own dark-squared bishop, so the dark squares (e3, d4) are weaker than in the normal Advance.',
  },
  {
    id: 'oth-b3',
    name: '2.b3: the bishop on the long diagonal',
    kind: 'branch',
    from: { line: 'main', ply: 2 },
    often: 'rare',
    summary:
      'White plans Bb2 instead of a pawn centre: play ...d5, take on e4, and develop with ...Nf6, ...Bf5 and ...e6.',
    moves: [
      {
        san: 'b3',
        why: 'White prepares Bb2, aiming at your kingside along the long diagonal.',
        ideas: ['fianchetto'],
        marks: ['c1b2'],
      },
      {
        san: 'd5',
        why: 'Hit e4: White didn\'t protect it.',
        ideas: ['counter-center'],
        marks: ['d5e4'],
      },
      {
        san: 'Bb2',
        why: 'The bishop comes out; White gives up the e4-pawn for development.',
        ideas: ['fianchetto', 'gambit'],
        marks: ['b2g7:red'],
      },
      {
        san: 'dxe4',
        why: 'Take the pawn.',
        marks: ['d5e4'],
      },
      {
        san: 'Nc3',
        why: 'White attacks e4 again.',
        ideas: ['development'],
        marks: ['c3e4:red'],
      },
      {
        san: 'Nf6',
        why: 'Guard the pawn and develop.',
        ideas: ['development'],
        marks: ['f6e4'],
      },
      {
        san: 'Nge2',
        why: 'The knight heads for g3 to hit e4 a third time.',
        ideas: ['development'],
        marks: ['e2g3'],
      },
      {
        san: 'Bf5',
        why: 'The bishop comes out and guards e4.',
        ideas: ['development', 'bad-bishop'],
        marks: ['f5e4'],
      },
      {
        san: 'Ng3',
        why: 'The knight attacks your bishop and e4.',
        marks: ['g3f5:red', 'g3e4:red'],
      },
      {
        san: 'Bg6',
        why: 'The bishop steps back and still guards e4.',
        marks: ['g6e4'],
      },
      {
        san: 'Qe2',
        why: 'A fourth attacker on e4.',
        marks: ['e2e4:red'],
      },
      {
        san: 'e6',
        why: 'Open the f8-bishop and develop. If White wins the pawn back on e4, you trade pieces there and have an easy game.',
        ideas: ['development'],
        marks: ['f8e7'],
      },
    ],
    plan:
      'Develop with ...Nbd7, ...Be7 and castle. White will win the e4-pawn back, but every trade on e4 helps you. Watch the b2-bishop on the long diagonal: keep a piece on f6 to block it.',
  },
  {
    id: 'oth-bd3',
    name: '2.d4 d5 3.Bd3: a rare third move',
    kind: 'branch',
    from: { line: 'main', ply: 4 },
    often: 'rare',
    summary:
      'White defends e4 with the bishop: take on e4, hit the bishop with ...Nf6, develop with ...Bf5 and ...e6, and you have a comfortable game.',
    moves: [
      {
        san: 'Bd3',
        why: 'White defends e4 with the bishop instead of a knight.',
        marks: ['d3e4'],
      },
      {
        san: 'dxe4',
        why: 'Take on e4: the bishop has to take back and will be hit again.',
        ideas: ['counter-center'],
        marks: ['d5e4'],
      },
      {
        san: 'Bxe4',
        why: 'White takes back with the bishop.',
        marks: ['e4'],
      },
      {
        san: 'Nf6',
        why: 'Develop with tempo: the knight attacks the bishop.',
        ideas: ['tempo', 'development'],
        marks: ['f6e4'],
        deeper:
          'If the bishop goes back to d3, it blocks White\'s queen from d4 again, and the engine likes taking the pawn with ...Qxd4.',
      },
      {
        san: 'Bf3',
        why: 'The bishop steps back to the long diagonal, aiming at your queenside.',
        marks: ['f3b7:red'],
      },
      {
        san: 'Bf5',
        why: 'Your bishop comes out before ...e6, as always in the Caro-Kann.',
        ideas: ['bad-bishop', 'development'],
        marks: ['c8f5'],
      },
      {
        san: 'Ne2',
        why: 'White develops the knight to e2, keeping the f3-bishop\'s diagonal open.',
        ideas: ['development'],
      },
      {
        san: 'e6',
        why: 'Now ...e6: solid, and it frees the f8-bishop.',
        ideas: ['development'],
        marks: ['f8e7'],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
      },
      {
        san: 'Nbd7',
        why: 'The last knight comes out.',
        ideas: ['development'],
      },
      {
        san: 'c4',
        why: 'White takes space on the queenside.',
        ideas: ['space'],
        marks: ['c4'],
      },
      {
        san: 'Be7',
        why: 'Develop and get ready to castle. Your position is like the Classical, with no weaknesses.',
        ideas: ['development', 'castle'],
        marks: ['e8g8'],
      },
    ],
    plan:
      'Castle short, then play ...Qc7 or ...Qb6 and break with ...c5 or ...e5. The position is equal, just like the Classical main line.',
  },

  // ---------------------------------------------------------------- White's mistakes you punish
  {
    id: 'oth-nc3-bc4',
    name: '2.Nc3 d5 3.Bc4?? The bishop hangs',
    kind: 'trap',
    from: { line: 'oth-nc3', ply: 4 },
    often: 'sometimes',
    summary:
      'White develops the bishop to its favourite square out of habit, but your d5-pawn attacks c4: ...dxc4 wins a whole piece.',
    moves: [
      {
        san: 'Bc4',
        why: 'Out of habit from the Italian, White puts the bishop on c4. But your d5-pawn attacks that square.',
        mistake: true,
        marks: ['d5c4'],
        deeper:
          '2.Nf3 d5 3.Bc4?? loses the bishop the same way. Against the Caro-Kann, c4 is not a safe square while your pawn stands on d5.',
      },
      {
        san: 'dxc4',
        why: 'Take the bishop. You are a piece up.',
        marks: ['d5c4'],
      },
      {
        san: 'Qh5',
        why: 'White hopes for a quick attack on f7, but without the bishop f7 is guarded well enough by your king.',
        ideas: ['early-queen'],
        marks: ['h5f7:red'],
      },
      {
        san: 'Nf6',
        why: 'Develop and attack the queen. Don\'t panic about f7: one attacker, one defender.',
        ideas: ['tempo', 'development'],
        marks: ['f6h5'],
      },
      {
        san: 'Qe2',
        why: 'The queen steps back and attacks your c4-pawn.',
        marks: ['e2c4:red'],
      },
      {
        san: 'e6',
        why: 'Calm development: free the f8-bishop and castle soon. The c4-pawn doesn\'t matter, you are a piece up.',
        ideas: ['development'],
        marks: ['f8e7'],
      },
      {
        san: 'Qxc4',
        why: 'White wins a pawn back.',
        marks: ['c4'],
      },
      {
        san: 'Be7',
        why: 'Develop and castle next. A piece for a pawn is a winning advantage.',
        ideas: ['development', 'castle'],
        marks: ['e8g8'],
      },
    ],
    plan:
      'You are a piece up for a pawn. Castle, develop everything, and trade pieces: the more trades, the bigger your extra piece looks. Don\'t grab more pawns while your king is in the centre.',
  },
  {
    id: 'oth-2n-qg3',
    name: '9.Qg3?? The queen walks into the bishop',
    kind: 'trap',
    from: { line: 'oth-nc3', ply: 16 },
    often: 'rare',
    summary:
      'In the Two Knights, White\'s queen goes to g3 to attack g7 and forgets your bishop on d6: ...Bxg3 wins the queen.',
    moves: [
      {
        san: 'Qg3',
        why: 'White wants to attack g7 with the queen. But g3 is on your d6-bishop\'s diagonal.',
        mistake: true,
        ideas: ['early-queen'],
        marks: ['d6g3', 'g3g7:red'],
      },
      {
        san: 'Bxg3',
        why: 'Take the queen.',
        marks: ['d6g3'],
      },
      {
        san: 'fxg3',
        why: 'White takes back. You have a queen for a bishop.',
        marks: ['g3'],
      },
      {
        san: 'O-O',
        why: 'Castle and keep calm: your king is safe, and the rest is easy.',
        ideas: ['castle'],
        marks: ['e8g8'],
      },
    ],
    plan:
      'You are a queen for a bishop up. Trade pieces, keep your king safe and use your queen against White\'s open king. Always ask, when the opponent\'s queen moves: which of my pieces can now take it?',
  },
  {
    id: 'oth-qh5-bc4',
    name: '2.Qh5 Nf6 3.Qh4 e5 4.Bc4? The bishop is hit again',
    kind: 'trap',
    from: { line: 'oth-qh5', ply: 6 },
    often: 'sometimes',
    summary:
      'White adds the Italian bishop to the early queen: ...d5 hits it at once, and after 5.exd5 cxd5 you have a big pawn centre and White has lost more time.',
    moves: [
      {
        san: 'Bc4',
        why: 'White develops the bishop toward f7, the beginner\'s plan. But with your pawn on c6, ...d5 is ready to hit it.',
        mistake: true,
        ideas: ['f7'],
        marks: ['c4f7:red', 'd7d5'],
      },
      {
        san: 'd5',
        why: 'Hit the bishop and the e4-pawn at once, as against 2.Bc4. Now you have pawns on d5 and e5.',
        ideas: ['tempo', 'counter-center'],
        marks: ['d5c4', 'd5e4'],
        deeper:
          'If 5.Bb3, then 5...Nxe4 wins a pawn: White\'s queen is no longer guarding e4, and if it trades queens on d8 you are simply a pawn up.',
      },
      {
        san: 'exd5',
        why: 'White takes on d5.',
        marks: ['e4d5'],
      },
      {
        san: 'cxd5',
        why: 'Take back with the c-pawn: the bishop is attacked again, and you have two pawns side by side in the centre.',
        ideas: ['tempo', 'center'],
        marks: ['d5c4', 'd5', 'e5'],
      },
      {
        san: 'Bb5+',
        why: 'The bishop moves for the third time, with check.',
        marks: ['b5e8:red'],
      },
      {
        san: 'Nc6',
        why: 'Block with a developing move. The knight also guards e5 and d4.',
        ideas: ['development'],
        marks: ['c6e5', 'c6d4'],
      },
      {
        san: 'Ne2',
        why: 'White develops the knight and gets ready to castle.',
        ideas: ['development'],
      },
      {
        san: 'Be7',
        why: 'Develop and break the queen\'s line toward your f6-knight. You castle next.',
        ideas: ['development', 'castle'],
        marks: ['e7f6', 'e8g8'],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'Castle. Your king is safe, your centre is big, and White\'s queen on h4 stands far from the action.',
        ideas: ['castle'],
        marks: ['e8g8'],
      },
    ],
    plan:
      'You have the big centre White gave up on move 2. Push ...d4 or ...e4 to gain more space and push White\'s pieces back, bring a bishop to f5 or g4, and put your rooks in the centre. The engine sees you clearly better.',
  },

  // ---------------------------------------------------------------- Your own mistakes to avoid
  {
    id: 'oth-2n-bh5',
    name: '4...Bh5?! The hunt for the bishop',
    kind: 'trap',
    from: { line: 'oth-nc3', ply: 7 },
    often: 'sometimes',
    summary:
      'In the Two Knights, keeping the bishop with 4...Bh5 lets White hunt it with Bb5+, g4 and Ne5; then a natural move like 8...Nf6? loses the exchange to Nxc6 and Bxc6+.',
    moves: [
      {
        san: 'Bh5',
        why: 'You keep the bishop and the pin. But the bishop now stands far away, and White can chase it with the g-pawn.',
        dubious: true,
        marks: ['g2g4:red', 'h5d1'],
      },
      {
        san: 'exd5',
        why: 'White opens the centre first.',
        marks: ['e4d5'],
      },
      {
        san: 'cxd5',
        why: 'Take back with the pawn. But the c6 square is empty now, and so is the a4–e8 diagonal.',
        marks: ['c6d5', 'b5e8:red'],
      },
      {
        san: 'Bb5+',
        why: 'White checks on the diagonal you just opened.',
        marks: ['b5e8:red'],
      },
      {
        san: 'Nc6',
        why: 'Block with the knight, which develops. But it is pinned to your king.',
        ideas: ['pin'],
        marks: ['b5e8:red'],
      },
      {
        san: 'g4',
        why: 'White breaks the pin on f3 and chases your bishop.',
        ideas: ['tempo'],
        marks: ['g4h5:red'],
      },
      {
        san: 'Bg6',
        why: 'The bishop drops back.',
        marks: ['h5g6'],
      },
      {
        san: 'Ne5',
        why: 'Now the knight jumps in: it attacks your pinned knight on c6 a second time. White threatens Nxc6 and Bxc6+.',
        ideas: ['pin'],
        marks: ['e5c6:red', 'b5c6:red', 'c6a8:red'],
      },
      {
        san: 'Nf6',
        why: 'A natural developing move, but it ignores White\'s threat on c6.',
        mistake: true,
        marks: ['e5c6:red'],
      },
      {
        san: 'Nxc6',
        why: 'White takes the knight.',
        marks: ['c6'],
      },
      {
        san: 'bxc6',
        why: 'You take back, but now the bishop takes on c6 with check...',
        marks: ['c6'],
      },
      {
        san: 'Bxc6+',
        why: '...and attacks your rook on a8 at the same time.',
        ideas: ['fork-trick'],
        marks: ['c6e8:red', 'c6a8:red'],
      },
      {
        san: 'Nd7',
        why: 'You block the check, but the rook is lost.',
        marks: ['d7'],
      },
      {
        san: 'Bxa8',
        why: 'White takes the rook.',
        marks: ['a8'],
      },
      {
        san: 'Qxa8',
        why: 'You take back. White has won a rook and a pawn for a knight.',
      },
    ],
    plan:
      'You are the exchange and a pawn down. The lesson: after 4.h3, just take the knight with ...Bxf3. And when a knight of yours is pinned, count its attackers and defenders before you play a "developing" move: here 8...Rc8 (or ...Qc7) would have held c6.',
  },
  {
    id: 'oth-bb3-nf6',
    name: '3.Bb3 dxe4 4.Qh5 Nf6?? The f7 square',
    kind: 'trap',
    from: { line: 'oth-bc4-bb3', ply: 7 },
    often: 'sometimes',
    summary:
      'Against Bb3 and Qh5, the natural 4...Nf6?? (developing and hitting the queen) forgets f7: Qxf7+ drives your king out. Block the diagonal with ...e6 first.',
    moves: [
      {
        san: 'Nf6',
        why: 'It looks like the perfect move: develop and attack the queen. But the queen and the b3-bishop both aim at f7, and only your king guards it.',
        mistake: true,
        ideas: ['f7'],
        marks: ['h5f7:red', 'b3f7:red'],
        deeper:
          '4...Nd7?? is even worse: Qxf7 is checkmate, because the knight now blocks the king\'s escape on d7. 4...Bf5?? loses too: Qxf7+ Kd7 Qxf5+. Only moves that defend f7 (...e6 shuts the diagonal, ...g6 chases the queen) keep you safe.',
      },
      {
        san: 'Qxf7+',
        why: 'White takes on f7 with check, protected by the bishop: your king can\'t take back.',
        ideas: ['f7'],
        marks: ['f7e8:red', 'b3f7:red'],
      },
      {
        san: 'Kd7',
        why: 'The only square. Your king is out in the open and can never castle.',
        marks: ['d7'],
      },
      {
        san: 'Nc3',
        why: 'White develops calmly and wins your e4-pawn back next. Your king will be in danger for a long time.',
        ideas: ['development'],
        marks: ['c3e4:red'],
      },
    ],
    plan:
      'You are a pawn down with your king stuck in the middle of the board. The lesson: before you play any move, look at what the opponent\'s queen and bishop are aiming at together. When the queen and a bishop point at f7, block or defend it first (...e6), and attack the queen afterwards.',
  },
  {
    id: 'oth-qf3-bg4',
    name: '2.Qf3 d5 3.exd5 cxd5 4.d4 Bg4?? Hitting the queen',
    kind: 'trap',
    from: { line: 'oth-qf3', ply: 7 },
    often: 'sometimes',
    summary:
      'Attacking the early queen with 4...Bg4?? looks natural, but nothing guards g4: the queen takes your bishop. Bring a knight to f6 first.',
    moves: [
      {
        san: 'Bg4',
        why: 'It attacks the queen... but the queen can take back. Nothing guards the g4 square.',
        mistake: true,
        ideas: ['early-queen'],
        marks: ['g4f3', 'f3g4:red'],
      },
      {
        san: 'Qxg4',
        why: 'The queen simply takes your bishop. You are a piece down.',
        marks: ['g4'],
      },
    ],
    plan:
      'A whole piece is gone. The lesson: before you attack a piece, check whether it can take the attacker. A move like ...Bg4 against a queen on f3 needs a guard on g4 first: ...Nf6 does that, and then ...Bg4 comes with tempo.',
  },
];
