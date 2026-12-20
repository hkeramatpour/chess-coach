// Black's other first moves after 1.d4 (not 1...d5 or 1...Nf6). See queens-gambit.ts for the opening.
import type { Line } from './types.ts';

export const otherLines: Line[] = [
  // ---------------------------------------------------------------- Dutch
  {
    id: 'dutch',
    name: '1...f5 Dutch Defence',
    kind: 'branch',
    from: { line: 'main', ply: 1 },
    moves: [
      {
        san: 'f5',
        why: 'The Dutch Defence: Black grabs e4 with a side pawn and dreams of a kingside attack. The price is a weakened king: the e8–h5 diagonal is open, and the e5 and e6 squares lose a pawn guard.',
        marks: ['f5e4:red', 'e8h5', 'e5', 'e6'],
        deeper:
          'The Dutch is an aggressive, slightly risky defence. Black\'s f-pawn controls e4, the square your d4 pawn can\'t reach, and supports attacks with ...Qe8–h5 and ...Ng4. But a pawn moved in front of the king leaves holes: the e5 square can no longer be covered by a pawn from f6, and the e6 square has lost its f7 guard. Many of the traps against the Dutch use the open diagonal from h5 to e8.',
      },
      {
        san: 'g3',
        why: 'Prepares Bg2. On g2 the bishop looks down the long diagonal at e4 and d5, exactly the squares Black\'s f-pawn wants to control.',
        ideas: ['fianchetto'],
        marks: ['g2d5', 'f1g2'],
        whyNot: [
          {
            san: 'c4',
            alsoGood: true,
            text: 'Also good, and often you reach the same position: c4, g3, Bg2 and Nf3 are all part of the plan. The order hardly matters.',
          },
          {
            san: 'Bg5',
            alsoGood: true,
            text: 'Also good and full of traps: it pins nothing yet but stops ...Nf6 and invites ...h6 and ...g5, which weaken Black\'s king even more. See the line "2.Bg5: too many pawn moves in the Dutch".',
          },
        ],
        deeper:
          'Against the Dutch the fianchetto is the most respected setup: the bishop on g2 fights for e4 from a safe square, and it protects your own king after you castle short. Black\'s plan is a kingside attack, so a well-protected king takes the sting out of it.',
      },
      {
        san: 'Nf6',
        why: 'Develops and adds a second guard to e4. This knight is the heart of Black\'s setup.',
        ideas: ['development'],
        marks: ['f6e4:red'],
      },
      {
        san: 'Bg2',
        why: 'The bishop takes its place on the long diagonal. It will fight for e4 and, later, for d5.',
        ideas: ['fianchetto', 'development'],
        marks: ['g2e4', 'g2d5'],
      },
      {
        san: 'e6',
        why: 'Opens the way for the f8-bishop and guards d5 and f5. This is the "Classical" Dutch setup.',
        marks: ['f8e7', 'e6d5:red'],
        deeper:
          'Black has three main Dutch setups. The Stonewall (...e6, ...d5, ...c6) puts pawns on light squares and takes e4 for a knight, but leaves a big hole on e5. The Leningrad (...g6, ...Bg7, ...d6) fianchettoes the bishop like a King\'s Indian. The Classical (...e6, ...Be7, ...d6) is the most flexible. Your setup (g3, Bg2, Nf3, O-O, c4, Nc3) is the same against all three.',
      },
      {
        san: 'Nf3',
        why: 'Develops and gets ready to castle. The knight also watches e5, one of the squares Black\'s f-pawn no longer guards.',
        ideas: ['development', 'castle'],
        marks: ['f3e5'],
      },
      {
        san: 'Be7',
        why: 'Black develops the bishop to a quiet square and prepares to castle.',
        ideas: ['development'],
      },
      {
        san: 'O-O',
        why: 'King to safety behind the g2-bishop. Black wants to attack on the kingside, so castle before the attack starts.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'Black castles too.',
        ideas: ['castle'],
      },
      {
        san: 'c4',
        why: 'Gains space on the queenside and prepares Nc3. The c-pawn also controls d5, so Black can\'t easily play ...d5 without leaving holes.',
        ideas: ['space'],
        marks: ['c4d5'],
      },
      {
        san: 'd6',
        why: 'Black prepares ...e5 to fight for the centre, and gives the queen the d8–e8 route to h5.',
        marks: ['d6e5:red', 'd8e8:red'],
      },
      {
        san: 'Nc3',
        why: 'Develops the last knight and adds a third piece to the fight for e4. Now you want to push e4 yourself, which would leave Black\'s f5 pawn looking silly.',
        ideas: ['development', 'center'],
        marks: ['c3e4', 'g2e4', 'e2e4'],
      },
    ],
    plan: 'Your target is the e4 square. Prepare e2–e4 with Qc2 (or Re1) and, when it works, push it: then Black\'s f5 pawn has lost its job and Black\'s king is left with holes on e6 and the e8–h5 diagonal. If Black plays ...Qe8 and ...Qh5 to attack, don\'t panic: your king is well protected by the g2-bishop and the f3-knight. On the queenside, b3 and Bb2 (or b4) gives you more space.',
    summary: '1...f5 weakens Black\'s king: fianchetto with g3 and Bg2, castle, play c4 and Nc3, and fight for e4.',
  },
  {
    id: 'dutch-trap',
    name: '2.Bg5: too many pawn moves in the Dutch',
    kind: 'trap',
    from: { line: 'dutch', ply: 2 },
    moves: [
      {
        san: 'Bg5',
        why: 'A cheeky bishop move: it attacks the e7 pawn and takes f6 from Black\'s knight. Black is tempted to chase it with pawns, which opens the king even more.',
        marks: ['g5e7', 'g5f6'],
      },
      {
        san: 'h6',
        why: 'Black asks the bishop to decide.',
        marks: ['h6g5:red'],
      },
      {
        san: 'Bh4',
        why: 'Keeps the bishop on the d8–h4 diagonal. If Black chases it again with ...g5, Black\'s king loses its last cover.',
        marks: ['h4e7'],
      },
      {
        san: 'g5',
        why: 'Black chases the bishop again. With f5, g5 and h6 all pushed, Black\'s kingside is wide open, but for now it holds.',
        marks: ['g5h4:red'],
      },
      {
        san: 'Bg3',
        why: 'The bishop steps back to safety. It also eyes the c7 pawn and the b8–h2 diagonal.',
        marks: ['g3c7'],
      },
      {
        san: 'f4',
        why: 'Black pushes again to trap the bishop. But this is one pawn move too many: the bishop isn\'t trapped, and Black\'s king now has no shelter at all.',
        mistake: true,
        marks: ['f4g3:red', 'e8h5'],
      },
      {
        san: 'e3',
        why: 'Attacks f4, so the bishop has a way out. If Black takes on g3, you take back with the h-pawn and open the h-file against Black\'s weak h6 pawn.',
        marks: ['e3f4', 'd1h5'],
      },
      {
        san: 'h5',
        why: 'Black threatens ...h4 to trap the bishop for real.',
        marks: ['h5h4:red'],
      },
      {
        san: 'Be2',
        why: 'Develops and gets ready to take on f4 and castle. From e2 the bishop also eyes the h5 pawn and the open squares around Black\'s king.',
        ideas: ['development'],
        marks: ['e2h5', 'e3f4'],
        deeper:
          'The famous trap here is 6.Bd3, aiming at g6: if Black defends with 6...Rh6??, then 7.Qxh5+! Rxh5 8.Bg6 is checkmate (the bishop covers f7, Black\'s own pieces block d7, e7 and f8, and nothing can take the bishop). It is worth knowing because it shows how open Black\'s king is. But against the calm 6...d5 the engine prefers Be2, so play the solid move and keep the mate idea in mind.',
      },
    ],
    plan: 'The lesson: every pawn Black pushes in front of the king (f5, g5, h6) opens a diagonal towards it. After 4...f4? you are clearly better: take on f4 with exf4, develop with Nf3 (or Nd2), castle, and aim your queen and bishops at Black\'s open king on the e8–h5 diagonal and the g6 square.',
    summary: '2.Bg5 tempts Black to chase the bishop with ...h6, ...g5 and ...f4?: after 5.e3 Black\'s king is left naked, with mating ideas like Qxh5+ and Bg6.',
  },

  // ---------------------------------------------------------------- Englund Gambit
  {
    id: 'englund',
    name: '1...e5 Englund Gambit',
    kind: 'branch',
    from: { line: 'main', ply: 1 },
    moves: [
      {
        san: 'e5',
        why: 'The Englund Gambit: Black simply gives a pawn to open lines and set traps. It is not a good gambit, but it is full of tricks for the unprepared.',
        ideas: ['gambit'],
        mistake: true,
        marks: ['d4e5'],
        deeper:
          'Strong players rarely use it because Black gets very little for the pawn. At club level it scores better than it should, because of one famous trap with ...Qe7, ...Qb4+ and ...Qxb2 (see "The Englund trap"). Know the trap, and the extra pawn is yours.',
      },
      {
        san: 'dxe5',
        why: 'Take the pawn. It is free, and the e5 pawn also takes the f6 and d6 squares away from Black\'s pieces.',
        marks: ['e5f6', 'e5d6'],
      },
      {
        san: 'Nc6',
        why: 'Black develops and attacks the e5 pawn.',
        ideas: ['development'],
        marks: ['c6e5:red'],
      },
      {
        san: 'Nf3',
        why: 'Defends e5 by developing a piece.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Qe7',
        why: 'The Englund idea: a third attacker on e5, and the queen is ready to jump to b4 with check.',
        ideas: ['early-queen'],
        marks: ['e7e5:red', 'e7b4:red'],
      },
      {
        san: 'Bf4',
        why: 'Develops and defends e5 a second time. Now Black can\'t win the pawn back, so the trick ...Qb4+ comes next.',
        ideas: ['development'],
        marks: ['f4e5'],
      },
      {
        san: 'Qb4+',
        why: 'A double attack: the queen checks your king and also hits the b2 pawn behind your bishop.',
        ideas: ['early-queen'],
        marks: ['b4e1:red', 'b4b2:red'],
      },
      {
        san: 'Bd2',
        why: 'Blocks the check and gains time by attacking the queen. You let the b2 pawn go: in return you get a big lead in development.',
        ideas: ['tempo'],
        marks: ['d2b4'],
      },
      {
        san: 'Qxb2',
        why: 'Black takes the pawn and attacks your rook on a1. This is the moment of the trap.',
        ideas: ['early-queen'],
        marks: ['b2a1:red'],
      },
      {
        san: 'Nc3',
        why: 'Develops and clears b1, so now your queen on d1 protects the a1 rook along the back rank. If Black takes it, Qxa1 wins the queen for a rook.',
        ideas: ['development'],
        marks: ['d1a1', 'c3d5', 'c3b5'],
        whyNot: [
          {
            san: 'Bc3',
            text: 'The famous blunder: it attacks the queen, but after 6...Bb4! the bishop is pinned and Black wins. See "The Englund trap".',
          },
        ],
      },
      {
        san: 'Bb4',
        why: 'Black pins your knight to your king and keeps the queen\'s attack on c3 and a1 alive.',
        ideas: ['pin'],
        marks: ['b4c3:red', 'b2a1:red'],
      },
      {
        san: 'Rb1',
        why: 'The rook escapes with tempo: it attacks the queen. Now the queen has to run, and the b-file is yours.',
        ideas: ['tempo'],
        marks: ['b1b2'],
      },
      {
        san: 'Qa3',
        why: 'The queen keeps the pin on c3 by defending the b4-bishop. But she is far from home.',
        marks: ['a3c3:red'],
      },
      {
        san: 'Nd5',
        why: 'The knight jumps out of the pin with threats: it attacks the b4-bishop and the c7 pawn, with Nxc7+ forking king and rook.',
        ideas: ['tempo'],
        marks: ['d5b4', 'd5c7', 'c7a8'],
      },
      {
        san: 'Bxd2+',
        why: 'Black trades the attacked bishop with check.',
        ideas: ['trades'],
      },
      {
        san: 'Qxd2',
        why: 'Take back with the queen. Now Nxc7+ is threatened again, and your queen covers the whole d-file.',
        marks: ['d5c7', 'd2d7'],
      },
      {
        san: 'Kd8',
        why: 'Black defends c7 with the king, which gives up castling. The king stays in the centre, facing your open files.',
        marks: ['d8c7'],
      },
      {
        san: 'e4',
        why: 'Builds the centre and opens the f1-bishop. You have an extra pawn, much more development, and Black\'s king is stuck in the middle.',
        ideas: ['center', 'development'],
        marks: ['f1c4', 'e4'],
      },
    ],
    plan: 'Finish developing (Bc4 or Be2, O-O) and open lines against the king on d8: the d-file for your queen and rooks, and the b-file for the rook on b1. Black\'s queen on a3 is offside and can be chased with Rb3 or Ra1. Don\'t hurry to win more material; with your pieces all in play, the attack comes by itself.',
    summary: '1...e5 gives a pawn for traps: take it, play Nf3, Bf4 and Bd2, and after ...Qxb2 play Nc3! (never Bc3??) to stay a pawn up with a big lead in development.',
  },
  {
    id: 'englund-trap',
    name: 'The Englund trap: 6.Bc3??',
    kind: 'trap',
    from: { line: 'englund', ply: 10 },
    moves: [
      {
        san: 'Bc3',
        why: 'It looks natural: the bishop attacks the queen and protects a1. But it walks into a pin.',
        mistake: true,
        marks: ['c3b2'],
      },
      {
        san: 'Bb4',
        why: 'The bishop pins your c3-bishop to your king. Now the c3-bishop can\'t move, and the queen still attacks a1 and c1.',
        ideas: ['pin'],
        marks: ['b4c3:red', 'b2a1:red', 'b2c1:red'],
      },
      {
        san: 'Qd2',
        why: 'The best defence: it breaks the pin from d2. But Black simply takes the bishop.',
        marks: ['d2c3'],
      },
      {
        san: 'Bxc3',
        why: 'Now 8.Qxc3?? runs into ...Qc1, checkmate, because your own queen and pieces take away every square from your king. And after 8.Nxc3, ...Qxa1+ wins the rook.',
        ideas: ['trades'],
        marks: ['b2c1:red', 'b2a1:red'],
      },
    ],
    plan: 'You are lost here: the lesson is to never play 6.Bc3. After 5...Qxb2 play 6.Nc3!, which clears b1 so your queen guards a1. In general, when the queen grabs b2, check every square she attacks (a1 and c1) before you chase her.',
    summary: 'After 1...e5 2.dxe5 Nc6 3.Nf3 Qe7 4.Bf4 Qb4+ 5.Bd2 Qxb2, the natural 6.Bc3?? loses to 6...Bb4!, with ...Qc1 mate if you take back with the queen.',
  },

  // ---------------------------------------------------------------- 1...e6
  {
    id: 'e6-first',
    name: '1...e6: a French-style move order',
    kind: 'branch',
    from: { line: 'main', ply: 1 },
    moves: [
      {
        san: 'e6',
        why: 'A flexible move: Black opens the f8-bishop and waits to see your setup before choosing a defence.',
        marks: ['f8b4:red'],
      },
      {
        san: 'c4',
        why: 'Your normal Queen\'s Gambit move: space on the queenside and control of d5. If Black now plays 2...d5, then 3.Nc3 and you are back in the main line.',
        ideas: ['space'],
        marks: ['c4d5'],
        whyNot: [
          {
            san: 'e4',
            alsoGood: true,
            text: 'Also good: after 2...d5 you are in a French Defence, a whole different opening. Stay with c4 and keep to the positions you know.',
          },
        ],
        deeper:
          'Black has three main ideas here. 2...d5 3.Nc3 is the Queen\'s Gambit Declined, your main line. 2...f5 is a Dutch Defence: play g3, Bg2, Nf3 and Nc3 as in the Dutch line. 2...Bb4+ is the trick this line shows: an early check to swap off a bishop.',
      },
      {
        san: 'Bb4+',
        why: 'The "Bishop\'s check": Black develops with check and plans to trade this bishop for one of your pieces.',
        marks: ['b4e1:red'],
      },
      {
        san: 'Bd2',
        why: 'Blocks the check with a piece you were going to develop anyway. If Black trades bishops, you take back with the queen and stay well developed.',
        ideas: ['development'],
        marks: ['d2b4'],
        whyNot: [
          {
            san: 'Nc3',
            alsoGood: true,
            text: 'Also good, and it becomes a Nimzo-Indian after ...Nf6. But Black can take on c3 and double your pawns; Bd2 keeps things simple.',
          },
        ],
      },
      {
        san: 'Bxd2+',
        why: 'Black swaps the bishops. Black\'s light-squared bishop is still shut in, but Black is happy to get rid of a piece.',
        ideas: ['trades'],
      },
      {
        san: 'Qxd2',
        why: 'Take back with the queen: it develops, and the b1-knight can still go to c3, its best square.',
        ideas: ['development'],
        marks: ['b1c3'],
        whyNot: [
          {
            san: 'Nxd2',
            alsoGood: true,
            text: 'Also playable, but on d2 the knight doesn\'t press on d5 and e4 the way it does from c3.',
          },
        ],
      },
      {
        san: 'Nf6',
        why: 'Black develops and watches e4.',
        ideas: ['development'],
        marks: ['f6e4:red'],
      },
      {
        san: 'Nc3',
        why: 'The knight comes to its best square: it controls d5 and e4 and supports a later e4 push.',
        ideas: ['development', 'center'],
        marks: ['c3d5', 'c3e4'],
      },
      {
        san: 'd5',
        why: 'Black takes a stake in the centre, as in the Queen\'s Gambit Declined.',
        ideas: ['center'],
        marks: ['d5c4:red'],
      },
      {
        san: 'e3',
        why: 'Supports d4 and opens the f1-bishop. Your pawns on d4 and e3 are the same as in the main line.',
        ideas: ['development'],
        marks: ['f1d3', 'e3d4'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'Nf3',
        why: 'The last minor piece comes out, and you are ready to castle.',
        ideas: ['development', 'castle'],
        marks: ['f3e5'],
      },
    ],
    plan: 'This is a Queen\'s Gambit Declined without the dark-squared bishops. Play Bd3 and O-O, and think about cxd5: after ...exd5 you have your Carlsbad structure and the minority attack (Rb1, b4, b5), with your queen already on d2. Black\'s problem is still the c8-bishop shut in behind e6.',
    summary: '1...e6 2.c4: after 2...d5 3.Nc3 you are in the main line; after 2...Bb4+ 3.Bd2 trade bishops, then Nc3, e3, Nf3 and a QGD-type game.',
  },

  // ---------------------------------------------------------------- 1...d6 and 1...g6
  {
    id: 'd6-first',
    name: '1...d6: take the big centre',
    kind: 'branch',
    from: { line: 'main', ply: 1 },
    moves: [
      {
        san: 'd6',
        why: 'A modest move: Black lets you have the centre and plans ...Nf6, ...g6, ...Bg7 and ...O-O, the Pirc setup.',
        marks: ['d6e5:red'],
      },
      {
        san: 'e4',
        why: 'Black doesn\'t stop it, so take the whole centre: pawns on d4 and e4 side by side.',
        ideas: ['center'],
        marks: ['d4e5', 'd4c5', 'e4d5', 'e4f5'],
        whyNot: [
          {
            san: 'c4',
            alsoGood: true,
            text: 'Also good, and it keeps the game in Queen\'s Gambit territory: after ...Nf6 and ...g6 you face a King\'s Indian. Taking the centre with e4 is simpler.',
          },
        ],
        deeper:
          'After 2.e4 you are in a Pirc Defence, the same opening you met in the Italian course (line "1...d6 Pirc Defence"). The plans are exactly the same: Nc3, Nf3, Be2, O-O, then Be3 and Qd2, and answer ...e5 with d5.',
      },
      {
        san: 'Nf6',
        why: 'Black attacks e4 at once.',
        ideas: ['development'],
        marks: ['f6e4:red'],
      },
      {
        san: 'Nc3',
        why: 'Defends e4 by developing a piece.',
        ideas: ['development'],
        marks: ['c3e4'],
      },
      {
        san: 'g6',
        why: 'Prepares ...Bg7, aiming the bishop at your centre from a safe distance.',
        ideas: ['fianchetto'],
        marks: ['g7d4:red'],
      },
      {
        san: 'Nf3',
        why: 'The calm Classical setup: develop, castle soon, keep the centre solid.',
        ideas: ['development'],
        marks: ['f3d4', 'f3e5'],
      },
      {
        san: 'Bg7',
        why: 'The fianchetto bishop on the long diagonal presses on d4.',
        ideas: ['fianchetto'],
        marks: ['g7d4:red'],
      },
      {
        san: 'Be2',
        why: 'A safe square for the bishop, out of reach of ...d5 or ...Nxe4 tricks, and you can castle next move.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'Black castles behind the bishop.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'King to safety. Your development is almost done and your centre is intact.',
        ideas: ['castle'],
      },
    ],
    plan: 'Exactly as in the Italian course\'s Pirc line: Be3 and Qd2 (or h3 against ...Bg4), connect the rooks, and meet Black\'s ...e5 with d5 to gain space and shut in the g7-bishop. Then play on the queenside with a4 and later b4–b5. You have more space, so avoid pointless trades.',
    summary: '1...d6 lets you build the ideal centre with 2.e4: Nc3, Nf3, Be2 and O-O, exactly as against the Pirc.',
  },
  {
    id: 'g6-first',
    name: '1...g6 Modern Defence',
    kind: 'branch',
    from: { line: 'main', ply: 1 },
    moves: [
      {
        san: 'g6',
        why: 'The Modern Defence: Black fianchettoes first and leaves the centre to you, planning to attack it later.',
        ideas: ['fianchetto'],
        marks: ['g7d4:red'],
      },
      {
        san: 'e4',
        why: 'Take the centre while Black lets you: d4 and e4 side by side.',
        ideas: ['center'],
        marks: ['d4e5', 'e4d5'],
        whyNot: [
          {
            san: 'c4',
            alsoGood: true,
            text: 'Also good: it heads for a King\'s Indian. e4 builds the centre more directly.',
          },
        ],
      },
      {
        san: 'Bg7',
        why: 'The bishop takes the long diagonal and eyes d4.',
        ideas: ['fianchetto'],
        marks: ['g7d4:red'],
      },
      {
        san: 'Nc3',
        why: 'Develops, defends e4 and controls d5.',
        ideas: ['development'],
        marks: ['c3e4', 'c3d5'],
      },
      {
        san: 'd6',
        why: 'Black supports a later ...e5 or ...c5 and opens the c8-bishop.',
        marks: ['d6e5:red'],
      },
      {
        san: 'Nf3',
        why: 'Develops and guards d4 and e5. After ...Nf6 this is the Pirc you already know.',
        ideas: ['development'],
        marks: ['f3d4', 'f3e5'],
      },
      {
        san: 'Nf6',
        why: 'Black develops and attacks e4: now it is a Pirc Defence.',
        ideas: ['development'],
        marks: ['f6e4:red'],
      },
      {
        san: 'Be2',
        why: 'Calm and safe: the bishop leaves the way clear to castle.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'King to safety, and the same position as in the 1...d6 line.',
        ideas: ['castle'],
      },
    ],
    plan: 'The same plans as against the Pirc (see the Italian course): Be3, Qd2, h3 if Black wants ...Bg4, and answer ...e5 with d5. Your space advantage is your trump: keep your pawns on d4 and e4 and make Black find room.',
    summary: '1...g6 is answered like 1...d6: 2.e4, Nc3, Nf3, Be2 and O-O, the classical Pirc setup.',
  },

  // ---------------------------------------------------------------- 1...b6
  {
    id: 'b6-first',
    name: '1...b6 Owen\'s Defence',
    kind: 'branch',
    from: { line: 'main', ply: 1 },
    moves: [
      {
        san: 'b6',
        why: 'Black prepares ...Bb7, a fianchetto on the queenside aimed at e4. It leaves the centre to you.',
        ideas: ['fianchetto'],
        marks: ['b7e4:red'],
      },
      {
        san: 'e4',
        why: 'Take the centre at once. The bishop on b7 will hit e4, so be ready to defend it.',
        ideas: ['center'],
        marks: ['d4e5', 'e4d5'],
      },
      {
        san: 'Bb7',
        why: 'The bishop attacks your e4 pawn from afar.',
        ideas: ['fianchetto'],
        marks: ['b7e4:red'],
      },
      {
        san: 'Bd3',
        why: 'Develops and defends e4 with a piece. The bishop also points at Black\'s kingside, at h7.',
        ideas: ['development'],
        marks: ['d3e4', 'd3h7'],
        whyNot: [
          {
            san: 'Nc3',
            alsoGood: true,
            text: 'Also good: it defends e4 too. But after ...Bb4 Black can pin the knight and press on e4 again.',
          },
        ],
      },
      {
        san: 'e6',
        why: 'Opens the f8-bishop and prepares ...c5 or ...Nf6.',
        marks: ['f8b4:red'],
        deeper:
          'One natural-looking move here is a known trap for Black: 3...f5?! also attacks e4, but after 4.exf5! Bxg2 5.Qh5+ g6 6.fxg6 Black\'s king is wide open and the engine gives you a winning attack (about +3), even though Black\'s bishop can take your rook on h1. Pawn moves next to the king are dangerous when your queen and bishop already aim there.',
      },
      {
        san: 'Nf3',
        why: 'Develops and prepares to castle. The knight also guards d4 and e5.',
        ideas: ['development'],
        marks: ['f3d4', 'f3e5'],
      },
      {
        san: 'c5',
        why: 'Black attacks your d4 pawn, as in a Sicilian or French.',
        ideas: ['counter-center'],
        marks: ['c5d4:red'],
      },
      {
        san: 'c3',
        why: 'Supports d4 with a pawn. If Black takes on d4, you take back with the c-pawn and keep two pawns in the centre.',
        ideas: ['center'],
        marks: ['c3d4'],
      },
      {
        san: 'Nf6',
        why: 'Black develops and attacks e4 a second time.',
        ideas: ['development'],
        marks: ['f6e4:red'],
      },
      {
        san: 'Qe2',
        why: 'Defends e4 again. Your queen supports the push e5, which would kick the f6-knight away.',
        marks: ['e2e4', 'e4e5'],
      },
    ],
    plan: 'Castle, then bring the b1-knight to d2 so e4 stays solid. When the time is right push e5 to kick the f6-knight and gain space on the kingside, where your d3-bishop already points at h7. Black\'s b7-bishop is strong only while e4 can be attacked, so keep it well defended.',
    summary: '1...b6 gives you the centre: 2.e4, defend e4 with Bd3, then Nf3, c3 and Qe2, and later push e5.',
  },

  // ---------------------------------------------------------------- 1...c5
  {
    id: 'c5-first',
    name: '1...c5: push past with 2.d5',
    kind: 'branch',
    from: { line: 'main', ply: 1 },
    moves: [
      {
        san: 'c5',
        why: 'Black attacks d4 straight away with a side pawn, as in a Sicilian.',
        ideas: ['counter-center'],
        marks: ['c5d4:red'],
      },
      {
        san: 'd5',
        why: 'Don\'t take and don\'t defend: push past. The pawn on d5 gains space and cuts Black\'s position in two.',
        ideas: ['space'],
        marks: ['d5c6', 'd5e6'],
        whyNot: [
          {
            san: 'dxc5',
            alsoGood: true,
            text: 'Playable: it wins a pawn for a moment, but after ...e6 Black takes it back with the bishop and develops with tempo. Gaining space with d5 gives you more to play for.',
          },
        ],
        deeper:
          'This is the Old Benoni (the name comes from a Hebrew word meaning "son of sorrow"). The pawn on d5 is the key: as long as it stands, Black\'s pieces have fewer good squares. If Black replies 2...e5, the centre closes: play 3.e4 d6 4.Nc3, then Nf3, Be2 and O-O, the same plan as here.',
      },
      {
        san: 'Nf6',
        why: 'Black develops and attacks your d5 pawn.',
        ideas: ['development'],
        marks: ['f6d5:red'],
      },
      {
        san: 'Nc3',
        why: 'Defends d5 and prepares e4, so you get a big centre with pawns on d5 and e4.',
        ideas: ['development'],
        marks: ['c3d5', 'e2e4'],
        whyNot: [
          {
            san: 'c4',
            alsoGood: true,
            text: 'Also good: the Modern Benoni or the Benko Gambit after ...b5. Those are sharp openings with lots of theory, so Nc3 and e4 is simpler.',
          },
        ],
      },
      {
        san: 'd6',
        why: 'Black opens the c8-bishop and keeps the e5 square under control.',
        marks: ['c8g4:red'],
      },
      {
        san: 'e4',
        why: 'Build the big centre: pawns on d5 and e4, supported by the c3-knight.',
        ideas: ['center', 'space'],
        marks: ['e4e5', 'd5', 'e4'],
      },
      {
        san: 'g6',
        why: 'Black prepares ...Bg7, aiming the bishop along the long diagonal.',
        ideas: ['fianchetto'],
        marks: ['g7c3:red'],
      },
      {
        san: 'Nf3',
        why: 'Develops and gets ready to castle.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Bg7',
        why: 'The bishop takes the long diagonal.',
        ideas: ['fianchetto'],
      },
      {
        san: 'Be2',
        why: 'A calm, safe square for the bishop, so you can castle next move.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'King to safety. You have more space in the centre and on the kingside.',
        ideas: ['castle'],
      },
    ],
    plan: 'Keep the d5 pawn strong and use your space. Black wants ...e6 or ...b5 to break up your centre: play a4 to stop ...b5, and keep enough pieces on d5 (the c3-knight, a rook on d1) that ...e6 doesn\'t win it. Your own break is e5, prepared with Re1, h3 and Bf4. Black\'s pieces are cramped, so avoid trades that give them room.',
    summary: '1...c5 2.d5: gain space, then Nc3, e4, Nf3, Be2 and O-O with a big centre.',
  },

  {
    id: 'englund-greedy',
    name: 'Englund: 6...Qxa1? the greedy queen',
    kind: 'trap',
    from: { line: 'englund', ply: 11 },
    moves: [
      {
        san: 'Qxa1',
        why: 'Black grabs the rook. It looks like a big win, but after 6.Nc3 the rook is protected by your queen.',
        mistake: true,
        marks: ['d1a1'],
      },
      {
        san: 'Qxa1',
        why: 'You give a rook and get a queen: a huge material gain. Black has a rook and a pawn for the queen, and is far behind in development.',
        marks: ['a1h8'],
      },
      {
        san: 'b6',
        why: 'Black wants ...Bb7 to bring another piece into play.',
        marks: ['c8b7:red'],
      },
      {
        san: 'Nd5',
        why: 'The knight jumps forward with a threat: Nxc7+, forking the king and the a8-rook.',
        marks: ['d5c7', 'c7a8'],
      },
      {
        san: 'Bb7',
        why: 'Black develops and attacks your knight, but doesn\'t defend c7.',
        marks: ['b7d5:red'],
      },
      {
        san: 'Nxc7+',
        why: 'Take the pawn with check: the king must move and gives up castling.',
        marks: ['c7e8', 'c7a8'],
      },
      {
        san: 'Kd8',
        why: 'The only move. The king stays stuck in the centre and also guards c7.',
      },
      {
        san: 'Nd5',
        why: 'The knight returns to the centre, safe from the king. Now you are a queen for a rook up and Black\'s king can\'t castle.',
        marks: ['d5'],
      },
    ],
    plan: 'You are winning easily. Finish your development (e4, Bc4 or Bd3, O-O), keep your queen safe, and trade pieces: with a queen against a rook, every trade brings you closer to a simple win.',
    summary: 'After 6.Nc3 the a1-rook is guarded by your queen: 6...Qxa1? 7.Qxa1 wins the queen for a rook.',
  },

  // ---------------------------------------------------------------- 1...Nc6
  {
    id: 'nc6-first',
    name: '1...Nc6: chase the knight with pawns',
    kind: 'branch',
    from: { line: 'main', ply: 1 },
    moves: [
      {
        san: 'Nc6',
        why: 'Black develops and attacks d4, but the knight blocks the c-pawn, so Black can\'t easily strike with ...c5.',
        ideas: ['development'],
        marks: ['c6d4:red'],
      },
      {
        san: 'd5',
        why: 'Push with tempo: the knight is attacked and must move again. Your pawn on d5 also gains space.',
        ideas: ['tempo', 'space'],
        marks: ['d5c6'],
        whyNot: [
          {
            san: 'c4',
            alsoGood: true,
            text: 'Also good, and closer to the Queen\'s Gambit: after ...e5 or ...d5 you get positions with lots of theory. Pushing d5 is the most direct.',
          },
        ],
      },
      {
        san: 'Ne5',
        why: 'The knight finds a central square.',
        marks: ['e5'],
      },
      {
        san: 'e4',
        why: 'Builds the centre with pawns on d5 and e4. The knight on e5 will soon be chased again.',
        ideas: ['center'],
        marks: ['f2f4'],
      },
      {
        san: 'e6',
        why: 'Black hits your d5 pawn, the point of your space advantage.',
        ideas: ['counter-center'],
        marks: ['e6d5:red'],
      },
      {
        san: 'f4',
        why: 'Kick the knight again. Each pawn move gains space with tempo while Black\'s knight keeps moving.',
        ideas: ['tempo'],
        marks: ['f4e5'],
        whyNot: [
          {
            san: 'Nc3',
            alsoGood: true,
            text: 'Also good: develop first and play f4 later. Both are fine.',
          },
        ],
      },
      {
        san: 'Ng6',
        why: 'The knight retreats to g6, where it presses on your f4 pawn.',
        marks: ['g6f4:red'],
      },
      {
        san: 'Nc3',
        why: 'Develops and defends d5 and e4.',
        ideas: ['development'],
        marks: ['c3d5', 'c3e4'],
      },
      {
        san: 'exd5',
        why: 'Black opens the e-file and removes your d5 pawn.',
        marks: ['e6d5'],
      },
      {
        san: 'Qxd5',
        why: 'Recapture with the queen and keep your e4 pawn in the centre. The queen is safe on d5 for now and aims at f7 and b7.',
        marks: ['d5f7', 'd5b7'],
        whyNot: [
          {
            san: 'exd5',
            text: 'It opens the e-file while your king is still in the centre, and your proud e4 pawn disappears. The engine prefers Qxd5 by a lot.',
          },
        ],
      },
      {
        san: 'c6',
        why: 'Black kicks the queen and takes the d5 square away from your pieces.',
        ideas: ['tempo'],
        marks: ['c6d5:red'],
      },
      {
        san: 'Qd3',
        why: 'The queen retreats to a safe square, where she still supports e4 and watches d6.',
        marks: ['d3d6', 'd3e4'],
      },
    ],
    plan: 'You have more central pawns (e4 and f4 against Black\'s c6 and d7) and more space. Develop with Nf3 and Bd2 or Be3, and castle on whichever side is safest (often queenside, with Qg3 and f5 to kick the g6-knight). The push f5 is your main idea: it gains even more space and pushes Black\'s knight back.',
    summary: '1...Nc6 2.d5 kicks the knight, then e4 and f4 chase it again: you gain space with every move.',
  },
];
