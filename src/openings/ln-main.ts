// The London System: 1...d5 lines (the main line and Black's choices after 1.d4 d5 2.Bf4).
// See london.ts and types.ts for the format. "You" are White. Every line is checked with Stockfish.
import type { Line } from './types.ts';

export const mainLines: Line[] = [
  // ---------------------------------------------------------------- main line
  {
    id: 'main',
    name: 'Main line: 1.d4 d5 2.Bf4 Nf6 3.e3 e6 4.Nf3 c5 5.c3, the London pyramid',
    kind: 'main',
    summary:
      'Black plays the most natural setup (...Nf6, ...e6, ...c5, ...Nc6, ...Bd6): you build the d4–e3–c3 pyramid, keep your bishop with Bg3, castle, and prepare the e3–e4 break.',
    plan:
      'The pawn structure tells the plan. Your d4–e3–c3 pyramid is solid, and Black\'s pawns on d5 and e6 block Black\'s own c8-bishop. You want more room: the e3–e4 break opens the centre while your pieces are ready (Qe2, Nbd2, Bd3 all support e4, and a rook comes to d1 or e1). If Black takes on e4, your pieces come forward and the d3-bishop looks at h7. Another plan is Ne5, supported by Nd2-f3 or f2–f4, but count first: e5 must be defended as often as it is attacked (see "8...Qc7 9.Ne5? Counting the e5-square wrong"). If Black ever plays ...Bxg3, take back hxg3: you get a half-open h-file and a solid pawn on g3. Black\'s plans: ...c4 to gain space on the queenside and push your bishop back from d3, or ...e5 when it is well prepared.',
    moves: [
      {
        san: 'd4',
        why: 'You take the centre with the d-pawn. It is protected by your queen, so Black can\'t easily attack it.',
        ideas: ['center'],
        marks: ['d4e5', 'd4c5'],
      },
      {
        san: 'd5',
        why: 'The most common answer: Black puts a pawn in the centre too and stops your e4.',
        marks: ['d5e4:red'],
      },
      {
        san: 'Bf4',
        why: 'The London System: your dark-squared bishop comes out first, BEFORE you play e3. Once e3 is played, the bishop is outside the pawn chain and not shut in.',
        ideas: ['development', 'bad-bishop'],
        marks: ['c1f4', 'f4c7', 'f4e5'],
        whyNot: [
          {
            san: 'c4',
            alsoGood: true,
            text: 'Your Queen\'s Gambit, a little stronger by the engine. The London is chosen here because it is the same setup against almost everything, so you can play it quickly and safely.',
          },
        ],
        deeper:
          'Compare it with your Queen\'s Gambit: there, the c1-bishop often stays at home behind e3, or goes to g5. In the London it goes to f4 at once, and the pawns follow behind it: e3, c3, then the pieces Nf3, Bd3, Nbd2 and castling. You know this idea from Black\'s side: in your Slav and Caro-Kann you bring the c8-bishop out to f5 before ...e6, for exactly the same reason.',
      },
      {
        san: 'Nf6',
        why: 'Black develops the knight to its best square. It guards d5 and the e4-square.',
        ideas: ['development'],
        marks: ['f6e4:red', 'f6d5'],
      },
      {
        san: 'e3',
        why: 'The second stone of the pyramid: e3 supports d4 and opens the way for your f1-bishop.',
        ideas: ['pawn-chain'],
        marks: ['e3d4', 'f1d3'],
        whyNot: [
          {
            san: 'Nf3',
            alsoGood: true,
            text: 'Just as good. The order of e3, Nf3, c3 and Bd3 hardly matters; just get the bishop to f4 before e3.',
          },
        ],
      },
      {
        san: 'e6',
        why: 'Black opens the f8-bishop. The price: the c8-bishop is now shut in behind the e6-pawn, a "bad bishop".',
        ideas: ['bad-bishop'],
        marks: ['f8d6', 'c8e6:red'],
      },
      {
        san: 'Nf3',
        why: 'Develop the king\'s knight: it guards d4 and the e5-square, and prepares castling.',
        ideas: ['development'],
        marks: ['f3d4', 'f3e5'],
      },
      {
        san: 'c5',
        why: 'Black attacks your d4-pawn with a side pawn, the main way to fight the London.',
        ideas: ['counter-center'],
        marks: ['c5d4:red'],
      },
      {
        san: 'c3',
        why: 'The third stone of the pyramid: c3 supports d4. If Black takes ...cxd4, you take back exd4 or cxd4 and keep a pawn on d4.',
        ideas: ['pawn-chain'],
        marks: ['c3d4', 'e3d4'],
        whyNot: [
          {
            san: 'Be2',
            alsoGood: true,
            text: 'The engine\'s slight favourite, also fine. c3 is the classic London move: it makes your centre rock-solid. But remember what it costs: with c3 played and the bishop on f4, nothing guards b2 except your queen.',
          },
        ],
      },
      {
        san: 'Nc6',
        why: 'Black brings a second attacker to d4: the knight and the c5-pawn. You have two defenders, the c3- and e3-pawns.',
        ideas: ['development'],
        marks: ['c6d4:red', 'c5d4:red'],
      },
      {
        san: 'Nbd2',
        why: 'The knight goes to d2, not c3, where it would block your c-pawn. From d2 it supports the e3–e4 break and can go to b3 or f3 later.',
        ideas: ['development', 'pawn-break'],
        marks: ['d2e4', 'd2b3'],
        deeper:
          'Black\'s most annoying idea here is 6...Nh5, chasing your bishop: see "6...Nh5: chasing the London bishop". The other one is ...Qb6, hitting b2: the answer is almost always Qb3 (see "2...c5 3.e3 Nc6 4.c3 Qb6 5.Qb3: the b2-pawn").',
      },
      {
        san: 'Bd6',
        why: 'Black offers to trade the dark-squared bishops: Black\'s d6-bishop meets yours. Without your f4-bishop, Black could later play ...e5 more easily.',
        marks: ['d6f4:red'],
      },
      {
        san: 'Bg3',
        why: 'Step back and keep the bishop: on g3 it still watches the diagonal to d6 and the e5-square. If Black takes on g3, you take back with the h-pawn and get the half-open h-file.',
        ideas: ['half-open-file'],
        marks: ['f4g3', 'g3e5', 'h2g3'],
        whyNot: [
          {
            san: 'Bxd6',
            alsoGood: true,
            text: 'Also fine: after ...Qxd6 the position is level. But it gives Black what Black wanted (the London bishop is gone, and ...e5 gets easier). Bg3 keeps your best piece.',
          },
        ],
        deeper:
          'Why is hxg3 not bad for you? Your pawns on f2 and g3 stay solid, and the rook on h1 suddenly looks along the half-open h-file at h7. Many London games are decided by that rook together with the d3-bishop and the queen: see "2...e6 3.e3 Bd6 4.Bg3 Bxg3 5.hxg3: the open h-file".',
      },
      {
        san: 'O-O',
        why: 'Black castles. The h7-pawn is now the target your pieces aim at.',
        ideas: ['castle'],
        marks: ['h7:red'],
      },
      {
        san: 'Bd3',
        why: 'The bishop goes to its best square: it aims at h7, next to Black\'s king, and it supports the e4 break.',
        ideas: ['development'],
        marks: ['d3h7', 'd3e4'],
        deeper:
          'Three natural Black moves here go wrong: 8...e5? loses a piece (see "8...e5? The pawn fork on e5"), 8...Nh5 tempts you into a Greek gift that doesn\'t work (see "8...Nh5 9.Bxh7+? The Greek gift that fails"), and 8...Qc7 tempts you into a bad Ne5 (see "8...Qc7 9.Ne5? Counting the e5-square wrong").',
      },
      {
        san: 'b6',
        why: 'Black prepares ...Bb7, so that the bad c8-bishop finds a diagonal outside the pawn chain.',
        ideas: ['bad-bishop', 'development'],
        marks: ['c8b7'],
      },
      {
        san: 'Qe2',
        why: 'The queen steps out of the way and supports e4. It also clears d1, so a rook can come to the d-file.',
        ideas: ['pawn-break'],
        marks: ['e2e4', 'e3e4'],
        whyNot: [
          {
            san: 'Ne5',
            alsoGood: true,
            text: 'Also good: the knight jumps to its outpost, and Qf3 can follow. The quieter Qe2 is the engine\'s first choice, and it keeps the e4 plan ready.',
          },
        ],
      },
      {
        san: 'Bb7',
        why: 'The bishop finds its diagonal. It looks along the long diagonal toward e4 and your kingside.',
        ideas: ['development'],
        marks: ['b7e4:red'],
      },
      {
        san: 'O-O',
        why: 'Castle before you open the centre. Your king is safe behind f2, g2 and h2, and the rook is coming to the centre.',
        ideas: ['castle'],
      },
      {
        san: 'Qc7',
        why: 'Black connects the rooks and puts a second piece on the e5-square (with the c6-knight and the d6-bishop). It also eyes your bishop on g3 through d6.',
        marks: ['c7e5:red', 'c6e5:red', 'd6e5:red'],
      },
      {
        san: 'e4',
        why: 'The e3–e4 break: the pawn is supported by the knight, the bishop and the queen. It opens the centre while your pieces are ready and Black\'s c8-bishop has only just come out.',
        ideas: ['pawn-break', 'center'],
        marks: ['e3e4', 'd2e4', 'd3e4', 'e2e4'],
        whyNot: [
          {
            san: 'Ne5',
            text: 'The natural London jump, but here it loses a pawn: e5 is attacked three times (knight, bishop, queen) and defended only twice. 11...Nxe5 12.dxe5 Bxe5 and the pawn is gone. Count before you jump.',
          },
        ],
        deeper:
          'If Black takes on e4, you take back with the knight and the position opens: your d3-bishop sees h7 again, and the rook comes to d1 or e1. Black\'s best is usually ...Bxg3 first; then hxg3, and you have the h-file as well. The engine gives a small edge to White (about +0.3), which is what you want from the London: a healthy, active position, not a forced win.',
      },
    ],
  },

  // ---------------------------------------------------------------- 8th-move tries in the main line
  {
    id: 'd5-e5',
    name: '8...e5? The pawn fork on e5',
    kind: 'trap',
    from: { line: 'main', ply: 15 },
    summary:
      'Black pushes ...e5 too early: dxe5 forks the d6-bishop and the f6-knight, and after the trades on e5 you are a piece up.',
    plan: 'You are a piece up. Trade pieces, keep your king safe and avoid giving Black counterplay: the extra piece wins the endgame by itself.',
    moves: [
      {
        san: 'e5',
        why: 'Black wants to free the position with the central break. But it is not prepared: the pawn on e5 can be taken, and your pawn will then hit two pieces.',
        mistake: true,
        marks: ['e6e5', 'd4e5:red'],
      },
      {
        san: 'dxe5',
        why: 'Take it! Your pawn on e5 now attacks the d6-bishop and the f6-knight at the same time: a pawn fork.',
        ideas: ['tempo'],
        marks: ['e5d6', 'e5f6'],
      },
      {
        san: 'Nxe5',
        why: 'Black takes back with the knight, hoping the pins and trades on e5 will save everything.',
        marks: ['c6e5'],
      },
      {
        san: 'Nxe5',
        why: 'Take the knight. Now the e5-square is attacked by your g3-bishop too.',
        marks: ['f3e5', 'g3e5'],
        whyNot: [
          {
            san: 'Bxe5',
            alsoGood: true,
            text: 'Also wins a piece: the order of the captures doesn\'t matter much here.',
          },
        ],
      },
      {
        san: 'Bxe5',
        why: 'Black takes back with the bishop.',
        marks: ['d6e5'],
      },
      {
        san: 'Bxe5',
        why: 'And your London bishop takes last. Black has nothing left to take back with: you are a whole piece up.',
        ideas: ['tempo'],
        marks: ['g3e5'],
      },
    ],
  },
  {
    id: 'd5-qc7-ne5',
    name: '8...Qc7 9.Ne5? Counting the e5-square wrong',
    kind: 'trap',
    from: { line: 'main', ply: 15 },
    summary:
      'The famous London jump Ne5 played without counting: Black has three pieces on e5 and you have two, so Black wins a pawn.',
    plan: 'You are a pawn down. Castle, develop and look for play against Black\'s king; but the lesson is the counting. Before Ne5, add up attackers and defenders of e5: knight c6, bishop d6 and queen c7 attack; your d4-pawn and g3-bishop defend. Three against two: don\'t go. Play 9.dxc5 instead (the engine\'s choice), or keep building with Qe2 and e4 as in the main line.',
    moves: [
      {
        san: 'Qc7',
        why: 'Black puts a third piece on the e5-square: queen, bishop and knight all look at it now.',
        marks: ['c7e5:red', 'd6e5:red', 'c6e5:red'],
      },
      {
        san: 'Ne5',
        why: 'The natural London jump, but a mistake here: e5 is attacked three times and defended only twice.',
        mistake: true,
        marks: ['f3e5', 'c7e5:red', 'd6e5:red', 'c6e5:red'],
      },
      {
        san: 'Nxe5',
        why: 'Black takes the knight.',
        marks: ['c6e5'],
      },
      {
        san: 'dxe5',
        why: 'You take back with the pawn. Now the e5-pawn is attacked by the bishop and the queen and only your g3-bishop defends it.',
        marks: ['d6e5:red', 'c7e5:red'],
      },
      {
        san: 'Bxe5',
        why: 'Black takes the pawn.',
        marks: ['d6e5'],
      },
      {
        san: 'Bxe5',
        why: 'You trade the bishops, the best you have.',
        marks: ['g3e5'],
      },
      {
        san: 'Qxe5',
        why: 'Black takes back with the queen and is a clean pawn up, with an active queen in the centre.',
        marks: ['e5'],
      },
    ],
  },
  {
    id: 'd5-bxh7',
    name: '8...Nh5 9.Bxh7+? The Greek gift that fails',
    kind: 'trap',
    from: { line: 'main', ply: 15 },
    summary:
      'Black chases your bishop with ...Nh5 and you sacrifice on h7 by reflex: without the f6-knight, Black\'s queen guards g5, so the attack is gone and you are a piece down.',
    plan: 'You have given a bishop for a pawn and have no attack. The right reply to 8...Nh5 is 9.Bh4: the bishop steps away, Black trades ...Be7 Bxe7 Qxe7 and the game is level. The Greek gift (Bxh7+, Ng5+ and Qh5) works only when Ng5+ can\'t be answered by ...Qxg5 and your queen can reach h5 or h7: compare "6...O-O? 7.Bxh7+ The Greek gift that works".',
    moves: [
      {
        san: 'Nh5',
        why: 'Black attacks your g3-bishop with the knight, hoping to take it and win the bishop pair.',
        marks: ['h5g3:red'],
      },
      {
        san: 'Bxh7+',
        why: 'The famous Greek gift sacrifice, played by reflex. Here it doesn\'t work: the knight on f6 has moved away, so Black\'s queen now sees g5 along the d8–g5 diagonal.',
        mistake: true,
        marks: ['d3h7', 'd8g5:red'],
      },
      {
        san: 'Kxh7',
        why: 'Black takes the bishop. The point you missed: 10.Ng5+ is met by 10...Qxg5, and your knight is gone too.',
        marks: ['d8g5:red'],
      },
      {
        san: 'Bxd6',
        why: 'The best you have: at least take the d6-bishop so your g3-bishop isn\'t lost to the h5-knight as well.',
        marks: ['g3d6'],
      },
      {
        san: 'Qxd6',
        why: 'Black takes back. Black has an extra piece for a pawn, and the king on h7 is perfectly safe.',
      },
    ],
  },

  // ---------------------------------------------------------------- 6...Nh5
  {
    id: 'd5-nh5',
    name: '6...Nh5: chasing the London bishop',
    kind: 'branch',
    from: { line: 'main', ply: 11 },
    often: 'sometimes',
    summary:
      'Black chases your bishop with ...Nh5 before ...Bd6: you answer Bg5 with tempo on the queen and keep the bishop alive on h4.',
    plan: 'Black has weakened the kingside with ...f6 and ...g6 to keep your bishop busy, and the knight on h5 is far from the centre. Develop (Be2 or Bd3, castle), keep the bishop on the h4–d8 diagonal or let it go to g3, and play for the centre: dxc5 and e4, or Ne5 when it is safe. If Black ever plays ...Nxg3, take back hxg3 and use the h-file.',
    moves: [
      {
        san: 'Nh5',
        why: 'Black attacks the f4-bishop at once, before ...Bd6. Black wants the bishop pair (two bishops against bishop and knight).',
        marks: ['h5f4:red'],
      },
      {
        san: 'Bg5',
        why: 'Move the bishop with tempo: on g5 it attacks Black\'s queen, because the f6-knight has left the d8–h4 diagonal.',
        ideas: ['tempo'],
        marks: ['g5d8'],
        whyNot: [
          {
            san: 'Bg3',
            alsoGood: true,
            text: 'Also fine: after ...Nxg3 hxg3 you get the half-open h-file and a solid pawn structure. Bg5 is a little more active.',
          },
          {
            san: 'Be5',
            alsoGood: true,
            text: 'Also playable, but after ...f6 it has to move again.',
          },
        ],
      },
      {
        san: 'f6',
        why: 'Black blocks the attack on the queen with a pawn, which also hits your bishop.',
        marks: ['f6g5:red'],
      },
      {
        san: 'Bh4',
        why: 'The bishop steps back but stays on the h4–d8 diagonal: it still presses on f6 and e7, and Black\'s kingside pawns are loosened.',
        marks: ['g5h4'],
      },
      {
        san: 'g6',
        why: 'Black covers the knight on h5 and gets ready for ...Ng7 or ...Bh6. Black\'s kingside pawns are now loose: f6, g6 and the e6-pawn have left holes.',
        marks: ['e6:red', 'g6'],
        deeper:
          'The tempting 8...g5? to trap the bishop is a mistake: see "8...g5? 9.Nxg5! The h5-knight hangs".',
      },
      {
        san: 'Be2',
        why: 'Develop and get ready to castle. The bishop on e2 also looks at h5: if the g6-pawn ever moves, the knight hangs.',
        ideas: ['development', 'castle'],
        marks: ['e2h5'],
        whyNot: [
          {
            san: 'Bd3',
            alsoGood: true,
            text: 'Also good: the bishop is more active on d3, aiming at g6. Both are fine.',
          },
        ],
      },
    ],
  },
  {
    id: 'd5-nh5-g5',
    name: '8...g5? 9.Nxg5! The h5-knight hangs',
    kind: 'trap',
    from: { line: 'd5-nh5', ply: 15 },
    summary:
      'Black tries to trap your bishop with ...g5: Nxg5! wins a pawn, because ...fxg5 lets your queen take the h5-knight with check.',
    plan: 'You are a clean pawn up and Black\'s kingside is full of holes. Develop (Bd3 or Be2), castle and keep the pieces aimed at Black\'s king.',
    moves: [
      {
        san: 'g5',
        why: 'Black attacks your h4-bishop again, hoping to trap it. But the g-pawn has left h5 without a guard.',
        mistake: true,
        marks: ['g5h4:red', 'd1h5'],
      },
      {
        san: 'Nxg5',
        why: 'Take the pawn! If 9...fxg5, then Qxh5+ wins the knight back with check, and you also take on g5.',
        marks: ['f3g5', 'd1h5'],
      },
      {
        san: 'Ng7',
        why: 'Black brings the knight back to safety. You have won a pawn.',
        marks: ['h5g7'],
      },
      {
        san: 'Ngf3',
        why: 'The knight returns to its good square. Your extra pawn is safe and Black\'s king has no pawn shield.',
        ideas: ['development'],
        marks: ['g5f3'],
      },
    ],
  },

  // ---------------------------------------------------------------- 2...c5
  {
    id: 'd5-c5',
    name: '2...c5 3.e3 Nc6 4.c3 Qb6 5.Qb3: the b2-pawn',
    kind: 'branch',
    from: { line: 'main', ply: 3 },
    often: 'common',
    summary:
      'Black hits your centre with ...c5 and b2 with ...Qb6: you defend with Qb3, offering a queen trade, and develop with Nd2 so you can take back on b3 with a piece.',
    plan: 'This is the London\'s known weak spot: with your bishop on f4, b2 is guarded only by the queen. With Qb3 it is defended, and if Black trades queens on b3 you take back with the d2-knight, keeping your pawns healthy. If you want to trade yourself, Qxb6 axb6 gives Black doubled pawns but opens the a-file for Black\'s rook: decide case by case. Finish development (Be2, O-O, h3 to give the bishop an escape square on h2) and play in the centre: dxc5 and e4, or Ne5.',
    moves: [
      {
        san: 'c5',
        why: 'Black attacks your d4-pawn at once, before you have played c3. It also opens the d8–b6 diagonal for Black\'s queen.',
        ideas: ['counter-center'],
        marks: ['c5d4:red', 'd8b6:red'],
      },
      {
        san: 'e3',
        why: 'Support d4 with a pawn. Your f4-bishop is already out, so e3 shuts nothing in.',
        ideas: ['pawn-chain'],
        marks: ['e3d4'],
        deeper:
          'If Black now plays 3...Qb6?! at once, don\'t defend b2 with a dull move: 4.Nc3! sets a trap. See "3...Qb6?! 4.Nc3! Qxb2? 5.Nxd5".',
      },
      {
        san: 'Nc6',
        why: 'Black develops and adds an attacker on d4.',
        ideas: ['development'],
        marks: ['c6d4:red', 'c5d4:red'],
      },
      {
        san: 'c3',
        why: 'The pyramid: c3 supports d4 for good. Now ...cxd4 is met by exd4 or cxd4 and you keep a pawn in the centre.',
        ideas: ['pawn-chain'],
        marks: ['c3d4'],
        whyNot: [
          {
            san: 'Nf3',
            alsoGood: true,
            text: 'The engine\'s slight favourite. The plans are the same; c3 makes the centre as solid as possible.',
          },
        ],
      },
      {
        san: 'Qb6',
        why: 'The critical move against the London: the queen attacks b2. Your c1-bishop is on f4, so only your queen can guard b2.',
        ideas: ['early-queen'],
        marks: ['b6b2:red'],
      },
      {
        san: 'Qb3',
        why: 'Defend b2 and offer a queen trade. If Black trades on b3, you take back with the a-pawn (or later with a knight on d2), and the b2-problem is gone for good.',
        ideas: ['trades'],
        marks: ['b3b2', 'b3b6'],
        whyNot: [
          {
            san: 'Qc1',
            alsoGood: true,
            text: 'Also playable: the queen guards b2 from c1, but it is passive there. Qb3 is more active.',
          },
          {
            san: 'Bd3',
            text: 'Natural development, but it forgets b2: 5...Qxb2 6.Nd2 c4! and Black wins a second pawn. See "4...Qb6 5.Bd3? Forgetting b2".',
          },
        ],
        deeper:
          'After 5.Qb3 Black often plays 5...c4, pushing your queen away: 6.Qc2 (the queen still guards b2 along the second rank). Then the c4-pawn has fixed Black\'s queenside, and e3–e4 (prepared with Nd2 and Ngf3) becomes your break against the d5-pawn. Watch for ...Bf5 hitting your queen on c2: Qc1 answers it.',
      },
      {
        san: 'Nf6',
        why: 'Black develops and keeps the queens on, waiting to see what you do.',
        ideas: ['development'],
      },
      {
        san: 'Nd2',
        why: 'Develop the knight to d2: now, if Black trades on b3, you take back with the knight and your pawns stay healthy.',
        ideas: ['development'],
        marks: ['d2b3'],
      },
      {
        san: 'e6',
        why: 'Black opens the f8-bishop. Black\'s c8-bishop is now locked in, like in the main line.',
        ideas: ['bad-bishop'],
        marks: ['c8e6:red'],
      },
      {
        san: 'Ngf3',
        why: 'The second knight comes out: it guards d4 and e5.',
        ideas: ['development'],
        marks: ['f3d4', 'f3e5'],
      },
      {
        san: 'Be7',
        why: 'Black develops the bishop to e7, avoiding a trade with your f4-bishop.',
        ideas: ['development'],
      },
      {
        san: 'Be2',
        why: 'Develop and get ready to castle. On e2 the bishop can\'t be hit by ...c4 or ...Nb4.',
        ideas: ['development', 'castle'],
        whyNot: [
          {
            san: 'h3',
            alsoGood: true,
            text: 'The engine likes h3 here: it gives your bishop the h2-square, safe from ...Nh5. Fine too; you will usually play it soon anyway.',
          },
        ],
      },
    ],
  },
  {
    id: 'd5-c5-qb6',
    name: '3...Qb6?! 4.Nc3! Qxb2? 5.Nxd5',
    kind: 'trap',
    from: { line: 'd5-c5', ply: 5 },
    summary:
      'Black grabs b2 too early: Nc3 and Nxd5 threaten Nc7+ forking king and rook, and your f4-bishop supports the knight on c7.',
    plan: 'You are winning: the knight takes the a8-rook next, and Black is an exchange (rook for knight) or more down. Take the material, castle and trade queens when you can.',
    moves: [
      {
        san: 'Qb6',
        why: 'The queen comes out early to attack b2, before Black has developed a single piece.',
        dubious: true,
        ideas: ['early-queen'],
        marks: ['b6b2:red'],
      },
      {
        san: 'Nc3',
        why: 'Develop and set a trap: you leave b2 hanging on purpose. If the queen takes it, your knight jumps to d5, hits c7 and the queen is far away.',
        ideas: ['development', 'early-queen'],
        marks: ['c3d5', 'f4c7'],
        deeper:
          'If Black doesn\'t take (4...e6 is best), you just continue with your setup: Nf3, Be2 or Bd3, castle. The knight is a little unusual on c3 in the London, but it does its job: it pressures d5, and Nb5 can hit c7 one day.',
      },
      {
        san: 'Qxb2',
        why: 'Greed: the queen takes the pawn and leaves Black\'s whole position undefended.',
        mistake: true,
        ideas: ['early-queen'],
        marks: ['b6b2'],
      },
      {
        san: 'Nxd5',
        why: 'The knight takes the d5-pawn and threatens Nc7+, forking the king and the a8-rook. Your f4-bishop also guards c7.',
        ideas: ['tempo'],
        marks: ['d5c7', 'f4c7', 'c7e8', 'c7a8'],
      },
      {
        san: 'cxd4',
        why: 'Black hits back in the centre, but it doesn\'t stop the fork.',
        marks: ['c5d4'],
      },
      {
        san: 'Nc7+',
        why: 'The fork: check, and the a8-rook is attacked.',
        ideas: ['tempo'],
        marks: ['c7e8', 'c7a8'],
      },
      {
        san: 'Kd7',
        why: 'The king steps aside. Black hopes to take your knight with the king, but the f4-bishop protects it.',
        marks: ['f4c7'],
      },
      {
        san: 'Qxd4+',
        why: 'Take back the pawn with check and offer the queen trade: Black\'s queen has to deal with the check.',
        ideas: ['trades'],
        marks: ['d1d4'],
      },
      {
        san: 'Qxd4',
        why: 'Black trades queens.',
      },
      {
        san: 'exd4',
        why: 'Take back. Your knight still attacks the a8-rook, and the f4-bishop guards it: you win the exchange (rook for knight) at least.',
        marks: ['c7a8', 'f4c7'],
      },
    ],
  },
  {
    id: 'd5-c5-bd3',
    name: '4...Qb6 5.Bd3? Forgetting b2',
    kind: 'trap',
    from: { line: 'd5-c5', ply: 8 },
    summary:
      'You develop by reflex and forget b2: Black takes it, then ...c4 hits your bishop and the c3-pawn falls too.',
    plan: 'You are two pawns down. Get your pieces out fast (Ngf3, O-O, Rb1) and hope for play against Black\'s queen. The lesson: in the London, whenever Black\'s queen reaches b6, ask "what guards b2?" before every move. The answer is 5.Qb3 (see "2...c5 3.e3 Nc6 4.c3 Qb6 5.Qb3: the b2-pawn").',
    moves: [
      {
        san: 'Bd3',
        why: 'The usual London move, but at the wrong time: b2 is attacked and nothing defends it.',
        mistake: true,
        marks: ['b6b2:red'],
      },
      {
        san: 'Qxb2',
        why: 'Black takes the pawn. The queen now also attacks c3, and the a1-rook is defended only by your queen.',
        marks: ['b2c3:red', 'b2a1:red'],
      },
      {
        san: 'Nd2',
        why: 'You develop and defend nothing more; the a1-rook is safe for now.',
        ideas: ['development'],
      },
      {
        san: 'c4',
        why: 'The point: the pawn attacks your d3-bishop, so it must move, and c3 is left without protection.',
        marks: ['c5c4', 'c4d3:red', 'b2c3:red'],
      },
      {
        san: 'Bc2',
        why: 'The bishop steps back. There is no way to save c3 as well.',
      },
      {
        san: 'Qxc3',
        why: 'Black takes a second pawn, and Black\'s queen is still safe.',
        marks: ['c3'],
      },
    ],
  },

  // ---------------------------------------------------------------- 2...Bf5
  {
    id: 'd5-bf5',
    name: '2...Bf5 3.e3 e6 4.c4: the Slav setup and the Qb3 hit on b7',
    kind: 'branch',
    from: { line: 'main', ply: 3 },
    often: 'common',
    summary:
      'Black copies you with ...Bf5: you play c4 and Qb3, because Black\'s light bishop has left b7 without a guard, then hunt the bishop with Nh4.',
    plan: 'You have the two bishops after Nxg6, and Black\'s light bishop, the piece Black was proud of, is gone. Develop (Be2 or Bd3, O-O), and use the bishops: open the position with cxd5, or gain space with c5 and b4–b5 on the queenside. Watch h2: after ...hxg6 Black\'s h8-rook looks down the half-open h-file at it.',
    moves: [
      {
        san: 'Bf5',
        why: 'Black copies your idea: the light bishop comes out before ...e6, so it isn\'t shut in. You know this move well from Black\'s side in your Slav.',
        ideas: ['bad-bishop', 'development'],
        marks: ['c8f5', 'b7:red'],
      },
      {
        san: 'e3',
        why: 'Your pyramid as usual: support d4 and open the f1-bishop.',
        ideas: ['pawn-chain'],
        marks: ['e3d4'],
      },
      {
        san: 'e6',
        why: 'Black opens the f8-bishop. Both sides have the same idea: bishop out, then the pawn.',
        ideas: ['development'],
      },
      {
        san: 'c4',
        why: 'Attack d5 and open the d1–b3 diagonal for your queen. Black\'s bishop has left c8, so b7 is weak: Qb3 will hit it.',
        ideas: ['center', 'pawn-break'],
        marks: ['c4d5', 'd1b3'],
        whyNot: [
          {
            san: 'Bd3',
            alsoGood: true,
            text: 'Also fine: you offer to trade the light bishops, and after ...Bxd3 Qxd3 you have an easy game. c4 is more ambitious.',
          },
          {
            san: 'Nf3',
            alsoGood: true,
            text: 'Also good; c4 can follow next move.',
          },
        ],
      },
      {
        san: 'Nf6',
        why: 'Black develops and guards d5.',
        ideas: ['development'],
        marks: ['f6d5'],
      },
      {
        san: 'Nc3',
        why: 'A second attacker on d5. In this line, with c4 played, c3 is the natural square for the knight.',
        ideas: ['development'],
        marks: ['c3d5'],
      },
      {
        san: 'c6',
        why: 'The Slav pawn: it supports d5 for good.',
        marks: ['c6d5'],
      },
      {
        san: 'Qb3',
        why: 'Hit b7! Black\'s bishop is on f5, so the b7-pawn has lost its defender. Your queen also presses on d5.',
        ideas: ['early-queen'],
        marks: ['b3b7', 'b3d5'],
        deeper:
          'From Black\'s side you met the same move in your Slav, in the London line where White plays c4 and Qb3. Black\'s safe answers are ...Qc8, ...Qb6 or ...b6. The natural ...Qc7?? loses the queen to your f4-bishop: see "6...Qc7?? The London bishop sees c7".',
      },
      {
        san: 'Qc8',
        why: 'Black defends b7 with the queen. It is passive on c8 but safe.',
        marks: ['c8b7'],
      },
      {
        san: 'Nf3',
        why: 'Develop the knight. It is also heading for h4, to hunt Black\'s f5-bishop.',
        ideas: ['development'],
        marks: ['f3h4'],
      },
      {
        san: 'Nbd7',
        why: 'Black develops the second knight.',
        ideas: ['development'],
      },
      {
        san: 'Nh4',
        why: 'The knight attacks the f5-bishop. If it retreats to g6, you take it and get the two bishops.',
        ideas: ['trades'],
        marks: ['h4f5', 'h4g6'],
      },
      {
        san: 'Bg6',
        why: 'Black keeps the bishop on its diagonal, but now Nxg6 is possible.',
        marks: ['f5g6'],
      },
      {
        san: 'Nxg6',
        why: 'Take the bishop: you have the two bishops against bishop and knight, a small long-term plus.',
        ideas: ['trades'],
        marks: ['h4g6'],
      },
      {
        san: 'hxg6',
        why: 'Black takes back toward the centre and gets a half-open h-file for the rook.',
        marks: ['h8h2:red'],
      },
    ],
  },
  {
    id: 'd5-bf5-qc7',
    name: '6...Qc7?? The London bishop sees c7',
    kind: 'trap',
    from: { line: 'd5-bf5', ply: 11 },
    summary:
      'Black defends b7 with ...Qc7 and forgets your f4-bishop: Bxc7 wins the queen.',
    plan: 'You have won the queen for a bishop. Keep everything protected, trade pieces and win slowly.',
    moves: [
      {
        san: 'Qc7',
        why: 'Black wants to guard b7 along the seventh rank, but forgets the long diagonal of your f4-bishop: it reaches all the way to c7.',
        mistake: true,
        marks: ['f4c7:red', 'c7b7'],
      },
      {
        san: 'Bxc7',
        why: 'Take the queen. Always look along your bishops\' diagonals: the London bishop sees c7 from the first moves.',
        marks: ['f4c7'],
      },
    ],
  },

  // ---------------------------------------------------------------- 2...Nf6 3.e3 Bf5
  {
    id: 'd5-nf6-bf5',
    name: '2...Nf6 3.e3 Bf5 4.Bd3: trade the light bishops',
    kind: 'branch',
    from: { line: 'main', ply: 5 },
    often: 'common',
    summary:
      'Black develops the light bishop to f5: you offer the trade with Bd3, then build your usual setup and keep the bishop with Bg3.',
    plan: 'With the light bishops traded, the position is calm and level. Your plan: castle, then the e3–e4 break with the queen on d3 behind it, or Ne5. Keep the dark bishop with Bg3 if Black offers ...Bd6, and remember b2 if Black\'s queen comes to b6 (Qb3 or Qc2).',
    moves: [
      {
        san: 'Bf5',
        why: 'The Slav-style bishop: it comes out before ...e6, and it looks at your d3-square.',
        ideas: ['development', 'bad-bishop'],
        marks: ['c8f5', 'f5d3:red'],
      },
      {
        san: 'Bd3',
        why: 'Offer to trade the light bishops. Black\'s f5-bishop is one of Black\'s best pieces; trading it makes the game simple.',
        ideas: ['trades'],
        marks: ['d3f5'],
        whyNot: [
          {
            san: 'c4',
            alsoGood: true,
            text: 'Also good, with the Qb3 idea against b7 (see "2...Bf5 3.e3 e6 4.c4: the Slav setup and the Qb3 hit on b7").',
          },
        ],
      },
      {
        san: 'Bxd3',
        why: 'Black takes. Black doesn\'t want to retreat or allow Bxf5.',
      },
      {
        san: 'Qxd3',
        why: 'Take back with the queen: it develops and looks at b5 and h7.',
        ideas: ['development'],
        marks: ['d3b5', 'd3h7'],
        whyNot: [
          {
            san: 'cxd3',
            alsoGood: true,
            text: 'The engine\'s slight favourite: the c-file opens for your rook and the d3-pawn covers e4. But it changes the pawn structure; Qxd3 is the simple, natural move.',
          },
        ],
      },
      {
        san: 'e6',
        why: 'Black opens the f8-bishop. With the light bishop traded, ...e6 no longer shuts anything in.',
        ideas: ['development'],
      },
      {
        san: 'Nf3',
        why: 'Develop the knight and cover e5.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'c5',
        why: 'Black attacks d4, the same idea as in the main line.',
        ideas: ['counter-center'],
        marks: ['c5d4:red'],
      },
      {
        san: 'Nbd2',
        why: 'Develop and support the e4 break.',
        ideas: ['development', 'pawn-break'],
        marks: ['d2e4'],
      },
      {
        san: 'Nc6',
        why: 'Black develops and adds pressure on d4.',
        ideas: ['development'],
        marks: ['c6d4:red'],
      },
      {
        san: 'c3',
        why: 'The pyramid is complete: d4 is safe.',
        ideas: ['pawn-chain'],
        marks: ['c3d4'],
        whyNot: [
          {
            san: 'O-O',
            alsoGood: true,
            text: 'Also fine: castle first, c3 next.',
          },
        ],
      },
      {
        san: 'Bd6',
        why: 'Black offers to trade the dark bishops.',
        marks: ['d6f4:red'],
      },
      {
        san: 'Bg3',
        why: 'Keep the bishop, as always. If Black takes on g3, hxg3 opens your h-file.',
        ideas: ['half-open-file'],
        marks: ['f4g3', 'h2g3'],
        whyNot: [
          {
            san: 'Bxd6',
            alsoGood: true,
            text: 'Also fine and equal. Bg3 keeps more pieces and more play.',
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- 2...e6 with ...Bd6
  {
    id: 'd5-e6',
    name: '2...e6 3.e3 Bd6 4.Bg3 Bxg3 5.hxg3: the open h-file',
    kind: 'branch',
    from: { line: 'main', ply: 3 },
    often: 'common',
    summary:
      'Black offers the bishop trade at once: you keep it with Bg3, and if Black takes, hxg3 gives you a half-open h-file aimed at h7.',
    plan: 'Your h1-rook is already on an open file aimed at h7, so don\'t rush to castle short. Keep the queen ready for Qc2 or Qd3 (both watch h7 with the bishop), and push g4–g5 to chase away the f6-knight, h7\'s best defender. In the centre the pyramid holds, and e3–e4 is still the main break. If Black castles short, count the attackers on h7 before anything else: see "6...O-O? 7.Bxh7+ The Greek gift that works".',
    moves: [
      {
        san: 'e6',
        why: 'Black opens the f8-bishop, ready for ...Bd6 to challenge your f4-bishop.',
        ideas: ['development'],
        marks: ['f8d6'],
      },
      {
        san: 'e3',
        why: 'Your pyramid, as always.',
        ideas: ['pawn-chain'],
        marks: ['e3d4'],
      },
      {
        san: 'Bd6',
        why: 'Black offers the trade of the dark-squared bishops at once.',
        marks: ['d6f4:red'],
      },
      {
        san: 'Bg3',
        why: 'Keep the bishop: it still watches d6 and e5. If Black takes, you take back with the h-pawn and your rook gets the h-file.',
        ideas: ['half-open-file'],
        marks: ['f4g3', 'h2g3'],
        whyNot: [
          {
            san: 'Bxd6',
            alsoGood: true,
            text: 'The engine likes the trade just as much: after ...Qxd6 (or ...cxd6) the game is level. Bg3 keeps more tension and the h-file idea.',
          },
        ],
      },
      {
        san: 'Bxg3',
        why: 'Black takes anyway.',
        marks: ['d6g3'],
      },
      {
        san: 'hxg3',
        why: 'Take back toward the centre with the h-pawn. Your rook on h1 now looks straight up the h-file at h7.',
        ideas: ['half-open-file'],
        marks: ['h1h7'],
      },
      {
        san: 'Nf6',
        why: 'Black develops the knight, which also guards h7.',
        ideas: ['development'],
        marks: ['f6h7'],
      },
      {
        san: 'Bd3',
        why: 'The bishop joins the rook against h7: two of your pieces now aim at it.',
        ideas: ['development'],
        marks: ['d3h7', 'h1h7'],
      },
      {
        san: 'c5',
        why: 'Black attacks your centre instead of castling into your attack.',
        ideas: ['counter-center'],
        marks: ['c5d4:red'],
      },
      {
        san: 'c3',
        why: 'Support d4 with the pyramid.',
        ideas: ['pawn-chain'],
        marks: ['c3d4'],
      },
      {
        san: 'Nc6',
        why: 'Black develops and adds pressure on d4.',
        ideas: ['development'],
      },
      {
        san: 'Nf3',
        why: 'Develop and guard d4 and e5.',
        ideas: ['development'],
        marks: ['f3d4', 'f3e5'],
      },
      {
        san: 'Qb6',
        why: 'Black\'s queen hits b2 again, the London\'s usual weak spot.',
        ideas: ['early-queen'],
        marks: ['b6b2:red'],
      },
      {
        san: 'Qc2',
        why: 'Defend b2 along the second rank. On c2 the queen also lines up with your d3-bishop against h7.',
        marks: ['c2b2', 'c2h7'],
      },
    ],
  },
  {
    id: 'd5-e6-oo',
    name: '6...O-O? 7.Bxh7+ The Greek gift that works',
    kind: 'trap',
    from: { line: 'd5-e6', ply: 11 },
    summary:
      'Black castles into your open h-file: Bxh7+ Nxh7 Qh5 wins the h7-knight back and leaves Black\'s king without cover.',
    plan: 'You are a pawn up, and Black\'s king is out in the open on f7. Bring more pieces: Ne2–f4 (aiming at e6 and g6), g4–g5, Qh5+ again. Keep your own king in the centre for now: the h-file is your attack, not Black\'s.',
    moves: [
      {
        san: 'O-O',
        why: 'Black castles right into the open h-file: the h7-pawn is attacked by your bishop and rook and defended only by the king and the knight.',
        mistake: true,
        marks: ['d3h7', 'h1h7'],
      },
      {
        san: 'Bxh7+',
        why: 'The Greek gift, and this time it works: the rook on h1 protects the bishop, so the king can\'t even take it.',
        ideas: ['half-open-file', 'initiative'],
        marks: ['d3h7', 'h1h7'],
      },
      {
        san: 'Nxh7',
        why: 'Black has to take with the knight.',
        marks: ['f6h7'],
      },
      {
        san: 'Qh5',
        why: 'The queen joins the rook against h7: two attackers, and Qxh7 would be mate. If 8...Nf6, then 9.Qh8 is mate.',
        ideas: ['initiative'],
        marks: ['d1h5', 'h5h7', 'h1h7'],
      },
      {
        san: 'f6',
        why: 'Black opens f7 so the king can run.',
        marks: ['g8f7'],
      },
      {
        san: 'Qxh7+',
        why: 'Take the knight with check: you have your piece back and a pawn more.',
        marks: ['h5h7'],
      },
      {
        san: 'Kf7',
        why: 'The king runs to f7. It has no pawn shelter left.',
      },
      {
        san: 'Ne2',
        why: 'Bring another piece: the knight heads for f4, where it hits e6 and g6 near Black\'s king.',
        ideas: ['development', 'initiative'],
        marks: ['e2f4', 'f4e6', 'f4g6'],
      },
    ],
  },

  // ---------------------------------------------------------------- 2...Nf6 3.e3 g6
  {
    id: 'd5-g6',
    name: '2...Nf6 3.e3 g6: the Grünfeld-style setup',
    kind: 'branch',
    from: { line: 'main', ply: 5 },
    often: 'sometimes',
    summary:
      'Black fianchettoes the bishop on g7: you build the pyramid, play h3 so your bishop has a home on h2, and meet ...Qb6 with Qb3.',
    plan: 'Black\'s g7-bishop presses on d4 along the long diagonal, so keep the pyramid (c3, e3) solid. Finish with O-O, then fight for e4 (e3–e4 with Nbd2 and a rook on e1) or trade queens on b6 when it helps you. The h3-move means ...Nh5 can always be met by Bh2, keeping your bishop.',
    moves: [
      {
        san: 'g6',
        why: 'Black prepares ...Bg7: the bishop will look along the long diagonal at your d4-pawn and queenside.',
        ideas: ['fianchetto'],
        marks: ['f8g7', 'g7d4:red'],
      },
      {
        san: 'Nf3',
        why: 'Develop and cover e5 and d4.',
        ideas: ['development'],
        marks: ['f3d4', 'f3e5'],
      },
      {
        san: 'Bg7',
        why: 'The fianchetto: the bishop is on the long diagonal.',
        ideas: ['fianchetto'],
        marks: ['g7d4:red'],
      },
      {
        san: 'h3',
        why: 'A useful small move: it gives your bishop the h2-square, so ...Nh5 never wins it. It also stops ...Bg4 and ...Ng4.',
        ideas: ['prophylaxis'],
        marks: ['f4h2', 'h3g4'],
        whyNot: [
          {
            san: 'Be2',
            alsoGood: true,
            text: 'Also good: develop first, and play h3 when ...Nh5 or ...Bg4 becomes a real idea.',
          },
        ],
      },
      {
        san: 'O-O',
        why: 'Black castles quickly behind the fianchetto.',
        ideas: ['castle'],
      },
      {
        san: 'Be2',
        why: 'Develop and get ready to castle. Against a fianchetto, the bishop is safe and useful on e2.',
        ideas: ['development', 'castle'],
        whyNot: [
          {
            san: 'Bd3',
            alsoGood: true,
            text: 'Also fine, but h7 is well protected behind the g6-pawn, so the bishop has less to aim at from d3.',
          },
        ],
      },
      {
        san: 'c5',
        why: 'Black hits d4 with the pawn while the g7-bishop presses on it too.',
        ideas: ['counter-center'],
        marks: ['c5d4:red', 'g7d4:red'],
      },
      {
        san: 'c3',
        why: 'Support d4 and close the long diagonal: the g7-bishop now bites on your c3- and d4-pawns.',
        ideas: ['pawn-chain'],
        marks: ['c3d4'],
      },
      {
        san: 'Qb6',
        why: 'Black\'s queen hits b2, as usual against the London.',
        ideas: ['early-queen'],
        marks: ['b6b2:red'],
      },
      {
        san: 'Qb3',
        why: 'Defend b2 and offer the trade. Trading queens takes the sting out of Black\'s play.',
        ideas: ['trades'],
        marks: ['b3b2', 'b3b6'],
      },
      {
        san: 'Nc6',
        why: 'Black develops and keeps the queens on for now.',
        ideas: ['development'],
      },
      {
        san: 'Nbd2',
        why: 'Develop: if Black trades on b3, the knight takes back. It also prepares e4.',
        ideas: ['development', 'pawn-break'],
        marks: ['d2b3', 'd2e4'],
        whyNot: [
          {
            san: 'O-O',
            alsoGood: true,
            text: 'Also fine; Nbd2 first keeps the option of taking back on b3 with a piece.',
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- 2...Nc6
  {
    id: 'd5-nc6',
    name: '2...Nc6 3.e3 Nf6 4.Nf3 Bg4: the pin on f3',
    kind: 'branch',
    from: { line: 'main', ply: 3 },
    often: 'sometimes',
    summary:
      'Black develops the queen\'s knight first and pins your f3-knight with ...Bg4: h3 asks the question, and after ...Bxf3 Qxf3 you have the two bishops.',
    plan: 'You have the two bishops and an active queen on f3. Finish the setup: Bd3, O-O (or even O-O-O with the queen on the kingside), then e3–e4 to open lines for the bishops. Watch the c7- and e5-squares: your f4-bishop stops ...e5, Black\'s main freeing move.',
    moves: [
      {
        san: 'Nc6',
        why: 'Black develops the knight in front of the c-pawn, preparing ...Bf5 or ...Bg4 and maybe ...e5.',
        ideas: ['development'],
        marks: ['c6e5:red'],
      },
      {
        san: 'e3',
        why: 'Your pyramid, as always. Note: the queen now sees g4, so ...Bg4 at once would hang the bishop.',
        ideas: ['pawn-chain'],
        marks: ['e3d4', 'd1g4'],
      },
      {
        san: 'Nf6',
        why: 'Black develops the other knight.',
        ideas: ['development'],
      },
      {
        san: 'Nf3',
        why: 'Develop and cover e5.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Bg4',
        why: 'Black pins your knight to the queen: the knight can\'t move without losing the queen.',
        ideas: ['pin'],
        marks: ['g4d1:red'],
      },
      {
        san: 'h3',
        why: 'Ask the bishop at once: take or retreat. If it takes, you get the two bishops.',
        ideas: ['pin'],
        marks: ['h3g4'],
        whyNot: [
          {
            san: 'Be2',
            alsoGood: true,
            text: 'Also fine: it breaks the pin calmly. h3 forces a decision and is a little more active.',
          },
          {
            san: 'c4',
            alsoGood: true,
            text: 'The engine\'s favourite: you hit d5 at once. A good choice if you like Queen\'s Gambit positions.',
          },
        ],
      },
      {
        san: 'Bxf3',
        why: 'Black gives up the bishop for your knight.',
        ideas: ['trades'],
      },
      {
        san: 'Qxf3',
        why: 'Take back with the queen: it is active on f3 and looks at d5 and f7.',
        marks: ['f3d5', 'f3f7'],
      },
      {
        san: 'e6',
        why: 'Black opens the f8-bishop and guards d5 with a pawn.',
        ideas: ['development'],
      },
      {
        san: 'c3',
        why: 'Support d4 and keep the pyramid solid.',
        ideas: ['pawn-chain'],
        marks: ['c3d4'],
      },
      {
        san: 'Bd6',
        why: 'Black offers to trade the dark bishops.',
        marks: ['d6f4:red'],
      },
      {
        san: 'Nd2',
        why: 'Develop the knight. If Black trades on f4, take back exf4: the pawn controls e5 and your queen protects it.',
        ideas: ['development'],
        marks: ['d2e4'],
      },
    ],
  },
];
