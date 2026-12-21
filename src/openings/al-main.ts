// The Alapin Sicilian: the main lines 2...d5 and 2...Nf6.
import type { Line } from './types.ts';

export const mainLines: Line[] = [
  // ---------------------------------------------------------------- 2...d5 5...e6: the isolated d-pawn
  {
    id: 'main',
    name: 'Main line: 2...d5 3.exd5 Qxd5 4.d4, 5...e6 and your isolated d-pawn',
    kind: 'main',
    summary:
      'Black takes back on d5 with the queen and plays ...e6: you build the centre, hit the queen with Nc3 once the c3-square is free, and attack with the isolated d-pawn.',
    plan:
      'This is the isolated queen pawn (IQP) middlegame, and this time the pawn is yours. Keep the pieces on the board: the d4-pawn is a weakness in the endgame, but in the middlegame it gives your pieces space and the e5-square (Ne5 is always an idea). Aim everything at Black\'s king: the Qd3 and Bc2 battery at h7, Bh6 or Bg5, a knight to e5 or g5, sometimes h4–h5. When your rooks stand on d1 and e1, look for the d4–d5 break: after ...exd5 the centre opens while your pieces are ready and Black\'s are not. Black wants the opposite: a piece on d5 (the square in front of your pawn), trades, and pressure on d4 with ...Rd8 and ...Rc8.',
    moves: [
      {
        san: 'e4',
        why: 'You take the centre and open lines for the queen and the f1-bishop.',
        ideas: ['center'],
        marks: ['e4d5', 'f1c4'],
      },
      {
        san: 'c5',
        why: 'The Sicilian Defence: Black fights for d4 with a side pawn. Black hopes to trade it for your d-pawn later and keep two central pawns against your one.',
        marks: ['c5d4:red'],
      },
      {
        san: 'c3',
        why: 'The Alapin: you prepare d4, so that if Black takes on d4 you take back with the c-pawn and keep two pawns in the centre.',
        ideas: ['center'],
        marks: ['c3d4', 'd2d4'],
        whyNot: [
          {
            san: 'Nf3',
            alsoGood: true,
            text: 'The Open Sicilian (2.Nf3 and 3.d4) is the main road and very good, but after 3.d4 cxd4 4.Nxd4 you have traded your d-pawn and Black has the two central pawns. Sicilian players study those sharp lines for years; with 2.c3 you play your own simple plan instead.',
          },
        ],
        deeper:
          'Why the c-pawn and not a knight? A knight on c3 doesn\'t help d4 at all, and it blocks the c-pawn. The pawn on c3 supports d4, so the trade ...cxd4 cxd4 gives you a perfect pawn centre. The price is that the knight loses its c3-square for a while. But look at what happens in the main line: Black trades on d4, you take back with the c-pawn, and c3 is free again, just in time for Nc3 to hit Black\'s queen.',
      },
      {
        san: 'd5',
        why: 'Black hits your e4-pawn at once. This is the moment when you can\'t defend e4 with Nc3, because your pawn stands on c3.',
        marks: ['d5e4:red'],
        deeper:
          'Black\'s other main try is 2...Nf6, which also attacks e4 (see "2...Nf6: 3.e5 and the knight on d5"). Both moves use the same small drawback of 2.c3.',
      },
      {
        san: 'exd5',
        why: 'Take it. Black has to take back with the queen, and a queen in the middle of the board is a target your pieces can attack later.',
        ideas: ['early-queen'],
        marks: ['e4d5'],
      },
      {
        san: 'Qxd5',
        why: 'Black takes back with the queen. On d5 it is strong for now: it looks at d4, and along the diagonals at a2 and g2.',
        ideas: ['early-queen'],
        marks: ['d5a2:red', 'd5g2:red', 'd5d4:red'],
        deeper:
          'Normally you would chase an early queen with Nc3 at once, as against the Scandinavian (1.e4 d5 2.exd5 Qxd5 3.Nc3). Here the c3-pawn is in the way, so you build the centre first with d4 and Nf3. The chase comes later: when Black trades ...cxd4 and you take back cxd4, the c3-square is free and the knight arrives with tempo.',
      },
      {
        san: 'd4',
        why: 'Now the point of 2.c3: a second pawn in the centre, backed by the c3-pawn. If Black takes on d4, you take back with the c-pawn.',
        ideas: ['center'],
        marks: ['c3d4', 'd4c5'],
        whyNot: [
          {
            san: 'Nf3',
            alsoGood: true,
            text: 'Also fine: develop first and play d4 next move. You usually reach the same positions.',
          },
        ],
        deeper:
          'If Black trades at once with 4...cxd4 5.cxd4, the game usually comes back to the same isolated-pawn positions after Nf3, ...Nf6 and ...e6 or ...Nc6. One warning about that move order: after 4...cxd4 5.cxd4 Nc6, play 6.Nf3 first. The natural 6.Nc3? hits the queen but leaves d4 with only the queen to protect it: 6...Qxd4 7.Qxd4 Nxd4 and you are a pawn down.',
      },
      {
        san: 'Nf6',
        why: 'Black develops the knight. It controls e4 and guards the d5-square, where the queen stands.',
        ideas: ['development'],
        marks: ['f6e4', 'f6d5'],
      },
      {
        san: 'Nf3',
        why: 'Develop the king\'s knight: it defends d4 a second time and brings you one step closer to castling.',
        ideas: ['development'],
        marks: ['f3d4', 'f3e5'],
      },
      {
        san: 'e6',
        why: 'The most solid setup: ...e6 opens the f8-bishop and covers the d5-square with a pawn. Black will follow with ...Nc6, ...Be7 and castling.',
        ideas: ['development'],
        marks: ['f8e7', 'e6d5'],
        deeper:
          'Black\'s two other main moves here are 5...Bg4, pinning your knight (see "5...Bg4: the pin on f3"), and 5...Nc6, hitting d4 at once (see "5...Nc6: the knight hits d4"). The ideas are the same in all three: Black puts pressure on d4, and you keep it defended until the trade ...cxd4 cxd4 frees c3 for your knight.',
      },
      {
        san: 'Bd3',
        why: 'Develop the bishop to its most aggressive square: it aims at h7, right next to where Black\'s king will castle.',
        ideas: ['development'],
        marks: ['d3h7'],
        whyNot: [
          {
            san: 'Be2',
            alsoGood: true,
            text: 'Just as good and a little more solid: the bishop is safe on e2 and can\'t be hit by ...Nb4. It is the move in "5...Bg4: the pin on f3". Bd3 is chosen here because it points at Black\'s king.',
          },
          {
            san: 'Na3',
            alsoGood: true,
            text: 'The engine\'s slight favourite: since c3 is taken, the knight heads for b5 or c2. It is fine, but harder to understand. Develop the kingside first.',
          },
          {
            san: 'Bc4',
            text: 'It attacks the queen, but nothing protects the bishop: 6...Qxc4 and you have lost a piece. See "6.Bc4?? chasing the queen with a loose bishop".',
          },
        ],
      },
      {
        san: 'Nc6',
        why: 'Black brings another attacker to d4: now the c5-pawn, the knight and the queen all hit it. You have exactly three defenders (the c3-pawn, the knight and your queen).',
        ideas: ['development'],
        marks: ['c6d4:red', 'c5d4:red', 'd5d4:red'],
      },
      {
        san: 'O-O',
        why: 'Castle first. Your king is safe, and the rook is ready to come to e1 or d1.',
        ideas: ['castle'],
      },
      {
        san: 'cxd4',
        why: 'Black trades the c-pawn for your d-pawn: the main Sicilian idea. After you take back, your d-pawn will have no pawns beside it on the c- or e-file.',
        ideas: ['iqp'],
        marks: ['c5d4'],
      },
      {
        san: 'cxd4',
        why: 'Take back with the pawn: you keep a pawn in the centre, and the c3-square is free again for your knight. Your d4-pawn is now an isolated queen pawn (IQP).',
        ideas: ['iqp', 'center'],
        marks: ['d4', 'b1c3'],
        whyNot: [
          {
            san: 'Nxd4',
            alsoGood: true,
            text: 'Also playable: you keep the c3-pawn and the game is quieter, with no isolated pawn. But it trades away your central pawn, the whole point of 2.c3.',
          },
        ],
        deeper:
          'You already know this pawn from the other side. In your Caro-Kann\'s Panov Attack, White had the isolated d-pawn and you, as Black, blockaded the square in front of it and traded pieces. Now it is your pawn, so do the opposite: keep the pieces on the board, use the space and the e5-square it gives you, and attack before the endgame arrives.',
      },
      {
        san: 'Be7',
        why: 'Black develops the bishop and gets ready to castle. Taking your d-pawn doesn\'t work: see "8...Nxd4? the poisoned d4-pawn".',
        ideas: ['castle'],
      },
      {
        san: 'Nc3',
        why: 'Develop with tempo: the knight attacks Black\'s queen, so Black must move it again. This is why you didn\'t mind the queen coming to d5.',
        ideas: ['tempo', 'early-queen'],
        marks: ['c3d5'],
      },
      {
        san: 'Qd8',
        why: 'The queen goes back home, where nothing can hit it. ...Qd6 is just as common, and your plan stays the same.',
        marks: ['d5d8'],
      },
      {
        san: 'a3',
        why: 'A small but useful move: it takes the b4-square away from Black\'s knight and bishop. Without it, ...Nb4 would hit your d3-bishop, and ...Bb4 would attack your c3-knight, a defender of d5.',
        ideas: ['prophylaxis'],
        marks: ['a3b4', 'c6b4:red'],
        whyNot: [
          {
            san: 'Re1',
            alsoGood: true,
            text: 'Also good: develop the rook first. Many strong players start with a3 in this structure because it keeps Black\'s pieces off b4 for good.',
          },
        ],
      },
      {
        san: 'O-O',
        why: 'Black castles. The king is safe for now, but your d3-bishop is already looking at h7.',
        ideas: ['castle'],
        marks: ['d3h7:red'],
      },
      {
        san: 'Bc2',
        why: 'The bishop steps back to c2 to make room for the queen in front of it. It still aims at h7.',
        marks: ['c2h7', 'd1d3'],
        whyNot: [
          {
            san: 'Re1',
            alsoGood: true,
            text: 'Also good: the rook comes first and the battery later. The order matters less than the plan.',
          },
        ],
      },
      {
        san: 'b6',
        why: 'Black prepares ...Bb7: the bishop will look down the long diagonal at d5, the square in front of your isolated pawn.',
        marks: ['c8b7'],
      },
      {
        san: 'Qd3',
        why: 'The queen joins the bishop on the b1–h7 diagonal: a battery aimed at h7. Only the f6-knight guards h7 now. If it is ever chased away or traded, your queen lands on h7 next to Black\'s king.',
        ideas: ['initiative'],
        marks: ['c2h7', 'd3h7', 'f6h7:red'],
        deeper:
          'A battery is two pieces on the same line, the stronger one usually in front. Here the queen does the attacking and the bishop backs it up. That is why plans like Ne4 (offering a knight trade on f6) or the d4–d5 break are so dangerous for Black in this position: anything that removes the f6-knight leaves h7 hanging.',
      },
      {
        san: 'Bb7',
        why: 'Black develops the bishop to the long diagonal, aimed at d5 and, further along, at your kingside.',
        ideas: ['development'],
        marks: ['b7d5', 'b7f3'],
      },
      {
        san: 'Re1',
        why: 'The rook takes the e-file. It supports a knight jump to e5, and after the d4–d5 break and ...exd5 it will stand on an open file.',
        ideas: ['pawn-break'],
        marks: ['e1e6', 'f3e5'],
        whyNot: [
          {
            san: 'Rd1',
            alsoGood: true,
            text: 'Also good: the rook stands behind the d-pawn and supports d4–d5. In the end you usually want rooks on both d1 and e1.',
          },
        ],
      },
      {
        san: 'g6',
        why: 'Black blocks your battery: the g6-pawn stands on the b1–h7 diagonal, so h7 is safe. The price is weak dark squares around Black\'s king (f6 and h6).',
        marks: ['g6', 'c2h7:red'],
      },
      {
        san: 'Bh6',
        why: 'Use the weakened squares: the bishop attacks the f8-rook and settles right next to Black\'s king.',
        ideas: ['initiative'],
        marks: ['h6f8'],
      },
      {
        san: 'Re8',
        why: 'The rook moves out of the bishop\'s way.',
      },
      {
        san: 'Rad1',
        why: 'Your last piece joins: one rook on the e-file, one behind the d-pawn. Everything is ready for the d4–d5 break when the moment comes.',
        ideas: ['pawn-break', 'iqp'],
        marks: ['d1d4', 'd4d5'],
        deeper:
          'Why is d4–d5 the key move with an isolated pawn? The pawn can never be defended by another pawn, so standing still it slowly becomes a target. Pushed at the right moment, it trades itself for Black\'s e6-pawn and opens the d- and e-files, exactly where your rooks are waiting. Push it when your pieces are all developed and pointing at Black\'s king, as here.',
      },
    ],
  },

  // ---------------------------------------------------------------- 5...Bg4: the pin
  {
    id: 'd5-bg4',
    name: '5...Bg4: the pin on f3',
    kind: 'branch',
    from: { line: 'main', ply: 9 },
    often: 'common',
    summary:
      'Black pins your f3-knight with 5...Bg4: you break the pin with Be2, guard d4 with Be3, and after ...cxd4 cxd4 your Nc3 hits the queen.',
    plan:
      'You have the same isolated d-pawn as in the main line, with the bishop on e2 instead of d3: a little less attack, a little more safety. Put the rooks on d1 and c1, keep the queen on b3 where it watches b7 and d5, and look for Ne5 (trading off Black\'s pinning bishop) or the d4–d5 break. Keep pieces on the board. Black wants to blockade d5 with a knight, trade pieces and attack d4 with ...Rfd8 and ...Rac8.',
    moves: [
      {
        san: 'Bg4',
        why: 'Black develops the bishop with a pin: your f3-knight, one of d4\'s defenders, can\'t move without exposing your queen.',
        ideas: ['pin'],
        marks: ['g4d1:red', 'f3d4'],
      },
      {
        san: 'Be2',
        why: 'Break the pin at once: the bishop steps in between the knight and your queen. Now the knight can move again, and you are ready to castle.',
        ideas: ['pin', 'development'],
        marks: ['e2f3'],
        whyNot: [
          {
            san: 'dxc5',
            alsoGood: true,
            text: 'The engine likes it slightly: you take the c5-pawn and offer a queen trade on d1. It is fine, but it gives up your d4-pawn, the centre this whole opening is about.',
          },
          {
            san: 'Bc4',
            text: 'The bishop attacks the queen but is not protected: 6...Qxc4 and you are a piece down.',
          },
        ],
      },
      {
        san: 'e6',
        why: 'Black opens the f8-bishop and covers d5 with a pawn.',
        ideas: ['development'],
        marks: ['e6d5'],
      },
      {
        san: 'h3',
        why: 'Ask the bishop a question: go back to h5 and keep the pin, or take on f3 and give up the bishop.',
        marks: ['h3g4'],
        whyNot: [
          {
            san: 'O-O',
            alsoGood: true,
            text: 'Also good: castle first and play h3 later. h3 now has a point: if Black takes on f3, your bishop takes back with tempo on the queen (see "7...Bxf3? your bishop takes with tempo").',
          },
        ],
      },
      {
        san: 'Bh5',
        why: 'Black keeps the bishop and the pin.',
        ideas: ['pin'],
        marks: ['h5f3:red'],
      },
      {
        san: 'O-O',
        why: 'Castle. Your king is safe, and the e2-bishop guards the knight, so the pin is harmless.',
        ideas: ['castle'],
      },
      {
        san: 'Nc6',
        why: 'Black brings the knight out and adds pressure to d4.',
        ideas: ['development'],
        marks: ['c6d4:red', 'c5d4:red', 'd5d4:red'],
      },
      {
        san: 'Be3',
        why: 'Develop the bishop to defend d4. Your f3-knight is pinned, so it is a shaky defender: the bishop makes d4 solid.',
        ideas: ['development'],
        marks: ['e3d4', 'f3d4'],
      },
      {
        san: 'cxd4',
        why: 'Black trades on d4.',
        ideas: ['iqp'],
      },
      {
        san: 'cxd4',
        why: 'Take back toward the centre: you get the isolated d-pawn and the c3-square for your knight, as in the main line.',
        ideas: ['iqp', 'center'],
        marks: ['d4', 'b1c3'],
        whyNot: [
          {
            san: 'Nxd4',
            alsoGood: true,
            text: 'Also good: you keep the c3-pawn and avoid the isolated pawn, but the game becomes quiet and the bishop on h5 is free of its job.',
          },
        ],
      },
      {
        san: 'Be7',
        why: 'Black develops and gets ready to castle.',
        ideas: ['castle'],
      },
      {
        san: 'Nc3',
        why: 'Develop with tempo: the knight attacks the queen.',
        ideas: ['tempo', 'early-queen'],
        marks: ['c3d5'],
      },
      {
        san: 'Qd6',
        why: 'The queen steps back to d6, where it still looks at d4 and down the diagonal toward h2.',
        marks: ['d6d4:red', 'd6h2:red'],
      },
      {
        san: 'Qb3',
        why: 'Your queen attacks b7 and looks along the diagonal at d5, the square in front of your pawn.',
        ideas: ['initiative'],
        marks: ['b3b7', 'b3d5'],
        whyNot: [
          {
            san: 'Rc1',
            alsoGood: true,
            text: 'Just as good: the rook takes the open c-file first. You will usually play both moves.',
          },
        ],
      },
      {
        san: 'O-O',
        why: 'Black castles. Taking b7 now is possible, but after ...Rfb8 Black\'s rooks get the b-file and the engine calls it equal: you keep improving instead.',
        ideas: ['castle'],
      },
      {
        san: 'Rfd1',
        why: 'The rook goes behind the d-pawn: it guards d4 and supports d4–d5 later.',
        ideas: ['iqp', 'pawn-break'],
        marks: ['d1d4', 'd4d5'],
      },
    ],
  },
  {
    id: 'd5-trap-bxf3',
    name: '7...Bxf3? your bishop takes with tempo',
    kind: 'trap',
    from: { line: 'd5-bg4', ply: 13 },
    summary: 'Black gives up the bishop with 7...Bxf3?, and your Bxf3 hits the queen and b7: you win a pawn.',
    plan:
      'You are a clean pawn up (engine: about +1.8) and have the bishop pair. Castle, bring the rooks to the centre and trade pieces: in an endgame the extra pawn counts more and more. Keep the a6-bishop safe from ...Nb8 or ...Nc5.',
    moves: [
      {
        san: 'Bxf3',
        mistake: true,
        why: 'Black takes the knight to "save" the bishop. But it removes a piece that was blocking your e2-bishop.',
        marks: ['g4f3'],
      },
      {
        san: 'Bxf3',
        why: 'Take back with tempo: your bishop attacks the queen on d5, and behind it, the b7-pawn.',
        ideas: ['tempo', 'early-queen'],
        marks: ['f3d5', 'f3b7'],
      },
      {
        san: 'Qd7',
        why: 'The queen moves and keeps an eye on b7 from d7.',
        marks: ['d7b7'],
      },
      {
        san: 'dxc5',
        why: 'Take a pawn first. If Black takes back, the d-file opens and your queen faces Black\'s queen.',
        marks: ['d4c5', 'd1d7'],
      },
      {
        san: 'Bxc5',
        why: 'Black takes back with the bishop.',
      },
      {
        san: 'Qxd7+',
        why: 'Trade queens: now the queen on d7 no longer guards b7.',
        ideas: ['trades'],
        marks: ['f3b7'],
      },
      {
        san: 'Nbxd7',
        why: 'Black takes back.',
      },
      {
        san: 'Bxb7',
        why: 'The b7-pawn is free: your bishop takes it and attacks the a8-rook.',
        marks: ['b7a8'],
      },
      {
        san: 'Rb8',
        why: 'The rook moves away and attacks your bishop.',
        marks: ['b8b7:red'],
      },
      {
        san: 'Ba6',
        why: 'The bishop steps aside to a6, where it is safe. You are a pawn up.',
        marks: ['a6'],
      },
    ],
  },
  {
    id: 'd5-trap-queen',
    name: '11...Bxf3? the forgotten queen',
    kind: 'trap',
    from: { line: 'd5-bg4', ply: 21 },
    summary: 'Black answers Nc3 with 11...Bxf3?, forgetting that the queen is attacked: don\'t take back on f3, take the queen with Nxd5.',
    plan:
      'You have a queen for two minor pieces (engine: about +3). Put your rooks on the open files, keep your king safe, and trade pieces: every trade leaves Black fewer pieces to defend against your queen. Use the queen against loose pawns, and don\'t let Black\'s minor pieces team up against your king.',
    moves: [
      {
        san: 'Bxf3',
        mistake: true,
        why: 'Black takes your knight, thinking only about the pin. But your Nc3 had just attacked the queen, and it is still attacked.',
        marks: ['h5f3', 'c3d5'],
      },
      {
        san: 'Nxd5',
        why: 'Take the queen! Before you take back on autopilot, always ask what the opponent left hanging.',
        marks: ['c3d5'],
        whyNot: [
          {
            san: 'Bxf3',
            text: 'The automatic recapture throws the win away: the queen escapes and material is level. Black\'s queen was the bigger prize.',
          },
        ],
      },
      {
        san: 'Bxd5',
        why: 'Black takes your knight back with the bishop from f3. Count it up: you lost two knights, Black lost the queen.',
        marks: ['f3d5'],
      },
      {
        san: 'Rc1',
        why: 'Put a rook on the open c-file. You have a queen against two minor pieces.',
        ideas: ['half-open-file'],
        marks: ['c1c6'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'Bf3',
        why: 'Challenge Black\'s strong bishop on d5: trading it leaves Black with fewer pieces to fight your queen.',
        ideas: ['trades'],
        marks: ['f3d5'],
      },
    ],
  },

  // ---------------------------------------------------------------- 5...Nc6
  {
    id: 'd5-nc6',
    name: '5...Nc6: the knight hits d4',
    kind: 'branch',
    from: { line: 'main', ply: 9 },
    often: 'common',
    summary:
      'Black adds a knight to the attack on d4: you develop with Be2, take back cxd4 after the trade, and hit the queen with Nc3.',
    plan:
      'The isolated d-pawn again. Your setup: Bg5 against the f6-knight (the guard of d5 and h7), rooks on c1 and d1 or e1, the queen on d3 or e2, and a knight jump to e5 or b5. Keep pieces on and wait for the right moment for d4–d5. If Black plays ...Bg4 at some point, it is the pin from "5...Bg4: the pin on f3": the e2-bishop already deals with it.',
    moves: [
      {
        san: 'Nc6',
        why: 'Black develops the knight and hits d4 at once: three attackers (the c5-pawn, the knight and the queen) against your three defenders.',
        ideas: ['development'],
        marks: ['c6d4:red', 'c5d4:red', 'd5d4:red'],
      },
      {
        san: 'Be2',
        why: 'A calm developing move: the bishop gets out of the way for castling and already stands ready against a ...Bg4 pin.',
        ideas: ['development'],
        marks: ['e2f3'],
        whyNot: [
          {
            san: 'dxc5',
            alsoGood: true,
            text: 'The engine\'s slight favourite: you take a pawn and offer a queen trade. It is fine, but you give up the centre pawn that 2.c3 was played for.',
          },
          {
            san: 'Bc4',
            text: 'The bishop attacks the queen but is not protected: 6...Qxc4 and you are a piece down.',
          },
        ],
      },
      {
        san: 'cxd4',
        why: 'Black trades on d4.',
        ideas: ['iqp'],
      },
      {
        san: 'cxd4',
        why: 'Take back toward the centre: the isolated d-pawn, and the c3-square free for the knight.',
        ideas: ['iqp', 'center'],
        marks: ['d4', 'b1c3'],
      },
      {
        san: 'e6',
        why: 'Black opens the f8-bishop and covers d5 with a pawn.',
        ideas: ['development'],
        marks: ['e6d5'],
      },
      {
        san: 'Nc3',
        why: 'Develop with tempo: the knight attacks the queen. Your d4-pawn is safe because the f3-knight guards it.',
        ideas: ['tempo', 'early-queen'],
        marks: ['c3d5', 'f3d4'],
        deeper:
          'Nc3 is only good once d4 has enough defenders. In the move order 4...cxd4 5.cxd4 Nc6, the natural 6.Nc3? hits the queen, but d4 is guarded only by your queen and Black simply takes it: 6...Qxd4 7.Qxd4 Nxd4, and you are a pawn down. Play Nf3 first, then Nc3.',
      },
      {
        san: 'Qd6',
        why: 'The queen steps back to d6, still watching d4.',
        marks: ['d6d4:red'],
      },
      {
        san: 'O-O',
        why: 'Castle. Your king is safe and you are ready to bring the dark-squared bishop out.',
        ideas: ['castle'],
      },
      {
        san: 'Be7',
        why: 'Black develops and gets ready to castle.',
        ideas: ['castle'],
      },
      {
        san: 'Bg5',
        why: 'Develop the bishop with pressure on the f6-knight: that knight guards d5 and h7, the two key squares in this structure.',
        ideas: ['development'],
        marks: ['g5f6', 'f6d5', 'f6h7'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'Rc1',
        why: 'The rook takes the open c-file, where it eyes the c6-knight and the c7-square.',
        ideas: ['half-open-file'],
        marks: ['c1c6', 'c1c7'],
      },
    ],
  },

  // ---------------------------------------------------------------- 2...d5: traps
  {
    id: 'd5-trap-nxd4',
    name: '8...Nxd4? the poisoned d4-pawn',
    kind: 'trap',
    from: { line: 'main', ply: 15 },
    summary:
      'Black grabs your isolated pawn with 8...Nxd4?: after 9.Nxd4 Qxd4, the check 10.Bb5+ uncovers your queen on Black\'s queen.',
    plan:
      'You have won the queen for a bishop (engine: about +5.7). Finish your development (Be3, Rd1, Rc1), keep your king safe and trade pieces. The fewer pieces Black has, the less it can do against a queen.',
    moves: [
      {
        san: 'Nxd4',
        mistake: true,
        why: 'The isolated pawn looks weak, and Black grabs it. But it is guarded in a hidden way: your queen on d1 looks down the d-file, behind the d3-bishop.',
        marks: ['c6d4', 'd1d4:red'],
      },
      {
        san: 'Nxd4',
        why: 'Take the knight. If Black takes back with the queen, it will stand on the d-file, in front of your queen.',
        marks: ['f3d4'],
      },
      {
        san: 'Qxd4',
        why: 'Black takes back and thinks it has won a pawn.',
      },
      {
        san: 'Bb5+',
        why: 'A discovered attack: the bishop gives check, and by moving it uncovers your queen on d1, which now attacks Black\'s queen on d4. Black must answer the check first.',
        ideas: ['discovered-attack'],
        marks: ['b5e8', 'd1d4'],
        deeper:
          'This is the hidden strength of the bishop on d3 in front of your queen: as soon as the bishop moves with a threat of its own, the queen behind it attacks down the d-file. Before taking a pawn on the d-file, Black should have asked what stands behind it.',
      },
      {
        san: 'Bd7',
        why: 'Black blocks the check.',
      },
      {
        san: 'Qxd4',
        why: 'Take the queen.',
        marks: ['d1d4'],
      },
      {
        san: 'Bxb5',
        why: 'Black takes your bishop back.',
      },
      {
        san: 'Nc3',
        why: 'Develop with tempo: the knight attacks the b5-bishop.',
        ideas: ['tempo', 'development'],
        marks: ['c3b5'],
      },
      {
        san: 'Bc6',
        why: 'The bishop retreats.',
      },
      {
        san: 'Be3',
        why: 'Finish developing. You have a queen for a bishop.',
        ideas: ['development'],
      },
    ],
  },
  {
    id: 'd5-trap-bc4',
    name: '6.Bc4?? chasing the queen with a loose bishop',
    kind: 'trap',
    from: { line: 'main', ply: 10 },
    summary: 'Attacking the d5-queen with 6.Bc4?? just loses the bishop: the queen takes it.',
    plan:
      'Don\'t do this! A queen in the centre is a target, but only for a piece that is protected, or a pawn. In the Alapin the right way to chase it is Nc3 after ...cxd4 cxd4, when the knight is defended by the b-pawn. Here you are a piece down (engine: about −5.6).',
    moves: [
      {
        san: 'Bc4',
        mistake: true,
        why: 'It looks like development with tempo, but the queen on d5 attacks c4 too, and nothing protects your bishop.',
        marks: ['f1c4', 'd5c4:red'],
      },
      {
        san: 'Qxc4',
        why: 'Black simply takes the bishop.',
        marks: ['d5c4:red'],
      },
      {
        san: 'Na3',
        why: 'The best you can do: develop with tempo on the queen. But a piece is a piece.',
        marks: ['a3c4'],
      },
      {
        san: 'Qa6',
        why: 'The queen escapes. Black is a piece up.',
      },
    ],
  },

  // ---------------------------------------------------------------- 2...Nf6
  {
    id: 'nf6',
    name: '2...Nf6: 3.e5 and the knight on d5',
    kind: 'branch',
    from: { line: 'main', ply: 3 },
    often: 'very common',
    summary:
      'Black attacks e4 with 2...Nf6: you push 3.e5, build the c3–d4 centre, chase the d5-knight with Bc4 and pin the c6-knight with Bb5.',
    plan:
      'Your d4-pawn is isolated again (no c- or e-pawns beside it), but with fewer pieces on the board, so play actively. Bh6 and Qg4 against Black\'s king, Rad1 or Rfd1, and a knight to e4 (heading for d6 or f6). Black\'s doubled c-pawns are a long-term target for your rooks on the c-file. Black wants ...Nd5 (the blockade square) and ...Rab8 against b2.',
    moves: [
      {
        san: 'Nf6',
        why: 'Black attacks e4 at once, using the drawback of 2.c3: you can\'t defend it with Nc3.',
        marks: ['f6e4:red'],
      },
      {
        san: 'e5',
        why: 'Push with tempo: the knight is attacked and must move again. The e5-pawn also takes d6 and f6 away from Black\'s pieces and gives you space.',
        ideas: ['tempo', 'space'],
        marks: ['e5f6', 'e5d6'],
        whyNot: [
          {
            san: 'Bd3',
            text: 'It defends e4, but the bishop blocks your d-pawn, the pawn the whole 2.c3 plan is about.',
          },
        ],
      },
      {
        san: 'Nd5',
        why: 'The best square: central, and safe for now because no pawn can attack it.',
        marks: ['d5'],
        deeper:
          'Black\'s other knight moves are worse. 3...Ng4?? just hangs to Qxg4, and 3...Ne4? has no way back: 4.d3 traps it (the same trap as in your Italian course, "3...Ne4? the trapped knight").',
      },
      {
        san: 'd4',
        why: 'Build the big centre that 2.c3 prepared. If Black takes on d4, you can take back with the c-pawn.',
        ideas: ['center'],
        marks: ['c3d4', 'd4c5'],
        whyNot: [
          {
            san: 'Nf3',
            alsoGood: true,
            text: 'Also good and often played: develop first, push d4 next move.',
          },
          {
            san: 'c4',
            text: 'It chases the knight, but your d-pawn loses its support and d4 becomes a hole. After 4...Nb4 the knight eyes d3 and c2, and Black is better.',
          },
        ],
      },
      {
        san: 'cxd4',
        why: 'Black trades the c-pawn for your d-pawn: a side pawn for a central one.',
        marks: ['c5d4'],
      },
      {
        san: 'Nf3',
        why: 'Develop first: the knight guards e5 and attacks d4. You will take back on d4 next move.',
        ideas: ['development'],
        marks: ['f3e5', 'f3d4'],
        whyNot: [
          {
            san: 'cxd4',
            alsoGood: true,
            text: 'Just as good, and usually the same position after ...d6, Nf3 and ...Nc6.',
          },
        ],
      },
      {
        san: 'Nc6',
        why: 'Black develops and puts another piece on your e5-pawn and the d4-square.',
        ideas: ['development'],
        marks: ['c6e5:red', 'c6d4:red'],
      },
      {
        san: 'cxd4',
        why: 'Take back toward the centre: pawns on d4 and e5, lots of space.',
        ideas: ['center', 'space'],
        marks: ['d4', 'e5'],
        whyNot: [
          {
            san: 'Bc4',
            alsoGood: true,
            text: 'Also fine: chase the knight first and take on d4 later. But don\'t follow it with Bxf7+, see "7.Bxf7+? the Italian habit that fails".',
          },
        ],
      },
      {
        san: 'd6',
        why: 'Black attacks e5. A big pawn centre is strong but also a target: Black wants to break it before you finish developing.',
        ideas: ['pawn-break'],
        marks: ['d6e5:red'],
      },
      {
        san: 'Bc4',
        why: 'Develop with a threat: the bishop attacks the d5-knight, so Black must spend another move on it.',
        ideas: ['tempo', 'development'],
        marks: ['c4d5'],
        deeper:
          'Black\'s queen check 7...Qa5+?, hoping to win time, is a mistake here: the queen is the only piece guarding the d5-knight, and 8.Bd2! hits it. See "7...Qa5+? 8.Bd2! the overworked queen".',
      },
      {
        san: 'Nb6',
        why: 'The knight retreats and attacks your bishop in return.',
        marks: ['b6c4:red'],
      },
      {
        san: 'Bb5',
        why: 'Pin the c6-knight to Black\'s king. That knight is one of Black\'s attackers on d4 and e5, so the pin takes the sting out of Black\'s pressure.',
        ideas: ['pin'],
        marks: ['b5c6', 'b5e8'],
        whyNot: [
          {
            san: 'Bb3',
            alsoGood: true,
            text: 'The other main move, just as good: the bishop stays on the a2–g8 diagonal, aimed at f7.',
          },
        ],
      },
      {
        san: 'dxe5',
        why: 'Black takes on e5 and opens the d-file.',
        marks: ['d8d4:red'],
      },
      {
        san: 'Nxe5',
        why: 'Take back with the knight: it stands in the centre and adds a second attacker on the pinned c6-knight.',
        marks: ['e5c6', 'b5c6'],
      },
      {
        san: 'Bd7',
        why: 'Black breaks the pin by putting the bishop between the knight and the king.',
        ideas: ['pin'],
        marks: ['d7c6'],
      },
      {
        san: 'Nxd7',
        why: 'Trade the knight for Black\'s bishop. After ...Qxd7, Black\'s queen stands behind the c6-knight, so that knight is pinned again, this time to the queen.',
        ideas: ['pin', 'trades'],
        marks: ['b5c6', 'c6d7'],
        whyNot: [
          {
            san: 'Nc3',
            alsoGood: true,
            text: 'Also good: develop first and keep the tension. The trade on d7 is simpler.',
          },
        ],
      },
      {
        san: 'Qxd7',
        why: 'Black takes back with the queen.',
        marks: ['d7c6'],
      },
      {
        san: 'Nc3',
        why: 'Develop the last knight. It guards d5 (Black\'s favourite square) and e4.',
        ideas: ['development'],
        marks: ['c3d5', 'c3e4'],
        deeper:
          'Black must not grab the d4-pawn now: 11...Nxd4?? moves the pinned knight, and 12.Bxd7+ takes the queen. See "11...Nxd4?? the pinned knight".',
      },
      {
        san: 'e6',
        why: 'Black opens the f8-bishop and gets ready to castle.',
        ideas: ['development'],
        marks: ['f8e7'],
      },
      {
        san: 'O-O',
        why: 'Castle. Your king is safe, and you can start using your space.',
        ideas: ['castle'],
      },
      {
        san: 'Be7',
        why: 'Black develops the bishop and prepares to castle.',
        ideas: ['castle'],
      },
      {
        san: 'Qg4',
        why: 'The queen attacks g7. Black has to castle (or defend g7), and the queen stands close to Black\'s king.',
        ideas: ['initiative'],
        marks: ['g4g7'],
        whyNot: [
          {
            san: 'Be3',
            alsoGood: true,
            text: 'Also good and calmer: develop the bishop to guard d4, and put a rook on c1.',
          },
        ],
      },
      {
        san: 'O-O',
        why: 'Black castles, and g7 is guarded by the king.',
        ideas: ['castle'],
      },
      {
        san: 'Bxc6',
        why: 'Trade the c6-knight, the piece that attacks d4. Now your d4-pawn is safe, and Black is left with doubled c-pawns.',
        ideas: ['trades'],
        marks: ['b5c6', 'c6d4:red'],
        whyNot: [
          {
            san: 'Bh6',
            text: 'It looks dangerous, but it leaves d4 hanging: 14...Qxd4. See "14.Bh6? attacking before guarding d4".',
          },
        ],
      },
      {
        san: 'bxc6',
        why: 'Black takes back with the pawn. Black\'s c-pawns are now doubled and the b-file is half-open.',
        marks: ['c6', 'c7'],
      },
    ],
  },
  {
    id: 'nf6-e6',
    name: '2...Nf6 with 5...e6: the solid setup',
    kind: 'branch',
    from: { line: 'nf6', ply: 9 },
    often: 'common',
    summary:
      'Black supports the d5-knight with ...e6: you take back cxd4, put the bishop on c4 and the queen on e2, and keep your e5-pawn and space.',
    plan:
      'Your centre (d4 and e5) gives you space on the kingside. Bring the knight to c3 (if Black takes it with ...Nxc3, bxc3 rebuilds a pawn centre), the queen to e4 or the bishop to d3 against h7, and the rooks to d1 and e1. If Black plays ...dxe5 and you take back dxe5, your e5-pawn cramps Black\'s kingside; watch for ...Qc7 and ...Nb4 attacking it and c2.',
    moves: [
      {
        san: 'e6',
        why: 'Black supports the d5-knight with a pawn and opens the f8-bishop. The setup looks like a French Defence.',
        ideas: ['development'],
        marks: ['e6d5', 'f8e7'],
      },
      {
        san: 'cxd4',
        why: 'Take back toward the centre: pawns on d4 and e5.',
        ideas: ['center', 'space'],
        marks: ['d4', 'e5'],
      },
      {
        san: 'd6',
        why: 'Black attacks e5, the pawn that gives you space.',
        ideas: ['pawn-break'],
        marks: ['d6e5:red'],
      },
      {
        san: 'Bc4',
        why: 'Develop the bishop to put pressure on the d5-knight. The knight is protected by e6, but if it ever moves, your bishop points straight at e6 and f7.',
        ideas: ['development'],
        marks: ['c4d5', 'c4f7'],
      },
      {
        san: 'Nc6',
        why: 'Black develops and adds pressure on d4 and e5.',
        ideas: ['development'],
        marks: ['c6d4:red', 'c6e5:red'],
      },
      {
        san: 'O-O',
        why: 'Castle before anything else. With the centre about to open, the king belongs on g1.',
        ideas: ['castle'],
      },
      {
        san: 'Be7',
        why: 'Black develops and prepares to castle.',
        ideas: ['castle'],
      },
      {
        san: 'Qe2',
        why: 'The queen backs up the e5-pawn along the e-file and guards the c4-bishop.',
        marks: ['e2e5', 'e2c4'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'Rd1',
        why: 'The rook guards d4 and gets ready for the opening of the d-file after ...dxe5 dxe5.',
        ideas: ['half-open-file'],
        marks: ['d1d4', 'd1d6'],
      },
    ],
  },

  // ---------------------------------------------------------------- 2...Nf6: traps
  {
    id: 'nf6-trap-nxd4',
    name: '11...Nxd4?? the pinned knight',
    kind: 'trap',
    from: { line: 'nf6', ply: 21 },
    summary: 'Black grabs d4 with the pinned c6-knight: 12.Bxd7+ takes the queen.',
    plan:
      'You have won the queen for a bishop (engine: about +9). Castle, develop the c1-bishop and trade pieces. With such a big lead, the simplest plan wins: stay safe and trade.',
    moves: [
      {
        san: 'Nxd4',
        mistake: true,
        why: 'Black takes the "free" pawn with the knight. But that knight was pinned: it was the only thing between your b5-bishop and Black\'s queen on d7.',
        ideas: ['pin'],
        marks: ['c6d4', 'b5d7:red'],
      },
      {
        san: 'Bxd7+',
        why: 'Take the queen, with check. When a pinned piece moves, whatever stood behind it is left hanging.',
        ideas: ['pin'],
        marks: ['b5d7'],
      },
      {
        san: 'Nxd7',
        why: 'Black takes your bishop back.',
      },
      {
        san: 'Qxd4',
        why: 'And take the knight on d4 too. You have a queen for a bishop.',
        marks: ['d1d4'],
      },
    ],
  },
  {
    id: 'nf6-trap-qa5',
    name: '7...Qa5+? 8.Bd2! the overworked queen',
    kind: 'trap',
    from: { line: 'nf6', ply: 13 },
    summary: 'Black checks with 7...Qa5+?, but the queen is the only guard of the d5-knight: 8.Bd2! hits it and Black\'s pieces get tangled.',
    plan:
      'You are a pawn up with a big lead in development (engine: about +3.5), and Black\'s king is still in the centre. Castle, play a3 to chase the b4-knight, and bring the rooks to c1 and d1. Keep the pieces active: Black is far behind.',
    moves: [
      {
        san: 'Qa5+',
        mistake: true,
        why: 'A check looks forcing, but the queen on a5 has a second job: along the fifth rank it is the only piece guarding the d5-knight, which your c4-bishop attacks.',
        marks: ['a5e1:red', 'a5d5', 'c4d5'],
      },
      {
        san: 'Bd2',
        why: 'Block the check and attack the queen at the same time. If the queen leaves the fifth rank, Bxd5 wins the knight.',
        ideas: ['tempo'],
        marks: ['d2a5', 'c4d5'],
        whyNot: [
          {
            san: 'Nc3',
            text: 'The knight blocks the check, but it is pinned to your king and only the b-pawn protects it: 8...Nxc3 and you lose a piece. See "8.Nc3?? the wrong piece blocks the check".',
          },
        ],
        deeper:
          'A piece with two jobs is "overworked": attack one job and the other falls. Black\'s queen had to give check and guard d5 at the same time. If Black answers 8...Qb6, 9.Bxd5 wins the knight.',
      },
      {
        san: 'Ndb4',
        why: 'The best Black has: the knight escapes and blocks the bishop\'s line to the queen. But now the knight on b4 and the queen on a5 stand on the same diagonal as your bishop.',
        marks: ['d2b4', 'b4a5'],
      },
      {
        san: 'Nc3',
        why: 'Develop with ideas: the knight eyes d5 and b5, and a3 next will chase the b4-knight.',
        ideas: ['development'],
        marks: ['c3d5', 'a2a3'],
      },
      {
        san: 'd5',
        why: 'Black attacks your c4-bishop and closes its diagonal.',
        marks: ['d5c4:red'],
      },
      {
        san: 'Nxd5',
        why: 'Take it anyway: the knight threatens Nc7+, forking the king and the a8-rook. Black can\'t take it: ...Nxd5 opens your d2-bishop\'s line to the queen (Bxa5), and ...Qxd5 runs into Bxd5.',
        ideas: ['initiative'],
        marks: ['d5c7', 'd5b4', 'c7a8'],
      },
      {
        san: 'e6',
        why: 'Black attacks your knight and covers d5.',
        marks: ['e6d5:red'],
      },
      {
        san: 'Ne3',
        why: 'The knight goes back to safety. You are a pawn up, and Black\'s queen and b4-knight still stand awkwardly.',
        marks: ['a2a3'],
      },
    ],
  },
  {
    id: 'nf6-trap-nc3',
    name: '8.Nc3?? the wrong piece blocks the check',
    kind: 'trap',
    from: { line: 'nf6-trap-qa5', ply: 14 },
    summary: 'Against 7...Qa5+, blocking with 8.Nc3?? loses a piece to 8...Nxc3: block with the bishop instead.',
    plan:
      'Don\'t do this! You are a piece down (engine: about −4). When a check comes on the a5–e1 diagonal, block with the piece that also attacks something (Bd2 hits the queen), and never with a piece that can simply be taken.',
    moves: [
      {
        san: 'Nc3',
        mistake: true,
        why: 'The knight blocks the check, but it is pinned to your king, and the d5-knight attacks it. Only the b2-pawn protects it.',
        marks: ['a5e1:red', 'd5c3:red'],
      },
      {
        san: 'Nxc3',
        why: 'Black takes the knight, and the c3-knight now attacks your queen. Taking back with bxc3 doesn\'t help: ...Qxc3+ forks your king, the a1-rook and the c4-bishop.',
        marks: ['d5c3:red'],
      },
    ],
  },
  {
    id: 'nf6-trap-bxf7',
    name: '7.Bxf7+? the Italian habit that fails',
    kind: 'trap',
    from: { line: 'nf6', ply: 10 },
    summary: 'After 6.Bc4 Nb6, the sacrifice 7.Bxf7+? just gives away the bishop: Black\'s king walks to g8 and is safe.',
    plan:
      'Don\'t do this! You gave a piece for a pawn (engine: about −3.7), and there is no attack: your queen and knight are not ready. Against a knight on b6 the bishop belongs on b3, keeping the diagonal to f7 for later.',
    moves: [
      {
        san: 'Bc4',
        why: 'Develop with tempo on the d5-knight, before taking back on d4.',
        ideas: ['tempo'],
        marks: ['c4d5'],
      },
      {
        san: 'Nb6',
        why: 'The knight retreats and attacks your bishop.',
        marks: ['b6c4:red'],
      },
      {
        san: 'Bxf7+',
        mistake: true,
        why: 'The habit from the Italian: f7 is weak, so you sacrifice there. But here no other piece is ready to follow up.',
        ideas: ['f7'],
        marks: ['c4f7'],
      },
      {
        san: 'Kxf7',
        why: 'Black takes the bishop with the king.',
      },
      {
        san: 'cxd4',
        why: 'The best you can do is take a pawn back and develop.',
        whyNot: [
          {
            san: 'Ng5+',
            text: 'The natural follow-up, but after 8...Kg8 there is nothing more: the king is safe on g8 and ...h6 will chase your knight away.',
          },
        ],
      },
      {
        san: 'd5',
        why: 'Black takes the centre and opens the c8-bishop.',
        marks: ['c8g4'],
      },
      {
        san: 'O-O',
        why: 'Castle. You have one pawn for the piece, and no attack.',
        ideas: ['castle'],
      },
      {
        san: 'Kg8',
        why: 'Black\'s king hides on g8. The h8-rook is stuck for a while, but Black is a whole piece up and the king is safe.',
      },
    ],
  },
  {
    id: 'nf6-trap-bh6',
    name: '14.Bh6? attacking before guarding d4',
    kind: 'trap',
    from: { line: 'nf6', ply: 26 },
    summary: 'Going for g7 with 14.Bh6? forgets the d4-pawn: 14...Qxd4 wins it and your attack is over.',
    plan:
      'Don\'t do this! You lost the d4-pawn and Black\'s queen is now active in the centre (engine: about −1.2). The lesson: before you attack, check what your pieces were guarding. The c6-knight was hitting d4, so trade it first with Bxc6, and then Bh6 is strong.',
    moves: [
      {
        san: 'Bh6',
        mistake: true,
        why: 'The bishop and queen both aim at g7, which looks frightening. But the pawn on d4 was only guarded by your queen, and Black\'s queen and knight attack it.',
        marks: ['h6g7', 'g4g7', 'c6d4:red', 'd7d4:red'],
      },
      {
        san: 'Qxd4',
        why: 'Black takes the pawn, and its queen now attacks yours along the fourth rank.',
        marks: ['d4g4:red'],
      },
      {
        san: 'Qg3',
        why: 'The best you can do: move the queen away from the attack and keep it on the g-file, aimed at g7.',
        marks: ['g3g7'],
      },
      {
        san: 'Bf6',
        why: 'Black guards g7 with the bishop. You are a pawn down, and the attack has stopped.',
        marks: ['f6g7'],
      },
    ],
  },
];
