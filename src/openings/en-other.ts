// The English Opening: Black's other first moves (1...c5, 1...Nf6, 1...e6, 1...c6, 1...g6, 1...f5, 1...d5, 1...b6).
// See english.ts and types.ts for the format. "You" are White.
import type { Line } from './types.ts';

export const otherLines: Line[] = [
  // ---------------------------------------------------------------- 1...Nf6 2.Nc3 g6: King's Indian setup
  {
    id: 'oth-nf6',
    name: '1...Nf6 2.Nc3 g6: the King\'s Indian setup',
    kind: 'branch',
    often: 'common',
    from: { line: 'main', ply: 1 },
    summary:
      'Black builds a King\'s Indian (...g6, ...Bg7, ...O-O, ...d6, ...e5): you fianchetto too, castle, play d3 and Rb1, then a3 and b4 on the queenside.',
    plan:
      'The centre is closed by Black\'s e5-pawn and your d3-pawn, so play on the side where you have more space: the queenside. Rb1, a3 and b4, then b5 to chase the c6-knight, and open the a- or b-file for your rook. Your Bg2 looks down the long diagonal at b7. Black plays on the other side: ...Nh5 and ...f5, or ...h6 and ...Be6. Keep your knights on c3 and f3 (or d2 to c4) and don\'t open the centre for Black. An evaluation near +0.2 is normal: a calm position where you know what to do.',
    moves: [
      {
        san: 'Nf6',
        why: 'The most flexible answer: Black develops and waits to see what you do. Later Black chooses ...e5, ...g6, ...e6, ...c5 or ...d5.',
        ideas: ['development'],
      },
      {
        san: 'Nc3',
        why: 'Your usual move: the knight joins the fight for d5 and e4.',
        ideas: ['development', 'center'],
        marks: ['c3d5', 'c3e4'],
        deeper:
          'Black\'s other second moves take you to familiar places. 2...e5 is the main line ("Main line: 1...e5, the Reversed Sicilian (2...Nf6 3.g3 d5)"). 2...c5 3.g3 Nc6 4.Bg2 g6 5.Nf3 Bg7 is the Symmetrical English ("1...c5: the Symmetrical English (7.d4)"). 2...e6 and 2...d5 have their own lines.',
      },
      {
        san: 'g6',
        why: 'Black wants to fianchetto the bishop to g7, aimed at your queenside: the King\'s Indian setup.',
        ideas: ['fianchetto'],
        marks: ['f8g7'],
      },
      {
        san: 'g3',
        why: 'Your plan doesn\'t change: the fianchetto. The bishop on g2 will face Black\'s bishop on g7, each on its own long diagonal.',
        ideas: ['fianchetto'],
        marks: ['f1g2'],
        whyNot: [
          {
            san: 'd4',
            alsoGood: true,
            text: 'Just as good, and it takes you to positions you know from your Queen\'s Gambit course: 3...Bg7 4.e4 d6 is the King\'s Indian, 3...d5 is the Grünfeld. The fianchetto keeps one plan for everything.',
          },
        ],
      },
      {
        san: 'Bg7',
        why: 'Black\'s bishop takes the long diagonal. It looks through your c3-knight at b2 and a1.',
        ideas: ['fianchetto'],
        marks: ['g7b2:red'],
      },
      {
        san: 'Bg2',
        why: 'Your bishop takes the other long diagonal. It guards your king and looks at d5 and b7.',
        ideas: ['fianchetto'],
        marks: ['g2b7'],
      },
      {
        san: 'O-O',
        why: 'Black castles early, as King\'s Indian players do.',
        ideas: ['castle'],
      },
      {
        san: 'Nf3',
        why: 'Develop the last kingside piece and get ready to castle.',
        ideas: ['development', 'castle'],
        marks: ['f3e5'],
      },
      {
        san: 'd6',
        why: 'Black prepares ...e5: the pawn on d6 will support it.',
        ideas: ['pawn-chain'],
        marks: ['e7e5:red'],
      },
      {
        san: 'O-O',
        why: 'Castle: your king is safe behind the g2-bishop. Now the plans begin.',
        ideas: ['castle'],
      },
      {
        san: 'e5',
        why: 'Black takes space in the centre. With the pawn on e5, the position looks like the closed English you know.',
        ideas: ['center'],
        marks: ['e5d4:red'],
      },
      {
        san: 'd3',
        why: 'Calm and solid: d3 controls e4, keeps Black\'s pawn out of e4 and opens the c1-bishop.',
        ideas: ['prophylaxis', 'development'],
        marks: ['d3e4', 'c1e3'],
        whyNot: [
          {
            san: 'd4',
            alsoGood: true,
            text: 'The engine\'s favourite, and good: 7...Nc6 8.d5 gains space, and after 7...exd4 8.Nxd4 your knight sits in the centre (but the g7-bishop\'s diagonal opens). These are real King\'s Indian positions with more theory; d3 keeps things calm and simple.',
          },
        ],
      },
      {
        san: 'Nc6',
        why: 'Black develops and guards e5. This knight will be the target of your b4–b5 push.',
        ideas: ['development'],
        marks: ['c6e5', 'c6d4:red'],
      },
      {
        san: 'Rb1',
        why: 'Put the rook behind the b-pawn before you push it: when the b-file opens, the rook is ready.',
        ideas: ['half-open-file'],
        marks: ['b1b7', 'b2b4'],
      },
      {
        san: 'a5',
        why: 'Black tries to slow down b4: now b4 can be met by ...axb4.',
        ideas: ['prophylaxis'],
        marks: ['a5b4:red'],
      },
      {
        san: 'a3',
        why: 'Support b4 with a second pawn, so you keep a pawn on b4 after ...axb4 axb4.',
        marks: ['a3b4'],
      },
      {
        san: 'h6',
        why: 'A useful waiting move: it keeps your pieces off g5 and prepares ...Be6 without being hit by Ng5.',
        ideas: ['prophylaxis'],
      },
      {
        san: 'b4',
        why: 'The pawn break: you gain space and the next push b5 will chase the c6-knight away from e5 and d4.',
        ideas: ['pawn-break', 'space'],
        marks: ['b4b5', 'b5c6'],
      },
      {
        san: 'axb4',
        why: 'Black trades, which opens the a-file.',
      },
      {
        san: 'axb4',
        why: 'Take back towards the centre and keep a pawn on b4: it is ready for b5, and your rook on b1 stands behind it.',
        ideas: ['half-open-file'],
        marks: ['b4b5', 'b1b4'],
      },
    ],
  },

  // ---------------------------------------------------------------- 1...Nf6 2.Nc3 e6 3.d4: the Nimzo
  {
    id: 'oth-nf6-e6',
    name: '1...Nf6 2.Nc3 e6 3.d4: your Nimzo-Indian',
    kind: 'branch',
    often: 'common',
    from: { line: 'oth-nf6', ply: 3 },
    summary:
      'Black plays ...e6, ready for ...d5 or ...Bb4: you play 3.d4 and you are in your Queen\'s Gambit course: the Nimzo-Indian after 3...Bb4, the Queen\'s Gambit Declined after 3...d5.',
    plan:
      'You are now in the Nimzo-Indian Rubinstein (4.e3) from your Queen\'s Gambit course, in exactly the same position: follow its plan. Develop with Bd3, Nf3 and O-O, then a3 to ask the b4-bishop a question; if Black takes on c3, you get the two bishops. Push e4 when it is ready and open the position for your bishops: Black wants it closed, with the knights on good squares.',
    moves: [
      {
        san: 'e6',
        why: 'Black prepares ...d5 or ...Bb4. Against ...e6, the fianchetto is less useful: the e6- and d5-pawns would block your g2-bishop.',
        ideas: ['center'],
        marks: ['d7d5:red', 'f8b4:red'],
      },
      {
        san: 'd4',
        why: 'Take the centre with a pawn: you transpose into your Queen\'s Gambit course (1.d4 Nf6 2.c4 e6 3.Nc3), so you already know the plans.',
        ideas: ['center'],
        marks: ['d4e5', 'd4c5'],
        deeper:
          'After 3...d5 you are in the Queen\'s Gambit Declined: play 4.cxd5 exd5 5.Bg5, the Exchange Variation and its Carlsbad structure, as in "1...e6 2.Nc3 d5 3.d4: your Queen\'s Gambit". After 3...Bb4 you are in the Nimzo-Indian. Other English players choose 3.e4 here, a sharper fight; 3.d4 takes you home.',
      },
      {
        san: 'Bb4',
        why: 'The Nimzo-Indian: Black pins your knight and plans ...Bxc3 to damage your pawns and fight for e4.',
        ideas: ['pin'],
        marks: ['b4c3:red', 'c3e4'],
      },
      {
        san: 'e3',
        why: 'The Rubinstein from your Queen\'s Gambit course: a solid centre, and the f1-bishop is free to develop.',
        ideas: ['development', 'center'],
        marks: ['f1d3'],
      },
      {
        san: 'O-O',
        why: 'Black castles before choosing a plan.',
        ideas: ['castle'],
      },
      {
        san: 'Bd3',
        why: 'Develop the bishop to its best square, aimed at h7 and covering e4.',
        ideas: ['development'],
        marks: ['d3h7', 'd3e4'],
      },
      {
        san: 'd5',
        why: 'Black claims a share of the centre.',
        ideas: ['center'],
        marks: ['d5c4:red'],
      },
      {
        san: 'Nf3',
        why: 'Develop and get ready to castle.',
        ideas: ['development', 'castle'],
        marks: ['f3e5'],
      },
      {
        san: 'c5',
        why: 'Black hits your d4-pawn from the side.',
        ideas: ['counter-center'],
        marks: ['c5d4:red'],
      },
      {
        san: 'O-O',
        why: 'Castle: now you are in the main line of your Nimzo-Indian, with a3 and the two bishops coming.',
        ideas: ['castle'],
      },
    ],
  },

  // ---------------------------------------------------------------- 1...Nf6 2.Nc3 d5
  {
    id: 'oth-nf6-d5',
    name: '1...Nf6 2.Nc3 d5: the knight on d5 gets chased',
    kind: 'branch',
    often: 'sometimes',
    from: { line: 'oth-nf6', ply: 3 },
    summary:
      'Black pushes ...d5 at once: you trade on d5, and Black\'s knight on d5 is hit by your c3-knight and the g2-bishop, so it has to move or trade.',
    plan:
      'After ...Nxc3 bxc3 you have a big pawn mass in the middle (c3, d2, e2) and the half-open b-file. Your plan: Rb1 to hit b7 (the g2-bishop hits it too), castle, then d4 or d3 and e4 to grow the centre. Black plays ...c5 and ...Qa5 against your c3-pawn, and ...Be6 or ...Rb8 to defend b7. Keep the c3-pawn guarded and push your centre pawns when they are safe.',
    moves: [
      {
        san: 'd5',
        why: 'Black takes the centre at once, like a Grünfeld. But the pawn can be traded at once, and Black\'s knight will have to take back.',
        ideas: ['counter-center'],
        marks: ['d5c4:red'],
      },
      {
        san: 'cxd5',
        why: 'Trade your side pawn for Black\'s centre pawn: now a Black piece must take back on d5, where your pieces can hit it.',
        ideas: ['center'],
        marks: ['c4d5'],
      },
      {
        san: 'Nxd5',
        why: 'Black takes back with the knight. It is in the middle of the board, but it can be attacked.',
        marks: ['d5'],
      },
      {
        san: 'g3',
        why: 'The fianchetto again: the bishop on g2 will hit the d5-knight a second time.',
        ideas: ['fianchetto', 'tempo'],
        marks: ['f1g2', 'g2d5'],
        whyNot: [
          {
            san: 'e4',
            alsoGood: true,
            text: 'Also good, and the engine\'s favourite: 4.e4 Nxc3 gives you a big centre. But after 5.dxc3 Qxd1+ the queens are off early. The fianchetto is the simple plan of this course.',
          },
        ],
        deeper:
          'After 4...e5 5.Bg2 you are in the main line by another move order ("Main line: 1...e5, the Reversed Sicilian (2...Nf6 3.g3 d5)"): exactly the same position.',
      },
      {
        san: 'g6',
        why: 'Black prepares to fianchetto the bishop too, like in the Grünfeld.',
        ideas: ['fianchetto'],
      },
      {
        san: 'Bg2',
        why: 'The bishop hits the d5-knight a second time. Now the knight is attacked twice (Nc3, Bg2) and defended once (the queen).',
        ideas: ['fianchetto', 'tempo'],
        marks: ['g2d5', 'c3d5'],
        deeper:
          'Count before Black moves: two attackers, one defender. Black must trade (...Nxc3), move the knight (...Nb6) or add a defender (...c6, ...e6). The natural 5...Bg7? just loses the knight: see "5...Bg7? the d5-knight hangs again".',
      },
      {
        san: 'Nxc3',
        why: 'Black trades the knight before it is lost.',
        ideas: ['trades'],
      },
      {
        san: 'bxc3',
        why: 'Take back towards the centre: your c3-pawn supports d4 later, and the b-file opens for your rook.',
        ideas: ['center', 'half-open-file'],
        marks: ['c3d4', 'a1b1'],
      },
      {
        san: 'Bg7',
        why: 'Black\'s bishop takes the long diagonal, aimed at your c3-pawn.',
        ideas: ['fianchetto'],
        marks: ['g7c3:red'],
      },
      {
        san: 'Rb1',
        why: 'The rook goes to the open b-file, where it hits b7 together with the g2-bishop.',
        ideas: ['half-open-file'],
        marks: ['b1b7', 'g2b7'],
      },
      {
        san: 'Nc6',
        why: 'Black develops and covers b8, d4 and e5. Now b7 is safe because the c6-knight blocks your bishop.',
        ideas: ['development'],
      },
      {
        san: 'Nf3',
        why: 'Develop the last kingside piece and get ready to castle.',
        ideas: ['development', 'castle'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'Castle too. Next comes d4 (or d3 and e4) to build a strong centre.',
        ideas: ['castle'],
        marks: ['d2d4'],
      },
    ],
  },

  // ---------------------------------------------------------------- trap: 5...Bg7? hangs d5
  {
    id: 'oth-nf6-bg7',
    name: '5...Bg7? the d5-knight hangs again',
    kind: 'trap',
    from: { line: 'oth-nf6-d5', ply: 9 },
    summary:
      'Black develops the bishop without looking at d5: the knight there is attacked twice and defended once, and 6.Nxd5 wins it.',
    plan:
      'You are a knight up for a pawn. Develop calmly (Nf3, O-O, d3), keep your pieces protected, and trade pieces: every trade brings you closer to a won endgame.',
    moves: [
      {
        san: 'Bg7',
        why: 'A natural developing move, but Black forgot the knight on d5: it is attacked by your c3-knight and the g2-bishop, and only the queen defends it.',
        mistake: true,
        marks: ['c3d5:red', 'g2d5:red'],
      },
      {
        san: 'Nxd5',
        why: 'Take it. If 6...Qxd5, then 7.Bxd5 and Black\'s queen is gone too.',
        ideas: ['counting'],
        marks: ['c3d5', 'g2d5'],
        deeper:
          'And 6...Bxb2 doesn\'t help Black: 7.Bxb2 and you are still a piece up. This is the same idea as in "5...Nc6? the knight on d5 hangs": count attackers and defenders on d5.',
      },
      {
        san: 'c5',
        why: 'Black tries to cut off your knight\'s way back.',
        marks: ['c5'],
      },
      {
        san: 'Ne3',
        why: 'Bring the knight back to safety. You are a whole piece up.',
        marks: ['d5e3'],
      },
    ],
  },

  // ---------------------------------------------------------------- 1...c5: the Symmetrical English
  {
    id: 'oth-c5',
    name: '1...c5: the Symmetrical English (7.d4)',
    kind: 'branch',
    often: 'common',
    from: { line: 'main', ply: 1 },
    summary:
      'Black copies your moves: you build the same fianchetto setup, then use your extra move to break first with d4 and get the more active pieces.',
    plan:
      'The structure is now a Sicilian-type position with the c-file half-open for Black and the d-file half-open for you. Your plan: Bd2 or Be3, the rooks to c1 and d1, b3 to protect c4, and a knight jump to d5 (Nd5 trades Black\'s f6-knight, a defender of the king). The g2-bishop hits b7, and the queen on d3 watches d6. Black wants ...Be6 to hit c4, ...Qa5 and ...Rc8. Be careful with your queen on the long diagonal of the g7-bishop: if the f6-knight moves, the bishop attacks whatever is on d4, c3, b2 or a1.',
    moves: [
      {
        san: 'c5',
        why: 'Black copies you: a pawn on c5 fights for d4 from the side, the same idea as your c4.',
        ideas: ['center'],
        marks: ['c5d4:red'],
      },
      {
        san: 'Nc3',
        why: 'Develop the knight to its best square, aimed at d5 and e4.',
        ideas: ['development'],
        marks: ['c3d5', 'c3e4'],
      },
      {
        san: 'Nc6',
        why: 'Black copies again, the knight aimed at d4.',
        ideas: ['development'],
        marks: ['c6d4:red'],
      },
      {
        san: 'g3',
        why: 'The fianchetto: same setup against everything.',
        ideas: ['fianchetto'],
        marks: ['f1g2'],
      },
      {
        san: 'g6',
        why: 'Black copies once more: a fianchetto too.',
        ideas: ['fianchetto'],
      },
      {
        san: 'Bg2',
        why: 'The bishop takes the long diagonal, aimed at b7 and guarding your king.',
        ideas: ['fianchetto'],
        marks: ['g2b7'],
      },
      {
        san: 'Bg7',
        why: 'Black\'s bishop takes its long diagonal too. The position is a mirror, but you have the extra move.',
        ideas: ['fianchetto'],
        marks: ['g7b2:red'],
      },
      {
        san: 'Nf3',
        why: 'Develop and cover d4: you need the knight on f3 before you can play d4.',
        ideas: ['development'],
        marks: ['f3d4'],
        whyNot: [
          {
            san: 'd4',
            text: 'Too early: d4 is attacked by the c5-pawn, the c6-knight and the g7-bishop, and only your queen guards it. 5.d4? cxd4 and the pawn is gone. See "5.d4? the break before Nf3 drops a pawn".',
          },
        ],
        deeper:
          'Black also plays 5...e6 and ...Nge7, or 5...e5 with ...Nge7 (Botvinnik\'s setup, the same as your closed English). Against those, play O-O, d3, a3, Rb1 and b4: the queenside plan you know from "2...Nc6 3.g3 g6: the closed English".',
      },
      {
        san: 'Nf6',
        why: 'Black copies again: develop and castle next.',
        ideas: ['development'],
      },
      {
        san: 'O-O',
        why: 'Castle first: your king is safe before the centre opens.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'Black castles too. Still a mirror.',
        ideas: ['castle'],
      },
      {
        san: 'd4',
        why: 'Now use your extra move: break in the centre first. The pawn is guarded by the knight and the queen, and it opens the d-file and the c1-bishop.',
        ideas: ['pawn-break', 'initiative'],
        marks: ['d2d4', 'f3d4', 'd1d4'],
        whyNot: [
          {
            san: 'd3',
            alsoGood: true,
            text: 'Playable, with a3, Rb1 and b4 to follow, and Black has nothing special. But it lets Black play ...d5 first and take the initiative; d4 is the move that uses your extra tempo.',
          },
        ],
        deeper:
          'If Black doesn\'t take (7...d6), push past with 8.d5: after 8...Na5 Black\'s knight is on the edge, and you play Nd2, Qc2 and b3 to keep it out of play.',
      },
      {
        san: 'cxd4',
        why: 'Black trades, the most common answer.',
        ideas: ['trades'],
      },
      {
        san: 'Nxd4',
        why: 'Take back with the knight, towards the centre.',
        ideas: ['center'],
        marks: ['f3d4'],
      },
      {
        san: 'Nxd4',
        why: 'Black trades knights.',
        ideas: ['trades'],
      },
      {
        san: 'Qxd4',
        why: 'Take back with the queen. It stands well in the centre, but it is on the long diagonal of the g7-bishop: only the f6-knight is in between.',
        marks: ['d4', 'g7d4:red'],
      },
      {
        san: 'd6',
        why: 'Black opens the c8-bishop and covers c5 and e5.',
        ideas: ['development'],
      },
      {
        san: 'Qd3',
        why: 'Step off the long diagonal before the f6-knight moves and the g7-bishop hits the queen. From d3 the queen guards c4 and looks at d6.',
        ideas: ['prophylaxis', 'discovered-attack'],
        marks: ['g7d4:red', 'd3d6'],
      },
      {
        san: 'Be6',
        why: 'Black develops the bishop and hits your c4-pawn.',
        ideas: ['development'],
        marks: ['e6c4:red'],
      },
      {
        san: 'Bd2',
        why: 'Develop the last minor piece and connect your rooks: they go to c1 and d1 next. b3 will make c4 solid.',
        ideas: ['development'],
        marks: ['a1c1', 'f1d1', 'b2b3'],
      },
    ],
  },

  // ---------------------------------------------------------------- trap: 5.d4? in the Symmetrical
  {
    id: 'oth-c5-d4',
    name: '5.d4? the break before Nf3 drops a pawn',
    kind: 'trap',
    from: { line: 'oth-c5', ply: 8 },
    summary:
      'You break with d4 before your knight is on f3: three Black pieces hit d4 and only your queen guards it, so 5...cxd4 simply wins a pawn.',
    plan:
      'You are a pawn down, and Black\'s d4-pawn cramps your position. Develop quickly (Nf3, O-O), and try to win the d4-pawn back with Nf3, e3 and your pieces. Next time: count the attackers before you push a pawn. Play Nf3 and O-O first, then d4.',
    moves: [
      {
        san: 'd4',
        why: 'It looks active, but count: the d4-pawn is attacked by the c5-pawn, the c6-knight and the g7-bishop, and defended only by the queen.',
        mistake: true,
        ideas: ['counting'],
        marks: ['c5d4:red', 'c6d4:red', 'g7d4:red'],
      },
      {
        san: 'cxd4',
        why: 'Black takes. If you take back on d4, you lose more: the knight and bishop are still aiming there.',
        marks: ['c5d4'],
      },
      {
        san: 'Nb5',
        why: 'The knight hits d4 (and d6), trying to win the pawn back.',
        marks: ['b5d4', 'b5d6'],
      },
      {
        san: 'a6',
        why: 'Black simply chases the knight away.',
        ideas: ['tempo'],
        marks: ['a6b5:red'],
      },
      {
        san: 'Na3',
        why: 'The knight has to go to the edge. Black keeps the extra pawn and has the better position.',
        marks: ['b5a3'],
      },
    ],
  },

  // ---------------------------------------------------------------- 1...e6: your Queen's Gambit
  {
    id: 'oth-e6',
    name: '1...e6 2.Nc3 d5 3.d4: your Queen\'s Gambit',
    kind: 'branch',
    often: 'common',
    from: { line: 'main', ply: 1 },
    summary:
      'Black prepares ...d5: you play d4 and you are in the Queen\'s Gambit Declined from your Queen\'s Gambit course: trade on d5 and play the Carlsbad with the minority attack.',
    plan:
      'This is exactly the main line of your Queen\'s Gambit (the Exchange Variation), so you know the plan: Qc2, Nge2 or Nf3, O-O, then the minority attack Rb1, b4 and b5 against Black\'s c6-pawn, to leave Black with a weak pawn on c6 or d5. Black plays on the kingside with ...Ne4 and ...f5, or ...Nf8–g6. Keep the queen on c2 watching h7 and e4.',
    moves: [
      {
        san: 'e6',
        why: 'Black prepares ...d5 with a pawn behind it, so that after cxd5 Black can take back with a pawn.',
        ideas: ['center'],
        marks: ['d7d5:red'],
      },
      {
        san: 'Nc3',
        why: 'Your usual knight move: it aims at d5 and e4.',
        ideas: ['development'],
        marks: ['c3d5', 'c3e4'],
        deeper:
          'If Black pins at once with 2...Bb4, the simplest answer is 3.e3 and then Nge2 (or 3.Qb3, which the engine likes too): the knight on e2 supports c3, so ...Bxc3 never damages your pawns.',
      },
      {
        san: 'd5',
        why: 'Black takes the centre with the pawn: now the d5-pawn is guarded by the e6-pawn.',
        ideas: ['center'],
        marks: ['d5c4:red'],
      },
      {
        san: 'd4',
        why: 'Your Queen\'s Gambit by another move order: the same position as 1.d4 d5 2.c4 e6 3.Nc3. You already know these plans.',
        ideas: ['center'],
        marks: ['d4e5', 'd4c5'],
        deeper:
          'Every Black answer now is a line of your Queen\'s Gambit course: 3...c5 is the Tarrasch, 3...c6 the Triangle, 3...Be7 and 3...Bb4 have their own lines, and 3...dxc4 is the Queen\'s Gambit Accepted. You don\'t need new moves here.',
      },
      {
        san: 'Nf6',
        why: 'Black develops and guards d5.',
        ideas: ['development'],
        marks: ['f6d5'],
      },
      {
        san: 'cxd5',
        why: 'The Exchange Variation: you fix the pawn structure. After exd5 you have the Carlsbad structure, with a clear plan.',
        ideas: ['carlsbad'],
        marks: ['c4d5'],
      },
      {
        san: 'exd5',
        why: 'Black takes back with the pawn and keeps a pawn in the centre.',
        ideas: ['carlsbad'],
      },
      {
        san: 'Bg5',
        why: 'Pin the f6-knight to the queen: it puts pressure on d5 and makes ...Ne4 harder.',
        ideas: ['pin'],
        marks: ['g5f6', 'f6d8'],
      },
      {
        san: 'Be7',
        why: 'Black breaks the pin by putting the bishop between knight and queen.',
        ideas: ['pin'],
      },
      {
        san: 'e3',
        why: 'Build the centre and free the f1-bishop.',
        ideas: ['development'],
        marks: ['f1d3'],
      },
      {
        san: 'c6',
        why: 'Black supports d5 and makes room for the queen on b6 or c7. This is the Carlsbad structure.',
        ideas: ['carlsbad'],
        marks: ['c6d5'],
      },
      {
        san: 'Bd3',
        why: 'The bishop goes to its best square, aimed at h7. You are now in the main line of your Queen\'s Gambit: Qc2, Nge2, O-O and the minority attack come next.',
        ideas: ['development', 'minority-attack'],
        marks: ['d3h7', 'b2b4', 'b4b5'],
      },
    ],
  },

  // ---------------------------------------------------------------- 1...c6
  {
    id: 'oth-c6',
    name: '1...c6 2.Nf3 d5: a calm fianchetto setup',
    kind: 'branch',
    often: 'sometimes',
    from: { line: 'main', ply: 1 },
    summary:
      'Black prepares ...d5 with a pawn behind it (a Slav idea): you fianchetto, castle, trade on d5 and break with e4, or hit b7 with Qb3 when the c8-bishop leaves.',
    plan:
      'After cxd5 exd5 the structure is a Carlsbad, seen from the other side: Black has the c6- and d5-pawns, you have the half-open c-file. Two plans: the e4 break (Nd4 to chase the f5-bishop, then e4 to attack d5), or the minority attack with Rb1, b4 and b5 against c6, the same idea you know from your Queen\'s Gambit. Whenever Black\'s bishop leaves c8, b7 is weak: Qb3 hits it.',
    moves: [
      {
        san: 'c6',
        why: 'Black prepares ...d5, so that after cxd5 Black can take back with a pawn. You know this idea from your Slav.',
        ideas: ['center'],
        marks: ['d7d5:red'],
      },
      {
        san: 'Nf3',
        why: 'Develop the knight and wait: Nf3 controls e5 and d4, and keeps the e-pawn free.',
        ideas: ['development'],
        marks: ['f3e5', 'f3d4'],
        deeper:
          'You could also play 2.e4: after 2...d5 3.exd5 cxd5 4.d4 you are in a Caro-Kann (the Panov Attack), which you know from Black\'s side. It is a good plan but needs its own theory: Nf3 and the fianchetto keep the one setup.',
      },
      {
        san: 'd5',
        why: 'Black takes the centre.',
        ideas: ['center'],
        marks: ['d5c4:red'],
      },
      {
        san: 'g3',
        why: 'The fianchetto: the g2-bishop will hit d5 and, if the c8-bishop leaves, b7.',
        ideas: ['fianchetto'],
        marks: ['f1g2', 'g2d5'],
        whyNot: [
          {
            san: 'd4',
            alsoGood: true,
            text: 'The engine\'s favourite: 3.d4 makes it a Slav, which you know well from Black\'s side. Good too, but then you need the White side of the Slav.',
          },
        ],
      },
      {
        san: 'Nf6',
        why: 'Black develops and guards d5.',
        ideas: ['development'],
      },
      {
        san: 'Bg2',
        why: 'The bishop takes the long diagonal and adds pressure to d5.',
        ideas: ['fianchetto'],
        marks: ['g2d5'],
        deeper:
          'If Black takes your pawn with 4...dxc4, don\'t worry: play 5.O-O and win it back with Na3xc4 (or Qc2xc4). The engine rates these lines as equal to slightly better for you.',
      },
      {
        san: 'Bf5',
        why: 'Black develops the light-squared bishop outside the pawn chain, before ...e6 shuts it in. But b7 loses a defender.',
        ideas: ['development'],
        marks: ['b7:red'],
      },
      {
        san: 'O-O',
        why: 'Castle first: your king is safe before you start the fight.',
        ideas: ['castle'],
        whyNot: [
          {
            san: 'Qb3',
            alsoGood: true,
            text: 'Also good: the queen hits b7 at once, now that the c8-bishop has left. After 5...Qb6 the queens often come off. Castling first keeps that idea for later.',
          },
        ],
      },
      {
        san: 'e6',
        why: 'Black supports d5 and opens the f8-bishop.',
        ideas: ['pawn-chain'],
        marks: ['e6d5'],
      },
      {
        san: 'cxd5',
        why: 'Fix the structure: after exd5 you get the half-open c-file and a clear target on c6.',
        ideas: ['half-open-file'],
        marks: ['c4d5'],
      },
      {
        san: 'exd5',
        why: 'Black takes back with the e-pawn: now the e-file is half-open for Black, and the c-file for you.',
        ideas: ['carlsbad'],
      },
      {
        san: 'd3',
        why: 'Prepare e4: the d3-pawn will support it, and it opens the c1-bishop.',
        ideas: ['pawn-break'],
        marks: ['d3e4', 'e2e4'],
      },
      {
        san: 'Be7',
        why: 'Black develops and prepares to castle.',
        ideas: ['development'],
      },
      {
        san: 'Nc3',
        why: 'The knight adds pressure on d5 and supports e4.',
        ideas: ['development'],
        marks: ['c3d5', 'c3e4'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'Nd4',
        why: 'Chase the f5-bishop before you play e4: on d4 the knight also looks at c6, e6 and f5.',
        ideas: ['tempo'],
        marks: ['d4f5', 'e2e4'],
      },
      {
        san: 'Bg6',
        why: 'Black keeps the bishop on the b1–h7 diagonal.',
      },
      {
        san: 'e4',
        why: 'The break: you hit d5 with a pawn, and your g2-bishop and c3-knight join in. Black\'s centre comes under pressure.',
        ideas: ['pawn-break', 'center'],
        marks: ['e4d5', 'g2d5', 'c3d5'],
      },
    ],
  },

  // ---------------------------------------------------------------- 1...g6
  {
    id: 'oth-g6',
    name: '1...g6 2.Nc3 Bg7 3.g3 e5: back to the closed English',
    kind: 'branch',
    often: 'sometimes',
    from: { line: 'main', ply: 1 },
    summary:
      'Black fianchettoes first and plays ...e5 later: with your usual moves you reach the same closed English as after 1...e5 2.Nc3 Nc6.',
    plan:
      'This is exactly the position of "2...Nc6 3.g3 g6: the closed English", reached by another move order: follow its plan. Nge2, O-O, Rb1, a3 and b4–b5 on the queenside; Black plays ...f5 and ...Nf6 on the kingside. If Black plays ...c5 instead of ...e5, you are in the Symmetrical English; if ...Nf6 and ...d6, in the King\'s Indian setup.',
    moves: [
      {
        san: 'g6',
        why: 'Black fianchettoes first and keeps every other choice open.',
        ideas: ['fianchetto'],
      },
      {
        san: 'Nc3',
        why: 'Your usual move: the knight aims at d5 and e4, and blocks the long diagonal of Black\'s bishop.',
        ideas: ['development'],
        marks: ['c3d5', 'c3e4'],
      },
      {
        san: 'Bg7',
        why: 'Black\'s bishop takes the long diagonal and looks at your c3-knight.',
        ideas: ['fianchetto'],
        marks: ['g7c3:red'],
      },
      {
        san: 'g3',
        why: 'The fianchetto, as always.',
        ideas: ['fianchetto'],
        marks: ['f1g2'],
        whyNot: [
          {
            san: 'd4',
            alsoGood: true,
            text: 'The engine\'s favourite: you take the centre, and after ...Nf6 and ...d6 you are close to the King\'s Indian of your Queen\'s Gambit course. Good too; the fianchetto keeps one plan.',
          },
        ],
        deeper:
          'Black now chooses the structure. 3...c5 4.Bg2 Nc6 5.Nf3 is the Symmetrical English ("1...c5: the Symmetrical English (7.d4)"). 3...Nf6 4.Bg2 O-O 5.Nf3 d6 is the King\'s Indian setup ("1...Nf6 2.Nc3 g6: the King\'s Indian setup").',
      },
      {
        san: 'e5',
        why: 'Black takes space in the centre.',
        ideas: ['center'],
        marks: ['e5d4:red'],
      },
      {
        san: 'Bg2',
        why: 'The bishop takes the long diagonal, aimed at b7.',
        ideas: ['fianchetto'],
        marks: ['g2b7'],
      },
      {
        san: 'Nc6',
        why: 'Black develops and guards e5.',
        ideas: ['development'],
        marks: ['c6e5'],
      },
      {
        san: 'd3',
        why: 'Calm and solid: control e4 and open the c1-bishop.',
        ideas: ['development'],
        marks: ['d3e4'],
      },
      {
        san: 'd6',
        why: 'Black supports e5. You are now in the closed English: the same position as after 1...e5 2.Nc3 Nc6 3.g3 g6 4.Bg2 Bg7 5.d3 d6.',
        ideas: ['pawn-chain'],
      },
      {
        san: 'e3',
        why: 'Take d4 away from Black\'s knight and prepare Nge2, as in your closed English.',
        ideas: ['prophylaxis'],
        marks: ['e3d4', 'g1e2'],
      },
    ],
  },

  // ---------------------------------------------------------------- 1...f5
  {
    id: 'oth-f5',
    name: '1...f5: the Leningrad Dutch setup',
    kind: 'branch',
    often: 'sometimes',
    from: { line: 'main', ply: 1 },
    summary:
      'Black plays a Dutch with ...f5, ...g6 and ...Bg7: you fianchetto, castle, take the centre with d4 and push d5, then play b4 on the queenside.',
    plan:
      'Your d5-pawn takes away e6 and c6 from Black and cramps the position. Play on the queenside: b4 (the rook on b1 supports it), Bb2 against the long diagonal, and Nd4 to jump to e6 or b5. Black wants ...e5 or ...c6 to break up your centre, and ...Qe8–h5 or ...Ng4 on the kingside. The e4 break (supported by Qc2 or Nd2) comes later, when Black\'s f5-pawn is a target. An evaluation near +0.5 is a good result.',
    moves: [
      {
        san: 'f5',
        why: 'The Dutch: Black grabs e4 with the f-pawn and plans a kingside attack. It weakens the e8–h5 diagonal and the e6-square.',
        ideas: ['space'],
        marks: ['f5e4:red', 'e6:red'],
      },
      {
        san: 'Nc3',
        why: 'The knight fights for e4, the square Black wants.',
        ideas: ['development', 'center'],
        marks: ['c3e4'],
      },
      {
        san: 'Nf6',
        why: 'Black develops and adds a second guard of e4.',
        ideas: ['development'],
        marks: ['f6e4'],
      },
      {
        san: 'g3',
        why: 'The fianchetto: the g2-bishop also hits e4 and d5.',
        ideas: ['fianchetto'],
        marks: ['f1g2', 'g2e4'],
        deeper:
          'Against 3...e6 (the classical Dutch or the Stonewall with ...d5), the plan is the same: Bg2, Nf3, O-O, then d4 or d3 and e4.',
      },
      {
        san: 'g6',
        why: 'Black fianchettoes too: the Leningrad Dutch.',
        ideas: ['fianchetto'],
      },
      {
        san: 'Bg2',
        why: 'The bishop takes the long diagonal.',
        ideas: ['fianchetto'],
        marks: ['g2b7'],
      },
      {
        san: 'Bg7',
        why: 'Black\'s bishop takes the other long diagonal.',
        ideas: ['fianchetto'],
        marks: ['g7b2:red'],
      },
      {
        san: 'Nf3',
        why: 'Develop and get ready to castle. The knight also prepares d4.',
        ideas: ['development', 'castle'],
        marks: ['f3d4'],
      },
      {
        san: 'd6',
        why: 'Black prepares ...e5, the central break.',
        ideas: ['pawn-break'],
        marks: ['e7e5:red'],
      },
      {
        san: 'O-O',
        why: 'Castle: your king is safe behind the g2-bishop.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'd4',
        why: 'Take the centre: Black\'s f-pawn can\'t fight d4, and the pawn is well guarded by the knight and the queen.',
        ideas: ['center', 'space'],
        marks: ['d2d4', 'f3d4'],
        whyNot: [
          {
            san: 'd3',
            alsoGood: true,
            text: 'Also fine: d3 and later e4 (supported by Qc2) is a calm plan. d4 takes more space.',
          },
        ],
      },
      {
        san: 'Qe8',
        why: 'The Leningrad queen move: Black prepares ...e5, and the queen may go to h5 for an attack.',
        marks: ['e8h5:red', 'e7e5:red'],
      },
      {
        san: 'd5',
        why: 'Push past: the pawn takes away e6 and c6 from Black\'s pieces and makes ...e5 less attractive (you could take en passant and open the long diagonal).',
        ideas: ['space'],
        marks: ['d5e6', 'd5c6'],
      },
      {
        san: 'Na6',
        why: 'Black\'s knight heads for c5, the square your d4-pawn left.',
        ideas: ['knight-tour'],
        marks: ['a6c5:red'],
      },
      {
        san: 'Rb1',
        why: 'Prepare b4: the rook will support the pawn, and b4 will chase the knight from c5.',
        ideas: ['half-open-file'],
        marks: ['b2b4', 'b1b4'],
      },
      {
        san: 'Nc5',
        why: 'The knight arrives on its good square.',
        marks: ['c5'],
      },
      {
        san: 'b4',
        why: 'Chase it away and gain space on the queenside.',
        ideas: ['tempo', 'space'],
        marks: ['b4c5'],
      },
    ],
  },

  // ---------------------------------------------------------------- 1...d5
  {
    id: 'oth-d5',
    name: '1...d5 2.cxd5 Qxd5 3.Nc3: the queen comes out too early',
    kind: 'branch',
    often: 'sometimes',
    from: { line: 'main', ply: 1 },
    summary:
      'Black pushes ...d5 and takes back with the queen: you develop with tempo (Nc3), take the centre with d4 and e4, and Black falls behind in development.',
    plan:
      'You have two centre pawns (d4 and e4) against none, and Black\'s queen will be chased again (by e5 or Nd5 or a bishop). Develop fast: Bc4 or Be2, O-O, Rd1 or Rc1, and push e5 to gain space. Watch your d4-pawn and the b2-pawn, the queen\'s favourite targets. With the two pawns in the centre, an evaluation near +1 to +2 is normal: you are clearly better.',
    moves: [
      {
        san: 'd5',
        why: 'Black hits c4 at once. It looks active, but after cxd5 Black can\'t take back with a pawn, only with the queen.',
        deeper:
          'The engine doesn\'t call 1...d5 a mistake, but it is one of Black\'s weaker first moves: the trade on d5 gives you a centre pawn for your side pawn, and Black\'s queen comes out early.',
        ideas: ['early-queen'],
        marks: ['d5c4:red'],
      },
      {
        san: 'cxd5',
        why: 'Take it: you trade a side pawn for a centre pawn, and Black must take back with the queen.',
        ideas: ['center'],
        marks: ['c4d5'],
      },
      {
        san: 'Qxd5',
        why: 'Black takes back with the queen. Now the queen stands in the middle, where your pieces can attack it.',
        ideas: ['early-queen'],
        marks: ['d5'],
      },
      {
        san: 'Nc3',
        why: 'Develop with tempo: the knight attacks the queen, so you get a free move.',
        ideas: ['tempo', 'early-queen'],
        marks: ['c3d5'],
      },
      {
        san: 'Qa5',
        why: 'The queen goes to a5, the same square as in the Scandinavian. It pins your c3-knight against the e1-king once your d-pawn moves.',
        ideas: ['pin'],
        marks: ['a5e1:red'],
        deeper:
          'Black also plays 3...Qd8 or 3...Qd6, safer squares. Your plan is the same: d4, Nf3, e4 and quick development. 3...Qe5? is a mistake: see "3...Qe5? the queen walks into more tempo moves".',
      },
      {
        san: 'd4',
        why: 'Take the centre. With the d-pawn on d4, the e-pawn can follow to e4.',
        ideas: ['center'],
        marks: ['d2d4', 'e2e4'],
      },
      {
        san: 'Nf6',
        why: 'Black develops and covers e4.',
        ideas: ['development'],
        marks: ['f6e4:red'],
      },
      {
        san: 'Nf3',
        why: 'Develop and get ready to castle.',
        ideas: ['development'],
        marks: ['f3e5'],
        whyNot: [
          {
            san: 'Bd2',
            alsoGood: true,
            text: 'The engine\'s slight favourite: it breaks the pin on c3 first. Both moves lead to the same kind of position.',
          },
        ],
      },
      {
        san: 'c6',
        why: 'Black gives the queen a way back (d8, c7) and guards d5 and b5.',
        ideas: ['prophylaxis'],
      },
      {
        san: 'Bd2',
        why: 'Unpin the c3-knight: now it can move, and when it does, the d2-bishop hits the queen on a5.',
        ideas: ['pin', 'discovered-attack'],
        marks: ['d2a5', 'c3e4'],
      },
      {
        san: 'Bf5',
        why: 'Black develops the bishop and aims at e4, to stop your e-pawn. But it allows a strong move.',
        dubious: true,
        marks: ['f5e4:red'],
      },
      {
        san: 'e4',
        why: 'Push anyway: the pawn hits the f5-bishop, and it can\'t be taken. 7...Bxe4 or 7...Nxe4 is met by Nxe4, and the d2-bishop attacks the queen.',
        ideas: ['center', 'discovered-attack', 'tempo'],
        marks: ['e4f5', 'd2a5'],
        deeper:
          'See "7...Bxe4? the knight takes back with a discovered attack": once your c3-knight moves, the bishop on d2 sees the queen on a5. This is the point of 6.Bd2.',
      },
      {
        san: 'Bg4',
        why: 'The bishop steps aside and pins your f3-knight.',
        ideas: ['pin'],
        marks: ['g4d1:red'],
      },
      {
        san: 'h3',
        why: 'Ask the bishop: take or go back.',
        ideas: ['tempo'],
        marks: ['h3g4'],
      },
      {
        san: 'Bxf3',
        why: 'Black takes the knight.',
        ideas: ['trades'],
      },
      {
        san: 'Qxf3',
        why: 'Take back with the queen: you have the two bishops, a big centre, and your queen is already active.',
        ideas: ['center', 'development'],
        marks: ['d4', 'e4'],
      },
    ],
  },

  // ---------------------------------------------------------------- trap: 3...Qe5?
  {
    id: 'oth-d5-qe5',
    name: '3...Qe5? the queen walks into more tempo moves',
    kind: 'trap',
    from: { line: 'oth-d5', ply: 5 },
    summary:
      'Black\'s queen goes to e5, where your knight and pawns can hit it again: you develop with tempo twice more and get a big lead.',
    plan:
      'Black\'s queen has moved four times, and you have the centre and fast development. Keep hitting it when you can (e5, Nd5, a bishop), finish development with Bc4 or Be2 and O-O, and open lines while Black\'s pieces are still at home.',
    moves: [
      {
        san: 'Qe5',
        why: 'The queen looks at your king through the e-file, but e5 is a square where your pieces can hit it with tempo.',
        mistake: true,
        ideas: ['early-queen'],
        marks: ['e5e2:red'],
      },
      {
        san: 'Nf3',
        why: 'Develop with tempo: the knight attacks the queen again.',
        ideas: ['tempo', 'early-queen'],
        marks: ['f3e5'],
      },
      {
        san: 'Qa5',
        why: 'The queen moves a third time.',
        ideas: ['early-queen'],
      },
      {
        san: 'd4',
        why: 'Take the centre: you have three pieces and a pawn in play, Black has only the queen.',
        ideas: ['center', 'development'],
        marks: ['d2d4', 'e2e4'],
      },
      {
        san: 'Nf6',
        why: 'Black finally develops a piece.',
        ideas: ['development'],
      },
      {
        san: 'Bd2',
        why: 'Unpin the c3-knight, so that when it moves the bishop hits the queen.',
        ideas: ['pin', 'discovered-attack'],
        marks: ['d2a5'],
      },
      {
        san: 'c6',
        why: 'Black gives the queen a way home.',
      },
      {
        san: 'e4',
        why: 'The big centre: two pawns side by side, and e5 next will chase the f6-knight.',
        ideas: ['center', 'space'],
        marks: ['e4e5', 'd4', 'e4'],
      },
    ],
  },

  // ---------------------------------------------------------------- trap: 7...Bxe4?
  {
    id: 'oth-d5-bxe4',
    name: '7...Bxe4? the knight takes back with a discovered attack',
    kind: 'trap',
    from: { line: 'oth-d5', ply: 13 },
    summary:
      'Black takes your e4-pawn with the bishop: Nxe4 takes back and uncovers your d2-bishop against the queen on a5, so Black loses a piece.',
    plan:
      'You are a piece up. Finish your development (Bc4 or Bd3, O-O), keep your pieces protected, and trade when you can: a piece up, every trade helps you.',
    moves: [
      {
        san: 'Bxe4',
        why: 'Black thinks the c3-knight is pinned to your king by the queen on a5. Since 6.Bd2 it isn\'t.',
        mistake: true,
        marks: ['f5e4'],
      },
      {
        san: 'Nxe4',
        why: 'Take back: the knight leaves c3, and your d2-bishop now attacks the queen. Black has no time to take the knight.',
        ideas: ['discovered-attack'],
        marks: ['d2a5', 'c3e4'],
      },
      {
        san: 'Qd8',
        why: 'The queen has to run, and Black is a piece down.',
        ideas: ['early-queen'],
      },
      {
        san: 'Nxf6+',
        why: 'Trade the knight with check and break up Black\'s kingside pawns.',
        ideas: ['trades'],
        marks: ['e4f6'],
      },
      {
        san: 'gxf6',
        why: 'Black takes back with a pawn: now Black\'s king has no safe home.',
      },
      {
        san: 'Bc4',
        why: 'Develop the last bishop and get ready to castle. You are a whole piece up.',
        ideas: ['development', 'castle'],
        marks: ['c4f7'],
      },
    ],
  },

  // ---------------------------------------------------------------- 1...b6
  {
    id: 'oth-b6',
    name: '1...b6: shut the long diagonal with e4',
    kind: 'branch',
    often: 'rare',
    from: { line: 'main', ply: 1 },
    summary:
      'Black fianchettoes the queen\'s bishop on b7, aimed at your kingside: you block its diagonal with e4, and don\'t play g3 while the h1-rook is on that diagonal.',
    plan:
      'Your pawns on c4 and e4 hold d5, and the b7-bishop bites on granite. Develop with Nf3, Bd3 (or Be2) and O-O, then d3 or d4. If Black gives up the b4-bishop for your c3-knight, you get the two bishops: open the position for them. Black wants ...f5 or ...d5 to attack your e4-pawn.',
    moves: [
      {
        san: 'b6',
        why: 'Black prepares ...Bb7: the bishop will aim down the long diagonal at your kingside.',
        ideas: ['fianchetto'],
        marks: ['c8b7', 'b7h1:red'],
      },
      {
        san: 'Nc3',
        why: 'Your usual move: the knight fights for d5 and e4.',
        ideas: ['development'],
        marks: ['c3d5', 'c3e4'],
      },
      {
        san: 'Bb7',
        why: 'The bishop takes the long diagonal: it looks all the way to your rook on h1.',
        ideas: ['fianchetto'],
        marks: ['b7h1:red'],
      },
      {
        san: 'e4',
        why: 'Put a pawn on the long diagonal: now the b7-bishop hits a wall, and your c4- and e4-pawns hold d5.',
        ideas: ['center', 'prophylaxis'],
        marks: ['e4', 'c4d5', 'e4d5'],
        whyNot: [
          {
            san: 'g3',
            text: 'Your usual fianchetto loses here: the g2-square is empty for a moment, and 3...Bxh1 takes your rook. See "3.g3?? the h1-rook hangs to the b7-bishop".',
          },
        ],
      },
      {
        san: 'e6',
        why: 'Black prepares ...Bb4 and ...f5, ready to attack your e4-pawn.',
        ideas: ['development'],
        marks: ['f8b4:red'],
      },
      {
        san: 'Nf3',
        why: 'Develop and get ready to castle.',
        ideas: ['development', 'castle'],
      },
      {
        san: 'Bb4',
        why: 'Black pins your c3-knight, which is the only piece guarding e4.',
        ideas: ['pin'],
        marks: ['b4c3:red', 'b7e4:red'],
      },
      {
        san: 'Bd3',
        why: 'Give e4 a second guard that can\'t be taken away by ...Bxc3. Then castle.',
        ideas: ['development', 'prophylaxis'],
        marks: ['d3e4'],
        deeper:
          'If Black takes on c3, take back with the b-pawn (or the d-pawn) and keep your two bishops. Your plan is O-O, Bc2, d3 or d4, and opening the centre for the bishops.',
      },
    ],
  },

  // ---------------------------------------------------------------- trap: 3.g3?? Bxh1
  {
    id: 'oth-b6-g3',
    name: '3.g3?? the h1-rook hangs to the b7-bishop',
    kind: 'trap',
    from: { line: 'oth-b6', ply: 4 },
    summary:
      'You play your usual g3 on autopilot: with the g-pawn gone and nothing on g2 yet, the b7-bishop takes your h1-rook.',
    plan:
      'You are a rook down for nothing: the game is lost if Black plays well. The lesson: before you play g3, look down the long diagonal (a8–h1). If an enemy bishop is on it and nothing blocks it, play Nf3 or e4 first.',
    moves: [
      {
        san: 'g3',
        why: 'Your usual move, but it opens the long diagonal all the way to your rook: nothing stands on f3 or g2.',
        mistake: true,
        marks: ['b7h1:red'],
      },
      {
        san: 'Bxh1',
        why: 'Black takes the rook.',
        marks: ['b7h1'],
      },
      {
        san: 'f3',
        why: 'Shut the bishop in: it can only come back by g2, and your f1-bishop guards that square. But you are still a rook down.',
        ideas: ['trapped-piece'],
        marks: ['f1g2'],
      },
      {
        san: 'c5',
        why: 'Black plays on: the bishop is shut in for now, but Black has a whole rook more.',
      },
      {
        san: 'Kf2',
        why: 'The king guards g2 as well. Even if you win the bishop one day, you are still the exchange down.',
        marks: ['f2g2'],
      },
    ],
  },
];
