// Black's other second moves after 1.d4 d5 2.c4 (everything except 2...e6).
// See queens-gambit.ts and types.ts for the format.
import type { Line } from './types.ts';

export const d5Lines: Line[] = [
  // ---------------------------------------------------------------- Queen's Gambit Accepted
  {
    id: 'qga',
    name: "2...dxc4 Queen's Gambit Accepted",
    kind: 'branch',
    from: { line: 'main', ply: 3 },
    summary:
      'Black takes the pawn but can\'t keep it: play e3 and Bxc4, castle, and you often get an isolated d4-pawn with free, active pieces.',
    moves: [
      {
        san: 'dxc4',
        why: 'Black takes the gambit pawn. In return Black gives up the centre: there is no black pawn on d5 any more, so your e-pawn can come forward.',
        ideas: ['gambit', 'center'],
        marks: ['e2e4'],
        deeper:
          'The Queen\'s Gambit Accepted is a serious, solid defence, not a beginner\'s greed. Black doesn\'t try to keep the pawn: the idea is to let you win it back with Bxc4, which costs you a move, and use that time to hit your centre with ...c5. Black ends up with no pawn in the centre, but no weaknesses either.',
      },
      {
        san: 'e3',
        why: 'Opens the diagonal of the f1-bishop, which will take back on c4. It also keeps d4 firmly protected.',
        ideas: ['development', 'gambit'],
        marks: ['f1c4'],
        whyNot: [
          {
            san: 'e4',
            alsoGood: true,
            text: 'Grabs the whole centre at once and is just as good, but Black hits it right away with ...e5 or ...Nf6 and ...c5, and you need to know more theory. e3 is calmer: first win the pawn back, then push e4 later.',
          },
        ],
      },
      {
        san: 'Nf6',
        why: 'Develops and keeps an eye on e4, so you can\'t easily push your e-pawn two squares.',
        ideas: ['development'],
        marks: ['f6e4:red'],
      },
      {
        san: 'Bxc4',
        why: 'Wins the pawn back. Material is equal, and your bishop stands on a fine diagonal pointing at f7.',
        ideas: ['development'],
        marks: ['c4f7'],
      },
      {
        san: 'e6',
        why: 'Opens the f8-bishop and prepares ...c5. Black\'s light-squared bishop is shut in, but here, with no pawn on d5, it can come out later on b7.',
        ideas: ['development'],
        marks: ['f8c5'],
      },
      {
        san: 'Nf3',
        why: 'Develops toward the centre, covers e5 and gets ready to castle.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'c5',
        why: 'The key move of the QGA: Black attacks d4, your last pawn in the centre. Black wants to trade it off so the position opens up evenly.',
        ideas: ['counter-center'],
        marks: ['c5d4:red'],
      },
      {
        san: 'O-O',
        why: 'King safety first. The centre is about to open, so it\'s good to have your king tucked away before the pawns start trading.',
        ideas: ['castle'],
      },
      {
        san: 'a6',
        why: 'Prepares ...b5, to gain space on the queenside and chase your bishop from c4.',
        marks: ['b7b5:red', 'b5c4:red'],
      },
      {
        san: 'Bb3',
        why: 'Steps back before ...b5 comes with tempo. On b3 the bishop still aims at e6 and f7 and is safe from Black\'s pawns.',
        marks: ['b3f7', 'b3e6'],
        whyNot: [
          {
            san: 'a4',
            alsoGood: true,
            text: 'Stops ...b5 for good, also a fine move. The price is a hole on b4 for Black\'s pieces. Bb3 keeps your pawns where they are.',
          },
        ],
      },
      {
        san: 'cxd4',
        why: 'Black trades on d4. After you take back with the e-pawn, your d4-pawn has no neighbours on the c- or e-file: it\'s an isolated queen pawn (IQP).',
        ideas: ['iqp'],
        marks: ['d4'],
      },
      {
        san: 'exd4',
        why: 'Take back with the pawn. The d4-pawn is isolated, but it gives you space and the e5 square, and the e-file is open for your rook.',
        ideas: ['iqp'],
        marks: ['d4e5', 'e1e8'],
      },
      {
        san: 'Nc6',
        why: 'Develops and puts pressure on d4, the IQP. Black\'s plan is to blockade it and attack it.',
        ideas: ['iqp'],
        marks: ['c6d4:red'],
      },
      {
        san: 'Nc3',
        why: 'Develops the last minor piece toward the centre. It eyes d5 and supports the push d4–d5, which is the IQP\'s favourite break.',
        ideas: ['development', 'iqp'],
        marks: ['c3d5', 'd4d5'],
      },
      {
        san: 'Be7',
        why: 'Black develops quietly and prepares to castle. Black will put a piece on d5, in front of your pawn.',
        ideas: ['castle'],
        marks: ['d5:red'],
      },
    ],
    plan: 'This is an IQP middlegame: use your activity before Black can blockade d4. Bring the rooks to e1 and d1 (or c1), the c1-bishop to g5 to pressure f6, and look for Ne5 or the break d4–d5 to open lines toward Black\'s king. Avoid trades: every trade makes your isolated pawn weaker and Black\'s endgame better.',
  },
  {
    id: 'qga-b5',
    name: "2...dxc4 3.e3 b5? Holding the pawn",
    kind: 'trap',
    from: { line: 'qga', ply: 5 },
    summary:
      'Black defends the extra pawn with ...b5 and ...c6: open the a-file with a4 and axb5, and if Black takes back with the c-pawn, Qf3 hits the a8-rook down the long diagonal.',
    moves: [
      {
        san: 'b5',
        why: 'Black tries to keep the extra pawn by defending c4 with another pawn. It looks solid, but it loosens Black\'s queenside.',
        ideas: ['gambit'],
        marks: ['b5c4'],
      },
      {
        san: 'a4',
        why: 'Hits the pawn that holds c4. If b5 falls, c4 falls with it.',
        ideas: ['pawn-break'],
        marks: ['a4b5'],
      },
      {
        san: 'c6',
        why: 'Black defends b5 with another pawn. Now there are three black pawns in a row (c6, b5, c4), but they leave the long a8–h1 diagonal very thin.',
        marks: ['c6b5'],
      },
      {
        san: 'axb5',
        why: 'Trade on b5. Your rook on a1 now looks straight up the open a-file at Black\'s rook on a8.',
        ideas: ['half-open-file'],
        marks: ['a1a8'],
      },
      {
        san: 'cxb5',
        why: 'Black takes back to keep the pawn chain. But now the c6 square is empty, and the long diagonal from f3 to a8 is open.',
        mistake: true,
        marks: ['f3a8:red'],
      },
      {
        san: 'Qf3',
        why: 'The point: the queen attacks the a8-rook down the long diagonal, while your a1-rook attacks it down the file. Black can\'t save everything and loses material.',
        ideas: ['gambit'],
        marks: ['f3a8', 'a1a8'],
        deeper:
          'Black\'s rook on a8 is attacked twice (by your queen and your rook) and the a-file and the diagonal can\'t both be blocked. A typical try is ...Nc6, but then Qxc6+ wins the knight with check. This is why "the gambit pawn can\'t be kept": ...b5 and ...c6 leave the queenside full of holes.',
      },
    ],
    plan: 'Win the material: take on a8 or on c6, depending on how Black defends, then develop normally (Bxc4 soon wins back the c4-pawn too). Black\'s queenside pawns are broken and your pieces are already pointing at them.',
  },
  {
    id: 'qga-early-b5',
    name: "2...dxc4: 6...b5? without ...a6",
    kind: 'trap',
    from: { line: 'qga', ply: 11 },
    summary:
      'Black plays ...b5 to chase your c4-bishop but forgot ...a6 first: Bxb5+ simply takes the pawn, with check.',
    moves: [
      {
        san: 'b5',
        why: 'Black wants to chase your bishop and grab space, the usual QGA plan. But without ...a6 first, nothing protects the b5-pawn.',
        mistake: true,
        marks: ['c4b5'],
      },
      {
        san: 'Bxb5+',
        why: 'Takes the free pawn with check. This is why Black normally plays ...a6 before ...b5.',
        ideas: ['tempo'],
        marks: ['b5e8'],
      },
      {
        san: 'Bd7',
        why: 'Black blocks the check and offers to trade bishops.',
        marks: ['d7b5:red'],
      },
      {
        san: 'Be2',
        why: 'Keep the bishop and the extra pawn: step back to safety instead of trading. Your king is already castled and your position is solid.',
        ideas: ['development'],
        marks: ['b5e2'],
      },
      {
        san: 'cxd4',
        why: 'Black opens the centre to get some activity for the pawn.',
        marks: ['c5d4'],
      },
      {
        san: 'Nxd4',
        why: 'Take back with the knight: it is strong in the centre, and you avoid an isolated pawn. You are simply a pawn up.',
        ideas: ['center'],
        marks: ['d4'],
      },
    ],
    plan: 'You are a clean pawn up with no weaknesses. Finish developing (Nc3 or b3 and Bb2, Qd3 or Qc2, Rd1), trade pieces when you can, and use your extra queenside pawn in the endgame.',
  },

  // ---------------------------------------------------------------- Slav Defence
  {
    id: 'slav',
    name: '2...c6 Slav Defence',
    kind: 'branch',
    from: { line: 'main', ply: 3 },
    summary:
      'Black defends d5 with the c-pawn to get the c8-bishop out before ...e6: develop with Nf3, Nc3, a4, e3 and Bxc4, castle, and push e4 for a big centre.',
    moves: [
      {
        san: 'c6',
        why: 'The Slav: Black defends d5 with the c-pawn instead of the e-pawn. That keeps the c8-bishop\'s diagonal open, so it can come out to f5 or g4 before Black plays ...e6.',
        ideas: ['bad-bishop'],
        marks: ['c6d5', 'c8f5'],
        deeper:
          'Compare with 2...e6: there the pawn on e6 shuts the c8-bishop in, and Black spends the whole opening trying to free it. In the Slav, Black first develops the bishop and only then plays ...e6, so the bishop ends up outside the pawn chain. The price is that ...c6 takes the knight\'s best square and makes ...c5 cost an extra move later.',
      },
      {
        san: 'Nf3',
        why: 'Develops and controls e5. Playing Nf3 before Nc3 keeps things flexible and stops ...e5 ideas.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Nf6',
        why: 'Black develops and adds a second defender to d5.',
        ideas: ['development'],
        marks: ['f6d5'],
      },
      {
        san: 'Nc3',
        why: 'Another piece on d5. Black now has to decide: defend d5 again, or take on c4.',
        ideas: ['development'],
        marks: ['c3d5'],
      },
      {
        san: 'dxc4',
        why: 'Black takes the pawn. In the Slav this is a real try to keep it: the pawn on c6 is ready to support ...b5.',
        ideas: ['gambit'],
        marks: ['b7b5:red'],
      },
      {
        san: 'a4',
        why: 'Stops ...b5, so Black can\'t defend the c4-pawn with pawns. You will win it back with e3 and Bxc4.',
        ideas: ['prophylaxis'],
        marks: ['a4b5'],
        whyNot: [
          {
            san: 'e3',
            alsoGood: true,
            text: 'Also playable, but then 5...b5 keeps the extra pawn for a while and you get a sharp fight where you must prove your compensation. a4 is simpler: stop ...b5 first, then play e3 and win the pawn back.',
          },
        ],
        deeper:
          'a4 costs a little: it weakens b4, and Black\'s pieces (a bishop or a knight from a6) will use that square. But it is the main line for a reason: without it Black keeps the pawn with ...b5, and you would be playing a real gambit.',
      },
      {
        san: 'Bf5',
        why: 'The point of the Slav: the c8-bishop comes out before ...e6. On f5 it watches e4 and stops your e-pawn from moving forward easily.',
        ideas: ['development', 'bad-bishop'],
        marks: ['f5e4:red', 'f5b1'],
      },
      {
        san: 'e3',
        why: 'Opens the diagonal for your f1-bishop, which will take back on c4. Your centre is a little smaller for now, but very solid.',
        ideas: ['development'],
        marks: ['f1c4'],
      },
      {
        san: 'e6',
        why: 'Now Black plays ...e6, with the bishop already outside the pawn chain. The f8-bishop is free too.',
        ideas: ['development'],
        marks: ['f8b4'],
      },
      {
        san: 'Bxc4',
        why: 'Wins the pawn back with a developing move. Material is equal and you are almost ready to castle.',
        ideas: ['development'],
        marks: ['c4e6'],
      },
      {
        san: 'Bb4',
        why: 'Pins your c3-knight against the king. That knight helps you push e4, so Black wants to slow that push down.',
        ideas: ['pin'],
        marks: ['b4e1:red', 'c3e4'],
      },
      {
        san: 'O-O',
        why: 'Castles and ends the pin: the knight is now pinned to nothing.',
        ideas: ['castle', 'pin'],
      },
      {
        san: 'Nbd7',
        why: 'Black develops and keeps an eye on e5, preparing to castle next.',
        ideas: ['development'],
        marks: ['d7e5'],
      },
      {
        san: 'Qe2',
        why: 'Prepares e4: the queen supports the e-pawn and gets off the d-file. It also connects your rooks.',
        ideas: ['center'],
        marks: ['e3e4', 'e2e4'],
      },
      {
        san: 'O-O',
        why: 'Black castles. Both kings are safe, and now the fight is about the centre.',
        ideas: ['castle'],
      },
      {
        san: 'e4',
        why: 'The pawn push you prepared. You take the centre with tempo: Black\'s bishop on f5 is attacked and has to move.',
        ideas: ['center', 'tempo'],
        marks: ['e4f5', 'e4e5'],
      },
    ],
    plan: 'Your pawns on d4 and e4 give you space. After the bishop moves (often to g6), keep developing: Rd1 behind the d-pawn and the c1-bishop to g5 or f4. Look for the push e4–e5 to kick the f6-knight and gain more space; Black will try to hit your centre with ...c5 or ...e5, so keep d4 well protected.',
  },

  // ---------------------------------------------------------------- Albin Countergambit
  {
    id: 'albin',
    name: '2...e5 Albin Countergambit',
    kind: 'branch',
    from: { line: 'main', ply: 3 },
    summary:
      'Black gives a pawn for a wedge on d4: take it with dxe5, then develop with Nf3, g3, Nbd2 and Bg2, and win the d4-pawn later.',
    moves: [
      {
        san: 'e5',
        why: 'A counter-gambit: Black offers a pawn to break your centre at once and get quick development.',
        ideas: ['gambit', 'counter-center'],
        marks: ['e5d4:red'],
        deeper:
          'The Albin is rare at top level because White can keep the extra pawn with careful development. At club level it is dangerous: Black\'s pawn on d4 cramps you, and there are traps (see the Lasker Trap) if you play on autopilot.',
      },
      {
        san: 'dxe5',
        why: 'Take the pawn. Black\'s centre pawn is gone, and your pawn on e5 takes the f6 square from Black\'s knight.',
        ideas: ['gambit'],
        marks: ['e5f6', 'e5d6'],
      },
      {
        san: 'd4',
        why: 'The point of the Albin: the pawn moves forward to d4, where it cramps your pieces. It takes away e3 and c3 from your knights and bishop.',
        ideas: ['space'],
        marks: ['d4e3:red', 'd4c3:red'],
      },
      {
        san: 'Nf3',
        why: 'Develops and defends the e5-pawn. It also keeps an eye on d4.',
        ideas: ['development'],
        marks: ['f3e5', 'f3d4'],
        whyNot: [
          {
            san: 'e3',
            text: 'Natural, but it walks into the Lasker Trap: 4...Bb4+ 5.Bd2 dxe3! and if 6.Bxb4?? exf2+ 7.Ke2 fxg1=N+!, a knight promotion with check. See the line "4.e3? The Lasker Trap".',
          },
        ],
      },
      {
        san: 'Nc6',
        why: 'Black develops and attacks the e5-pawn. Black wants it back to make up for the gambit.',
        ideas: ['development'],
        marks: ['c6e5:red'],
      },
      {
        san: 'g3',
        why: 'Prepares Bg2. The bishop on the long diagonal is your best piece in the Albin: it pressures b7 and the queenside, away from Black\'s d4-pawn.',
        ideas: ['fianchetto'],
        marks: ['g2b7'],
      },
      {
        san: 'Be6',
        why: 'Develops and covers c4 and d5. Black is getting ready to castle queenside and attack.',
        ideas: ['development'],
        marks: ['e6c4:red'],
      },
      {
        san: 'Nbd2',
        why: 'The knight can\'t go to c3 (the d4-pawn covers it), so it goes to d2, where it defends c4 and can later come to b3 to hit d4.',
        ideas: ['development'],
        marks: ['d2b3', 'b3d4'],
      },
      {
        san: 'Qd7',
        why: 'Black connects the rooks and gets ready to castle queenside, with the rook coming to d8 behind the d4-pawn.',
        ideas: ['castle'],
        marks: ['e8c8'],
      },
      {
        san: 'Bg2',
        why: 'Finishes the fianchetto. The bishop aims down the long diagonal at Black\'s queenside, where Black\'s king is going.',
        ideas: ['fianchetto'],
        marks: ['g2b7'],
      },
      {
        san: 'O-O-O',
        why: 'Black castles queenside: the rook is now on d8 behind the d4-pawn. The kings are on opposite sides, so both sides will attack.',
        ideas: ['castle'],
        marks: ['d8d4'],
      },
      {
        san: 'O-O',
        why: 'Your king is safe on the kingside. Now you can start your own attack against Black\'s king on c8.',
        ideas: ['castle'],
      },
    ],
    plan: 'You are a pawn up and Black\'s king is on the queenside, right in front of your Bg2. Attack it with pawns and pieces: a3, b4 and b5, Qa4, and a knight to b3. Keep the d4-pawn blocked; once your pieces are active you can win it with Nb3 and Rd1.',
  },
  {
    id: 'albin-lasker',
    name: '2...e5 Albin: 4.e3?! and the Lasker Trap',
    kind: 'trap',
    from: { line: 'albin', ply: 6 },
    summary:
      'Against the Albin, 4.e3?! is dubious and walks into a trap: after 4...Bb4+ 5.Bd2 dxe3 6.Bxb4?? exf2+ 7.Ke2 fxg1=N+! Black promotes to a knight with check and wins.',
    moves: [
      {
        san: 'e3',
        why: 'It looks natural: attack the d4-pawn and open the f1-bishop. But it opens the e-file and the e1–a5 diagonal toward your king. The engine calls it dubious: not a blunder yet, but it gives Black the chances.',
        dubious: true,
        marks: ['e3d4', 'b4e1:red'],
      },
      {
        san: 'Bb4+',
        why: 'Black checks your king. You have to block, and the e3-pawn is about to be taken with an attack on f2.',
        marks: ['b4e1:red'],
      },
      {
        san: 'Bd2',
        why: 'Blocks the check. It is the right move here: the mistake comes next.',
        marks: ['d2b4'],
      },
      {
        san: 'dxe3',
        why: 'Black takes on e3 and now threatens ...exf2+ and ...exd2+. Black ignores the attack on the b4-bishop.',
        marks: ['e3f2:red', 'e3d2:red'],
      },
      {
        san: 'Bxb4',
        why: 'Greedy: the bishop takes a bishop, but now f2 falls with check. The right move was 6.fxe3, taking the pawn.',
        mistake: true,
        marks: ['e3f2:red'],
      },
      {
        san: 'exf2+',
        why: 'The pawn takes with check. Your king must move, and the pawn is one step away from promoting on g1.',
        marks: ['f2g1:red'],
      },
      {
        san: 'Ke2',
        why: 'The king can\'t take on f2, because the d-file is open and ...Qxd1 would win your queen. So it steps to e2.',
        marks: ['d8d1:red'],
      },
      {
        san: 'fxg1=N+',
        why: 'The point: the pawn promotes to a KNIGHT, with check. A queen on g1 would just be taken by your rook, and there would be no check.',
        ideas: ['tempo'],
        marks: ['g1e2:red'],
        deeper:
          'This is one of the rare cases where promoting to a knight is the best move. Because it gives check, Black gains time; if you take the knight with Rxg1, then ...Bg4+ checks your king on e2 and wins the queen behind it on d1.',
      },
      {
        san: 'Ke1',
        why: 'The best of a bad bunch: taking the knight with Rxg1 loses the queen to ...Bg4+, and Kf2 loses it to ...Qxd1.',
        marks: ['c8g4:red'],
      },
      {
        san: 'Qh4+',
        why: 'Black\'s queen joins the attack with check. Your king is stuck in the middle, Black\'s knight on g1 is still alive, and Black is winning.',
        marks: ['h4e1:red'],
      },
    ],
    plan: 'Don\'t fall for it: against the Albin play 4.Nf3 (the main line). If you have already played 4.e3, then after 4...Bb4+ 5.Bd2 dxe3 take with the f-pawn, 6.fxe3, not with the bishop.',
  },

  // ---------------------------------------------------------------- Chigorin Defence
  {
    id: 'chigorin',
    name: '2...Nc6 Chigorin Defence',
    kind: 'branch',
    from: { line: 'main', ply: 3 },
    summary:
      'Black develops pieces fast instead of holding the centre with pawns: play Nf3 and cxd5, take back on f3 with the g-pawn, and enjoy the two bishops and a strong centre.',
    moves: [
      {
        san: 'Nc6',
        why: 'An unusual idea: Black defends nothing with pawns and develops pieces quickly to put pressure on d4. The knight blocks the c-pawn, so ...c6 or ...c5 are not possible for now.',
        ideas: ['development'],
        marks: ['c6d4:red'],
        deeper:
          'The Chigorin goes against the classical rules (don\'t block your c-pawn in a queen\'s pawn opening). In return Black gets fast development and often gives up a bishop for a knight to damage your pawns. It is a fighting choice, so simple, healthy development is the best answer.',
      },
      {
        san: 'Nf3',
        why: 'Develops and protects d4 a second time. It also stops ...e5, the pawn break Black needs.',
        ideas: ['development'],
        marks: ['f3d4', 'f3e5'],
      },
      {
        san: 'Bg4',
        why: 'Black pins your knight and plans to take it, to weaken your control of d4.',
        ideas: ['pin'],
        marks: ['g4d1:red'],
      },
      {
        san: 'cxd5',
        why: 'Trade the c-pawn for Black\'s d-pawn. Black\'s queen has to come out to take back, and you can gain time against it later.',
        ideas: ['center'],
        marks: ['c4d5'],
      },
      {
        san: 'Bxf3',
        why: 'Black gives up the bishop for the knight, so the queen can take back on d5 without being chased by Nc3 and with pressure on f3 and d4.',
        ideas: ['trades'],
      },
      {
        san: 'gxf3',
        why: 'Take back with the g-pawn. It looks ugly, but the pawn on f3 covers e4, the g-file opens for a rook, and you keep the d4-pawn defended by the queen.',
        ideas: ['center'],
        marks: ['f3e4', 'g1g8'],
      },
      {
        san: 'Qxd5',
        why: 'Black takes the pawn back. The queen is active in the centre, but it can be attacked.',
        marks: ['d5d4:red'],
      },
      {
        san: 'e3',
        why: 'Supports d4 with a pawn and opens the f1-bishop. Your centre is solid now.',
        ideas: ['center', 'development'],
        marks: ['e3d4'],
      },
      {
        san: 'e5',
        why: 'Black finally gets the central break, attacking d4 again.',
        ideas: ['counter-center'],
        marks: ['e5d4:red'],
      },
      {
        san: 'Nc3',
        why: 'Develops with tempo: the knight attacks the queen on d5.',
        ideas: ['tempo', 'development'],
        marks: ['c3d5'],
      },
      {
        san: 'Bb4',
        why: 'Black pins your knight to the king, so it can\'t really attack the queen.',
        ideas: ['pin'],
        marks: ['b4e1:red'],
      },
      {
        san: 'Bd2',
        why: 'Breaks the pin calmly and develops the last minor piece.',
        ideas: ['pin', 'development'],
        marks: ['d2c3'],
      },
      {
        san: 'Bxc3',
        why: 'Black gives up the second bishop too, to double your pawns.',
        ideas: ['trades'],
      },
      {
        san: 'bxc3',
        why: 'Take back toward the centre. Your pawns are a bit broken, but you have the two bishops against two knights, and the open b- and g-files for your rooks.',
        ideas: ['center'],
        marks: ['a1b8', 'f1a6'],
      },
    ],
    plan: 'Use the two bishops and the open files: Rb1 to press on b7, Rg1 against g7, and Bc4 or Be2 with Bd3. Keep the centre pawns (c3, d4, e3, f3) together; opening the position favours your bishops over Black\'s knights. Castle when it is safe, possibly queenside.',
  },

  // ---------------------------------------------------------------- Baltic Defence
  {
    id: 'baltic',
    name: '2...Bf5 Baltic Defence',
    kind: 'branch',
    from: { line: 'main', ply: 3 },
    summary:
      'Black develops the c8-bishop at once, which leaves b7 without a defender: take on d5, answer ...Bxb1 with Rxb1, and use the two bishops and the b-file against b7.',
    moves: [
      {
        san: 'Bf5',
        why: 'Black gets the "problem" bishop out before playing ...e6. The catch: that bishop was the only piece guarding b7.',
        ideas: ['bad-bishop', 'development'],
        marks: ['f5b1', 'b7:red'],
        deeper:
          'The Baltic has the same idea as the Slav (bishop out first), but without ...c6 the d5-pawn is weaker, and the b7-pawn is left undefended. Both your queen (Qb3) and, after a trade on b1, your rook can attack it.',
      },
      {
        san: 'cxd5',
        why: 'Take on d5. Black has to spend time winning the pawn back, and the c-file opens for you.',
        ideas: ['center', 'half-open-file'],
        marks: ['c4d5'],
        whyNot: [
          {
            san: 'Qb3',
            alsoGood: true,
            text: 'Attacks b7 and d5 at the same time, and is fine too, but Black has the sharp gambit 3...e5!? and you need to know what to do. Taking on d5 is simpler.',
          },
        ],
      },
      {
        san: 'Bxb1',
        why: 'Black takes your knight so that the queen can win back d5 without the knight on b1 coming to c3 to defend it.',
        ideas: ['trades'],
      },
      {
        san: 'Rxb1',
        why: 'Take back with the rook. You get the two bishops, and the rook on b1 already looks at b7, the pawn the bishop left behind.',
        ideas: ['half-open-file'],
        marks: ['b1b7'],
        whyNot: [
          {
            san: 'Qa4+',
            alsoGood: true,
            text: 'The check first (4...c6 5.Rxb1) is also good, but it lets Black block with ...c6 for free. Rxb1 is simpler.',
          },
        ],
      },
      {
        san: 'Qxd5',
        why: 'Black wins the pawn back. Material is equal, but the queen is out early and can be chased.',
        marks: ['d5a2:red'],
      },
      {
        san: 'Nf3',
        why: 'Develops the knight and covers d4 and e5. Your king is getting ready to castle.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Nf6',
        why: 'Black develops and keeps the queen in the centre for now.',
        ideas: ['development'],
      },
      {
        san: 'a3',
        why: 'Takes the a2-pawn off the queen\'s diagonal (d5–a2) and prepares b4 to gain space on the queenside, next to your rook.',
        ideas: ['prophylaxis', 'space'],
        marks: ['d5a2:red', 'b2b4'],
      },
      {
        san: 'Nbd7',
        why: 'Black develops the last knight and gets ready for ...e5 or ...e6.',
        ideas: ['development'],
        marks: ['d7e5'],
      },
      {
        san: 'g3',
        why: 'Prepares Bg2: the bishop on the long diagonal hits the black queen on d5 and, behind it, b7.',
        ideas: ['fianchetto'],
        marks: ['g2d5', 'g2b7'],
      },
    ],
    plan: 'Play Bg2 (with tempo on the queen) and castle. Then use the two bishops and your queenside space: b4, Qb3 or Qc2, and the rook on b1 against b7. Black has no bishop that can cover the light squares, so the long diagonal is yours.',
  },

  // ---------------------------------------------------------------- Marshall Defence
  {
    id: 'marshall-d5',
    name: '2...Nf6 Marshall Defence',
    kind: 'branch',
    from: { line: 'main', ply: 3 },
    summary:
      'Black develops but doesn\'t defend d5: take with cxd5, and after ...Nxd5 play e4 to build a big centre and chase the knight.',
    moves: [
      {
        san: 'Nf6',
        why: 'Black develops a knight, but this doesn\'t defend d5 a second time: the knight only defends it after the pawn is gone.',
        ideas: ['development'],
        marks: ['c4d5'],
        deeper:
          'The Marshall Defence is rare because it simply gives you the centre. After cxd5 Nxd5 you play e4 with tempo on the knight, and Black has no pawn in the centre at all.',
      },
      {
        san: 'cxd5',
        why: 'Take the pawn. Black has to take back with the knight (or the queen), and that piece will be chased.',
        ideas: ['center'],
        marks: ['c4d5'],
      },
      {
        san: 'Nxd5',
        why: 'Black takes back. The knight is in the centre, but there is no pawn to support it.',
        marks: ['e2e4'],
      },
      {
        san: 'e4',
        why: 'Builds the ideal centre (pawns on d4 and e4) and attacks the knight, so Black has to move it again.',
        ideas: ['center', 'tempo'],
        marks: ['e4d5', 'd4', 'e4'],
        whyNot: [
          {
            san: 'Nf3',
            alsoGood: true,
            text: 'Also good: develop first and push e4 later. But e4 right away gains time against the knight and takes the centre at once.',
          },
        ],
      },
      {
        san: 'Nf6',
        why: 'The knight goes back and attacks e4.',
        marks: ['f6e4:red'],
        whyNot: [
          {
            san: 'Nb4',
            text: 'Looks active, but 5.Qa4+ wins time and then d5 leaves the knight with no good squares. See the line "4...Nb4? the lost knight".',
          },
        ],
      },
      {
        san: 'Nc3',
        why: 'Develops and defends e4. With pawns on d4 and e4 and quick development, you have a big edge in the centre.',
        ideas: ['development', 'center'],
        marks: ['c3e4'],
      },
    ],
    plan: 'Keep the big centre: Nf3, Bd3 or Be2, and castle. Later push d5 or e5 to gain more space when Black attacks your centre with ...e5 or ...c5.',
  },
  {
    id: 'marshall-nb4',
    name: '2...Nf6 Marshall: 4...Nb4? The lost knight',
    kind: 'trap',
    from: { line: 'marshall-d5', ply: 7 },
    summary:
      'After 4.e4, Black jumps to b4 instead of retreating: 5.Qa4+ forces ...N8c6, and 6.d5 attacks the pinned knight, winning material.',
    moves: [
      {
        san: 'Nb4',
        why: 'The knight jumps forward, hoping for ...Nc2+ or ...Nd3+. But on b4 it is far from home and can be attacked.',
        mistake: true,
        marks: ['b4c2:red', 'b4d3:red'],
      },
      {
        san: 'Qa4+',
        why: 'Check, and the queen also attacks the knight on b4. Black must deal with both.',
        ideas: ['tempo', 'pin'],
        marks: ['a4e8', 'a4b4'],
      },
      {
        san: 'N8c6',
        why: 'Black blocks the check with the other knight, which also defends b4. But now that knight on c6 is pinned to the king.',
        ideas: ['pin'],
        marks: ['a4e8'],
      },
      {
        san: 'd5',
        why: 'Attacks the pinned c6-knight with a pawn. It can\'t move without exposing the king, so Black will lose a knight.',
        ideas: ['pin', 'trapped-piece'],
        marks: ['d5c6', 'a4e8'],
      },
    ],
    plan: 'Take the knight on c6 next move (dxc6), unless Black gives up something else. Then develop normally with Nc3, Nf3 and Be2: you are a piece up and should trade pieces.',
  },
];
