// Black's other replies against the Italian (part b). See italian.ts for the format.
import type { Line } from './types.ts';

export const defencesB: Line[] = [
  // ---------------------------------------------------------------- Scandinavian
  {
    id: 'scandinavian',
    name: '1...d5 Scandinavian Defence',
    kind: 'branch',
    from: { line: 'main', ply: 1 },
    moves: [
      {
        san: 'd5',
        why: 'Black attacks your e4 pawn on the very first move. Black wants to trade it off at once, before you can build a centre with d4.',
        marks: ['d5e4:red'],
        deeper:
          'The Scandinavian (or Centre Counter) is one of the oldest openings on record: the earliest known game of modern chess, Castellví–Vinyoles, Valencia 1475, began 1.e4 d5. The name comes from 19th-century Scandinavian analysts who made it respectable. Today even world champions (Carlsen, Anand) use it now and then: it is solid, but Black has to accept losing a little time with the queen.',
      },
      {
        san: 'exd5',
        why: 'Take the pawn. Now Black has to spend a move getting it back, usually with the queen.',
        whyNot: [
          {
            san: 'e5',
            text: 'Pushing past looks active, but it gives up the fight for the centre squares: Black plays ...Bf5 and ...e6, a comfortable French-style position with a free light-squared bishop.',
          },
          {
            san: 'Nc3',
            text: 'Defends e4, but after ...dxe4 Nxe4 Black has traded a flank pawn for your centre pawn at no cost. Taking on d5 is simpler.',
          },
        ],
      },
      {
        san: 'Qxd5',
        why: 'Black takes back with the queen, the main line. It wins the pawn back at once, but the queen is now standing in the middle of the board where your pieces can attack it.',
        ideas: ['early-queen'],
        whyNot: [
          {
            san: 'Nf6',
            alsoGood: true,
            text: 'The other Scandinavian: Black develops first and takes on d5 with the knight later. Just play d4, Nf3 and Nc3 (or c4 to chase the knight): you get a free, big centre. Trying to keep the extra pawn with c4 and ...c6 is risky; let it go and develop.',
          },
        ],
      },
      {
        san: 'Nc3',
        why: 'Develop and attack the queen in one move. Black must move it again, so you develop for free: a gained tempo.',
        ideas: ['tempo', 'early-queen', 'development'],
        marks: ['c3d5'],
        deeper:
          'This is the whole point of meeting the Scandinavian with 3.Nc3. Black has used three moves (…d5, …Qxd5 and now a queen move) and has no piece developed; you will have a pawn on d4 and two knights out. In open positions every tempo counts.',
        whyNot: [
          {
            san: 'd4',
            alsoGood: true,
            text: 'Also good, but it doesn\'t attack anything, so Black\'s queen can stay on d5 for a while. Nc3 asks a question first.',
          },
        ],
      },
      {
        san: 'Qa5',
        why: 'The classic retreat: from a5 the queen stays active and pins your c3-knight to your king along the a5–e1 diagonal. It is also hard to reach with your pawns.',
        marks: ['a5e1:red', 'c3'],
        whyNot: [
          {
            san: 'Qd6',
            alsoGood: true,
            text: 'The modern choice and just as good: the queen is more central and safer. Same plan for you: d4, Nf3, then Bc4 or g3. If the queen gets in the way on d6, Nb5 or Bf4 can hit it later.',
          },
          {
            san: 'Qd8',
            alsoGood: true,
            text: 'The safest square, back home. Solid, but Black is now a whole tempo behind: d4, Nf3, Bc4 (or Bd3), O-O and you are better developed.',
          },
          {
            san: 'Qe5+',
            alsoGood: true,
            text: 'Playable, but slow: Be2 or Nge2 blocks the check, and your next move (Nf3 or d4) hits the queen again, so Black keeps losing time.',
          },
        ],
      },
      {
        san: 'd4',
        why: 'Take the centre with the pawn that Black tried to stop. It also opens the c1-bishop and the queen.',
        ideas: ['center'],
        marks: ['d4e5', 'd4c5'],
      },
      {
        san: 'Nf6',
        why: 'Black develops the knight toward the centre and watches e4 and d5.',
        ideas: ['development'],
        marks: ['f6e4', 'f6d5'],
      },
      {
        san: 'Nf3',
        why: 'Develop the other knight, supporting d4 and preparing to castle.',
        ideas: ['development'],
        marks: ['f3d4', 'f3e5'],
      },
      {
        san: 'c6',
        why: 'Gives the queen a retreat road back to c7 or d8, and takes the b5 and d5 squares away from your knight.',
        marks: ['a5c7', 'c6d5'],
      },
      {
        san: 'Bc4',
        why: 'The bishop goes to its Italian diagonal: it aims at f7 and keeps an eye on d5, where your knight wants to jump.',
        ideas: ['development', 'f7'],
        marks: ['c4f7', 'c4d5'],
        whyNot: [
          {
            san: 'Bd3',
            alsoGood: true,
            text: 'Also good and the engine\'s slight favourite: the bishop stops ...Bf5. Bc4 is easier to remember because it is your usual Italian square.',
          },
        ],
      },
      {
        san: 'Bf5',
        why: 'Black develops the light-squared bishop outside the pawn chain before playing ...e6. This is the main plan of the Scandinavian.',
        ideas: ['development'],
        marks: ['f5c2'],
      },
      {
        san: 'Bd2',
        why: 'A clever developing move: your bishop now stands behind the c3-knight, aimed at the a5-queen. When the knight jumps away, the queen is attacked.',
        marks: ['d2a5', 'c3d5'],
        deeper:
          'This is a discovered attack in waiting. One piece (the knight) blocks the line of another (the bishop); moving the blocker unleashes the attack, and the blocker can make a threat of its own at the same time. That double threat is how many pieces are won. Bd2 also breaks the pin on the c3-knight: until now the a5-queen pinned it to your king.',
      },
      {
        san: 'e6',
        why: 'Black opens the f8-bishop and supports d5. Solid, but it doesn\'t deal with your hidden threat.',
        marks: ['f8b4'],
      },
      {
        san: 'Nd5',
        why: 'The knight jumps with a double threat: it hits the f6-knight and uncovers your bishop\'s attack on the a5-queen. The c6-pawn guards d5, but ...cxd5 is met by Bxa5, winning the queen.',
        marks: ['d2a5', 'd5f6', 'a5:red'],
        whyNot: [
          {
            san: 'Qe2',
            alsoGood: true,
            text: 'Calm and fine: prepare O-O-O first and keep Nd5 for later. But Nd5 now forces matters at once.',
          },
        ],
      },
    ],
    plan: 'After 8...Qd8 9.Nxf6+ Qxf6 Black\'s queen has moved four times and you are well ahead in development. Play Qe2 and castle (long is popular, to bring the rook to d1 behind your d-pawn), then push d4–d5 or use the e-file. Black is solid but has spent many moves on the queen: keep developing and open the position.',
    summary: '1...d5 2.exd5 Qxd5 3.Nc3: develop while chasing the queen, build a centre with d4 and Nf3, and enjoy the lead in development.',
  },

  // ---------------------------------------------------------------- Pirc
  {
    id: 'pirc',
    name: '1...d6 Pirc Defence',
    kind: 'branch',
    from: { line: 'main', ply: 1 },
    moves: [
      {
        san: 'd6',
        why: 'A modest move: Black doesn\'t fight for the centre with pawns yet. The plan is ...Nf6, ...g6, ...Bg7 and castle, and only later attack your centre.',
        deeper:
          'This is hypermodern chess. In the 1920s Nimzowitsch, Réti and Breyer challenged the classical rule "occupy the centre with pawns". Their idea: let your opponent build a big centre, then attack it with pieces and pawn breaks (...e5 or ...c5), because a big centre is also a big target. The Pirc (named after the Slovenian grandmaster Vasja Pirc) and its cousin 1...g6, the Modern Defence, are the hypermodern replies to 1.e4. Against 1...g6 you play exactly the same: d4, Nc3, Nf3, Be2, O-O.',
      },
      {
        san: 'd4',
        why: 'Black gives you the centre, so take it: two pawns side by side on e4 and d4 control all four central squares of Black\'s half.',
        ideas: ['center'],
        marks: ['d4e5', 'd4c5', 'e4d5', 'e4f5'],
      },
      {
        san: 'Nf6',
        why: 'Black develops and attacks e4 straight away, so you must defend it.',
        marks: ['f6e4:red'],
      },
      {
        san: 'Nc3',
        why: 'Defends e4 by developing a piece, the most useful way to defend.',
        ideas: ['development'],
        marks: ['c3e4'],
        whyNot: [
          {
            san: 'e5',
            text: 'Kicks the knight, but your e5 pawn becomes a target: after ...dxe5 dxe5 Qxd1+ Kxd1 the queens are gone and your king has lost the right to castle. Keep the pawns side by side.',
          },
        ],
      },
      {
        san: 'g6',
        why: 'Prepares ...Bg7. From g7 the bishop will look down the long diagonal at your d4 pawn and the whole centre.',
        marks: ['g7d4'],
        whyNot: [
          {
            san: 'e5',
            alsoGood: true,
            text: 'Strikes at the centre at once, often reaching a Philidor-type position after Nf3 Nbd7. Engine-approved; then play as in the Philidor line.',
          },
        ],
      },
      {
        san: 'Nf3',
        why: 'The Classical system: a simple developing move. Your king will be castled in two moves and your centre stays solid.',
        ideas: ['development'],
        marks: ['f3d4', 'f3e5'],
        whyNot: [
          {
            san: 'f4',
            alsoGood: true,
            text: 'The Austrian Attack: three pawns in the centre and a kingside attack. The engine likes it, but it is sharp and needs memorised theory. The calm setup is easier to play.',
          },
        ],
      },
      {
        san: 'Bg7',
        why: 'The fianchetto: the bishop on the long diagonal presses on d4 from afar and guards Black\'s king.',
        marks: ['g7d4', 'g7a1'],
        deeper:
          '"Fianchetto" (Italian for "on the flank") is a bishop on b2, g2, b7 or g7. It controls a long diagonal from a safe square and forms a strong shell around the castled king. The cost: if the bishop is traded, the squares around the king (f6, h6) become holes.',
      },
      {
        san: 'Be2',
        why: 'A modest but safe square. On e2 the bishop can\'t be hit by ...d5 or ...b5 tricks, and it lets you castle next move.',
        ideas: ['castle'],
        whyNot: [
          {
            san: 'Bc4',
            alsoGood: true,
            text: 'Your Italian habit, and playable, but once both sides have castled Black has the "fork trick" ...Nxe4! Nxe4 d5, forking bishop and knight and winning the piece back with an easy game. On e2 the bishop is out of reach.',
          },
        ],
      },
      {
        san: 'O-O',
        why: 'Black castles behind the fianchetto bishop.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'King to safety. Now your plan is to develop the c1-bishop and the queen, and connect the rooks.',
        ideas: ['castle'],
      },
      {
        san: 'Bg4',
        why: 'Black pins your knight to the e2-bishop and prepares to trade it, so your d4 pawn loses a defender.',
        ideas: ['pin'],
        marks: ['g4f3:red', 'f3d4'],
        whyNot: [
          {
            san: 'c6',
            alsoGood: true,
            text: 'Prepares ...b5 or ...Qc7 and ...e5. Answer it with a4 (no ...b5), then Re1 or h3: the same calm build-up.',
          },
        ],
      },
      {
        san: 'Be3',
        why: 'Develops the last minor piece and adds a defender to d4. If Black trades on f3, you simply take back with the bishop.',
        ideas: ['development'],
        marks: ['e3d4'],
        whyNot: [
          {
            san: 'h3',
            alsoGood: true,
            text: 'Asks the bishop to decide at once. Also fine; after ...Bxf3 Bxf3 you have the two bishops.',
          },
        ],
      },
      {
        san: 'Nc6',
        why: 'The knight adds pressure on d4 and prepares ...e5, the central strike Black has been waiting for.',
        marks: ['c6d4:red', 'e7e5:red'],
      },
      {
        san: 'Qd2',
        why: 'Connects the rooks and backs up the e3-bishop. Now you are fully developed and ready to meet ...e5 with d5.',
        ideas: ['development'],
        marks: ['d4d5', 'a1d1'],
      },
    ],
    plan: 'Black\'s main idea is ...e5. Answer it with d5: you gain space and kick the c6-knight, and the centre closes, so the g7-bishop bites on granite (your e4 and d5 pawns plus its own e5 pawn). Then play on the queenside (a4, Rad1, later b4–b5 or a5) where you have more space, while Black looks for ...f5. If Black plays ...exd4 instead, recapture with the knight or bishop and keep the centre.',
    summary: '1...d6 lets you build the ideal centre: d4, Nc3, Nf3, Be2 and O-O, then answer ...e5 with d5.',
  },

  // ---------------------------------------------------------------- Philidor
  {
    id: 'philidor',
    name: '2...d6 Philidor Defence',
    kind: 'branch',
    from: { line: 'main', ply: 3 },
    moves: [
      {
        san: 'd6',
        why: 'Black defends e5 with a pawn instead of the knight. Solid, but it shuts in the f8-bishop, which will have to go to e7.',
        marks: ['d6e5', 'f8e7'],
        deeper:
          'Named after François-André Danican Philidor, the best player of the 18th century and a famous opera composer. In his book (1749) he wrote that "pawns are the soul of chess" and wanted to keep his e5 pawn and play ...f5 later. Modern theory found ...f5 too risky, but the Philidor survived as a solid, slightly passive defence.',
        whyNot: [
          {
            san: 'Nc6',
            alsoGood: true,
            text: 'The normal move, which leads to your Italian. 2...d6 avoids it.',
          },
        ],
      },
      {
        san: 'd4',
        why: 'Black\'s setup is passive, so hit the centre at once: your d4 pawn attacks e5 and opens lines for your pieces.',
        ideas: ['center'],
        marks: ['d4e5'],
        whyNot: [
          {
            san: 'Bc4',
            alsoGood: true,
            text: 'Your Italian move works too, but here Black isn\'t pressing on d4 with a knight, so d4 grabs more.',
          },
        ],
      },
      {
        san: 'exd4',
        why: 'Black gives up the centre pawn rather than be pushed back. Club players choose this most often.',
        whyNot: [
          {
            san: 'Nf6',
            alsoGood: true,
            text: 'Keeps the pawn on e5 (the "Lion" or Hanham setup). Play Nc3, then Bc4, O-O and a4: a calm Italian with extra space. Sharper: 4.dxe5 Nxe4 5.Qd5! hits the knight and f7 at once, and only 5...Nc5 holds.',
          },
          {
            san: 'Bg4',
            alsoGood: true,
            text: 'Playable, but it helps you a little: after 4.dxe5 Black has to give up the bishop for the knight (4...Bxf3), so you get the two bishops and a quick lead in development. It is also easy for Black to go wrong from there: see the line "3...Bg4?! and Morphy\'s Opera Game".',
          },
        ],
      },
      {
        san: 'Nxd4',
        why: 'Your knight takes back and lands on a great central square.',
        ideas: ['center'],
        marks: ['d4f5', 'd4b5'],
        whyNot: [
          {
            san: 'Qxd4',
            alsoGood: true,
            text: 'Also fine, but the queen can be hit by ...Nc6, losing a tempo. The knight is the natural recapture.',
          },
        ],
      },
      {
        san: 'Nf6',
        why: 'Black develops and attacks e4.',
        ideas: ['development'],
        marks: ['f6e4:red'],
      },
      {
        san: 'Nc3',
        why: 'Defends e4 and develops. Now you have two central knights and a pawn on e4 against Black\'s pawn on d6.',
        ideas: ['development'],
        marks: ['c3e4'],
      },
      {
        san: 'Be7',
        why: 'The only good square for this bishop: d6 is blocked by Black\'s own pawn.',
        marks: ['d6'],
      },
      {
        san: 'Be2',
        why: 'Develop and prepare to castle. On e2 the bishop is safe from Black\'s tricks.',
        ideas: ['castle', 'development'],
        whyNot: [
          {
            san: 'Bc4',
            alsoGood: true,
            text: 'Natural for you, and fine, but watch the "fork trick": after 6...O-O 7.O-O Black can play 7...Nxe4! 8.Nxe4 d5, forking bishop and knight, and wins the piece back with equality.',
          },
          {
            san: 'Bf4',
            alsoGood: true,
            text: 'The sharpest plan: Bf4, Qd2 and O-O-O, then race with g4–g5 against Black\'s king. The engine\'s favourite, but castling on opposite sides means whoever attacks faster wins.',
          },
        ],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'And so do you. You have more space; Black is solid but cramped.',
        ideas: ['castle'],
      },
      {
        san: 'Re8',
        why: 'The rook goes to the half-open e-file, pressing on e4, and makes room for the bishop to go to f8.',
        marks: ['e8e4:red'],
      },
      {
        san: 'f4',
        why: 'Supports a later e5 and grabs even more space. The pawn also takes e5 and g5 from Black\'s pieces.',
        ideas: ['center'],
        marks: ['f4e5', 'e4e5'],
        deeper:
          'Space is an advantage of its own: your pieces have room to move, Black\'s are crowded. With little space, Black can\'t bring all the pieces to good squares. That\'s why the cramped side wants to trade, and the side with space should usually avoid trades.',
      },
      {
        san: 'Bf8',
        why: 'Black regroups: from f8 the bishop guards the king, and the e8-rook now looks straight down the open e-file at your e4 pawn.',
        marks: ['e8e4:red'],
      },
      {
        san: 'Bf3',
        why: 'The bishop defends e4 a second time, so the rook\'s pressure goes nowhere. Your centre is secure and your pieces are ready.',
        marks: ['f3e4'],
      },
    ],
    plan: 'You have more space and a solid centre. Plans: Re1 and Be3 (or Qd3), then push e4–e5 when it opens lines against Black\'s king, or g4–g5 to kick the f6-knight. Black wants ...c5 to kick your d4-knight, and ...Nc6 or ...Nbd7: keep your knights on good squares and avoid unnecessary trades.',
    summary: '2...d6 is solid but passive: 3.d4! takes the centre, and after 3...exd4 4.Nxd4 you get more space and easy development.',
  },

  // ---------------------------------------------------------------- Philidor trap
  {
    id: 'philidor-trap',
    name: '3...Bg4?! and Morphy\'s Opera Game',
    kind: 'trap',
    from: { line: 'philidor', ply: 5 },
    moves: [
      {
        san: 'Bg4',
        why: 'Black pins your knight to the queen, to keep the knight from taking on e5. But the c8-bishop is the piece that defends b7, and your d-pawn can simply take on e5.',
        ideas: ['pin'],
        marks: ['g4d1:red', 'b7'],
      },
      {
        san: 'dxe5',
        why: 'Take the pawn. If Black takes back with ...dxe5, Qxd8+ Kxd8 Nxe5 wins a pawn, since the "pinned" knight is free once the queens are off.',
        ideas: ['pin'],
        marks: ['d4e5'],
      },
      {
        san: 'Bxf3',
        why: 'Black removes the knight to get the pawn back, giving up the bishop pair.',
      },
      {
        san: 'Qxf3',
        why: 'Your queen takes back and is now actively placed, eyeing f7 down the f-file.',
        marks: ['f3f7'],
      },
      {
        san: 'dxe5',
        why: 'Black regains the pawn. Material is level, but you have the two bishops and a big lead in development.',
      },
      {
        san: 'Bc4',
        why: 'Develop with a threat: queen and bishop together hit f7, and Qxf7 would be mate.',
        ideas: ['f7', 'development'],
        marks: ['c4f7', 'f3f7', 'f7:red'],
        whyNot: [
          {
            san: 'Qb3',
            alsoGood: true,
            text: 'Attacks b7 and f7 at once and is the engine\'s first choice. Bc4 develops first, keeping Qb3 for next move.',
          },
        ],
      },
      {
        san: 'Nf6',
        mistake: true,
        why: 'Black stops Qxf7# by blocking the f-file with a developing move. It looks right, but f7 and b7 are still loose: Qb3 now hits both.',
        ideas: ['f7'],
        marks: ['f6', 'b7:red', 'f7:red'],
        deeper:
          'The engine prefers 6...Qf6 or 6...Qd7: the queen guards f7 itself (White is still better, about +1.5, but nothing is lost yet). The lesson: when the opponent\'s queen can hit two loose targets with one move, blocking a single line is not enough.',
      },
      {
        san: 'Qb3',
        why: 'A double attack: your queen hits b7 and, together with the c4-bishop, f7. Black can\'t defend both.',
        ideas: ['f7'],
        marks: ['b3b7', 'c4f7', 'b7', 'f7'],
        deeper:
          'This is the position of the most famous game ever played: Morphy against the Duke of Brunswick and Count Isouard, at the Paris Opera in 1858, during a performance. Morphy went on 7...Qe7 8.Nc3 c6 9.Bg5 b5 10.Nxb5! cxb5 11.Bxb5+ Nbd7 12.O-O-O and finished with a queen sacrifice and Rd8# on move 17. If Black tries 7...Qd7 instead, 8.Qxb7 Qc6?? 9.Bb5! pins and wins the queen.',
      },
      {
        san: 'Qe7',
        why: 'Black saves f7, the more important target, and gives up b7.',
        marks: ['e7f7'],
      },
      {
        san: 'Qxb7',
        why: 'Take the pawn, now threatening Qxa8 and winning the rook.',
        marks: ['b7a8', 'a8:red'],
        whyNot: [
          {
            san: 'Nc3',
            alsoGood: true,
            text: 'Morphy\'s move in the Opera Game: develop and attack. Brilliant, but grabbing the pawn is simpler and the engine likes it more.',
          },
        ],
      },
      {
        san: 'Qb4+',
        why: 'Black\'s best: a check that offers a queen trade, so the rook on a8 is saved.',
        marks: ['b4e1:red'],
      },
      {
        san: 'Qxb4',
        why: 'Accept the trade. You are a pawn up, and with the queens gone Black has no counterplay.',
        ideas: ['trades'],
      },
      {
        san: 'Bxb4+',
        why: 'Black takes back with check.',
      },
      {
        san: 'c3',
        why: 'Block the check and kick the bishop at the same time.',
        ideas: ['tempo'],
        marks: ['c3b4'],
        whyNot: [
          {
            san: 'Bd2',
            alsoGood: true,
            text: 'Also good: it offers a bishop trade. Both keep a clear extra pawn.',
          },
        ],
      },
    ],
    plan: 'You are a clean pawn up with the two bishops, and Black\'s queenside pawns are weak: the engine says about +2.7. Develop the rest (Nd2, f3, Ke2, rooks to the centre), trade pieces, not pawns, and walk into a winning endgame.',
    summary: '3...Bg4?! 4.dxe5 Bxf3 5.Qxf3 dxe5 6.Bc4: queen and bishop hit f7, and after 6...Nf6? 7.Qb3 wins b7, as in Morphy\'s Opera Game.',
  },
];
