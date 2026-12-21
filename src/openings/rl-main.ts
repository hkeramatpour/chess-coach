// The Ruy Lopez: 3...a6 lines (Closed, Open, Exchange, Steinitz Deferred).
// See ruy-lopez.ts and types.ts for the format. "You" are White.
import type { Line } from './types.ts';

export const mainLines: Line[] = [
  // ---------------------------------------------------------------- the Closed Ruy Lopez
  {
    id: 'main',
    name: 'Main line: 3...a6, the Closed Ruy Lopez',
    kind: 'main',
    summary:
      'Black chases your bishop with ...a6 and ...b5 and builds a solid wall with ...Be7 and ...d6: you build the c3–d4 centre, keep the bishop with Bc2, and bring the b1-knight round to g3.',
    plan:
      'The pawn structure tells the plan. Your pawns on c3, d4 and e4 give you more space in the centre; Black holds with the e5-pawn and presses on d4 with ...c5. Keep the centre: if Black ever plays ...exd4 or ...cxd4, take back with the c-pawn and keep two pawns side by side. Finish the knight trip Nbd2–f1–g3 (or e3), where the knight eyes f5 and h5, then choose: push d4–d5 when it gains space and shuts Black\'s pieces out (then play on the kingside with Nh2, f4 or Ng3–f5), or keep the tension and play b3, Bb2 or Be3. Your c2-bishop is the long-term attacker: it looks at Black\'s king through f5 and h7. Black wants ...cxd4 and pressure on the c-file, or ...d5 to break your centre. The engine gives you a small, lasting edge (about +0.4): this is a slow squeeze, not a quick attack.',
    moves: [
      {
        san: 'e4',
        why: 'You take the centre and open lines for the queen and the f1-bishop.',
        ideas: ['center'],
        marks: ['e4d5', 'f1b5'],
      },
      {
        san: 'e5',
        why: 'Black takes an equal share of the centre and attacks d4.',
        marks: ['e5d4:red'],
      },
      {
        san: 'Nf3',
        why: 'Develop the knight with a threat: it attacks the e5-pawn.',
        ideas: ['development', 'tempo'],
        marks: ['f3e5'],
      },
      {
        san: 'Nc6',
        why: 'Black defends e5 with the knight, the most natural way.',
        ideas: ['development'],
        marks: ['c6e5'],
        deeper:
          'You know Black\'s other second moves from your Italian: 2...Nf6 (the Petrov), 2...d6 (the Philidor) and the rest. The Ruy Lopez only starts after 2...Nc6.',
      },
      {
        san: 'Bb5',
        why: 'The Ruy Lopez: the bishop attacks the knight that defends e5. It is a slow pressure move, not a direct threat: the e5-pawn is not really in danger yet.',
        ideas: ['development'],
        marks: ['b5c6', 'c6e5:red'],
        whyNot: [
          {
            san: 'Bc4',
            alsoGood: true,
            text: 'Your Italian Game: just as good, and you already know it. The Ruy puts pressure on e5 from the start; the Italian aims at f7. Both lead to rich, healthy middlegames.',
          },
        ],
        deeper:
          'Why isn\'t e5 attacked yet? If you take the knight and then the pawn (Bxc6 dxc6 and Nxe5), Black answers ...Qd4, hitting the knight and your e4-pawn at the same time, and wins the pawn back. Only once your e4-pawn is defended (by Re1 or d3) does Bxc6 followed by Nxe5 become a real threat. See "4.Bxc6: the Exchange Variation" and "6...O-O? the e5-pawn really hangs".',
      },
      {
        san: 'a6',
        why: 'The most common answer: Black asks your bishop what it wants. It must take the knight or step back.',
        marks: ['a6b5:red'],
      },
      {
        san: 'Ba4',
        why: 'Keep the bishop and the pin-like pressure on c6. From a4 (and later b3) it aims at Black\'s kingside.',
        marks: ['a4c6', 'a4e8'],
        whyNot: [
          {
            san: 'Bxc6',
            alsoGood: true,
            text: 'The Exchange Variation, a fine and simpler choice: you give up the bishop for a better pawn structure and a clear endgame plan. See "4.Bxc6: the Exchange Variation". This lesson keeps the bishop for the richer middlegame.',
          },
        ],
        deeper:
          'Taking now doesn\'t win a pawn (Bxc6 dxc6 Nxe5 Qd4), so there is no hurry. The bishop is your best attacking piece in the Ruy: from a4, b3 and later c2 it looks at Black\'s king. That is why you keep it.',
      },
      {
        san: 'Nf6',
        why: 'Black develops and attacks your e4-pawn.',
        ideas: ['development'],
        marks: ['f6e4:red'],
      },
      {
        san: 'O-O',
        why: 'Castle, even though e4 is now loose. If Black grabs it with ...Nxe4, you win it back with d4 or Re1, and Black\'s king is still in the centre.',
        ideas: ['castle'],
        marks: ['f6e4:red', 'f1e1'],
        whyNot: [
          {
            san: 'd3',
            alsoGood: true,
            text: 'Also good and very solid: it defends e4 at once. Many players choose it. Castling is more active because it keeps the d-pawn free to go to d4 in one move.',
          },
        ],
        deeper:
          'Why can you leave e4 hanging? After ...Nxe4 the e-file opens towards Black\'s king, which hasn\'t castled. With d4 (or Re1) you hit the centre and get the pawn back with a lead in development. See "5...Nxe4: the Open Ruy Lopez".',
      },
      {
        san: 'Be7',
        why: 'Black develops quietly and prepares to castle. This is the start of the Closed Ruy Lopez.',
        ideas: ['development', 'castle'],
      },
      {
        san: 'Re1',
        why: 'The rook defends e4. Now Bxc6 followed by Nxe5 is a real threat, because ...Qd4 would no longer win the e4-pawn back.',
        ideas: ['development'],
        marks: ['e1e4', 'a4c6', 'f3e5'],
        deeper:
          'This is the moment when the Ruy\'s pressure becomes real. With e4 safe, the c6-knight is the only guard of e5, and your bishop is aimed at it. Black must react now: 6...b5 (to chase the bishop away) or 6...d6 (to defend e5 with a pawn). If Black castles instead, see "6...O-O? the e5-pawn really hangs".',
      },
      {
        san: 'b5',
        why: 'Black chases the bishop away from the c6-knight, so that e5 is safe again.',
        marks: ['b5a4:red'],
      },
      {
        san: 'Bb3',
        why: 'The bishop retreats to a great diagonal: from b3 it aims at f7, next to Black\'s king.',
        marks: ['b3f7'],
      },
      {
        san: 'd6',
        why: 'Black defends e5 with a pawn and opens the c8-bishop\'s diagonal.',
        marks: ['d6e5'],
        deeper:
          'Black can also castle first (7...O-O). Then 8.c3 allows 8...d5, the Marshall Attack: Black gives a pawn for a dangerous attack on your king, and its theory is long. A simple move order avoids it: 8.h3 (or 8.a4) first. See "7...O-O: castling first, and 8.h3 against the Marshall". With 7...d6, as here, the Marshall can\'t happen.',
      },
      {
        san: 'c3',
        why: 'Prepare d4. The c3-pawn will back up d4, so that after ...exd4 you take back with a pawn and keep two pawns in the centre. It also gives the bishop a retreat to c2.',
        ideas: ['center'],
        marks: ['c3d4', 'b3c2'],
        deeper:
          'Why not d4 at once? After d4 Black can trade ...Nxd4 Nxd4 exd4, and you no longer have a pawn to take back with. Taking with the queen can even lose your bishop to the Noah\'s Ark trap (see "5.d4 b5 6.Bb3: the Noah\'s Ark trap"). With c3 first, your centre stays.',
      },
      {
        san: 'O-O',
        why: 'Black castles. Both kings are safe, and the real fight about the centre begins.',
        ideas: ['castle'],
      },
      {
        san: 'h3',
        why: 'A small but important move: it stops ...Bg4. That pin would tie down your f3-knight, the piece that guards d4, just when you want to play d4.',
        ideas: ['prophylaxis', 'pin'],
        marks: ['h3g4', 'c8g4:red', 'f3d4'],
        deeper:
          'You know this idea from your Queen\'s Gambit and Alapin: a bishop pinning the f3-knight is annoying when the knight guards your centre. Here, after ...Bg4 and d4, Black would hit d4 with ...exd4 and the pinned knight can\'t help. The h3-pawn also gives your king a little air later.',
      },
      {
        san: 'Na5',
        why: 'Black attacks your strong b3-bishop and frees the c-pawn to go to c5. This is the classical plan for Black.',
        marks: ['a5b3:red', 'c7c5'],
      },
      {
        san: 'Bc2',
        why: 'Keep the bishop: from c2 it is safe and still aims at Black\'s kingside (h7). It also protects e4.',
        marks: ['b3c2', 'c2h7', 'c2e4'],
        deeper:
          'The c3-pawn was played partly for this moment: it made room on c2. Letting Black take the bishop on b3 would give away your best attacking piece and Black would get the two bishops.',
      },
      {
        san: 'c5',
        why: 'Black takes space on the queenside and prepares to attack your d4-pawn as soon as it arrives.',
        marks: ['c5d4:red'],
      },
      {
        san: 'd4',
        why: 'Now the centre: c3, d4 and e4 side by side. Everything is ready: if Black takes on d4, the c-pawn takes back.',
        ideas: ['center'],
        marks: ['c3d4', 'd4e5', 'd4c5'],
      },
      {
        san: 'Qc7',
        why: 'Black defends e5 a second time and gets the queen off the d-file. The c-file may open later for Black\'s pieces.',
        marks: ['c7e5'],
      },
      {
        san: 'Nbd2',
        why: 'Start the knight trip Nbd2–f1–g3. On c3 the knight has no square (the pawn is there), so it goes round by d2.',
        ideas: ['knight-tour', 'development'],
        marks: ['b1d2', 'd2f1', 'f1g3'],
        whyNot: [
          {
            san: 'd5',
            alsoGood: true,
            text: 'Also good: gain space at once and close the centre. Developing the knight first keeps the choice open.',
          },
        ],
      },
      {
        san: 'Bd7',
        why: 'Black develops the bishop and connects the rooks.',
        ideas: ['development'],
      },
      {
        san: 'Nf1',
        why: 'The knight continues its trip. On d2 it was in the way of the c1-bishop; from f1 it goes to g3 or e3.',
        ideas: ['knight-tour'],
        marks: ['f1g3', 'f1e3'],
        deeper:
          'Why such a long trip? In the Closed Ruy the c3-pawn takes the knight\'s natural square. The route b1–d2–f1–g3 brings it to the kingside, where it eyes f5 and h5 near Black\'s king. The e1-rook already left f1 free for it. You don\'t mind spending three moves: the centre is closed enough that speed matters less than good squares.',
      },
      {
        san: 'Rfe8',
        why: 'Black puts a rook on e8 to support the e5-pawn and the centre.',
        marks: ['e8e5'],
      },
      {
        san: 'Ng3',
        why: 'The knight arrives: from g3 it looks at f5 and h5, the squares next to Black\'s king, and still guards e4.',
        ideas: ['knight-tour'],
        marks: ['g3f5', 'g3h5', 'g3e4'],
        whyNot: [
          {
            san: 'd5',
            alsoGood: true,
            text: 'The engine\'s slight favourite: close the centre and gain space first. Either way the plan is the same: Ng3, then play on the kingside.',
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- 4.Bxc6: the Exchange Variation
  {
    id: 'a6-exchange',
    name: '4.Bxc6: the Exchange Variation',
    kind: 'alternative',
    from: { line: 'main', ply: 6 },
    summary:
      'You give up the bishop for the knight and aim for an endgame where your four kingside pawns beat Black\'s three.',
    plan:
      'Look at the pawns. On the kingside you have four (e, f, g, h) against Black\'s three: you can make a passed pawn there with f4 and e5. On the queenside Black has four against your three, but the doubled c-pawns mean Black can\'t make a passed pawn. So trades help you: the more pieces come off, the more that difference counts. Bring the king to f2 and e3, put the knights on good squares (Nc3, Be3, Rd2 and Rad1), and push your majority when the pieces are traded. Black has the two bishops and quick development: keep the position calm, and don\'t let the bishops open lines. The engine calls it about equal: it is a long, simple plan, not an advantage.',
    moves: [
      {
        san: 'Bxc6',
        why: 'Take the knight. You give up the bishop to damage Black\'s pawns: Black must take back with a pawn and gets doubled c-pawns.',
        ideas: ['trades'],
        marks: ['b5c6'],
      },
      {
        san: 'dxc6',
        why: 'Black takes back towards the centre: the d-file opens for Black\'s queen, and the c8-bishop is free.',
        marks: ['d8d1'],
      },
      {
        san: 'O-O',
        why: 'Castle first: your king is safe and the rook is ready for e1. Black must now think about the e5-pawn.',
        ideas: ['castle'],
        whyNot: [
          {
            san: 'Nxe5',
            text: 'It looks like it wins a pawn, but 5...Qd4 hits the knight and the e4-pawn at once. After 6.Nf3 Qxe4+ 7.Qe2 Qxe2+ 8.Kxe2 Black has the pawn back, you can\'t castle any more and Black has the two bishops: the engine prefers Black.',
          },
        ],
        deeper:
          'Taking on e5 doesn\'t work yet because of ...Qd4. Once your rook can come to e1 and guard e4, Nxe5 becomes a real idea, so Black usually spends a move on e5 now: ...f6, ...Bg4, ...Qd6 or ...Bd6.',
      },
      {
        san: 'f6',
        why: 'Black defends e5 with a pawn. It is solid, but the f6-pawn takes the best square from the knight and weakens Black\'s king a little.',
        marks: ['f6e5'],
      },
      {
        san: 'd4',
        why: 'Open the centre: you want to trade pawns and pieces, because the endgame favours your pawn structure.',
        ideas: ['center', 'trades'],
        marks: ['d4e5'],
      },
      {
        san: 'exd4',
        why: 'Black takes. Now the centre is open and your knight comes to d4.',
      },
      {
        san: 'Nxd4',
        why: 'Take back with the knight. Look at the pawns now: on the kingside you have four, Black has three.',
        ideas: ['center'],
        marks: ['e4', 'f2', 'g2', 'h2'],
      },
      {
        san: 'c5',
        why: 'Black chases your knight with a pawn and fights for d4.',
        marks: ['c5d4:red'],
      },
      {
        san: 'Nb3',
        why: 'The knight steps back but stays useful: it hits c5 and can go to d2 or a5. Black can now offer the queen trade.',
        marks: ['b3c5'],
      },
      {
        san: 'Qxd1',
        why: 'Black trades queens to make the game quieter.',
        ideas: ['trades'],
      },
      {
        san: 'Rxd1',
        why: 'Take back with the rook: it lands on the open d-file at once. Without queens, your better pawn structure counts more.',
        ideas: ['trades', 'half-open-file'],
        marks: ['d1d8'],
      },
      {
        san: 'Bg4',
        why: 'Black develops with a threat: the bishop attacks your rook on d1.',
        marks: ['g4d1:red'],
      },
      {
        san: 'f3',
        why: 'Block the attack with a pawn. The f3-pawn also guards e4 and prepares Be3 and Kf2.',
        marks: ['f3e4', 'f3g4'],
      },
      {
        san: 'Be6',
        why: 'Black\'s bishop steps back to a good square, aimed at your b3-knight and the queenside.',
        marks: ['e6b3:red'],
      },
    ],
  },

  // ---------------------------------------------------------------- 4...d6 Steinitz Deferred
  {
    id: 'a6-steinitz',
    name: '4...d6: the Steinitz Deferred',
    kind: 'branch',
    from: { line: 'main', ply: 7 },
    often: 'sometimes',
    summary:
      'Black defends e5 with ...d6 before developing the knight: you build the c3–d4 centre at once and keep more space.',
    plan:
      'You have the classical Ruy centre: pawns on c3, d4 and e4 against Black\'s e5 and d6. Keep it: if Black plays ...exd4, take back with the c-pawn. Bring the bishop to c2 (it stays aimed at Black\'s kingside), play h3 to keep ...Bg4 away, and finish the knight trip Nbd2–f1–g3. Black is solid but cramped; d4–d5 to gain even more space is often good. Watch for the Noah\'s Ark idea: whenever your bishop is on b3, Black would love ...c5 and ...c4 to trap it, so give it the c2-square.',
    moves: [
      {
        san: 'd6',
        why: 'Black defends e5 with a pawn at once. Now the pin on c6 can never win e5.',
        marks: ['d6e5'],
      },
      {
        san: 'c3',
        why: 'Prepare d4, and give the bishop a retreat to c2. Same plan as in the main line.',
        ideas: ['center'],
        marks: ['c3d4', 'a4c2'],
        whyNot: [
          {
            san: 'O-O',
            alsoGood: true,
            text: 'Just as good: castle first and play c3 and d4 next. The plan is the same.',
          },
          {
            san: 'd4',
            alsoGood: true,
            text: 'Playable, but it gives Black the ...b5 and ...Nxd4 trick, and one careless queen recapture walks into the Noah\'s Ark trap. See "5.d4 b5 6.Bb3: the Noah\'s Ark trap".',
          },
        ],
      },
      {
        san: 'Bd7',
        why: 'Black unpins the knight: now the c6-knight is defended twice and can move without worries.',
        ideas: ['development'],
        marks: ['d7c6'],
      },
      {
        san: 'd4',
        why: 'Take the centre. If Black takes on d4, your c-pawn takes back.',
        ideas: ['center'],
        marks: ['c3d4', 'd4e5'],
      },
      {
        san: 'Nf6',
        why: 'Black develops and attacks e4.',
        ideas: ['development'],
        marks: ['f6e4:red'],
      },
      {
        san: 'O-O',
        why: 'Castle. If Black grabs e4 with ...Nxe4, Re1 hits the knight and you win the pawn back (the engine calls that about equal).',
        ideas: ['castle'],
      },
      {
        san: 'Be7',
        why: 'Black develops and gets ready to castle.',
        ideas: ['castle'],
      },
      {
        san: 'Re1',
        why: 'The rook guards e4, so the knight can leave f3 or the centre can open safely.',
        marks: ['e1e4'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'Nbd2',
        why: 'Start the knight trip to f1 and g3, as in the Closed Ruy.',
        ideas: ['knight-tour'],
        marks: ['b1d2', 'd2f1', 'f1g3'],
        whyNot: [
          {
            san: 'Bc2',
            alsoGood: true,
            text: 'Also good: tuck the bishop on c2 first. You will play both moves.',
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- Noah's Ark (avoid)
  {
    id: 'a6-noahs-ark',
    name: '5.d4 b5 6.Bb3: the Noah\'s Ark trap',
    kind: 'trap',
    from: { line: 'a6-steinitz', ply: 8 },
    summary:
      'After ...b5 and ...Nxd4, taking back with the queen (8.Qxd4??) lets ...c5 and ...c4 trap your bishop on b3.',
    plan:
      'Don\'t do this! You are a piece down (engine: about −4). The lesson: when your bishop sits on b3 and Black\'s pawns are on a6 and b5, the bishop has only a few squares. A pawn on c4 takes the last ones. Here 8.c3 was right, or simply play c3 before d4, as in "4...d6: the Steinitz Deferred".',
    moves: [
      {
        san: 'd4',
        why: 'You take the centre at once. It is playable, but now you must be careful.',
        ideas: ['center'],
      },
      {
        san: 'b5',
        why: 'Black chases the bishop away from a4, so that the c6-knight is free to take on d4.',
        marks: ['b5a4:red'],
      },
      {
        san: 'Bb3',
        why: 'The bishop retreats to its usual square.',
      },
      {
        san: 'Nxd4',
        why: 'Black takes on d4: the knight is no longer pinned, so it can move.',
        marks: ['c6d4'],
      },
      {
        san: 'Nxd4',
        why: 'You take back.',
      },
      {
        san: 'exd4',
        why: 'Black takes back. Now your queen can take the pawn, but look at your b3-bishop first.',
        marks: ['b3', 'a6', 'b5'],
      },
      {
        san: 'Qxd4',
        mistake: true,
        why: 'It wins the pawn back and puts the queen in the centre, but it walks into the trap: the c-pawn is coming.',
        marks: ['c7c5:red', 'c5c4:red'],
      },
      {
        san: 'c5',
        why: 'Black attacks the queen with a pawn, and the next pawn move, ...c4, will close the trap on the bishop.',
        ideas: ['tempo', 'trapped-piece'],
        marks: ['c5d4:red', 'c5c4:red'],
      },
      {
        san: 'Qd5',
        why: 'The queen attacks the a8-rook and tries to keep watch on c4.',
        marks: ['d5a8'],
      },
      {
        san: 'Be6',
        why: 'Black blocks and attacks the queen again.',
        ideas: ['tempo'],
        marks: ['e6d5:red'],
      },
      {
        san: 'Qc6+',
        why: 'A check, hoping for a way out.',
      },
      {
        san: 'Bd7',
        why: 'Black blocks the check and attacks the queen once more.',
      },
      {
        san: 'Qd5',
        why: 'The queen goes back.',
      },
      {
        san: 'c4',
        why: 'The trap closes: the b3-bishop has no square left (a4 is covered by the b5-pawn, c4 is taken, and your own pawns and queen block a2, c2 and d5). Black will win it.',
        ideas: ['trapped-piece'],
        marks: ['c4b3:red', 'b3'],
      },
    ],
  },

  // ---------------------------------------------------------------- 5...Nxe4 Open Ruy
  {
    id: 'a6-open',
    name: '5...Nxe4: the Open Ruy Lopez',
    kind: 'branch',
    from: { line: 'main', ply: 9 },
    often: 'sometimes',
    summary:
      'Black takes your e4-pawn: with d4 you open the centre, and after ...b5, ...d5 and dxe5 you get the pawn back and a space-gaining pawn on e5.',
    plan:
      'Material is equal again, and your e5-pawn gives you space on the kingside. Black\'s pieces are active, but the e4-knight stands on a square it may have to give up, and the d5-pawn can become a target. Put pressure on them: Nbd2 or Re1 hit the knight, Bc2 aims at the kingside and Nd4 attacks the e6-bishop. Keep the e5-pawn defended (Re1, Bf4, sometimes f4), and later push f4–f5 or use the d4-square for a knight.',
    moves: [
      {
        san: 'Nxe4',
        why: 'Black accepts the offer and takes your e4-pawn. It is not a blunder: this is a serious, active defence.',
        marks: ['f6e4'],
      },
      {
        san: 'd4',
        why: 'Open the centre while Black\'s king is still on e8. You attack e5, and the pawn will come back soon.',
        ideas: ['center', 'initiative'],
        marks: ['d4e5'],
        whyNot: [
          {
            san: 'Re1',
            alsoGood: true,
            text: 'Also good: the rook hits the knight at once and you win the pawn back. d4 is the main move because it also wins space.',
          },
        ],
        deeper:
          'If Black takes the d-pawn instead (6...exd4), 7.Re1 pins the e4-knight against Black\'s king, and Black\'s position quickly gets uncomfortable (the engine gives you more than +1). That is why Black chases your bishop first with ...b5.',
      },
      {
        san: 'b5',
        why: 'Black kicks your bishop first, so the c6-knight is free to move.',
        marks: ['b5a4:red'],
      },
      {
        san: 'Bb3',
        why: 'The bishop retreats to its best diagonal, aimed at d5 and f7.',
        marks: ['b3d5', 'b3f7'],
      },
      {
        san: 'd5',
        why: 'Black supports the e4-knight with a pawn and opens the c8-bishop.',
        marks: ['d5e4'],
      },
      {
        san: 'dxe5',
        why: 'Take the pawn back. Material is equal, and your new pawn on e5 gains space on the kingside.',
        ideas: ['space'],
        marks: ['e5', 'e5f6'],
      },
      {
        san: 'Be6',
        why: 'Black develops the bishop to defend the d5-pawn.',
        ideas: ['development'],
        marks: ['e6d5'],
      },
      {
        san: 'c3',
        why: 'Give your bishop a retreat to c2 and keep Black\'s pieces off d4 and b4.',
        marks: ['b3c2'],
        whyNot: [
          {
            san: 'Nbd2',
            alsoGood: true,
            text: 'The engine\'s slight favourite: hit the e4-knight at once. Both moves are good and often come together.',
          },
        ],
      },
      {
        san: 'Be7',
        why: 'Black develops and prepares to castle.',
        ideas: ['castle'],
      },
      {
        san: 'Re1',
        why: 'The rook defends the e5-pawn and puts pressure on the e4-knight along the e-file.',
        marks: ['e1e4', 'e1e5'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'Nbd2',
        why: 'Develop and attack the e4-knight a second time. Black must decide: trade it, or move it.',
        ideas: ['development'],
        marks: ['d2e4', 'e1e4'],
      },
    ],
  },

  // ---------------------------------------------------------------- Open Ruy: 11...Qd7?
  {
    id: 'a6-open-qd7',
    name: '5...Nxe4, 11.Nd4 Qd7? the pinned d5-pawn',
    kind: 'trap',
    from: { line: 'a6-open', ply: 20 },
    summary:
      'In the Open Ruy Black defends the e6-bishop with 11...Qd7?: after 12.Nxe6 fxe6 13.Rxe4 the d5-pawn can\'t take back, because your queen would take Black\'s.',
    plan:
      'You have won a whole knight (engine: about +5). Retreat the rook to a safe square (Re1 or Re2), finish your development with Nd2 and Bc2 or Be3, and trade pieces: a piece up, every trade brings you closer to a won endgame.',
    moves: [
      {
        san: 'Nd4',
        why: 'The knight jumps to the square in front of Black\'s pawns and attacks the e6-bishop.',
        marks: ['d4e6'],
        deeper:
          'Black\'s good answer is to keep the d-file closed: ...Nxe5, ...Qd7 is the mistake. Before you play Nxe6, always ask what the d5-pawn is defending.',
      },
      {
        san: 'Qd7',
        mistake: true,
        why: 'Black defends the bishop with the queen. But now the queen stands on the d-file, right behind the d5-pawn that guards the e4-knight.',
        marks: ['d1d7:red', 'd5e4'],
      },
      {
        san: 'Nxe6',
        why: 'Take the bishop first. Black must take back with a pawn.',
        ideas: ['trades'],
      },
      {
        san: 'fxe6',
        why: 'Black takes back.',
      },
      {
        san: 'Rxe4',
        why: 'Take the knight! If ...dxe4, the d-file opens and your queen takes Black\'s queen on d7. The d5-pawn is pinned.',
        ideas: ['pin', 'discovered-attack'],
        marks: ['d1d7', 'd5e4:red', 'e1e4'],
      },
    ],
  },

  // ---------------------------------------------------------------- 6...O-O? (punish)
  {
    id: 'a6-castle-early',
    name: '6...O-O? the e5-pawn really hangs',
    kind: 'trap',
    from: { line: 'main', ply: 11 },
    summary:
      'Black castles before dealing with e5: with e4 guarded by Re1, 7.Bxc6 dxc6 8.Nxe5 wins a clean pawn, and ...Qd4 no longer helps.',
    plan:
      'You are a pawn up (engine: about +1.5). Put the knight back on f3 or d3 if it is chased, play d3 or d4 and Nc3, and keep everything defended. Black has the two bishops and will try to attack; calm development and trades take the sting out of that, and in the endgame your extra pawn decides.',
    moves: [
      {
        san: 'O-O',
        mistake: true,
        why: 'Natural, but it ignores your threat: e4 is now guarded by the rook, so the c6-knight is the only defender of e5.',
        marks: ['a4c6:red', 'f3e5:red'],
      },
      {
        san: 'Bxc6',
        why: 'Remove the defender of e5.',
        ideas: ['trades'],
        marks: ['a4c6'],
      },
      {
        san: 'dxc6',
        why: 'Black takes back.',
      },
      {
        san: 'Nxe5',
        why: 'Win the pawn. This time ...Qd4 doesn\'t work: your e4-pawn is defended by the e1-rook.',
        marks: ['f3e5', 'e1e4'],
      },
      {
        san: 'Qd4',
        why: 'Black tries the usual trick anyway: the queen attacks the knight and e4.',
        marks: ['d4e5:red', 'd4e4:red'],
      },
      {
        san: 'Nf3',
        why: 'The knight steps back with tempo on the queen. If ...Qxe4, Rxe4 takes the queen: the rook was guarding e4 all along.',
        ideas: ['tempo'],
        marks: ['f3d4', 'e1e4'],
      },
    ],
  },

  // ---------------------------------------------------------------- 5...b5 6.Bb3 Bc5
  {
    id: 'a6-b5-bc5',
    name: '5...b5 6.Bb3 Bc5: the Neo-Arkhangelsk',
    kind: 'branch',
    from: { line: 'main', ply: 9 },
    often: 'sometimes',
    summary:
      'Black chases your bishop early and puts the other bishop on c5: you build the c3–d4 centre with tempo on the bishop, and a4 hits the b5-pawn.',
    plan:
      'Your pawns on c3–d4–e4 are back, and the b6-bishop is biting on granite as long as d4 stands. Keep it defended, castle-safe, and use the a-file: a4 asks Black\'s b5-pawn a question, and if Black plays ...b4 or lets you take, your a1-rook comes into play. Bring the knight via d2 or a3, the c1-bishop to g5 or e3 (trading off Black\'s strong bishop), and watch f2: with a bishop on b6 aimed at it, a knight landing on g4 is always a trick to check.',
    moves: [
      {
        san: 'b5',
        why: 'Black chases your bishop at once, before deciding where the f8-bishop goes.',
        marks: ['b5a4:red'],
      },
      {
        san: 'Bb3',
        why: 'The bishop retreats to its best diagonal, aimed at f7.',
        marks: ['b3f7'],
      },
      {
        san: 'Bc5',
        why: 'An active square for the bishop: it aims at f2, next to your king, and supports a knight jump to g4.',
        marks: ['c5f2:red'],
      },
      {
        san: 'c3',
        why: 'Prepare d4: the pawn will hit the c5-bishop with tempo.',
        ideas: ['center', 'tempo'],
        marks: ['c3d4', 'd4c5'],
        whyNot: [
          {
            san: 'a4',
            alsoGood: true,
            text: 'Also good, and the engine\'s favourite: attack the b5-pawn first. You usually play both moves.',
          },
        ],
        deeper:
          'There is also a trick: Nxe5 Nxe5 and d4, a fork of the bishop and knight that wins the piece back. It leads to sharp positions where Black\'s two bishops become active; c3 and d4 is the calm plan.',
      },
      {
        san: 'd6',
        why: 'Black defends e5 with a pawn.',
        marks: ['d6e5'],
      },
      {
        san: 'd4',
        why: 'Take the centre and attack the bishop with a pawn.',
        ideas: ['center', 'tempo'],
        marks: ['d4c5', 'd4e5'],
      },
      {
        san: 'Bb6',
        why: 'The bishop steps back but keeps pressure on d4 and f2.',
        marks: ['b6d4:red', 'b6f2:red'],
      },
      {
        san: 'a4',
        why: 'Attack the b5-pawn: if Black lets you take on b5, your a1-rook opens up the a-file.',
        ideas: ['pawn-break'],
        marks: ['a4b5', 'a1a8'],
      },
      {
        san: 'Rb8',
        why: 'Black protects the b5-pawn with the rook.',
        marks: ['b8b5'],
      },
    ],
  },

  // ---------------------------------------------------------------- 5...b5 6.Bb3 Bb7
  {
    id: 'a6-b5-bb7',
    name: '5...b5 6.Bb3 Bb7: the Arkhangelsk',
    kind: 'branch',
    from: { line: 'a6-b5-bc5', ply: 11 },
    often: 'rare',
    summary:
      'Black puts the bishop on b7, aimed at your e4-pawn: you guard e4 with Re1 and build the c3–d4 centre.',
    plan:
      'Black\'s pieces press on e4 and d4 (the b7-bishop, the f6-knight, the b6-bishop). Keep both pawns firmly guarded: Re1 for e4, the c3-pawn and the f3-knight for d4. Trade off the b6-bishop with Be3, bring the knight via d2, and then use your extra central space. If Black ever plays ...exd4, take back with the c-pawn.',
    moves: [
      {
        san: 'Bb7',
        why: 'Black develops the bishop to the long diagonal, adding pressure on your e4-pawn.',
        ideas: ['development'],
        marks: ['b7e4:red', 'f6e4:red'],
      },
      {
        san: 'Re1',
        why: 'Defend e4 with the rook: it is attacked by the knight and, through the c6-knight, by the b7-bishop too.',
        marks: ['e1e4'],
      },
      {
        san: 'Bc5',
        why: 'The other bishop comes to c5, aimed at f2.',
        marks: ['c5f2:red'],
      },
      {
        san: 'c3',
        why: 'Prepare d4, which will hit the bishop.',
        ideas: ['center'],
        marks: ['c3d4'],
      },
      {
        san: 'd6',
        why: 'Black defends e5.',
        marks: ['d6e5'],
      },
      {
        san: 'd4',
        why: 'Take the centre with tempo on the c5-bishop.',
        ideas: ['center', 'tempo'],
        marks: ['d4c5'],
      },
      {
        san: 'Bb6',
        why: 'The bishop steps back but stays aimed at d4 and f2.',
        marks: ['b6d4:red'],
      },
      {
        san: 'Be3',
        why: 'Offer to trade Black\'s best bishop. It also adds a guard to d4.',
        ideas: ['trades'],
        marks: ['e3b6', 'e3d4'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'Nbd2',
        why: 'Develop the last minor piece; it guards e4 and can go to f1 later.',
        ideas: ['development'],
        marks: ['d2e4'],
      },
    ],
  },

  // ---------------------------------------------------------------- 7...O-O 8.h3 (anti-Marshall)
  {
    id: 'a6-marshall',
    name: '7...O-O: castling first, and 8.h3 against the Marshall',
    kind: 'branch',
    from: { line: 'main', ply: 13 },
    often: 'sometimes',
    summary:
      'Black castles before ...d6, hoping for 8.c3 d5, the Marshall gambit: you play 8.h3 first, and the gambit loses its punch.',
    plan:
      'You have chosen a calmer version of the Ruy. With d3 your centre is solid, and the plan is the same slow one: c3, Nbd2–f1–g3, Bc2, and later d4 when it\'s well prepared. Black has no gambit to play, and its pieces must find squares against a healthy, flexible centre.',
    moves: [
      {
        san: 'O-O',
        why: 'Black castles first and keeps the d-pawn free to jump to d5.',
        ideas: ['castle'],
        marks: ['d7d5:red'],
        deeper:
          'After 8.c3 d5!? Black gives the e5-pawn to open lines towards your king: the Marshall Attack. It is sound, Black gets strong pressure, and you need a lot of theory to survive it. Many strong players avoid it with 8.h3 or 8.a4, and so do you.',
      },
      {
        san: 'h3',
        why: 'Stop ...Bg4 and keep the option of c3 and d4 for later. If Black plays ...d6 now, 9.c3 brings you straight back to the main line.',
        ideas: ['prophylaxis'],
        marks: ['h3g4'],
        whyNot: [
          {
            san: 'c3',
            alsoGood: true,
            text: 'The engine likes it a little more, but after 8...d5 you are in the Marshall Attack, with a lot of theory to learn. h3 is a safe way to avoid it.',
          },
        ],
      },
      {
        san: 'Bb7',
        why: 'Black develops the bishop, aimed at e4.',
        ideas: ['development'],
        marks: ['b7e4:red'],
      },
      {
        san: 'd3',
        why: 'Defend e4 firmly with a pawn. Your centre is now rock solid, and d4 can come later.',
        marks: ['d3e4'],
      },
      {
        san: 'd6',
        why: 'Black defends e5 with a pawn too.',
        marks: ['d6e5'],
      },
      {
        san: 'c3',
        why: 'Give the bishop the c2-square and prepare d4 for later.',
        ideas: ['center'],
        marks: ['b3c2', 'c3d4'],
        whyNot: [
          {
            san: 'a3',
            alsoGood: true,
            text: 'Also fine: it keeps a square for the bishop on a2 if Black plays ...Na5. The plan stays the same.',
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- 5...Ng4?
  {
    id: 'a6-ng4',
    name: '5...Ng4? and ...h5: don\'t take the knight',
    kind: 'trap',
    from: { line: 'main', ply: 9 },
    summary:
      'Black puts the knight on g4 and, after h3, offers it with ...h5: you don\'t take, you build the centre, and Black has simply lost time.',
    plan:
      'You are clearly better (engine: about +2.3): your centre is coming, Black\'s pieces are scattered and the g4-knight is out on a limb. Keep the h-file closed: never take on g4 while Black\'s h-pawn and rook can open the file. Play d4, Be3 or Bg5 and Nbd2, and wait: the knight on g4 must go back sooner or later, and every move it spends doing so is another tempo for you.',
    moves: [
      {
        san: 'Ng4',
        mistake: true,
        why: 'The knight jumps forward to a square where it does nothing useful, hoping for tricks on f2 and h2.',
        marks: ['f6g4'],
      },
      {
        san: 'h3',
        why: 'Ask the knight what it is doing. It must go back, or be defended.',
        marks: ['h3g4'],
      },
      {
        san: 'h5',
        why: 'A bait: Black defends the knight with the h-pawn. If you take it, the h-file opens for Black\'s rook and queen, straight at your king.',
        marks: ['h8h1:red', 'd8h4:red'],
      },
      {
        san: 'c3',
        why: 'Ignore the bait and play your normal plan: prepare d4.',
        ideas: ['center'],
        marks: ['c3d4'],
        whyNot: [
          {
            san: 'hxg4',
            text: 'The bait. After ...hxg4 the h-file is open and Black\'s queen comes to h4 with mating threats. See "5...Ng4 6.h3 h5 7.hxg4?? the h-file opens".',
          },
        ],
      },
      {
        san: 'd6',
        why: 'Black defends e5.',
        marks: ['d6e5'],
      },
      {
        san: 'd4',
        why: 'Take the centre. Your pieces come out easily now; Black\'s g4-knight is still offside.',
        ideas: ['center'],
        marks: ['d4e5'],
      },
      {
        san: 'Bd7',
        why: 'Black unpins the c6-knight.',
        ideas: ['development'],
      },
    ],
  },

  // ---------------------------------------------------------------- 7.hxg4?? (avoid)
  {
    id: 'a6-ng4-take',
    name: '5...Ng4 6.h3 h5 7.hxg4?? the h-file opens',
    kind: 'trap',
    from: { line: 'a6-ng4', ply: 12 },
    summary:
      'Taking the knight on g4 opens the h-file: Black\'s queen comes to h4 and mates on h2 or h1.',
    plan:
      'Don\'t do this! Black is mating you. The lesson: a piece offered next to your king, with an enemy pawn behind it that will open a file, is usually poison. In "5...Ng4? and ...h5: don\'t take the knight" you calmly play c3 and d4 instead, and you are much better.',
    moves: [
      {
        san: 'hxg4',
        mistake: true,
        why: 'It wins a knight, but it opens the h-file: the h5-pawn takes back and the rook on h8 looks straight at your king.',
        marks: ['h8h1:red'],
      },
      {
        san: 'hxg4',
        why: 'Black takes back. Now the h-file is open, and the g4-pawn attacks your f3-knight.',
        marks: ['g4f3:red', 'h8h1:red'],
      },
      {
        san: 'Ne1',
        mistake: true,
        why: 'The knight escapes the pawn, but it no longer guards h2.',
      },
      {
        san: 'Qh4',
        why: 'The queen joins the rook on the h-file, and mate on h2 or h1 is coming: you can\'t stop it.',
        marks: ['h4h2:red', 'h8h1:red'],
      },
    ],
  },
];
