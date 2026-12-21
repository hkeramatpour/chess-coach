// Black against everything except 1.e4: one simple setup (...d5, ...c6, ...Bf5, ...e6, ...Nf6,
// ...Nbd7) that works against 1.d4, 1.c4, 1.Nf3 and the rest. A light course: Overview and Learn only.
// Every line is checked with Stockfish (scripts/check-openings.ts).
import type { Opening } from './types.ts';

export const blackSetup: Opening = {
  id: 'black-setup',
  name: 'Against everything else',
  side: 'black',
  light: true,
  covers: ['1.c4', '1.Nf3', '1.g3', '1.b3', '1.f4', '1.Nc3', '1.d3', '1.e3'],
  tagline:
    'One solid setup for 1.c4, 1.Nf3 and every other first move (the Caro-Kann answers 1.e4, the Slav 1.d4): pawns on d5, c6 and e6, the light bishop out to f5 (or g4) before ...e6, knights on f6 and d7, then castle. Its 1.d4 lines are a quick version of your Slav course.',
  card: {
    structure:
      'Your pawns stand on d5, c6 and e6, a solid wall White can\'t easily attack. Your light-squared bishop has already left through the open c8–h3 diagonal, so it isn\'t shut in behind its own pawns.',
    yourPlan:
      'Develop in the same order every game: ...d5, ...c6, ...Bf5 (or ...Bg4 when a knight is on f3 and the bishop would only hit air on f5), ...e6, ...Nf6, ...Nbd7, ...Be7 or ...Bd6, castle. Then trade a pair of pieces and free your game with ...c5 or ...e5, or take on e4 when White pushes there.',
    theirPlan:
      'White attacks your b7-pawn with Qb3, now that your bishop has left c8; chases the bishop with Nh4 or offers to trade it with Bd3; and prepares e4 to gain space, sometimes with an e4–e5 fork against a bishop on d6 and a knight on f6.',
    strongWhen:
      'White plays slowly (the London, e3 and Bd3, a fianchetto): you reach an easy, equal position with every piece on a good square and no weaknesses, and you never have to learn a big theory tree.',
    weakWhen:
      'You play the moves on autopilot: ...Bf5 when White\'s bishop is already on d3 just loses the bishop, b7 falls to Qb3 if you forget it, and castling when e4–e5 forks two pieces costs a piece. Look at what White\'s last move threatens before you make your setup move.',
  },
  profile: {
    moves: '…d5, …Nf6, …c6, …Bf5, …e6',
    style: 'One simple setup against everything',
    theory: 'little',
    strengths: [
      'Nearly the same moves against every first move: ...d5, ...Nf6, ...c6, ...Bf5, ...e6, ...Nbd7.',
      'Little to memorise: the plans repeat.',
      'Solid: no weak squares, and your king castles quickly.',
    ],
    weaknesses: [
      'It is not the best answer to every move: against some setups (1.c4 with g3, 1.f4) other replies are more active.',
      'It can be passive: you rarely take the initiative straight from the opening.',
      'Watch b7 and the bishop on f5 when White\'s queen comes to b3.',
    ],
    suits: 'Anyone who wants a safe default against White\'s rarer first moves without studying each of them.',
  },
  lines: [
    {
      id: 'main',
      name: 'Main line: against 1.d4 (the Slav)',
      kind: 'main',
      choicePly: 3,
      often: 'very common',
      summary:
        'Against 1.d4 and 2.c4 you play the Slav: ...c6, ...Nf6, ...Bf5 before ...e6, trade the light bishops, and meet e4 by taking on e4 and trading knights.',
      moves: [
        {
          san: 'd4',
          why: 'White puts a pawn in the centre and frees the c1-bishop.',
          ideas: ['center'],
          marks: ['d4'],
        },
        {
          san: 'd5',
          why: 'You put a pawn in the centre too and stop White playing e4 for free. This is your first setup move against almost everything.',
          ideas: ['center'],
          marks: ['d5e4', 'd5'],
        },
        {
          san: 'c4',
          why: 'The Queen\'s Gambit: White attacks your d5-pawn with a side pawn, hoping to pull it away from the centre.',
          ideas: ['tension'],
          marks: ['c4d5:red'],
        },
        {
          san: 'c6',
          why: 'The Slav Defence: you support d5 with the c-pawn and keep the c8–h3 diagonal open, so your light bishop can come out later. It is the Caro-Kann idea against 1.d4.',
          ideas: ['center', 'bad-bishop'],
          marks: ['c6d5', 'c8f5'],
          whyNot: [
            {
              san: 'dxc4',
              alsoGood: true,
              text: 'The Queen\'s Gambit Accepted is a good opening too, but it is a different system: you give up the centre to win back time. Stick to one setup: ...c6 keeps the pawn on d5.',
            },
            {
              san: 'e6',
              alsoGood: true,
              text: 'The Queen\'s Gambit Declined, also excellent (you know it from the White side). But ...e6 shuts your c8-bishop in behind the e6 and d5 pawns; ...c6 lets it out first.',
            },
          ],
          deeper:
            'In the Queen\'s Gambit Declined (...e6) Black\'s biggest problem is the light-squared bishop on c8, stuck behind its own pawns. The Slav solves it the Caro-Kann way: ...c6 holds d5, the diagonal stays open, and the bishop goes to f5 (or g4) before ...e6 closes the door behind it.',
        },
        {
          san: 'Nf3',
          why: 'White develops the knight and covers e5 and d4.',
          ideas: ['development'],
          marks: ['f3e5', 'f3d4'],
        },
        {
          san: 'Nf6',
          why: 'You develop the knight to its best square: it guards d5 and watches e4, so White can\'t push e4 easily.',
          ideas: ['development', 'center'],
          marks: ['f6d5', 'f6e4'],
        },
        {
          san: 'e3',
          why: 'White supports d4 and opens the f1-bishop, but the c1-bishop is now shut in behind the e3-pawn.',
          ideas: ['bad-bishop'],
          marks: ['e3d4', 'f1d3'],
        },
        {
          san: 'Bf5',
          why: 'The key move of the setup: your light bishop comes out before ...e6 shuts it in. On f5 it is active and watches e4 and the b1–h7 diagonal.',
          ideas: ['bad-bishop', 'development'],
          marks: ['c8f5', 'f5b1'],
          whyNot: [
            {
              san: 'e6',
              alsoGood: true,
              text: 'Also good (the Semi-Slav), but now the c8-bishop is shut in behind e6 and d5 and has to be freed later with ...dxc4 and ...b5. Bishop out first, then ...e6.',
            },
          ],
          deeper:
            'Your bishop has left c8, and that has one cost: b7 is no longer guarded by it. White\'s typical answer is Qb3, hitting b7 (and sometimes d5 too). Remember it every time you play ...Bf5 or ...Bg4: the queen move to b3 is coming, and you meet it with ...Qb6 or ...Qc7 (see "White attacks b7 with Qb3").',
        },
        {
          san: 'Nc3',
          why: 'White develops the knight and adds pressure on d5.',
          ideas: ['development'],
          marks: ['c3d5:red'],
        },
        {
          san: 'e6',
          why: 'Now ...e6, behind the bishop: it supports d5 a second time and opens the f8-bishop. Your pawn wall c6–d5–e6 is complete.',
          ideas: ['center', 'development'],
          marks: ['e6d5', 'f8d6'],
        },
        {
          san: 'Bd3',
          why: 'White offers to trade light bishops: your f5-bishop is a good piece and White would like it gone.',
          ideas: ['trades'],
          marks: ['d3f5:red'],
        },
        {
          san: 'Bxd3',
          why: 'You take: the trade is fine for you. White\'s queen has to spend a move taking back, and you have no "bad bishop" left behind your pawns.',
          ideas: ['trades', 'bad-bishop'],
          marks: ['f5d3'],
          whyNot: [
            {
              san: 'Bg6',
              alsoGood: true,
              text: 'Also fine: the bishop stays on its diagonal and you keep it. Taking is simpler: one pair of pieces fewer and nothing to calculate.',
            },
          ],
        },
        {
          san: 'Qxd3',
          why: 'White takes back with the queen, which now eyes h7 and supports e4.',
          ideas: ['development'],
          marks: ['d3e4', 'd3h7:red'],
        },
        {
          san: 'Nbd7',
          why: 'The other knight comes out to d7: it supports e5 and c5 (your later freeing pushes) and can go back to f6 if the f6-knight is traded.',
          ideas: ['development'],
          marks: ['d7e5', 'd7c5'],
        },
        {
          san: 'O-O',
          why: 'White castles. Next White wants e4, to win space in the centre.',
          ideas: ['castle'],
          marks: ['e3e4:red'],
        },
        {
          san: 'Bd6',
          why: 'The last minor piece comes out to its most active square, aiming at h2. Next you castle.',
          ideas: ['development'],
          marks: ['f8d6', 'd6h2'],
          whyNot: [
            {
              san: 'Be7',
              alsoGood: true,
              text: 'Just as good and a little safer: on e7 the bishop can never be forked by e4–e5. On d6 it is more active, but you must watch for that pawn fork.',
            },
          ],
        },
        {
          san: 'e4',
          why: 'White pushes e4 and threatens e4–e5, forking your d6-bishop and f6-knight.',
          ideas: ['center', 'space'],
          marks: ['e4e5:red', 'e5d6:red', 'e5f6:red'],
        },
        {
          san: 'dxe4',
          why: 'You take on e4 at once. The e-pawn can no longer reach e5 to fork your pieces, and the centre opens a little for your pieces.',
          ideas: ['counter-center', 'prophylaxis'],
          marks: ['d5e4'],
          whyNot: [
            {
              san: 'O-O',
              text: 'A blunder: e4–e5 forks your bishop on d6 and knight on f6, and you lose a piece. See "Castling into the e4–e5 fork".',
            },
          ],
          deeper:
            'Your d5-pawn had a job: it held back White\'s e-pawn. When White plays e4 and both your bishop (d6) and knight (f6) stand on the fifth-rank squares next to e5, the push e5 attacks both at once. Taking on e4 is the cleanest answer; ...Bc7 or ...Be7 (moving the bishop off d6) also stop it.',
        },
        {
          san: 'Nxe4',
          why: 'White takes back with the knight, which stands in the centre and hits your d6-bishop.',
          ideas: ['center'],
          marks: ['e4d6:red'],
        },
        {
          san: 'Nxe4',
          why: 'You trade knights. Trades help the side with less space, and the d6-bishop is no longer attacked.',
          ideas: ['trades'],
          marks: ['f6e4'],
        },
        {
          san: 'Qxe4',
          why: 'White takes back with the queen, which now stands in the centre.',
          ideas: ['center'],
          marks: ['e4'],
        },
        {
          san: 'O-O',
          why: 'You castle: your king is safe and your setup is complete. The position is about equal and you know your plan.',
          ideas: ['castle'],
          marks: ['g8', 'e6e5', 'c6c5'],
        },
      ],
      plan:
        'Your setup is complete and the position is equal. Free your game with a pawn break: ...e5 (prepared by ...Re8 and ...Qc7) or ...c5, to trade White\'s d4-pawn and open lines for your rooks. Trade pieces when you can: you have a little less space, and every trade gives your other pieces more room.',
    },
    {
      id: 'main-fork',
      name: '9...O-O?? Castling into the e4–e5 fork',
      kind: 'trap',
      from: { line: 'main', ply: 17 },
      summary:
        'You castle while your bishop is on d6 and knight on f6: e4–e5 forks them and you lose a piece.',
      moves: [
        {
          san: 'O-O',
          why: 'A natural move, and a blunder: it ignores White\'s last move. The pawn on e4 can step to e5 and hit two pieces at once.',
          mistake: true,
          ideas: ['castle'],
          marks: ['e4e5:red', 'd6', 'f6'],
        },
        {
          san: 'e5',
          why: 'The pawn fork: the e5-pawn attacks your bishop on d6 and your knight on f6. You can save only one of them.',
          ideas: ['tempo'],
          marks: ['e5d6:red', 'e5f6:red'],
        },
        {
          san: 'Be7',
          why: 'You save the bishop. The knight is lost.',
          marks: ['d6e7', 'f6:red'],
        },
        {
          san: 'exf6',
          why: 'White takes the knight.',
          marks: ['e5f6'],
        },
        {
          san: 'Nxf6',
          why: 'You take back a pawn, but you have lost a knight for a pawn: White is winning.',
          marks: ['d7f6'],
        },
      ],
      plan:
        'The lesson: when White pushes a pawn to the fourth rank, look at the square in front of it. If your pieces stand on both squares it could attack next (here d6 and f6), take the pawn (...dxe4) or move one of them first.',
    },
    {
      id: 'nh4',
      name: '6.Nh4: White chases the bishop',
      kind: 'branch',
      from: { line: 'main', ply: 10 },
      often: 'sometimes',
      summary:
        'White hunts your f5-bishop with Nh4: you step back to g6 and take back with the h-pawn, which opens the h-file for your rook.',
      moves: [
        {
          san: 'Nh4',
          why: 'The knight attacks your bishop on f5, to win the bishop pair: White wants to trade a knight for your good bishop.',
          ideas: ['tempo', 'trades'],
          marks: ['h4f5:red'],
        },
        {
          san: 'Bg6',
          why: 'The bishop steps back but stays on its diagonal. If White takes it, you take back towards the centre with the h-pawn.',
          ideas: ['bad-bishop'],
          marks: ['g6b1', 'h4g6:red'],
        },
        {
          san: 'Nxg6',
          why: 'White gets the bishop pair: two bishops against bishop and knight.',
          ideas: ['trades'],
          marks: ['h4g6'],
        },
        {
          san: 'hxg6',
          why: 'You take back with the h-pawn: your rook on h8 gets a half-open h-file, and the g6-pawn guards f5 and h5.',
          ideas: ['half-open-file'],
          marks: ['h8h2', 'g6f5'],
          deeper:
            'Taking towards the centre is the rule with pawns. After ...hxg6 the doubled g-pawns look ugly but are solid: they cover f5 and h5, and the h-file is open for your rook without you moving it. Castling short is still fine later; many players also wait and keep the king flexible.',
        },
        {
          san: 'Bd3',
          why: 'White develops the bishop to its best diagonal, aiming at g6.',
          ideas: ['development'],
          marks: ['d3g6:red'],
        },
        {
          san: 'Nbd7',
          why: 'You go on with the setup: the knight to d7, supporting ...e5 and ...c5 later.',
          ideas: ['development'],
          marks: ['d7e5', 'd7c5'],
        },
        {
          san: 'O-O',
          why: 'White castles.',
          ideas: ['castle'],
          marks: ['g1'],
        },
        {
          san: 'Bd6',
          why: 'The bishop comes to its active diagonal, aiming at h2 down the half-open h-file. The setup is complete.',
          ideas: ['development'],
          marks: ['d6h2', 'h8h2'],
        },
      ],
      plan:
        'White has the two bishops, but your position is solid and has no weak spots. Castle (or keep the king in the centre for a while and use the h-file), then free your game with ...e5 or ...dxc4 and ...c5. Keep the position closed so White\'s bishops stay quiet.',
    },
    {
      id: 'qb3',
      name: '5.Qb3: White attacks b7',
      kind: 'branch',
      from: { line: 'main', ply: 8 },
      often: 'common',
      summary:
        'White hits b7 with Qb3 as soon as your bishop has left c8: you defend with ...Qb6, offering a queen trade that opens the a-file for you.',
      moves: [
        {
          san: 'Qb3',
          why: 'Your bishop has left c8, so b7 is no longer guarded by it. The queen attacks b7 and also d5.',
          ideas: ['early-queen'],
          marks: ['b3b7:red', 'b3d5:red'],
        },
        {
          san: 'Qb6',
          why: 'You defend b7 and offer a queen trade. Your queen blocks the b-file, so White\'s queen can\'t reach b7.',
          ideas: ['trades'],
          marks: ['b6b3', 'b7'],
          whyNot: [
            {
              san: 'Qc7',
              alsoGood: true,
              text: 'Just as good: the queen guards b7 from c7 and avoids the queen trade. ...Qb6 is simpler: if White trades, the a-file opens for your rook.',
            },
          ],
          deeper:
            'If White trades with Qxb6, you take back with the a-pawn: ...axb6. Your pawns are doubled on the b-file, but your rook on a8 gets the open a-file, and the b6-pawn controls c5 and a5. The engine sees that endgame as fine for you, a little better even. Doubled pawns that help control the centre are not a weakness to fear.',
        },
        {
          san: 'Nc3',
          why: 'White develops and keeps the queens on.',
          ideas: ['development'],
          marks: ['c3d5:red'],
        },
        {
          san: 'e6',
          why: 'Back to your setup: ...e6 supports d5 a second time and frees the f8-bishop.',
          ideas: ['center', 'development'],
          marks: ['e6d5', 'f8d6'],
        },
        {
          san: 'Nh4',
          why: 'The knight attacks your f5-bishop, to win the bishop pair.',
          ideas: ['tempo'],
          marks: ['h4f5:red'],
        },
        {
          san: 'Bg6',
          why: 'The bishop steps back and stays on its diagonal. If White takes it, you take back with the h-pawn.',
          marks: ['g6b1'],
        },
        {
          san: 'Nxg6',
          why: 'White takes the bishop.',
          ideas: ['trades'],
          marks: ['h4g6'],
        },
        {
          san: 'hxg6',
          why: 'You take back towards the centre and get the half-open h-file for your rook.',
          ideas: ['half-open-file'],
          marks: ['h8h2'],
        },
        {
          san: 'Bd2',
          why: 'White develops the dark bishop, which could not come out to f4 or g5 behind the e3-pawn.',
          ideas: ['development'],
          marks: ['d2'],
        },
        {
          san: 'Nbd7',
          why: 'The knight to d7, as always: it supports ...e5 and ...c5 and keeps the setup together.',
          ideas: ['development'],
          marks: ['d7e5', 'd7c5'],
        },
      ],
      plan:
        'Finish with ...Bd6 or ...Be7 and castle. The queens may still come off on b6 or b3; if White takes on b6, take back with the a-pawn and use the a-file. Later free your game with ...e5 or ...c5.',
    },
    {
      id: 'cxd5',
      name: '5.cxd5 cxd5 6.Qb3: b7 and d5 under fire',
      kind: 'branch',
      from: { line: 'main', ply: 8 },
      often: 'common',
      summary:
        'White trades on d5 and attacks b7 with Qb3: you defend with ...Qc7, finish with ...e6, ...Nc6 and ...Be7, and the position is equal.',
      moves: [
        {
          san: 'cxd5',
          why: 'White trades pawns on d5, opening the c-file.',
          ideas: ['half-open-file'],
          marks: ['c4d5'],
        },
        {
          san: 'cxd5',
          why: 'You take back with the pawn and keep a pawn on d5. The structure is now symmetrical.',
          ideas: ['center'],
          marks: ['c6d5'],
        },
        {
          san: 'Qb3',
          why: 'The queen attacks b7, which your bishop no longer guards.',
          ideas: ['early-queen'],
          marks: ['b3b7:red'],
        },
        {
          san: 'Qc7',
          why: 'You guard b7 from c7, and your queen also looks down the open c-file at c2.',
          ideas: ['half-open-file'],
          marks: ['c7b7', 'c7c2'],
          whyNot: [
            {
              san: 'Qb6',
              alsoGood: true,
              text: 'Also playable (the engine likes it a little less here): after Qxb6 axb6 you get the a-file. ...Qc7 keeps more pieces on and controls the c-file.',
            },
            {
              san: 'Nc6',
              text: 'A natural developing move, but it forgets b7: Qxb7 attacks the knight on c6 and the rook on a8 at once. See "Forgetting the b7-pawn".',
            },
          ],
        },
        {
          san: 'Nc3',
          why: 'White develops and adds pressure on d5.',
          ideas: ['development'],
          marks: ['c3d5:red'],
        },
        {
          san: 'e6',
          why: 'Your setup move: ...e6 holds d5 and opens the f8-bishop.',
          ideas: ['center', 'development'],
          marks: ['e6d5'],
        },
        {
          san: 'Bd2',
          why: 'White develops the dark bishop and connects the rooks.',
          ideas: ['development'],
          marks: ['d2'],
        },
        {
          san: 'Nc6',
          why: 'Now ...Nc6 is safe: b7 is guarded by your queen. In this open-c-file structure the knight belongs on c6, where it presses d4.',
          ideas: ['development'],
          marks: ['c6d4', 'c7b7'],
        },
        {
          san: 'Rc1',
          why: 'White puts a rook on the open c-file, opposite your queen.',
          ideas: ['half-open-file'],
          marks: ['c1c7:red'],
        },
        {
          san: 'Be7',
          why: 'You finish development; next you castle. The position is equal and symmetrical.',
          ideas: ['development'],
          marks: ['f8e7', 'e8g8'],
        },
      ],
      plan:
        'Castle, then fight for the c-file: put a rook on c8 and move the queen off it when White\'s rook arrives. Watch for Nh4 against your bishop (answer ...Bg6 and take back with the h-pawn) and for Nb5 hitting your queen. The symmetrical structure is very solid: an equal game.',
    },
    {
      id: 'b7-trap',
      name: '6...Nc6? Forgetting the b7-pawn',
      kind: 'trap',
      from: { line: 'cxd5', ply: 11 },
      summary:
        'You develop the knight to c6 while Qb3 hits b7: Qxb7 attacks the c6-knight and the a8-rook at once, and you lose a pawn with a bad position.',
      moves: [
        {
          san: 'Nc6',
          why: 'Develops a piece, but ignores White\'s threat: the queen on b3 is aiming at b7, and nothing guards it.',
          mistake: true,
          ideas: ['development'],
          marks: ['b3b7:red'],
        },
        {
          san: 'Qxb7',
          why: 'The queen takes b7 and attacks two things: the knight on c6 and the rook on a8.',
          ideas: ['early-queen'],
          marks: ['b7c6:red', 'b7a8:red'],
        },
        {
          san: 'Bd7',
          why: 'The best you have: the bishop guards the knight, and with c8 empty your queen now guards the a8-rook along the back rank. But you are a pawn down and White\'s queen is deep in your camp.',
          marks: ['d7c6', 'd8a8'],
        },
      ],
      plan:
        'The lesson: every time your light bishop leaves c8, b7 loses a defender. When White\'s queen arrives on b3, answer it at once with ...Qb6 or ...Qc7 before anything else.',
    },
    {
      id: 'nc3',
      name: '4.Nc3: take on c4, then ...Bf5',
      kind: 'branch',
      from: { line: 'main', ply: 6 },
      often: 'common',
      summary:
        'With both of White\'s knights out you take on c4 first, and after a4 your bishop comes to f5, then ...e6, ...Bb4 and castling: the main Slav.',
      moves: [
        {
          san: 'Nc3',
          why: 'White develops the second knight and adds pressure on d5.',
          ideas: ['development'],
          marks: ['c3d5:red'],
        },
        {
          san: 'dxc4',
          why: 'You take on c4. Now ...Bf5 is not answered by cxd5 and Qb3, and White has to spend time winning the pawn back.',
          ideas: ['tempo'],
          marks: ['d5c4', 'b7b5'],
          whyNot: [
            {
              san: 'e6',
              alsoGood: true,
              text: 'The Semi-Slav, also very good, but the c8-bishop stays shut in behind e6 for a long time. ...dxc4 keeps the "bishop out first" idea.',
            },
          ],
          deeper:
            'Why not 4...Bf5 at once? With White\'s knight on c3, White can play cxd5 cxd5 and Qb3: b7 and d5 are both attacked, and the knight on c3 joins in against d5. The engine sees White clearly better there. Taking on c4 first removes the c-pawn that makes that idea work.',
        },
        {
          san: 'a4',
          why: 'White stops ...b5, which would hold on to the extra pawn.',
          ideas: ['prophylaxis'],
          marks: ['a4b5'],
        },
        {
          san: 'Bf5',
          why: 'Now the bishop comes out, before ...e6, as always.',
          ideas: ['bad-bishop', 'development'],
          marks: ['c8f5'],
        },
        {
          san: 'e3',
          why: 'White prepares Bxc4 to win the pawn back.',
          ideas: ['development'],
          marks: ['f1c4'],
        },
        {
          san: 'e6',
          why: 'You complete the pawn wall c6–e6 and open the f8-bishop.',
          ideas: ['development'],
          marks: ['f8b4'],
        },
        {
          san: 'Bxc4',
          why: 'White takes back the pawn; material is level.',
          marks: ['f1c4'],
        },
        {
          san: 'Bb4',
          why: 'The bishop pins the c3-knight to White\'s king and stops e4 (the knight on c3 is the e4-pawn\'s helper).',
          ideas: ['pin'],
          marks: ['b4c3', 'c3e4'],
        },
        {
          san: 'O-O',
          why: 'White castles.',
          ideas: ['castle'],
          marks: ['g1'],
        },
        {
          san: 'Nbd7',
          why: 'Your knight to d7, as in the setup: it supports ...e5 later.',
          ideas: ['development'],
          marks: ['d7e5'],
        },
        {
          san: 'Qe2',
          why: 'White prepares e4 again, now with the queen\'s help.',
          ideas: ['center'],
          marks: ['e2e4:red'],
        },
        {
          san: 'O-O',
          why: 'You castle: every piece is out and your king is safe. A solid, equal position.',
          ideas: ['castle'],
          marks: ['g8'],
        },
      ],
      plan:
        'If White plays e4, your bishop goes back to g6 and you keep the c6–e6 wall. Your freeing moves are ...c5 or ...e5, prepared with ...Qc7 or ...Qa5. If White ever plays Nh4 against your bishop, answer ...Bg6.',
    },
    {
      id: 'exchange-slav',
      name: '3.cxd5: the Exchange Slav',
      kind: 'branch',
      from: { line: 'main', ply: 4 },
      often: 'common',
      summary:
        'White trades on d5 at once: you take back with the c-pawn, put a knight on c6, and meet Qb3 with ...Bb4, which blocks the b-file.',
      moves: [
        {
          san: 'cxd5',
          why: 'White trades pawns at once: a symmetrical, quiet position. Many club players choose it hoping for a draw-ish game.',
          ideas: ['trades'],
          marks: ['c4d5'],
        },
        {
          san: 'cxd5',
          why: 'You take back with the c-pawn and keep a pawn in the centre.',
          ideas: ['center'],
          marks: ['c6d5'],
        },
        {
          san: 'Nc3',
          why: 'White develops and presses d5.',
          ideas: ['development'],
          marks: ['c3d5:red'],
        },
        {
          san: 'Nf6',
          why: 'You defend d5 and develop.',
          ideas: ['development'],
          marks: ['f6d5'],
        },
        {
          san: 'Nf3',
          why: 'White develops the other knight.',
          ideas: ['development'],
          marks: ['f3e5'],
        },
        {
          san: 'Nc6',
          why: 'With the c-file open the knight belongs on c6, where it presses d4. It does not block your c-pawn any more, because the c-pawn is gone.',
          ideas: ['development'],
          marks: ['c6d4'],
        },
        {
          san: 'Bf4',
          why: 'White develops the dark bishop outside the pawn chain.',
          ideas: ['development'],
          marks: ['f4b8'],
        },
        {
          san: 'Bf5',
          why: 'You copy White: your light bishop comes out before ...e6, as always.',
          ideas: ['bad-bishop', 'development'],
          marks: ['c8f5'],
        },
        {
          san: 'e3',
          why: 'White opens the f1-bishop.',
          marks: ['f1b5'],
        },
        {
          san: 'e6',
          why: 'Your wall is complete and the f8-bishop is free.',
          ideas: ['development'],
          marks: ['f8b4'],
        },
        {
          san: 'Qb3',
          why: 'The usual idea: the queen attacks b7, which your bishop no longer guards.',
          ideas: ['early-queen'],
          marks: ['b3b7:red'],
        },
        {
          san: 'Bb4',
          why: 'Your bishop steps onto the b-file between White\'s queen and your b7-pawn, so b7 is safe, and it pins the c3-knight.',
          ideas: ['pin', 'development'],
          marks: ['b4c3', 'b4', 'b7'],
        },
        {
          san: 'Bb5',
          why: 'White pins your c6-knight in return.',
          ideas: ['pin'],
          marks: ['b5c6:red'],
        },
        {
          san: 'O-O',
          why: 'You castle: your king is safe, and the c6-knight is no longer pinned to it.',
          ideas: ['castle'],
          marks: ['g8'],
        },
      ],
      plan:
        'An equal, symmetrical position. Put a rook on c8 against the open c-file, and if White trades on c6, take back with the b-pawn or the rook and use the c-file. Watch out for Qb3 at every moment: b7 must stay guarded or blocked.',
    },
    {
      id: 'london',
      name: '2.Bf4: the London System',
      kind: 'branch',
      from: { line: 'main', ply: 2 },
      often: 'very common',
      summary:
        'The London: you play the same setup, ...c6, ...Bf5, ...e6, trade bishops when White plays Bd3, and castle after ...Be7: solid and equal.',
      moves: [
        {
          san: 'Bf4',
          why: 'The London System: White develops the dark bishop before e3, so it isn\'t shut in. Very popular at club level.',
          ideas: ['development'],
          marks: ['c1f4'],
        },
        {
          san: 'c6',
          why: 'Your setup: c6 supports d5 and keeps the diagonal open for your light bishop.',
          ideas: ['center', 'bad-bishop'],
          marks: ['c6d5', 'c8f5'],
        },
        {
          san: 'e3',
          why: 'White builds the London pyramid with e3, c3 and Nf3.',
          ideas: ['pawn-chain'],
          marks: ['e3d4'],
        },
        {
          san: 'Bf5',
          why: 'You copy White\'s idea: your light bishop comes out before ...e6, so both sides have a good bishop.',
          ideas: ['bad-bishop', 'development'],
          marks: ['c8f5'],
        },
        {
          san: 'Nf3',
          why: 'White develops the knight.',
          ideas: ['development'],
          marks: ['f3e5'],
        },
        {
          san: 'e6',
          why: 'Your wall is complete and the f8-bishop is free.',
          ideas: ['development'],
          marks: ['e6d5'],
        },
        {
          san: 'Bd3',
          why: 'White offers to trade the light bishops.',
          ideas: ['trades'],
          marks: ['d3f5:red'],
        },
        {
          san: 'Bxd3',
          why: 'You take: a trade is welcome, and the white queen has to take back.',
          ideas: ['trades'],
          marks: ['f5d3'],
        },
        {
          san: 'Qxd3',
          why: 'White takes back with the queen.',
          marks: ['d3h7:red'],
        },
        {
          san: 'Nf6',
          why: 'The knight to its best square, watching e4.',
          ideas: ['development'],
          marks: ['f6e4'],
        },
        {
          san: 'Nbd2',
          why: 'White\'s knight goes to d2 to support e4.',
          ideas: ['development'],
          marks: ['d2e4:red'],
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
          why: 'You finish developing. On e7 the bishop is safe from an e4–e5 fork; next you castle.',
          ideas: ['development', 'prophylaxis'],
          marks: ['f8e7', 'e8g8'],
        },
      ],
      plan:
        'Castle next. If White plays e4, take on e4 (...dxe4) and trade knights. Your freeing breaks are ...c5 and ...e5. Against the London an early ...Qb6, hitting b2 (no longer guarded by the c1-bishop), is a useful extra idea.',
    },
    {
      id: 'london-c4',
      name: '2.Bf4 with c4 and Qb3',
      kind: 'branch',
      from: { line: 'london', ply: 6 },
      often: 'common',
      summary:
        'London players often add c4 and Qb3 against b7: you meet Qb3 with ...Qb6, and after c5 you trade queens and play ...Nd7 and ...a6.',
      moves: [
        {
          san: 'c4',
          why: 'White attacks d5 with the c-pawn, as in the Queen\'s Gambit, and prepares Qb3.',
          ideas: ['tension'],
          marks: ['c4d5:red', 'd1b3:red'],
        },
        {
          san: 'e6',
          why: 'You support d5 a second time and free the f8-bishop.',
          ideas: ['center'],
          marks: ['e6d5'],
        },
        {
          san: 'Qb3',
          why: 'The queen attacks b7, which your bishop no longer guards.',
          ideas: ['early-queen'],
          marks: ['b3b7:red'],
        },
        {
          san: 'Qb6',
          why: 'You guard b7 by blocking the b-file and offer a queen trade.',
          ideas: ['trades'],
          marks: ['b6b3', 'b7'],
        },
        {
          san: 'c5',
          why: 'White pushes past your queen, gaining space and hitting it.',
          ideas: ['space', 'tempo'],
          marks: ['c5b6:red'],
        },
        {
          san: 'Qxb3',
          why: 'You trade queens. Without queens there is no danger at all to your king.',
          ideas: ['trades'],
          marks: ['b6b3'],
        },
        {
          san: 'axb3',
          why: 'White takes back towards the centre and gets the half-open a-file.',
          ideas: ['half-open-file'],
          marks: ['a1a7:red'],
        },
        {
          san: 'Nd7',
          why: 'Your knight heads for the centre and supports ...e5 later, which attacks the d4-pawn that holds White\'s c5-pawn.',
          ideas: ['development', 'pawn-break'],
          marks: ['d7e5', 'e6e5'],
        },
        {
          san: 'b4',
          why: 'White prepares b5, to attack your c6-pawn and open lines on the queenside.',
          ideas: ['space'],
          marks: ['b4b5:red'],
        },
        {
          san: 'a6',
          why: 'You stop b5, so White\'s queenside pawns can\'t break through.',
          ideas: ['prophylaxis'],
          marks: ['a6b5'],
        },
      ],
      plan:
        'A quiet endgame. Develop with ...Ngf6, ...Be7 and ...Kd8 or ...Ke7 (no castling needed without queens), then break with ...e5 to attack the base of White\'s c5-pawn chain.',
    },
    {
      id: 'nf3',
      name: '2.Nf3 and 3.e3',
      kind: 'branch',
      from: { line: 'main', ply: 2 },
      often: 'common',
      summary:
        'Quiet development with Nf3, e3 and Bd3: you trade light bishops, complete the setup, and meet e4 with ...Be7 (not ...Bd6, which walks into the e5 fork).',
      moves: [
        {
          san: 'Nf3',
          why: 'White develops; c4 (a Queen\'s Gambit), Bf4 (the London) or e3 can follow.',
          ideas: ['development'],
          marks: ['f3e5'],
        },
        {
          san: 'c6',
          why: 'Your setup move, whatever White does next: it supports d5 and keeps the diagonal open for your bishop.',
          ideas: ['center', 'bad-bishop'],
          marks: ['c6d5', 'c8f5'],
          deeper:
            'After 3.c4 you are in the main line (the Slav), and after 3.Bf4 ...Bf5 in the London: one setup answers all of them.',
        },
        {
          san: 'e3',
          why: 'A quiet move: White supports d4 and opens the f1-bishop.',
          ideas: ['development'],
          marks: ['f1d3'],
        },
        {
          san: 'Bf5',
          why: 'The light bishop comes out before ...e6, and it stops Bd3 from taking the b1–h7 diagonal for free.',
          ideas: ['bad-bishop', 'development'],
          marks: ['c8f5', 'f5b1'],
        },
        {
          san: 'Bd3',
          why: 'White offers to trade the bishops.',
          ideas: ['trades'],
          marks: ['d3f5:red'],
        },
        {
          san: 'Bxd3',
          why: 'You trade. White\'s queen has to spend a move taking back.',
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
          san: 'O-O',
          why: 'White castles.',
          ideas: ['castle'],
          marks: ['g1'],
        },
        {
          san: 'Nf6',
          why: 'The knight to its best square, watching e4.',
          ideas: ['development'],
          marks: ['f6e4'],
        },
        {
          san: 'Nbd2',
          why: 'White prepares e4 with the knight\'s help.',
          ideas: ['development'],
          marks: ['d2e4:red'],
        },
        {
          san: 'Nbd7',
          why: 'Your other knight comes to d7, supporting ...e5 and ...c5 later.',
          ideas: ['development'],
          marks: ['d7e5'],
        },
        {
          san: 'e4',
          why: 'White pushes e4 and gains space; e4–e5 is now an idea against your f6-knight.',
          ideas: ['center', 'space'],
          marks: ['e4e5:red'],
        },
        {
          san: 'Be7',
          why: 'You finish developing and castle next. On e7 the bishop is out of reach of an e4–e5 push.',
          ideas: ['development', 'prophylaxis'],
          marks: ['f8e7', 'e8g8'],
          whyNot: [
            {
              san: 'dxe4',
              alsoGood: true,
              text: 'Also good, and the engine\'s first choice: you trade the e-pawn away and then the knights. Both are fine.',
            },
            {
              san: 'Bd6',
              text: 'A blunder: e4–e5 forks the bishop on d6 and the knight on f6, and you lose a piece.',
            },
          ],
        },
      ],
      plan:
        'Castle, then decide about the centre: ...dxe4 to trade, or ...c5 / ...e5 to free your game. If White pushes e5, the f6-knight steps back (to e8, or to e4 if it is free) and you hit White\'s centre with ...c5.',
    },
    {
      id: 'colle',
      name: '2.e3 and 3.Bd3: ...Bg4 instead',
      kind: 'branch',
      from: { line: 'main', ply: 2 },
      often: 'sometimes',
      summary:
        'When White\'s bishop is already on d3, ...Bf5 would just hang: you play ...Nf6 and put the bishop on g4 instead, pinning the f3-knight.',
      moves: [
        {
          san: 'e3',
          why: 'The Colle System: White supports d4 and opens the f1-bishop first.',
          ideas: ['pawn-chain'],
          marks: ['e3d4', 'f1d3'],
        },
        {
          san: 'c6',
          why: 'Your setup: c6 supports d5 and keeps the bishop\'s diagonal open.',
          ideas: ['center'],
          marks: ['c6d5'],
        },
        {
          san: 'Bd3',
          why: 'White\'s bishop takes the b1–h7 diagonal first, and now it covers f5.',
          ideas: ['development'],
          marks: ['d3f5:red', 'd3h7:red'],
        },
        {
          san: 'Nf6',
          why: 'You develop and wait for the knight to come to f3; then your bishop has a target on g4.',
          ideas: ['development'],
          marks: ['f6e4'],
          whyNot: [
            {
              san: 'Bf5',
              text: 'A blunder: White\'s bishop on d3 simply takes it, Bxf5, and nothing of yours can take back. See "...Bf5?? into the bishop on d3".',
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
          san: 'O-O',
          why: 'White castles.',
          ideas: ['castle'],
          marks: ['g1'],
        },
        {
          san: 'Nbd7',
          why: 'The knight to d7, as always.',
          ideas: ['development'],
          marks: ['d7e5'],
        },
        {
          san: 'c4',
          why: 'White attacks d5 with the c-pawn.',
          ideas: ['tension'],
          marks: ['c4d5:red'],
        },
        {
          san: 'Bd6',
          why: 'Your last minor piece comes out. Next you castle.',
          ideas: ['development'],
          marks: ['f8d6', 'e8g8'],
        },
      ],
      plan:
        'Castle, and watch for e4–e5 against your bishop on d6 and knight on f6: if White plays e4, take on e4 or move the bishop to c7 first. Your freeing breaks are ...e5 and ...c5. If White plays h3, you can take on f3 or keep the pin with ...Bh5.',
    },
    {
      id: 'bf5-hangs',
      name: '3...Bf5?? into the bishop on d3',
      kind: 'trap',
      from: { line: 'colle', ply: 5 },
      summary:
        'You play ...Bf5 on autopilot while White\'s bishop already stands on d3: Bxf5 wins your bishop for nothing.',
      moves: [
        {
          san: 'Bf5',
          why: 'Your usual setup move, but here it is a blunder: White\'s bishop on d3 already covers f5, and nothing of yours guards it.',
          mistake: true,
          ideas: ['bad-bishop'],
          marks: ['d3f5:red'],
        },
        {
          san: 'Bxf5',
          why: 'White takes the bishop, and you can\'t take back: you are a piece down.',
          ideas: ['trades'],
          marks: ['d3f5'],
        },
      ],
      plan:
        'The lesson: a setup is a plan, not a list to play blindly. Before ...Bf5, check whether White\'s bishop is already on d3; if so, play ...Nf6 and put the bishop on g4 when White\'s knight comes to f3.',
    },
    {
      id: 'english',
      name: '1.c4: the English',
      kind: 'branch',
      from: { line: 'main', ply: 0 },
      often: 'sometimes',
      summary:
        'Against 1.c4 you play ...c6 and ...d5; with White\'s knights on c3 and f3 the bishop goes to g4 and takes on f3, then ...e6, ...Nbd7, ...Bd6.',
      moves: [
        {
          san: 'c4',
          why: 'The English Opening: White controls d5 from the side and keeps the centre pawns back for now.',
          ideas: ['center'],
          marks: ['c4d5'],
        },
        {
          san: 'c6',
          why: 'You prepare ...d5, so that if White takes on d5 you take back with a pawn. Often it turns into the main line after d4.',
          ideas: ['center'],
          marks: ['c6d5', 'd7d5'],
        },
        {
          san: 'Nf3',
          why: 'White develops the knight.',
          ideas: ['development'],
          marks: ['f3e5'],
        },
        {
          san: 'd5',
          why: 'Your pawn takes the centre, supported by c6.',
          ideas: ['center'],
          marks: ['d5', 'c6d5'],
        },
        {
          san: 'e3',
          why: 'White supports a later d4 and opens the f1-bishop.',
          ideas: ['development'],
          marks: ['e3d4'],
        },
        {
          san: 'Nf6',
          why: 'You develop the knight and guard d5.',
          ideas: ['development'],
          marks: ['f6d5'],
        },
        {
          san: 'Nc3',
          why: 'White develops the second knight and presses d5.',
          ideas: ['development'],
          marks: ['c3d5:red'],
        },
        {
          san: 'Bg4',
          why: 'The bishop comes out to g4 and pins the f3-knight, which guards d4 and e5. On f5 it would allow cxd5 and Qb3 against b7.',
          ideas: ['pin', 'bad-bishop'],
          marks: ['g4f3', 'f3d1'],
          deeper:
            'If White answers with Qb3 against b7, play ...Qb6, as in the main line. The bishop on g4 is ready to take on f3 if White\'s queen leaves d1.',
        },
        {
          san: 'h3',
          why: 'White asks the bishop: take or retreat?',
          ideas: ['tempo'],
          marks: ['h3g4:red'],
        },
        {
          san: 'Bxf3',
          why: 'You take the knight. White gets the two bishops, but your setup stays simple and your bishop never gets shut in.',
          ideas: ['trades'],
          marks: ['g4f3'],
        },
        {
          san: 'Qxf3',
          why: 'White takes back with the queen.',
          marks: ['f3'],
        },
        {
          san: 'e6',
          why: 'Your wall c6–d5–e6 is complete and the f8-bishop is free.',
          ideas: ['development'],
          marks: ['e6d5'],
        },
        {
          san: 'd4',
          why: 'White takes the centre with d4.',
          ideas: ['center'],
          marks: ['d4'],
        },
        {
          san: 'Nbd7',
          why: 'The knight to d7, as always.',
          ideas: ['development'],
          marks: ['d7e5'],
        },
        {
          san: 'Bd3',
          why: 'White develops the bishop.',
          ideas: ['development'],
          marks: ['d3h7:red'],
        },
        {
          san: 'Bd6',
          why: 'Your last minor piece comes out. Next you castle.',
          ideas: ['development'],
          marks: ['f8d6', 'e8g8'],
        },
      ],
      plan:
        'Castle, then free your game with ...e5 (or ...dxc4 and ...e5), trading White\'s d4-pawn. White has the two bishops, so keep the centre closed until you are ready, and trade pieces.',
    },
    {
      id: 'reti',
      name: '1.Nf3: the Réti / King\'s Indian Attack',
      kind: 'branch',
      from: { line: 'main', ply: 0 },
      often: 'sometimes',
      summary:
        'Against 1.Nf3 and g3 you play ...d5, ...c6 and ...Bg4 (pinning the f3-knight), then ...Nd7, ...e6, ...Ngf6 and ...Be7.',
      moves: [
        {
          san: 'Nf3',
          why: 'A flexible first move: White develops and waits to see your setup. After 2.d4 or 2.c4 you are back in the 1.d4 lines.',
          ideas: ['development'],
          marks: ['f3e5', 'f3d4'],
        },
        {
          san: 'd5',
          why: 'Your first setup move: a pawn in the centre.',
          ideas: ['center'],
          marks: ['d5'],
        },
        {
          san: 'g3',
          why: 'White prepares to fianchetto the bishop on g2, aiming at d5 and the long diagonal.',
          ideas: ['fianchetto'],
          marks: ['f1g2', 'g2d5:red'],
        },
        {
          san: 'c6',
          why: 'You support d5 and blunt the coming g2-bishop: the long diagonal runs into your c6–d5 pawns.',
          ideas: ['center', 'fianchetto'],
          marks: ['c6d5', 'g2d5:red'],
        },
        {
          san: 'Bg2',
          why: 'White\'s bishop takes the long diagonal.',
          ideas: ['fianchetto'],
          marks: ['g2d5:red'],
        },
        {
          san: 'Bg4',
          why: 'The bishop comes out to g4, pinning the f3-knight. On f5 it would just hit air (there is no pawn on e4 to aim at).',
          ideas: ['pin', 'bad-bishop'],
          marks: ['g4f3'],
        },
        {
          san: 'O-O',
          why: 'White castles.',
          ideas: ['castle'],
          marks: ['g1'],
        },
        {
          san: 'Nd7',
          why: 'The knight to d7 first: it supports ...e5 and keeps f6 free for the other knight.',
          ideas: ['development'],
          marks: ['d7e5'],
        },
        {
          san: 'd3',
          why: 'White prepares e4, the King\'s Indian Attack setup.',
          ideas: ['center'],
          marks: ['e2e4:red'],
        },
        {
          san: 'e6',
          why: 'Your wall is complete and the f8-bishop is free.',
          ideas: ['development'],
          marks: ['e6d5'],
        },
        {
          san: 'Nbd2',
          why: 'White supports e4 with the knight.',
          ideas: ['development'],
          marks: ['d2e4:red'],
        },
        {
          san: 'Ngf6',
          why: 'The other knight to its best square.',
          ideas: ['development'],
          marks: ['f6e4'],
        },
        {
          san: 'e4',
          why: 'White pushes e4 and attacks your centre.',
          ideas: ['center'],
          marks: ['e4d5:red'],
        },
        {
          san: 'Be7',
          why: 'You finish developing and castle next. On e7 the bishop is safe from an e4–e5 fork.',
          ideas: ['development', 'prophylaxis'],
          marks: ['f8e7', 'e8g8'],
        },
      ],
      plan:
        'Castle. If White pushes e5, your knight goes back to e8 or d7 and you attack the e5-pawn and the d4-square with ...c5 and ...Nc6; White will try to attack on the kingside with h4 and Nf1–h2, so trade pieces when you can. If White takes on d5, take back with the e- or c-pawn and keep your centre.',
    },
    {
      id: 'g3',
      name: '1.g3: the fianchetto first',
      kind: 'branch',
      from: { line: 'main', ply: 0 },
      often: 'rare',
      summary:
        'Against 1.g3 you play ...d5 and ...c6 to blunt the g2-bishop, then ...Nf6, ...Bg4 once a knight comes to f3, ...Nbd7, ...e6 and ...Be7.',
      moves: [
        {
          san: 'g3',
          why: 'White prepares to fianchetto the bishop on the long diagonal.',
          ideas: ['fianchetto'],
          marks: ['f1g2'],
        },
        {
          san: 'd5',
          why: 'A pawn in the centre, as always.',
          ideas: ['center'],
          marks: ['d5'],
        },
        {
          san: 'Bg2',
          why: 'The bishop aims at d5 and b7 down the long diagonal.',
          ideas: ['fianchetto'],
          marks: ['g2d5:red'],
        },
        {
          san: 'c6',
          why: 'You support d5, and the long diagonal now runs into a solid pawn wall.',
          ideas: ['center'],
          marks: ['c6d5'],
        },
        {
          san: 'd3',
          why: 'White prepares e4.',
          ideas: ['center'],
          marks: ['e2e4:red'],
        },
        {
          san: 'Nf6',
          why: 'You develop and watch e4.',
          ideas: ['development'],
          marks: ['f6e4'],
        },
        {
          san: 'Nf3',
          why: 'White develops the knight.',
          ideas: ['development'],
          marks: ['f3e5'],
        },
        {
          san: 'Bg4',
          why: 'Now that a knight stands on f3, the bishop has a target: it pins the knight.',
          ideas: ['pin', 'bad-bishop'],
          marks: ['g4f3'],
        },
        {
          san: 'O-O',
          why: 'White castles.',
          ideas: ['castle'],
          marks: ['g1'],
        },
        {
          san: 'Nbd7',
          why: 'The knight to d7, supporting ...e5.',
          ideas: ['development'],
          marks: ['d7e5'],
        },
        {
          san: 'Nbd2',
          why: 'White prepares e4.',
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
          san: 'e4',
          why: 'White pushes e4.',
          ideas: ['center'],
          marks: ['e4d5:red'],
        },
        {
          san: 'Be7',
          why: 'You finish developing, safe from an e4–e5 fork. Next you castle.',
          ideas: ['development', 'prophylaxis'],
          marks: ['f8e7', 'e8g8'],
        },
      ],
      plan:
        'Castle, then play in the centre: ...dxe4 to open the d-file, or ...e5 to take more space. The same plan as against 1.Nf3.',
    },
    {
      id: 'b3',
      name: '1.b3: the Larsen',
      kind: 'branch',
      from: { line: 'main', ply: 0 },
      often: 'rare',
      summary:
        'Against 1.b3 and Bb2 you play ...d5, ...Nf6, ...Bf5, ...e6 and ...h6 (a home for the bishop against Nh4), then ...Nbd7, ...c6 and ...Bd6.',
      moves: [
        {
          san: 'b3',
          why: 'White prepares to fianchetto the queen\'s bishop on b2.',
          ideas: ['fianchetto'],
          marks: ['c1b2'],
        },
        {
          san: 'd5',
          why: 'A pawn in the centre.',
          ideas: ['center'],
          marks: ['d5'],
        },
        {
          san: 'Bb2',
          why: 'The bishop aims down the long diagonal at g7 and h8.',
          ideas: ['fianchetto'],
          marks: ['b2h8:red'],
        },
        {
          san: 'Nf6',
          why: 'You develop, and the knight blocks the long diagonal.',
          ideas: ['development'],
          marks: ['f6e4'],
        },
        {
          san: 'e3',
          why: 'White opens the f1-bishop.',
          ideas: ['development'],
          marks: ['f1d3'],
        },
        {
          san: 'Bf5',
          why: 'Your light bishop comes out before ...e6, as always.',
          ideas: ['bad-bishop', 'development'],
          marks: ['c8f5'],
        },
        {
          san: 'Nf3',
          why: 'White develops the knight.',
          ideas: ['development'],
          marks: ['f3e5'],
        },
        {
          san: 'e6',
          why: 'Your pawn wall and the f8-bishop\'s diagonal.',
          ideas: ['development'],
          marks: ['e6d5'],
        },
        {
          san: 'Be2',
          why: 'White develops the bishop and prepares to castle.',
          ideas: ['development'],
          marks: ['e1g1'],
        },
        {
          san: 'h6',
          why: 'A home for your bishop: if White plays Nh4 to chase it, it can go back to h7 and stay on its diagonal.',
          ideas: ['prophylaxis'],
          marks: ['f5h7', 'f3h4:red'],
        },
        {
          san: 'O-O',
          why: 'White castles.',
          ideas: ['castle'],
          marks: ['g1'],
        },
        {
          san: 'Nbd7',
          why: 'Your knight to d7, as always.',
          ideas: ['development'],
          marks: ['d7e5'],
        },
        {
          san: 'c4',
          why: 'White attacks d5 from the side.',
          ideas: ['tension'],
          marks: ['c4d5:red'],
        },
        {
          san: 'c6',
          why: 'You support d5 with the c-pawn: the full setup.',
          ideas: ['center'],
          marks: ['c6d5'],
        },
        {
          san: 'd3',
          why: 'White prepares e4 or Nbd2.',
          ideas: ['center'],
          marks: ['d3'],
        },
        {
          san: 'Bd6',
          why: 'The last minor piece comes out. Next you castle.',
          ideas: ['development'],
          marks: ['f8d6', 'e8g8'],
        },
      ],
      plan:
        'Castle, then use your extra central space: ...e5 to block White\'s b2-bishop and gain room, or ...Qe7 and ...e5. Keep an eye on the long diagonal b2–h8 when your knight on f6 moves.',
    },
    {
      id: 'bird',
      name: '1.f4: the Bird',
      kind: 'branch',
      from: { line: 'main', ply: 0 },
      often: 'rare',
      summary:
        'Against 1.f4 you play ...d5, ...Nf6, ...Bf5 (watching e4, White\'s key square), ...e6, ...c6, ...Nbd7 and ...h6.',
      moves: [
        {
          san: 'f4',
          why: 'The Bird Opening: White wants to control e5 and attack on the kingside later.',
          ideas: ['center'],
          marks: ['f4e5'],
        },
        {
          san: 'd5',
          why: 'A pawn in the centre, as always.',
          ideas: ['center'],
          marks: ['d5'],
        },
        {
          san: 'Nf3',
          why: 'White develops and adds control of e5.',
          ideas: ['development'],
          marks: ['f3e5'],
        },
        {
          san: 'Nf6',
          why: 'You develop and watch e4.',
          ideas: ['development'],
          marks: ['f6e4'],
        },
        {
          san: 'e3',
          why: 'White opens the f1-bishop.',
          ideas: ['development'],
          marks: ['f1e2'],
        },
        {
          san: 'Bf5',
          why: 'Your light bishop comes out before ...e6 and, with the d5-pawn and f6-knight, controls e4, the square White\'s pieces want.',
          ideas: ['bad-bishop', 'development'],
          marks: ['f5e4', 'd5e4'],
        },
        {
          san: 'Be2',
          why: 'White develops the bishop.',
          ideas: ['development'],
          marks: ['e1g1'],
        },
        {
          san: 'e6',
          why: 'Your pawn wall and the f8-bishop\'s diagonal.',
          ideas: ['development'],
          marks: ['e6d5'],
        },
        {
          san: 'O-O',
          why: 'White castles.',
          ideas: ['castle'],
          marks: ['g1'],
        },
        {
          san: 'c6',
          why: 'The full setup: d5 is supported and b7 can later be guarded by ...Qb6 or ...Qc7.',
          ideas: ['center'],
          marks: ['c6d5'],
        },
        {
          san: 'b3',
          why: 'White prepares Bb2 against your kingside.',
          ideas: ['fianchetto'],
          marks: ['c1b2'],
        },
        {
          san: 'Nbd7',
          why: 'Your knight to d7, as always.',
          ideas: ['development'],
          marks: ['d7e5'],
        },
        {
          san: 'Bb2',
          why: 'The bishop aims at your kingside down the long diagonal.',
          ideas: ['fianchetto'],
          marks: ['b2g7:red'],
        },
        {
          san: 'h6',
          why: 'A home for your bishop on h7, in case White plays Nh4. Next ...Bd6 or ...Be7 and castle.',
          ideas: ['prophylaxis'],
          marks: ['f5h7', 'f3h4:red'],
        },
      ],
      plan:
        'Develop the bishop (...Bd6 is active, ...Be7 is quieter) and castle. Your breaks are ...c5 and ...e5. White\'s f-pawn no longer guards e4, so e4 is a good square for your knight.',
    },
    {
      id: 'nc3-first',
      name: '1.Nc3',
      kind: 'branch',
      from: { line: 'main', ply: 0 },
      often: 'rare',
      summary:
        'Against 1.Nc3 d5 2.e4 you take on e4 and play ...Bf5 and ...Bg6, the Caro-Kann idea without ...c6 yet.',
      moves: [
        {
          san: 'Nc3',
          why: 'White develops the knight first and keeps both e4 and d4 possible.',
          ideas: ['development'],
          marks: ['c3e4', 'c3d5'],
        },
        {
          san: 'd5',
          why: 'A pawn in the centre, as always. After 2.d4 you play your setup (...Nf6, ...c6, ...Bf5) as against the London.',
          ideas: ['center'],
          marks: ['d5'],
        },
        {
          san: 'e4',
          why: 'White strikes at d5 with the e-pawn.',
          ideas: ['center'],
          marks: ['e4d5:red'],
        },
        {
          san: 'dxe4',
          why: 'You take: White\'s e-pawn is gone and your c8-bishop\'s diagonal is open.',
          ideas: ['counter-center'],
          marks: ['d5e4', 'c8f5'],
        },
        {
          san: 'Nxe4',
          why: 'White takes back with the knight.',
          ideas: ['center'],
          marks: ['e4'],
        },
        {
          san: 'Bf5',
          why: 'The bishop comes out and attacks the knight: the Caro-Kann idea.',
          ideas: ['tempo', 'bad-bishop'],
          marks: ['f5e4'],
        },
        {
          san: 'Ng3',
          why: 'The knight escapes and attacks your bishop.',
          ideas: ['tempo'],
          marks: ['g3f5:red'],
        },
        {
          san: 'Bg6',
          why: 'The bishop steps back but stays on its diagonal.',
          ideas: ['bad-bishop'],
          marks: ['g6b1'],
        },
        {
          san: 'Nf3',
          why: 'White develops the knight.',
          ideas: ['development'],
          marks: ['f3e5'],
        },
        {
          san: 'Nd7',
          why: 'Your knight to d7, covering e5 so White\'s knight can\'t jump there.',
          ideas: ['development', 'prophylaxis'],
          marks: ['d7e5'],
        },
        {
          san: 'd4',
          why: 'White takes the centre.',
          ideas: ['center'],
          marks: ['d4'],
        },
        {
          san: 'e6',
          why: 'Your wall and the f8-bishop\'s diagonal. Next ...Ngf6, ...Be7 (or ...Bd6), ...c6 and castle: the Caro-Kann setup.',
          ideas: ['development'],
          marks: ['e6', 'f8e7'],
        },
      ],
      plan:
        'Finish with ...Ngf6, ...c6, ...Be7 or ...Bd6 and castle: a Caro-Kann Classical position. If White plays h4 against your bishop, answer ...h6 so the bishop can go to h7.',
    },
    {
      id: 'd3',
      name: '1.d3',
      kind: 'branch',
      from: { line: 'main', ply: 0 },
      often: 'rare',
      summary:
        'Against 1.d3 you build the same setup: ...d5, ...Nf6, ...c6, ...Bg4 once White\'s knight is on f3, ...Nbd7 and ...e6.',
      moves: [
        {
          san: 'd3',
          why: 'A modest move: White opens the c1-bishop and prepares e4 later.',
          ideas: ['development'],
          marks: ['c1g5'],
        },
        {
          san: 'd5',
          why: 'You take more of the centre than White.',
          ideas: ['center'],
          marks: ['d5'],
        },
        {
          san: 'Nf3',
          why: 'White develops the knight.',
          ideas: ['development'],
          marks: ['f3e5'],
        },
        {
          san: 'Nf6',
          why: 'You develop and watch e4.',
          ideas: ['development'],
          marks: ['f6e4'],
        },
        {
          san: 'g3',
          why: 'White prepares the fianchetto: a King\'s Indian Attack.',
          ideas: ['fianchetto'],
          marks: ['f1g2'],
        },
        {
          san: 'c6',
          why: 'You support d5 and blunt the coming g2-bishop.',
          ideas: ['center'],
          marks: ['c6d5'],
        },
        {
          san: 'Bg2',
          why: 'The bishop takes the long diagonal.',
          ideas: ['fianchetto'],
          marks: ['g2d5:red'],
        },
        {
          san: 'Bg4',
          why: 'The bishop pins the f3-knight, outside the pawn wall.',
          ideas: ['pin', 'bad-bishop'],
          marks: ['g4f3'],
        },
        {
          san: 'O-O',
          why: 'White castles.',
          ideas: ['castle'],
          marks: ['g1'],
        },
        {
          san: 'Nbd7',
          why: 'The knight to d7, supporting ...e5.',
          ideas: ['development'],
          marks: ['d7e5'],
        },
        {
          san: 'Nbd2',
          why: 'White prepares e4.',
          ideas: ['development'],
          marks: ['d2e4:red'],
        },
        {
          san: 'e6',
          why: 'Your wall is complete. Next ...Be7 or ...Bd6 and castle.',
          ideas: ['development'],
          marks: ['e6d5', 'f8e7'],
        },
      ],
      plan:
        'Finish with ...Be7 and castle, as against 1.Nf3 and 1.g3. If White plays e4, ...Be7 keeps your bishop safe from e4–e5; then choose ...dxe4 or ...e5.',
    },
    {
      id: 'e3-first',
      name: '1.e3',
      kind: 'branch',
      from: { line: 'main', ply: 0 },
      often: 'rare',
      summary:
        'Against 1.e3 you play ...d5, ...Nf6, ...c6, ...Bf5, ...e6 and ...h6 (a home for the bishop), then ...Nbd7 and ...Bd6.',
      moves: [
        {
          san: 'e3',
          why: 'A modest move: White opens the f1-bishop. After 2.d4 you are in the 2.e3 line of the 1.d4 section.',
          ideas: ['development'],
          marks: ['f1d3'],
        },
        {
          san: 'd5',
          why: 'A pawn in the centre.',
          ideas: ['center'],
          marks: ['d5'],
        },
        {
          san: 'Nf3',
          why: 'White develops the knight.',
          ideas: ['development'],
          marks: ['f3e5'],
        },
        {
          san: 'Nf6',
          why: 'You develop and watch e4.',
          ideas: ['development'],
          marks: ['f6e4'],
        },
        {
          san: 'c4',
          why: 'White attacks d5 from the side.',
          ideas: ['tension'],
          marks: ['c4d5:red'],
        },
        {
          san: 'c6',
          why: 'You support d5 with the c-pawn, as in the Slav.',
          ideas: ['center'],
          marks: ['c6d5'],
        },
        {
          san: 'b3',
          why: 'White prepares Bb2.',
          ideas: ['fianchetto'],
          marks: ['c1b2'],
        },
        {
          san: 'Bf5',
          why: 'Your light bishop comes out before ...e6.',
          ideas: ['bad-bishop', 'development'],
          marks: ['c8f5'],
        },
        {
          san: 'Be2',
          why: 'White develops the bishop.',
          ideas: ['development'],
          marks: ['e1g1'],
        },
        {
          san: 'e6',
          why: 'Your wall is complete and the f8-bishop is free.',
          ideas: ['development'],
          marks: ['e6d5'],
        },
        {
          san: 'O-O',
          why: 'White castles.',
          ideas: ['castle'],
          marks: ['g1'],
        },
        {
          san: 'h6',
          why: 'A home for your bishop: if Nh4, it goes back to h7 and stays on its diagonal.',
          ideas: ['prophylaxis'],
          marks: ['f5h7', 'f3h4:red'],
        },
        {
          san: 'Bb2',
          why: 'The bishop takes the long diagonal.',
          ideas: ['fianchetto'],
          marks: ['b2g7:red'],
        },
        {
          san: 'Nbd7',
          why: 'Your knight to d7, as always.',
          ideas: ['development'],
          marks: ['d7e5'],
        },
        {
          san: 'd3',
          why: 'White prepares Nbd2 and e4.',
          ideas: ['center'],
          marks: ['e3e4:red'],
        },
        {
          san: 'Bd6',
          why: 'Your last minor piece comes out. Next you castle.',
          ideas: ['development'],
          marks: ['f8d6', 'e8g8'],
        },
      ],
      plan:
        'Castle, then free your game with ...e5 (you have more central space than White) or ...Qe7 and ...e5. If White pushes e4, take on e4 or move the bishop off d6 before e4–e5 can fork it.',
    },
  ],
  mistakes: [],
  defences: ['g3', 'b3', 'bird', 'nc3-first', 'd3', 'e3-first'],
  trapsToAvoid: [],
  cheatSheet: [
    'The setup against everything but 1.e4: ...d5, ...c6, the light bishop out (...Bf5, or ...Bg4 when a white knight on f3 gives it a target), then ...e6, ...Nf6, ...Nbd7, ...Be7 or ...Bd6, castle.',
    'Bishop out before ...e6. But once it leaves c8, b7 has lost a defender: answer Qb3 at once with ...Qb6 or ...Qc7.',
    'If White\'s bishop already stands on d3, ...Bf5 just hangs it: play ...Nf6 and put the bishop on g4 instead.',
    'When White plays e4 with your bishop on d6 and knight on f6, e4–e5 forks them: take on e4 first, or keep the bishop on e7.',
    'Against Nh4 hitting your bishop, step back to g6 and take back with the h-pawn; with time to spare, ...h6 gives the bishop a home on h7.',
    'Free your game later with ...c5 or ...e5, and trade pieces: you have a little less space, so trades help you.',
  ],
  keyPositions: [],
  modelGames: [],
};
