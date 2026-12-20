// Queen's Gambit: Black's 1...Nf6 (the "Indian" defences). See queens-gambit.ts and types.ts for the format.
// Your setup: 2.c4, and 3.Nc3 against ...e6 and ...g6.
import type { Line } from './types.ts';

export const indianLines: Line[] = [
  // ---------------------------------------------------------------- Nimzo-Indian: the Rubinstein (4.e3)
  {
    id: 'nimzo',
    name: '1...Nf6 2.c4 e6 3.Nc3 Bb4 Nimzo-Indian: the Rubinstein (4.e3)',
    kind: 'branch',
    from: { line: 'main', ply: 1 },
    moves: [
      {
        san: 'Nf6',
        why: 'Black develops a knight instead of putting a pawn on d5. The knight stops e4 for now, and Black keeps the choice of setup open: ...d5, ...e6 and ...Bb4, or ...g6 and ...Bg7.',
        ideas: ['development'],
        marks: ['f6e4:red'],
        deeper:
          'The openings that start 1.d4 Nf6 are called the "Indian" defences. Their common idea: Black doesn\'t rush to occupy the centre with pawns, but controls it with pieces, often with a bishop on b4 or g7, and attacks your centre later. Hypermodern players of the 1920s (Nimzowitsch, Réti) made these ideas popular.',
      },
      {
        san: 'c4',
        why: 'The same move as against 1...d5: the c-pawn grabs space and gets ready to support e4 later. It also clears c3 for your knight without blocking the c-pawn.',
        ideas: ['space', 'center'],
        marks: ['c4d5', 'e2e4'],
      },
      {
        san: 'e6',
        why: 'Black opens the f8-bishop\'s diagonal and keeps two choices: ...d5 (the Queen\'s Gambit Declined) or ...Bb4 (the Nimzo-Indian).',
        ideas: ['development'],
        marks: ['f8b4:red'],
      },
      {
        san: 'Nc3',
        why: 'Develops the knight and supports e4: you want to play e4 and take the whole centre. Black has to do something about it now.',
        ideas: ['development', 'center'],
        marks: ['c3e4', 'c3d5'],
        deeper:
          'If Black answers 3...d5, you are back in the main line: 1.d4 d5 2.c4 e6 3.Nc3 Nf6 is the same position, so play 4.cxd5 and the Exchange Variation you already know. Moves in a different order that reach the same position are called a transposition. And if Black plays 3...b6 (the Queen\'s Indian idea, which really belongs after 3.Nf3), just take the centre with 4.e4: Black has done nothing to stop it, and after 4...Bb7 5.Bd3 your pawns on c4, d4 and e4 give you a clear plus.',
      },
      {
        san: 'Bb4',
        why: 'The Nimzo-Indian: Black pins your knight to the king, so it can\'t help with e4. Black is ready to take on c3, even giving up the bishop, to stop your centre.',
        ideas: ['pin'],
        marks: ['b4e1:red', 'c3e4'],
        deeper:
          'If Black ever plays ...Bxc3 and you take back bxc3 while your pawn is still on c4, you get "doubled c-pawns" on c3 and c4. They are a little weak (Black attacks them with ...b6, ...Ba6 and ...Na5) and can\'t defend each other. In exchange you get the bishop pair: two bishops against bishop and knight, which become very strong once the centre opens. That trade, a pawn weakness for the two bishops, is the whole story of the Nimzo-Indian.',
      },
      {
        san: 'e3',
        why: 'The Rubinstein: a calm move that opens the way for the f1-bishop and supports d4. You will develop with Bd3 and Nf3 (or Ne2), castle, and only then fight for e4.',
        ideas: ['development'],
        marks: ['f1d3', 'e3d4'],
        whyNot: [
          {
            san: 'Qc2',
            alsoGood: true,
            text: 'The Classical Nimzo: the queen defends c3, so if Black takes there you recapture with the queen and keep your pawns healthy. Also very good, but the queen moves early and the theory is deeper. 4.e3 is simpler: just develop.',
          },
        ],
        deeper:
          'Named after Akiba Rubinstein, one of the great players of the early 1900s. The pawn on e3 is modest, but it keeps everything solid, and the same pieces go to the same squares as in your Queen\'s Gambit: Bd3, Nf3, O-O.',
      },
      {
        san: 'O-O',
        why: 'Black castles first and keeps the choice of where to put the pawns. The bishop on b4 still pins your knight.',
        ideas: ['castle'],
      },
      {
        san: 'Bd3',
        why: 'Develops the bishop to its best square, aiming at h7 and Black\'s castled king. It also makes room to castle.',
        ideas: ['development'],
        marks: ['d3h7'],
      },
      {
        san: 'd5',
        why: 'Black finally stakes a claim in the centre with a pawn, and stops e4 for good.',
        ideas: ['center'],
        marks: ['d5e4:red', 'd5c4:red'],
      },
      {
        san: 'Nf3',
        why: 'Develops the last minor piece toward the centre and gets ready to castle. The knight also covers e5.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'c5',
        why: 'Black attacks your d4-pawn with a second pawn. This is Black\'s main way to fight the centre in the Nimzo-Indian.',
        ideas: ['counter-center'],
        marks: ['c5d4:red'],
      },
      {
        san: 'O-O',
        why: 'Your king goes to safety before the centre opens. Now all your pieces are out except the queen and the c1-bishop.',
        ideas: ['castle'],
      },
      {
        san: 'dxc4',
        why: 'Black takes the c4-pawn, so your bishop has to spend a move taking back. In return the bishop lands on a good square, c4.',
      },
      {
        san: 'Bxc4',
        why: 'Take back. The bishop now looks at e6 and f7, and you are ready to push e4 one day.',
        ideas: ['development'],
        marks: ['c4f7'],
      },
      {
        san: 'Nc6',
        why: 'Black develops and adds a third attacker to d4 (c5-pawn, knight and later the queen or a rook).',
        ideas: ['development'],
        marks: ['c6d4:red'],
      },
      {
        san: 'a3',
        why: 'Ask the bishop on b4 a question: take on c3, or go back and lose time. Either way the pin on your knight ends.',
        ideas: ['tempo', 'pin'],
        marks: ['a3b4'],
      },
      {
        san: 'Bxc3',
        why: 'Black gives up the bishop rather than retreat. Since your c-pawn already left c4, there are no doubled pawns: instead you get the bishop pair and a solid pawn centre.',
        ideas: ['trades'],
      },
      {
        san: 'bxc3',
        why: 'Take back toward the centre. The pawn on c3 supports d4, and your two bishops are your long-term trump.',
        ideas: ['center'],
        marks: ['c3d4'],
        deeper:
          'Compare with the doubled-pawn version: if Black had taken on c3 while your pawn was still on c4, you would have pawns on c3 and c4. Here the pawn chain c3–d4–e3 is healthy, and the half-open b-file even gives your rook a road to b7.',
      },
      {
        san: 'Qc7',
        why: 'Black\'s queen comes to c7, where it supports ...e5 to fight for the centre square e5.',
        marks: ['c7e5:red'],
      },
      {
        san: 'Bd3',
        why: 'The bishop steps back to aim at the kingside again and to clear the way for e4.',
        ideas: ['center'],
        marks: ['d3h7', 'e3e4'],
      },
      {
        san: 'e5',
        why: 'Black hits d4 again, to break up your centre before your bishops come alive.',
        ideas: ['counter-center'],
        marks: ['e5d4:red'],
      },
      {
        san: 'Qc2',
        why: 'The queen supports e4, your next move: then your pawns control the centre and the position opens for your bishops.',
        ideas: ['center', 'pawn-break'],
        marks: ['c2e4', 'e3e4', 'd3h7'],
      },
    ],
    plan: 'Push e4 to take the centre. Then open lines for your bishops: the dark-squared bishop goes to b2, a3 or g5, the light one aims at h7. Your rooks go to e1 and b1. Black wants a closed position, where knights are better than bishops, so open it.',
    summary: 'Black pins your knight with ...Bb4. Play 4.e3, Bd3, Nf3 and O-O, then a3 to get the bishop pair, and push e4.',
  },
  {
    id: 'nimzo-hubner',
    name: '4...c5 and ...Bxc3+: the doubled c-pawns (Hübner setup)',
    kind: 'branch',
    from: { line: 'nimzo', ply: 7 },
    moves: [
      {
        san: 'c5',
        why: 'Black hits d4 at once and plans to give up the b4-bishop for your knight.',
        ideas: ['counter-center'],
        marks: ['c5d4:red'],
      },
      {
        san: 'Bd3',
        why: 'Same plan as always: develop the bishop toward Black\'s king, then Nf3 and castle.',
        ideas: ['development'],
        marks: ['d3h7'],
      },
      {
        san: 'Nc6',
        why: 'Black develops and adds pressure on d4.',
        ideas: ['development'],
        marks: ['c6d4:red'],
      },
      {
        san: 'Nf3',
        why: 'Develops and defends d4 again.',
        ideas: ['development'],
        marks: ['f3d4'],
      },
      {
        san: 'Bxc3+',
        why: 'Black gives up the bishop pair to double your c-pawns. Now your pawns on c3 and c4 can\'t protect each other.',
        ideas: ['trades'],
        marks: ['c3', 'c4'],
      },
      {
        san: 'bxc3',
        why: 'Take back. You have doubled c-pawns, but also two bishops and the half-open b-file.',
        ideas: ['center'],
        marks: ['c1a3', 'd3h7'],
        deeper:
          'Who is better? It depends on the centre. If the centre opens, your two bishops fly and the doubled pawns hardly matter. If the centre stays closed, Black\'s knights find good squares and can gang up on c4. So your plan is always the same: open the position. Black\'s plan: keep it closed.',
      },
      {
        san: 'd6',
        why: 'Black builds a dark-squared pawn wall (d6, e5, c5) to keep the centre closed and your bishops shut in.',
        ideas: ['pawn-chain'],
        marks: ['d6e5:red'],
      },
      {
        san: 'e4',
        why: 'Take more space in the centre. Your pawns on c4, d4 and e4 control the middle of the board.',
        ideas: ['center', 'space'],
        marks: ['e4', 'd4'],
      },
      {
        san: 'e5',
        why: 'Black completes the wall: c5, d6, e5 all on dark squares, so your dark-squared bishop has few targets.',
        ideas: ['pawn-chain'],
        marks: ['e5d4:red'],
      },
      {
        san: 'd5',
        why: 'Close the centre for now and kick the knight: it loses time and must go back to e7 or a5.',
        ideas: ['tempo', 'space'],
        marks: ['d5c6'],
      },
      {
        san: 'Ne7',
        why: 'The knight heads for g6, where it can jump into f4.',
        marks: ['e7g6:red', 'g6f4:red'],
      },
      {
        san: 'Nh4',
        why: 'The knight goes to h4: it watches g6 and f5, and clears the way for f4, the move that opens the position.',
        ideas: ['pawn-break'],
        marks: ['h4f5', 'f2f4'],
      },
      {
        san: 'h6',
        why: 'Black makes room on h7 for the king and stops Bg5 pinning the f6-knight.',
        ideas: ['prophylaxis'],
        marks: ['h6g5'],
      },
      {
        san: 'f4',
        why: 'The break: you attack e5 and open the f-file. Once lines open, your two bishops and the f1-rook come alive.',
        ideas: ['pawn-break'],
        marks: ['f4e5', 'f1f8'],
      },
    ],
    plan: 'Open lines: fxe5 and the f-file for your rook, and your bishops on long diagonals. Castle soon. Don\'t worry about c4: if Black spends moves (...b6, ...Ba6, ...Na5) to attack it, your kingside play comes first.',
    summary: 'Black doubles your c-pawns with ...Bxc3+. You get the two bishops: push e4 and later f4 to open lines for them.',
  },
  // ---------------------------------------------------------------- King's Indian: the Classical (Be2, O-O)
  {
    id: 'kid',
    name: "1...Nf6 2.c4 g6 King's Indian Defence: the Classical",
    kind: 'branch',
    from: { line: 'nimzo', ply: 3 },
    moves: [
      {
        san: 'g6',
        why: 'Black prepares ...Bg7: the bishop will sit on the long diagonal and press on d4 and the whole centre from a distance.',
        ideas: ['fianchetto'],
        marks: ['g7d4:red'],
      },
      {
        san: 'Nc3',
        why: 'Develops and prepares e4. Black isn\'t stopping it, so you will take the centre with two pawns.',
        ideas: ['development', 'center'],
        marks: ['c3e4'],
      },
      {
        san: 'Bg7',
        why: 'The fianchetto: the bishop on g7 is one of Black\'s best pieces. It guards the king and aims at your centre.',
        ideas: ['fianchetto'],
        marks: ['g7d4:red'],
      },
      {
        san: 'e4',
        why: 'You take the centre with pawns on c4, d4 and e4. Black allowed it on purpose, planning to attack this centre later.',
        ideas: ['center', 'space'],
        marks: ['e4', 'd4', 'c4'],
        deeper:
          'This is a real clash of ideas. You say: "a big centre gives me space, my pieces have more room". Black says: "a big centre is a big target, I will hit it with ...e5 or ...c5". In the King\'s Indian the centre usually closes, and then each side attacks on the wing where its pawns point.',
      },
      {
        san: 'd6',
        why: 'A modest pawn that stops e5 and prepares ...e5 or ...c5 to challenge your centre.',
        marks: ['d6e5'],
      },
      {
        san: 'Nf3',
        why: 'Develops the knight toward the centre and gets ready to castle. It also controls e5, the square Black wants to push to.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'O-O',
        why: 'Black castles behind the g7-bishop.',
        ideas: ['castle'],
      },
      {
        san: 'Be2',
        why: 'A calm square for the bishop: it defends the knight on f3 and lets you castle next move. Nothing fancy: the Classical setup.',
        ideas: ['development'],
        marks: ['e2f3'],
      },
      {
        san: 'e5',
        why: 'Black strikes at d4 with a pawn: the King\'s Indian\'s main idea.',
        ideas: ['counter-center'],
        marks: ['e5d4:red'],
      },
      {
        san: 'O-O',
        why: 'Castle first. The centre is still undecided, so your king should be safe before it is.',
        ideas: ['castle'],
        whyNot: [
          {
            san: 'dxe5',
            alsoGood: true,
            text: 'The Exchange Variation (7.dxe5 dxe5 8.Qxd8 Rxd8) is fine and safe: the queens come off early and you keep a small edge. But the position becomes quiet and drawish, and you give up the space and the clear plans that castling and d5 bring.',
          },
        ],
      },
      {
        san: 'Nc6',
        why: 'Black adds pressure on d4 with the knight: now you have to decide what to do with your d-pawn.',
        ideas: ['tension'],
        marks: ['c6d4:red', 'e5d4:red'],
      },
      {
        san: 'd5',
        why: 'You push past Black\'s pawn and close the centre. The knight on c6 is kicked, and you gain space on the queenside.',
        ideas: ['space', 'tempo', 'pawn-chain'],
        marks: ['d5c6'],
        deeper:
          'Now the pawn chains point at the two wings. Your chain c4–d5–e4 points to the queenside, so that is where you attack, with c5 and a break on c6. Black\'s chain d6–e5 points to the kingside, so Black attacks there with ...f5, ...f4 and ...g5. A good rule: attack on the side where your pawn chain points.',
      },
      {
        san: 'Ne7',
        why: 'The knight goes back to e7, where it doesn\'t block Black\'s f-pawn. Black is getting ready for ...f5.',
        marks: ['f7f5:red'],
      },
      {
        san: 'Ne1',
        why: 'The knight goes back to make way: it will go to d3 to support c5, and your f-pawn can move to f3 to defend e4.',
        ideas: ['knight-tour'],
        marks: ['e1d3', 'd3c5', 'f2f3'],
        deeper:
          'This is the Mar del Plata Variation, one of the most famous positions in chess. Both sides have clear plans and race: whoever breaks through first usually wins. Your knight on d3 helps c5; Black\'s knight on e7 will go to g6 to help the kingside attack.',
      },
      {
        san: 'Nd7',
        why: 'Black\'s knight steps back too, to free the f-pawn for ...f5.',
        marks: ['f7f5:red'],
      },
      {
        san: 'Be3',
        why: 'Develops the bishop and points it at the queenside, where it helps c5. It also stops Black from using the a7–g1 diagonal.',
        ideas: ['development'],
        marks: ['e3c5'],
      },
      {
        san: 'f5',
        why: 'Black\'s pawn break: it hits your e4-pawn and opens the f-file for the rook. The race has started.',
        ideas: ['pawn-break'],
        marks: ['f5e4:red'],
      },
      {
        san: 'f3',
        why: 'You defend e4 with a pawn, so the centre stays solid. The pawn on f3 also blocks Black\'s attack on the kingside a little.',
        ideas: ['pawn-chain'],
        marks: ['f3e4'],
      },
      {
        san: 'f4',
        why: 'Black closes the kingside and gains space: the plan is ...g5, ...g4 and ...g3 to open lines toward your king.',
        ideas: ['space'],
        marks: ['g7g5:red', 'g5g4:red'],
      },
      {
        san: 'Bf2',
        why: 'The bishop steps aside so it isn\'t hit by the pawn, and it stays near your king to defend it.',
        marks: ['f2c5'],
      },
      {
        san: 'g5',
        why: 'Black\'s pawns roll toward your king. Next comes ...Ng6, ...h5 and ...g4.',
        ideas: ['space'],
        marks: ['g5g4:red'],
      },
      {
        san: 'Rc1',
        why: 'The rook goes to the c-file, the file that will open after c5. You are getting ready for your own break.',
        ideas: ['pawn-break'],
        marks: ['c1c7', 'c4c5'],
      },
      {
        san: 'Ng6',
        why: 'Black\'s knight joins the kingside attack: it eyes h4 and f4 and supports ...g4.',
        marks: ['g6h4:red'],
      },
      {
        san: 'c5',
        why: 'Your break: the pawn hits d6, and after cxd6 cxd6 the c-file opens for your rook. You will put a knight on b5 and a rook on c7.',
        ideas: ['pawn-break'],
        marks: ['c5d6', 'c1c7'],
      },
    ],
    plan: 'Take on d6 and open the c-file: Rc1, Nb5 (aiming at c7 and d6), and a rook on c7 is your goal. On the kingside, keep f3, the bishop on f2 and your king safe: play h3 or g4 only if you must. Don\'t waste time: Black\'s attack is slow but dangerous, and the side that breaks through first wins.',
    summary: 'Black fianchettoes with ...g6 and ...Bg7. Take the centre with e4, castle, and after ...e5 close it with d5: then race on the queenside with c5 while Black attacks on the kingside.',
  },
  {
    id: 'kid-nxe4',
    name: "King's Indian: 8...Nxe4? the pawn grab that loses a piece",
    kind: 'trap',
    from: { line: 'kid', ply: 13 },
    moves: [
      {
        san: 'exd4',
        why: 'Black opens the centre instead of keeping the tension. Now the g7-bishop looks straight at d4.',
        ideas: ['counter-center'],
        marks: ['g7d4:red'],
      },
      {
        san: 'Nxd4',
        why: 'Take back with the knight. It stands well in the centre, and it is defended by your queen.',
        ideas: ['center'],
        marks: ['d1d4'],
      },
      {
        san: 'Nxe4',
        why: 'Black grabs the e4-pawn, counting on ...Bxd4 to win your knight back. But the count is wrong.',
        mistake: true,
        marks: ['f6e4:red', 'g7d4:red'],
      },
      {
        san: 'Nxe4',
        why: 'Take the knight. Black\'s idea was ...Bxd4 to win a piece back, but your queen guards d4.',
        marks: ['c3e4', 'd1d4'],
      },
      {
        san: 'Bxd4',
        why: 'Black takes your knight on d4, hoping to come out even.',
        marks: ['g7d4'],
      },
      {
        san: 'Qxd4',
        why: 'Take back. Count it up: Black won a pawn and a knight, you won a knight and a bishop. You are a piece for a pawn up, and Black\'s king has lost its g7-bishop.',
        ideas: ['center'],
        marks: ['d4h8'],
      },
    ],
    plan: 'You are a piece up: finish your development, keep the queen on the long diagonal aimed at Black\'s king (the g7-bishop that guarded it is gone), trade pieces, and win. When an opponent takes a pawn "with a trick", count captures to the end: who takes last?',
    summary: 'After 7...exd4 8.Nxd4 Nxe4? 9.Nxe4 Bxd4 10.Qxd4 you are a piece for a pawn up: your queen guarded d4 all along.',
  },
  {
    id: 'kid-na5',
    name: "King's Indian: 8...Na5? the knight on the rim",
    kind: 'trap',
    from: { line: 'kid', ply: 15 },
    moves: [
      {
        san: 'Na5',
        why: 'Black\'s knight attacks your c4-pawn instead of going back to e7. But on a5 it has no safe square left.',
        mistake: true,
        marks: ['a5c4:red', 'a5b3', 'a5c6', 'a5b7'],
      },
      {
        san: 'b4',
        why: 'The pawn attacks the knight, and it has nowhere to go: c6 is covered by d5, b3 by your a-pawn, b7 holds Black\'s own pawn. The best Black can do is give it up for a pawn.',
        ideas: ['trapped-piece', 'tempo'],
        marks: ['b4a5', 'd5c6', 'a2b3'],
      },
      {
        san: 'Nxc4',
        why: 'Black gets a pawn for the knight, the most it can save.',
      },
      {
        san: 'Bxc4',
        why: 'Take back. You are a piece for a pawn up with a strong centre.',
        marks: ['c4'],
      },
    ],
    plan: 'Develop the rest (Be3 or Bg5, Qd3, Rc1), keep the centre closed, and trade pieces. A knight on the edge of the board has few squares: always look for a pawn that can attack it.',
    summary: 'After 8.d5 Na5? the knight is trapped: 9.b4 wins it for a pawn.',
  },
  // ---------------------------------------------------------------- Grünfeld: the Exchange Variation
  {
    id: 'grunfeld',
    name: '1...Nf6 2.c4 g6 3.Nc3 d5 Grünfeld Defence: the Exchange',
    kind: 'branch',
    from: { line: 'kid', ply: 5 },
    moves: [
      {
        san: 'd5',
        why: 'The Grünfeld: Black challenges your c4-pawn at once, before you play e4. Black is happy to give you a big centre and then attack it with pieces.',
        ideas: ['counter-center'],
        marks: ['d5c4:red'],
      },
      {
        san: 'cxd5',
        why: 'Take the pawn. If Black takes back with the knight, you will kick it with e4 and build the big centre.',
        ideas: ['center'],
        marks: ['c4d5'],
      },
      {
        san: 'Nxd5',
        why: 'Black recaptures with the knight. It sits in the centre, but it can be chased.',
        marks: ['d5'],
      },
      {
        san: 'e4',
        why: 'Gain time by attacking the knight and take the centre with two pawns.',
        ideas: ['tempo', 'center'],
        marks: ['e4d5'],
      },
      {
        san: 'Nxc3',
        why: 'Black trades knights. Your b-pawn takes back and comes to the centre too.',
        ideas: ['trades'],
      },
      {
        san: 'bxc3',
        why: 'Take back toward the centre. Now you have three pawns side by side (c3, d4, e4): a big centre that gives you space.',
        ideas: ['center', 'space'],
        marks: ['c3', 'd4', 'e4'],
        deeper:
          'This is the Exchange Variation of the Grünfeld, named after the Austrian master Ernst Grünfeld. The question of the whole opening: is your centre a strength (space, room for the pieces, a later d5 push) or a target? Black will hit d4 with the g7-bishop, ...c5, ...Nc6 and sometimes ...Bg4 against your knight. Your job: keep d4 well defended, and the centre will win in the long run.',
      },
      {
        san: 'Bg7',
        why: 'The bishop aims down the long diagonal at d4, c3 and even a1. It is Black\'s most important piece.',
        ideas: ['fianchetto'],
        marks: ['g7d4:red', 'g7a1:red'],
      },
      {
        san: 'Nf3',
        why: 'Develops the knight and defends d4. It also guards e5 and keeps Black\'s pieces out.',
        ideas: ['development'],
        marks: ['f3d4'],
      },
      {
        san: 'c5',
        why: 'Black attacks d4 with a pawn as well: bishop and pawn both hit it now.',
        ideas: ['counter-center'],
        marks: ['c5d4:red', 'g7d4:red'],
      },
      {
        san: 'Be3',
        why: 'Another defender for d4. The bishop also closes the g7-bishop\'s view a little.',
        ideas: ['development'],
        marks: ['e3d4'],
        whyNot: [
          {
            san: 'Rb1',
            alsoGood: true,
            text: 'The modern main line: the rook leaves the a1-corner and uses the half-open b-file. Very good, but it gives up the a2-pawn in some lines. Be3 is the simple developing move.',
          },
        ],
      },
      {
        san: 'Qa5',
        why: 'The queen attacks c3 and a2 and adds pressure on your queenside, together with the g7-bishop.',
        marks: ['a5c3:red', 'a5a2:red'],
      },
      {
        san: 'Qd2',
        why: 'The queen defends c3 and stays close to d4. Simple and solid.',
        marks: ['d2c3'],
      },
      {
        san: 'O-O',
        why: 'Black castles and keeps the pressure.',
        ideas: ['castle'],
      },
      {
        san: 'Rc1',
        why: 'The rook defends c3 a second time and will use the c-file once it opens.',
        ideas: ['half-open-file'],
        marks: ['c1c3'],
      },
      {
        san: 'cxd4',
        why: 'Black trades on d4 to open the c-file.',
      },
      {
        san: 'cxd4',
        why: 'Take back with the pawn: you keep the two centre pawns d4 and e4.',
        ideas: ['center'],
        marks: ['d4', 'e4'],
      },
      {
        san: 'Qxd2+',
        why: 'Black trades queens, hoping your centre becomes a target in the endgame.',
        ideas: ['trades'],
      },
      {
        san: 'Kxd2',
        why: 'Take back with the king. With queens off, the king is safe in the middle and it defends the centre pawns itself.',
        ideas: ['center'],
        marks: ['d2d3'],
        whyNot: [
          {
            san: 'Nxd2',
            alsoGood: true,
            text: 'Also fine: the knight defends e4 and b3. The king recapture keeps the knight on f3, where it defends d4.',
          },
        ],
      },
    ],
    plan: 'With queens off, your king helps in the centre: play Bd3, Ke2 or Kd2 and Rhd1 or Rc-file moves. Keep d4 and e4 together; push d5 when Black\'s pieces press d4 too hard. Two central pawns against one in an endgame are a lasting advantage.',
    summary: 'Black hits your c4-pawn with ...d5. Take on d5, kick the knight with e4, and keep your big centre (c3, d4, e4) well defended.',
  },
  // ---------------------------------------------------------------- Budapest Gambit
  {
    id: 'budapest',
    name: '1...Nf6 2.c4 e5 Budapest Gambit',
    kind: 'branch',
    from: { line: 'nimzo', ply: 3 },
    moves: [
      {
        san: 'e5',
        why: 'The Budapest Gambit: Black offers a pawn to open lines and get quick piece play.',
        ideas: ['gambit'],
        marks: ['d4e5'],
      },
      {
        san: 'dxe5',
        why: 'Take the pawn. Black will win it back in most lines, but meanwhile you develop with gain of time.',
        ideas: ['gambit'],
      },
      {
        san: 'Ng4',
        why: 'The knight attacks e5 and will try to win the pawn back with ...Nc6.',
        marks: ['g4e5:red'],
      },
      {
        san: 'Bf4',
        why: 'Develops and defends e5. If Black wants the pawn back, it will take some time.',
        ideas: ['development'],
        marks: ['f4e5'],
      },
      {
        san: 'Nc6',
        why: 'A second attacker on e5.',
        ideas: ['development'],
        marks: ['c6e5:red'],
      },
      {
        san: 'Nf3',
        why: 'A third defender on e5. Black will need to bring more pieces to win the pawn back.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Bb4+',
        why: 'A check that develops the bishop and stops you from defending with Nc3 easily.',
        ideas: ['pin'],
        marks: ['b4e1:red'],
      },
      {
        san: 'Nbd2',
        why: 'Block the check with the knight. It keeps your pawns healthy (Nc3 allows ...Bxc3+ and doubled pawns).',
        marks: ['d2b3'],
      },
      {
        san: 'Qe7',
        why: 'Black\'s queen joins the attack on e5. It also lines up on the e-file against your king: watch out for that.',
        marks: ['e7e2:red', 'e7e5:red'],
      },
      {
        san: 'a3',
        why: 'Ask the b4-bishop to decide: take on d2 or go back.',
        ideas: ['tempo'],
        marks: ['a3b4'],
      },
      {
        san: 'Ngxe5',
        why: 'Black wins the pawn back, and sets a trap: the bishop on b4 is offered.',
        marks: ['e5d3:red'],
      },
      {
        san: 'Nxe5',
        why: 'Trade knights first. Don\'t take the bishop: 8.axb4?? Nd3 is checkmate!',
        ideas: ['trades'],
        marks: ['f3e5', 'e5d3:red'],
        whyNot: [
          {
            san: 'axb4',
            text: '8.axb4?? Nd3# is checkmate: your e2-pawn is pinned by the queen on e7 and can\'t take the knight. See "The Budapest mate".',
          },
        ],
      },
      {
        san: 'Nxe5',
        why: 'Black takes back with the other knight, which now sits in the centre.',
        marks: ['e5d3:red'],
      },
      {
        san: 'e3',
        why: 'Opens the f1-bishop\'s diagonal, so it now guards d3: no more mate there, and axb4 is a real threat.',
        ideas: ['development'],
        marks: ['a3b4', 'e3d4'],
      },
      {
        san: 'Bxd2+',
        why: 'Black trades the bishop before it is lost.',
        ideas: ['trades'],
      },
      {
        san: 'Qxd2',
        why: 'Take back with the queen. You have the bishop pair and the healthier position.',
        ideas: ['trades'],
      },
      {
        san: 'd6',
        why: 'Black opens the way for the c8-bishop and supports the knight on e5.',
        ideas: ['development'],
      },
      {
        san: 'Be2',
        why: 'Develop and castle next. Your extra space on the queenside (c4 and a3) and the two bishops give you a small, lasting edge.',
        ideas: ['development', 'castle'],
      },
    ],
    plan: 'Castle, then use your space on the queenside: b4, c5 and a rook on d1 against d6. Your two bishops get stronger as the position opens. Black\'s knight on e5 is annoying: you can kick it with f4 later, or trade it with Bf4xe5 if the endgame is good for you.',
    summary: 'Black gives a pawn with ...e5. Take it, defend it with Bf4 and Nf3, block the check with Nbd2, and never take the b4-bishop while ...Nd3 is mate.',
  },
  {
    id: 'budapest-trap',
    name: 'The Budapest mate: 8.axb4?? Nd3#',
    kind: 'trap',
    from: { line: 'budapest', ply: 14 },
    moves: [
      {
        san: 'axb4',
        why: 'Greedy: you take the free bishop. But your e2-pawn is pinned by the queen on e7, and the d3-square is not covered.',
        mistake: true,
        marks: ['e7e1:red', 'e5d3:red'],
      },
      {
        san: 'Nd3#',
        why: 'Checkmate. The knight checks from d3; the e2-pawn can\'t take it because the queen on e7 pins it to your king, and the queen on d1 is blocked by your own knight on d2.',
        ideas: ['pin'],
        marks: ['d3e1:red', 'e7e2:red'],
      },
    ],
    plan: 'Don\'t fall for it. In the position before, play 8.Nxe5 Nxe5 9.e3: now d3 is covered by the e-pawn and the bishop on b4 really is attacked. When a free piece is offered, first ask: what does it leave my king open to?',
    summary: 'The bishop on b4 looks free, but after axb4?? the knight jumps to d3 with mate, because the e7-queen pins your e2-pawn.',
  },
  // ---------------------------------------------------------------- Benoni
  {
    id: 'benoni',
    name: '1...Nf6 2.c4 c5 Benoni: 3.d5',
    kind: 'branch',
    from: { line: 'nimzo', ply: 3 },
    moves: [
      {
        san: 'c5',
        why: 'Black attacks your d4-pawn with the c-pawn right away, the same idea as the Sicilian against 1.e4.',
        ideas: ['counter-center'],
        marks: ['c5d4:red'],
      },
      {
        san: 'd5',
        why: 'Push past the attack and grab space. Your pawn on d5 cramps Black\'s pieces: the knight can\'t use c6 or e6.',
        ideas: ['space'],
        marks: ['d5c6', 'd5e6'],
        deeper:
          'Black has another try here, 3...b5, the Benko Gambit: Black gives up the b-pawn to open the a- and b-files for the rooks. A simple answer is to take it (4.cxb5 a6 5.bxa6 Bxa6), then play Nc3, e4 and Nf3: Black gets long-term queenside pressure, you keep an extra pawn and a solid centre.',
      },
      {
        san: 'e6',
        why: 'Black attacks your d5-pawn to undermine it.',
        ideas: ['pawn-break'],
        marks: ['e6d5:red'],
      },
      {
        san: 'Nc3',
        why: 'Develop and defend d5. If Black takes on d5, you take back with the c-pawn and keep a pawn on d5.',
        ideas: ['development'],
        marks: ['c3d5'],
      },
      {
        san: 'exd5',
        why: 'Black trades the e-pawn for your c-pawn. Now the e-file is half-open for Black.',
      },
      {
        san: 'cxd5',
        why: 'Take back with the pawn: the d5-pawn stays and gives you space. You now have a central pawn majority (d and e against Black\'s d).',
        ideas: ['space', 'center'],
        marks: ['d5'],
        deeper:
          'This is the Modern Benoni structure. Count the pawns: in the centre you have d5 and e-pawn against Black\'s d6; on the queenside Black has a, b, c against your a, b. Your plan is to push e4–e5 with your extra centre pawn; Black\'s plan is ...a6, ...b5 and ...c4 with the extra queenside pawn.',
      },
      {
        san: 'd6',
        why: 'Black blocks your d5-pawn so it can\'t move on to d6, and gets ready for ...g6 and ...Bg7.',
        marks: ['d6'],
      },
      {
        san: 'e4',
        why: 'Take the centre with both pawns. e4 supports d5 and prepares e5 one day.',
        ideas: ['center', 'space'],
        marks: ['e4d5', 'e4e5'],
      },
      {
        san: 'g6',
        why: 'Black prepares the fianchetto: the bishop on g7 will support ...b5 on the long diagonal and hit your queenside.',
        ideas: ['fianchetto'],
      },
      {
        san: 'Nf3',
        why: 'Develops the knight and gets ready to castle.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Bg7',
        why: 'The bishop takes the long diagonal toward your queenside.',
        ideas: ['fianchetto'],
        marks: ['g7b2:red'],
      },
      {
        san: 'Be2',
        why: 'A quiet, safe square: the bishop gets ready for castling. Note that ...Bg4 is now harmless, because Be2 can trade off the pin.',
        ideas: ['development'],
        marks: ['e2g4'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'You castle too. Both kings are safe, and the plans are clear.',
        ideas: ['castle'],
      },
      {
        san: 'Re8',
        why: 'The rook takes the half-open e-file and presses on e4.',
        ideas: ['half-open-file'],
        marks: ['e8e4:red'],
      },
      {
        san: 'Nd2',
        why: 'The knight defends e4 and goes to c4, where it attacks the weak d6-pawn.',
        ideas: ['knight-tour'],
        marks: ['d2c4', 'c4d6'],
      },
    ],
    plan: 'Put the knight on c4 to hit d6, play a4 to stop ...b5, and prepare f4 and e5, using your extra centre pawn. Black will try ...a6 and ...b5; a4 keeps the queenside quiet, so your central play comes first.',
    summary: 'Black hits d4 with ...c5. Push past it with 3.d5, take back on d5 with the c-pawn, and use your space: Nd2–c4 against d6 and e4–e5 later.',
  },
];
