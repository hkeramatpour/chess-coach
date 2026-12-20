// The Caro-Kann Defence, for Black: the main line (the Classical Variation) and its branches.
// See caro-kann.ts. Every line is checked with Stockfish.
import type { Line } from './types.ts';

export const classicalLines: Line[] = [
  {
    id: 'main',
    name: 'Main line: the Classical Variation',
    kind: 'main',
    choicePly: 5,
    often: 'very common',
    summary:
      'White takes on e4 with a knight: you develop the light bishop to f5 before ...e6, meet h4 with ...h6, trade bishops on d3 and build a solid, harmonious position.',
    moves: [
      {
        san: 'e4',
        why: 'White takes the centre and opens lines for the queen and the f1-bishop.',
        ideas: ['center'],
        marks: ['e4d5:red', 'f1c4:red'],
      },
      {
        san: 'c6',
        why: 'The Caro-Kann: you prepare ...d5. The c6-pawn supports it, so if White ever takes on d5 you can take back with a pawn and keep a pawn in the centre.',
        ideas: ['center'],
        marks: ['c6d5', 'd7d5'],
        whyNot: [
          {
            san: 'e5',
            alsoGood: true,
            text: 'The open game is just as good, but it leads to sharp positions where White attacks f7 early (you know them from the Italian, from the other side). The Caro-Kann gives you a solid, calm game with clear plans.',
          },
        ],
        deeper:
          'Compare with the French Defence (1...e6 and 2...d5): there Black also strikes at e4 with ...d5, but the e6-pawn shuts in the light-squared bishop on c8. After 1...c6 the c8–h3 diagonal stays open, so that bishop can come out to f5 or g4 first. That one difference is the soul of the Caro-Kann.',
      },
      {
        san: 'd4',
        why: 'White builds the ideal centre with two pawns side by side.',
        ideas: ['center'],
        marks: ['d4', 'e4'],
      },
      {
        san: 'd5',
        why: 'You strike at e4 at once. Thanks to ...c6, a trade on d5 lets you recapture with the c-pawn.',
        ideas: ['counter-center'],
        marks: ['d5e4', 'c6d5'],
      },
      {
        san: 'Nc3',
        why: 'White defends e4 with a developing move and keeps the centre tension.',
        ideas: ['development', 'tension'],
        marks: ['c3e4'],
      },
      {
        san: 'dxe4',
        why: 'You take on e4. White\'s big centre shrinks to one pawn on d4, and your pieces get free squares; the c8–h3 diagonal is open for your bishop.',
        ideas: ['counter-center'],
        marks: ['c8f5'],
        deeper:
          'Black gives up the d5-pawn\'s place in the centre, but in return gets a structure with no weaknesses at all: pawns on c6 and (soon) e6 that White can\'t attack. The price is a little less space; White keeps the d4-pawn. This is the Classical Caro-Kann idea: solid first, active later.',
      },
      {
        san: 'Nxe4',
        why: 'White takes back and the knight stands in the centre.',
        ideas: ['center'],
        marks: ['e4'],
      },
      {
        san: 'Bf5',
        why: 'The key move of the Caro-Kann: your light-squared bishop comes out before ...e6 closes it in, and it hits the e4-knight at once.',
        ideas: ['bad-bishop', 'tempo', 'development'],
        marks: ['f5e4', 'c8f5'],
        whyNot: [
          {
            san: 'Nd7',
            alsoGood: true,
            text: 'The Karpov Variation, just as good: you prepare ...Ngf6, so that if White trades on f6 you take back with the d7-knight. It\'s more passive and has one famous trap (see "The smothered mate"). ...Bf5 gives your bishop a good life first.',
          },
          {
            san: 'Nf6',
            alsoGood: true,
            text: 'Also a fine move: after 5.Nxf6+ you take back with the e- or g-pawn and get open lines but a damaged pawn structure. Playable, but less solid and harder to handle than ...Bf5.',
          },
          {
            san: 'e6',
            text: 'Shuts your c8-bishop in behind its own pawns: then you have a French Defence where you gave up the centre for nothing. In the Caro-Kann the bishop comes out first.',
          },
          {
            san: 'Bg4',
            text: 'A blunder: the bishop stands on the d1–g4 diagonal and the queen simply takes it, Qxg4.',
          },
        ],
        deeper:
          'In closed positions the bishop on c8 is often Black\'s worst piece ("the bad bishop"), shut in by pawns on e6 and d5. The Caro-Kann solves that problem on move 4: the bishop goes out to f5, and only then does ...e6 follow, behind it. If White wants to get rid of it, White has to spend moves (h4–h5, Bd3) and trade a good bishop for it.',
      },
      {
        san: 'Ng3',
        why: 'The knight escapes with a gain of time: it attacks your bishop on f5. White hopes to chase the bishop around with h4–h5.',
        ideas: ['tempo'],
        marks: ['g3f5:red'],
      },
      {
        san: 'Bg6',
        why: 'The bishop steps back but stays on the long b1–h7 diagonal, the best diagonal it has. From g6 it watches e4 and d3.',
        ideas: ['bad-bishop'],
        marks: ['g6b1'],
        whyNot: [
          {
            san: 'e6',
            text: 'You forgot the bishop is attacked: Nxf5 exf5 gives White the bishop pair and leaves you with doubled f-pawns. Move the bishop first.',
          },
          {
            san: 'Bg4',
            text: 'A blunder, the same one as on move 4: the bishop stands on the d1–g4 diagonal and White\'s queen takes it, Qxg4. g6 keeps it safe and active.',
          },
        ],
      },
      {
        san: 'h4',
        why: 'White threatens h4–h5 to chase your bishop again (it would have to leave g6) and to gain space on the kingside.',
        ideas: ['space', 'tempo'],
        marks: ['h4h5:red', 'h5g6:red'],
      },
      {
        san: 'h6',
        why: 'Makes a home for the bishop: the pawn leaves h7, so after h5 the bishop can drop back to h7 and stay on its diagonal. Without ...h6 it would have nowhere good to go.',
        ideas: ['prophylaxis', 'trapped-piece'],
        marks: ['g6h7', 'h4h5:red'],
        whyNot: [
          {
            san: 'h5',
            alsoGood: true,
            text: 'Playable too (the engine likes it a little less): it stops h5 at once. The price is a weak g5 square that White\'s pieces (Bg5, Ng5) can use for good. ...h6 keeps g5 covered.',
          },
          {
            san: 'Nd7',
            text: 'Natural, but it forgets the threat: h5 hits the bishop, and h7 is still blocked by your pawn, so the bishop has no good square. See "Forgetting ...h6".',
          },
          {
            san: 'Nf6',
            text: 'The same problem as ...Nd7: after h5 your bishop has no safe square on its diagonal and is lost for a knight.',
          },
        ],
        deeper:
          'Look at the bishop\'s squares if you skip ...h6 and White plays h5: h7 is blocked by your own pawn, f5 and e4 are covered by White\'s knights, so the bishop is lost for a knight at best (see "Forgetting ...h6"). With the pawn on h6, the bishop goes back to h7 and stays on the b1–h7 diagonal. White\'s h5-pawn grabs space, but it can also become a weakness later in the endgame: it stands far from home and is fixed by your g- and h-pawns.',
      },
      {
        san: 'Nf3',
        why: 'White develops the knight and covers e5. h5 is coming next.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Nd7',
        why: 'Develops the knight to d7, where it covers e5 and f6. It stops White\'s knight from jumping into e5, and it prepares ...Ngf6.',
        ideas: ['development', 'prophylaxis'],
        marks: ['d7e5', 'd7f6'],
        whyNot: [
          {
            san: 'Nf6',
            alsoGood: true,
            text: 'Also good. White usually answers Ne5, putting the knight on a strong square and hitting your bishop; ...Nd7 first keeps White\'s knight out of e5.',
          },
          {
            san: 'e6',
            alsoGood: true,
            text: 'Also fine, and it often comes to the same thing. The order ...Nd7, ...e6, ...Ngf6 is just the most flexible.',
          },
        ],
      },
      {
        san: 'h5',
        why: 'White gains space and chases your bishop off g6.',
        ideas: ['space', 'tempo'],
        marks: ['h5g6:red'],
      },
      {
        san: 'Bh7',
        why: 'Thanks to ...h6, the bishop has a safe square and stays on its diagonal, still looking at d3 and b1.',
        ideas: ['prophylaxis'],
        marks: ['h7b1'],
        whyNot: [
          {
            san: 'Bf5',
            text: 'The bishop is still on its diagonal, but the g3-knight takes it: Nxf5 and White gets the bishop pair for nothing. h7 is the only safe square.',
          },
        ],
      },
      {
        san: 'Bd3',
        why: 'White offers to trade bishops: your bishop is your best piece, and White\'s bishop is a good attacker too.',
        ideas: ['trades'],
        marks: ['d3h7:red'],
      },
      {
        san: 'Bxd3',
        why: 'You take: the bishop trade suits you. Your light-squared bishop could get shut in later, and White\'s queen has to spend a move taking back.',
        ideas: ['trades', 'bad-bishop'],
        marks: ['h7d3'],
        deeper:
          'Trades help the side with less space: your pieces have fewer squares than White\'s, so each pair that leaves the board gives the rest more room. And once the light-squared bishops are gone, your pawns on c6 and e6 (on light squares) are no longer in the way of anything, and White has no bishop left to attack h7 or the light squares around your king.',
      },
      {
        san: 'Qxd3',
        why: 'White takes back with the queen, which now eyes the h7 and g6 squares and gets ready for long castling.',
        ideas: ['development'],
        marks: ['d3h7:red'],
      },
      {
        san: 'e6',
        why: 'Now that your bishop is out (and traded), ...e6 costs nothing: it frees the f8-bishop and makes your centre solid.',
        ideas: ['development'],
        marks: ['f8e7', 'e6d5'],
        whyNot: [
          {
            san: 'Ngf6',
            alsoGood: true,
            text: 'Just as good: the same pieces, another order. ...e6 and ...Ngf6 both come next anyway.',
          },
          {
            san: 'Qc7',
            alsoGood: true,
            text: 'Also good and very common: the queen leaves the d-file and gets ready for long castling with ...O-O-O.',
          },
          {
            san: 'e5',
            text: 'Too early: it opens the d-file while your queen faces White\'s. After dxe5 you can\'t take back: ...Nxe5 Qxd8+ Rxd8 Nxe5 wins your knight, so you are simply a pawn down.',
          },
        ],
      },
      {
        san: 'Bd2',
        why: 'White develops the last minor piece and prepares long castling. The bishop on d2 also keeps an eye on the queenside.',
        ideas: ['development', 'castle'],
        marks: ['e1c1:red'],
      },
      {
        san: 'Ngf6',
        why: 'Develops the second knight. It covers e4, d5 and h7, and it lets you castle on the kingside next.',
        ideas: ['development'],
        marks: ['f6e4', 'f6h7'],
        whyNot: [
          {
            san: 'Qc7',
            alsoGood: true,
            text: 'Also good: the queen comes off the d-file and you keep the option of castling long. You still need ...Ngf6 soon.',
          },
        ],
      },
      {
        san: 'O-O-O',
        why: 'White castles long. The kings may end up on opposite sides, so White will think about pushing g4–g5 against your kingside.',
        ideas: ['castle'],
        marks: ['g2g4:red'],
      },
      {
        san: 'Be7',
        why: 'A quiet, solid square for the bishop. It guards the knight on f6 and the g5 square, and clears the way to castle.',
        ideas: ['development', 'castle'],
        marks: ['e7g5', 'e8g8'],
        whyNot: [
          {
            san: 'Qc7',
            alsoGood: true,
            text: 'Just as good and a big main line: ...Qc7 and ...O-O-O, castling on the same side as White. Then neither side can storm the other\'s king with pawns, and the game stays calm.',
          },
        ],
      },
      {
        san: 'Kb1',
        why: 'White tucks the king into the corner, off the c-file and away from any ...Qa5 or ...c5 ideas.',
        ideas: ['castle'],
        marks: ['b1'],
      },
      {
        san: 'O-O',
        why: 'Your king goes to safety on the kingside. White\'s h-pawn is already on h5, so it can\'t open the h-file against you any more, and your position is solid.',
        ideas: ['castle'],
        marks: ['e8g8'],
        whyNot: [
          {
            san: 'Qc7',
            alsoGood: true,
            text: 'Also fine: you wait one more move before choosing a side for your king. But the king is safest once it\'s castled, and short castling is safe here.',
          },
        ],
        deeper:
          'Why is short castling safe when White has castled long? A pawn storm needs pawns to push: White\'s h-pawn has already gone to h5, and if it takes on g6 or White pushes g4–g5, lines open slowly and your pieces (the f6-knight, the e7-bishop, a queen on c7 or d5) are close enough to defend. Meanwhile your own play comes in the centre with ...c5 and ...Qa5 or ...Qd5, toward White\'s king on b1.',
      },
    ],
    plan:
      'Your position is solid and has no weak pawns; the engine sees White a little better (more space), which is normal for Black. Now free your game: bring the queen to c7 or a5, trade a pair of knights with ...Nxe4 or ...Qd5, and then break with ...c5 (to hit d4) or ...e5. Every trade gives your pieces more room, and in an endgame White\'s h5-pawn can become a target.',
  },

  // ---------------------------------------------------------------- White's choices inside the Classical
  {
    id: 'ck-nd2',
    name: '3.Nd2: the same idea, another knight move',
    kind: 'branch',
    from: { line: 'main', ply: 4 },
    often: 'common',
    summary:
      'White defends e4 with the knight from d2 instead of c3: take on e4 and play ...Bf5 exactly as in the main line; after 5.Ng3 Bg6 you reach the same position.',
    moves: [
      {
        san: 'Nd2',
        why: 'White defends e4 with the knight from d2 instead of c3. It keeps the c-pawn free to go to c3 or c4 later.',
        ideas: ['development'],
        marks: ['d2e4'],
        deeper:
          'Strong players often choose 3.Nd2 to avoid a few sharp side lines that only work against 3.Nc3. For you it changes nothing: after ...dxe4 the knight takes back on e4 and the game goes on exactly as after 3.Nc3.',
      },
      {
        san: 'dxe4',
        why: 'The same plan as against 3.Nc3: take on e4, so White\'s centre shrinks to one pawn and your c8-bishop gets the f5 square.',
        ideas: ['counter-center'],
        marks: ['c8f5'],
      },
      {
        san: 'Nxe4',
        why: 'White takes back. The knight on e4 came from d2, but the position is now exactly the same as in the main line.',
        marks: ['e4'],
      },
      {
        san: 'Bf5',
        why: 'Your bishop comes out before ...e6, hitting the knight: the key move of the Classical Caro-Kann.',
        ideas: ['bad-bishop', 'tempo'],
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
        why: 'Back to g6, on the same diagonal. This is the main line position, move for move: the move order was different but the board is the same.',
        ideas: ['bad-bishop'],
        marks: ['g6b1'],
      },
      {
        san: 'h4',
        why: 'White goes for h5 to chase the bishop, just as in the main line.',
        ideas: ['space'],
        marks: ['h4h5:red'],
      },
      {
        san: 'h6',
        why: 'Make room on h7 for the bishop, as always: after h5 it drops back to h7.',
        ideas: ['prophylaxis'],
        marks: ['g6h7'],
      },
    ],
    plan: 'You are in the main line: after Nf3 play ...Nd7, after h5 ...Bh7, trade bishops on d3, then ...e6, ...Ngf6, ...Be7 and castle.',
  },
  {
    id: 'ck-nf3',
    name: '6.Nf3 and 7.Bd3: without h4',
    kind: 'branch',
    from: { line: 'main', ply: 10 },
    often: 'common',
    summary:
      'White develops quietly without h4: you can leave the h-pawn at home, trade bishops on d3, then ...e6, ...Ngf6, ...Be7 and castle short.',
    moves: [
      {
        san: 'Nf3',
        why: 'White just develops and doesn\'t push the h-pawn. The knight eyes e5.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Nd7',
        why: 'Covers e5, so White\'s knight can\'t jump there and hit your bishop on g6. Without h4 there is no need for ...h6 yet.',
        ideas: ['development', 'prophylaxis'],
        marks: ['d7e5'],
        whyNot: [
          {
            san: 'e6',
            alsoGood: true,
            text: 'Also good; it usually comes to the same thing. ...Nd7 first keeps the knight out of e5.',
          },
        ],
      },
      {
        san: 'Bd3',
        why: 'White offers the bishop trade. Notice the bishop now blocks the d-file, but your knight on d7 blocks it too, so d4 isn\'t hanging.',
        ideas: ['trades'],
        marks: ['d3g6:red'],
      },
      {
        san: 'Bxd3',
        why: 'Take: trading your good bishop for White\'s good bishop helps you, since you have less space.',
        ideas: ['trades'],
        marks: ['g6d3'],
        whyNot: [
          {
            san: 'Ngf6',
            alsoGood: true,
            text: 'Fine too: if White takes on g6 you take back with the h-pawn, and your rook gets the half-open h-file. Taking first is simpler.',
          },
        ],
      },
      {
        san: 'Qxd3',
        why: 'White takes back with the queen, which now looks at the kingside.',
        marks: ['d3h7:red'],
      },
      {
        san: 'e6',
        why: 'Opens the way for the f8-bishop. With the light bishops gone, the pawn on e6 doesn\'t shut anything in.',
        ideas: ['development'],
        marks: ['f8e7'],
      },
      {
        san: 'O-O',
        why: 'White castles short: a quiet game, with no pawn storm against your king.',
        ideas: ['castle'],
      },
      {
        san: 'Ngf6',
        why: 'Develops the last knight; it guards d5, e4 and h7.',
        ideas: ['development'],
        marks: ['f6e4', 'f6h7'],
      },
      {
        san: 'Re1',
        why: 'The rook goes to the open e-file, behind the e-pawn that is no longer there: it presses on e6.',
        ideas: ['half-open-file'],
        marks: ['e1e6:red'],
      },
      {
        san: 'Be7',
        why: 'Develops the bishop and prepares to castle. e7 is a solid square: the bishop guards f6 and covers the e-file.',
        ideas: ['development', 'castle'],
        marks: ['e8g8'],
      },
      {
        san: 'c4',
        why: 'White grabs space in the centre and stops ...Nd5.',
        ideas: ['space'],
        marks: ['c4d5'],
      },
      {
        san: 'O-O',
        why: 'Castle: your king is safe and every minor piece is out. Your position has no weak pawns.',
        ideas: ['castle'],
        marks: ['e8g8'],
      },
    ],
    plan: 'A calm position: put your queen on c7 or a5, your rooks on d8 and e8, and prepare ...c5 to hit d4 (or ...e5 once your pieces are ready). White\'s centre pawns on c4 and d4 give space, but they can also become targets.',
  },
  {
    id: 'ck-bc4',
    name: '6.Bc4: the bishop on f7',
    kind: 'branch',
    from: { line: 'main', ply: 10 },
    often: 'common',
    summary:
      'White puts the bishop on c4, aiming at f7 and e6: play ...e6 to block the diagonal, then ...Nd7, ...Ngf6, ...Be7 and castle; your bishop on g6 is already out.',
    moves: [
      {
        san: 'Bc4',
        why: 'The favourite square of club players: the bishop aims at f7 and e6, the weak points next to your king.',
        ideas: ['f7', 'development'],
        marks: ['c4f7:red'],
      },
      {
        san: 'e6',
        why: 'Blocks the diagonal to f7 with a pawn that is protected by the f7-pawn. Your bishop is already outside the pawn chain, so ...e6 costs nothing.',
        ideas: ['f7', 'development'],
        marks: ['e6c4', 'f8e7'],
      },
      {
        san: 'Nf3',
        why: 'White develops toward the centre and gets ready to castle.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Nd7',
        why: 'Develops and covers e5, so White\'s knight can\'t land there.',
        ideas: ['development', 'prophylaxis'],
        marks: ['d7e5'],
      },
      {
        san: 'O-O',
        why: 'White castles. The bishop on c4 keeps looking at e6.',
        ideas: ['castle'],
      },
      {
        san: 'Ngf6',
        why: 'The second knight comes out. It guards d5 and h7 and lets you castle.',
        ideas: ['development'],
        marks: ['f6d5', 'f6h7'],
      },
      {
        san: 'Re1',
        why: 'The rook joins the e-file, behind the bishop: e6 is the target.',
        ideas: ['half-open-file'],
        marks: ['e1e6:red', 'c4e6:red'],
      },
      {
        san: 'Be7',
        why: 'Develops and gets ready to castle. e6 is protected by the f7-pawn, and once you castle, nothing on the e-file is in danger.',
        ideas: ['castle'],
        marks: ['e8g8'],
      },
    ],
    plan: 'Castle next. Then a knight to d5 or b6 blocks or chases the c4-bishop, and ...c5 or ...Qc7 with ...Rad8 gives you play in the centre. Keep an eye on e6: don\'t move your f-pawn, it is the pawn that guards e6.',
  },
  {
    id: 'ck-bd3',
    name: '5.Bd3: offering a trade on e4',
    kind: 'branch',
    from: { line: 'main', ply: 8 },
    often: 'sometimes',
    summary:
      'White defends the knight with Bd3, but the bishop now blocks the queen\'s guard of d4: take the pawn with ...Qxd4, go back to d8 when chased, and you are a clean pawn up.',
    moves: [
      {
        san: 'Bd3',
        why: 'White defends the e4-knight with the bishop. But look at the d-file: the bishop now stands between White\'s queen and the d4-pawn.',
        marks: ['d1d4:red', 'd3'],
      },
      {
        san: 'Qxd4',
        why: 'The d4-pawn has no defender left, so you take it. The queen is out early, but it is safe: White can chase it once (Nf3, Ne2 or Be3), and it simply goes home to d8.',
        ideas: ['early-queen'],
        marks: ['d8d4'],
        whyNot: [
          {
            san: 'e6',
            alsoGood: true,
            text: 'Also fine and very solid: just develop. But a free centre pawn is worth taking when nothing bad can happen, and here it can\'t.',
          },
        ],
        deeper:
          'Before you take a pawn with your queen, ask: can White chase my queen with gain of time, and does it have a safe square to go back to? Here Nf3 or Ne2 attack it, but ...Qd8 is safe, and White has no quick attack: you just keep the pawn.',
      },
      {
        san: 'Nf3',
        why: 'White develops with a gain of time: the knight attacks your queen.',
        ideas: ['tempo'],
        marks: ['f3d4:red'],
      },
      {
        san: 'Qd8',
        why: 'The queen goes home. You are a pawn up, and your position has no weaknesses.',
        ideas: ['early-queen'],
        marks: ['d4d8'],
      },
      {
        san: 'Qe2',
        why: 'White develops the queen and puts it opposite your king on the e-file, hoping for a quick attack (Nd6+ ideas).',
        ideas: ['early-queen'],
        marks: ['e2e7:red'],
      },
      {
        san: 'Bxe4',
        why: 'Trade the knight on e4 before it can jump to d6 or g5. This takes the sting out of White\'s attack.',
        ideas: ['trades'],
        marks: ['f5e4'],
      },
      {
        san: 'Bxe4',
        why: 'White takes back with the bishop.',
      },
      {
        san: 'Nf6',
        why: 'Develops with a gain of time: the knight attacks the e4-bishop.',
        ideas: ['tempo', 'development'],
        marks: ['f6e4'],
      },
      {
        san: 'O-O',
        why: 'White ignores the attack on the bishop and castles: if ...Nxe4 then Qxe4 wins the piece back.',
        ideas: ['castle'],
        marks: ['e2e4'],
      },
      {
        san: 'e6',
        why: 'Opens the f8-bishop and gets ready to castle. Your light-squared bishop is gone, so the pawn on e6 shuts nothing in.',
        ideas: ['development', 'castle'],
        marks: ['f8e7'],
      },
      {
        san: 'c4',
        why: 'White grabs space and stops your knight from coming to d5.',
        ideas: ['space'],
        marks: ['c4d5'],
      },
      {
        san: 'Nbd7',
        why: 'The last minor piece is out. Next ...Be7 and ...O-O, and you are a healthy pawn up.',
        ideas: ['development'],
        marks: ['f8e7', 'e8g8'],
      },
    ],
    plan: 'Finish development with ...Be7 (or ...Bd6) and ...O-O, then put your queen on c7 and rooks on d8. Trade pieces when you can: every trade brings you closer to an endgame where the extra pawn wins.',
  },
  {
    id: 'ck-qf3',
    name: '5.Qf3: the early queen',
    kind: 'branch',
    from: { line: 'main', ply: 8 },
    often: 'sometimes',
    summary:
      'White defends the knight with the queen: develop calmly with ...e6 and ...Nd7, and when the queen and knights get chased around, you gain time.',
    moves: [
      {
        san: 'Qf3',
        why: 'White defends the e4-knight with the queen. It also looks at f7 and your bishop on f5, but the queen out this early can become a target.',
        ideas: ['early-queen'],
        marks: ['f3e4', 'f3f5:red'],
      },
      {
        san: 'e6',
        why: 'Protects the f5-bishop with a pawn, so the queen and knight can\'t win it, and opens your f8-bishop.',
        ideas: ['development'],
        marks: ['e6f5', 'f8e7'],
      },
      {
        san: 'Ne2',
        why: 'White develops the other knight, ready to support the e4-knight or to come to g3.',
        ideas: ['development'],
        marks: ['e2g3'],
      },
      {
        san: 'Nd7',
        why: 'Develops and prepares ...Ngf6, which will challenge the e4-knight.',
        ideas: ['development'],
        marks: ['d7f6'],
      },
      {
        san: 'N2g3',
        why: 'White\'s second knight attacks your bishop on f5.',
        marks: ['g3f5:red'],
      },
      {
        san: 'Bg6',
        why: 'The bishop steps back to g6 and stays on its diagonal.',
        ideas: ['bad-bishop'],
        marks: ['g6b1'],
      },
      {
        san: 'c3',
        why: 'White makes d4 solid and opens the d1–a4 diagonal for the queen later.',
        marks: ['c3d4'],
      },
      {
        san: 'Ngf6',
        why: 'Develops and challenges the e4-knight. If White trades on f6, you take back with the d7-knight.',
        ideas: ['development', 'trades'],
        marks: ['f6e4'],
      },
      {
        san: 'h4',
        why: 'White threatens h5 to trap your bishop on g6.',
        ideas: ['trapped-piece'],
        marks: ['h4h5:red'],
      },
      {
        san: 'h6',
        why: 'As always against h4: make room on h7 for the bishop.',
        ideas: ['prophylaxis'],
        marks: ['g6h7'],
      },
    ],
    plan: 'Finish development with ...Be7 and ...O-O (or ...Qc7 and ...O-O-O). Trade knights on e4 or f6 when you can, and look for ...Nd5 or ...e5 later. White\'s queen on f3 has no target, so it will have to move again.',
  },
  {
    id: 'ck-nc5',
    name: '5.Nc5: the knight goes forward',
    kind: 'branch',
    from: { line: 'main', ply: 8 },
    often: 'rare',
    summary:
      'White\'s knight jumps to c5, hitting b7: chase it with ...b6, develop with ...Nf6 and ...e6, trade bishops and castle; White has spent three moves on one knight.',
    moves: [
      {
        san: 'Nc5',
        why: 'The knight dodges your bishop by going forward instead of back, and attacks the b7-pawn.',
        marks: ['c5b7:red'],
      },
      {
        san: 'b6',
        why: 'Chase the knight away with a pawn: it has to move a third time, and b7 is no longer a target.',
        ideas: ['tempo'],
        marks: ['b6c5'],
        whyNot: [
          {
            san: 'e6',
            alsoGood: true,
            text: 'Also fine: you develop and let White take on b7. After Nxb7 Qb6 the knight has to come back, and you win the pawn back with ...Bxc5. It\'s more complicated, though.',
          },
        ],
      },
      {
        san: 'Nb3',
        why: 'The knight retreats. It is safe on b3, but far from the centre.',
        marks: ['b3'],
      },
      {
        san: 'Nf6',
        why: 'Develops toward the centre: the knight covers d5 and e4.',
        ideas: ['development'],
        marks: ['f6d5', 'f6e4'],
      },
      {
        san: 'Nf3',
        why: 'White develops the other knight.',
        ideas: ['development'],
      },
      {
        san: 'e6',
        why: 'Opens the f8-bishop. Your light-squared bishop is already out on f5, so ...e6 doesn\'t shut it in.',
        ideas: ['development'],
        marks: ['f8d6'],
      },
      {
        san: 'Bd3',
        why: 'White offers to trade bishops.',
        ideas: ['trades'],
        marks: ['d3f5:red'],
      },
      {
        san: 'Bxd3',
        why: 'Take: the trade helps you, and White\'s queen has to spend a move taking back.',
        ideas: ['trades'],
        marks: ['f5d3'],
      },
      {
        san: 'Qxd3',
        why: 'White takes back with the queen.',
      },
      {
        san: 'Bd6',
        why: 'A good, active square for the bishop: it looks at the kingside and covers e5 and f4.',
        ideas: ['development'],
        marks: ['d6h2', 'd6e5'],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'You castle too. Every piece is developed and the game is equal.',
        ideas: ['castle'],
        marks: ['e8g8'],
      },
    ],
    plan: 'Bring the queen to c7 and the b8-knight to d7, then break with ...c5 to hit d4. The b3-knight is a long way from the centre; your pieces are well placed.',
  },
  // ---------------------------------------------------------------- White's mistakes you punish
  {
    id: 'ck-knight-hangs',
    name: '5.Nf3?? The forgotten knight on e4',
    kind: 'trap',
    from: { line: 'main', ply: 8 },
    often: 'common',
    summary:
      'White develops naturally with 5.Nf3 (or 5.Bc4 or 5.c3) and forgets that your bishop attacks the e4-knight: take it, ...Bxe4, and you are a whole piece up.',
    moves: [
      {
        san: 'Nf3',
        why: 'A natural developing move, but it doesn\'t answer the threat: nothing defends the knight on e4, and your bishop attacks it.',
        mistake: true,
        marks: ['f5e4'],
        deeper:
          'This is the most common mistake against the Classical Caro-Kann at club level. 5.Bc4, 5.c3 and 5.Nd6+ (5...exd6 takes it) lose a piece just the same. Before every move, ask what the opponent\'s last move attacks: here, ...Bf5 attacked e4.',
      },
      {
        san: 'Bxe4',
        why: 'Take the free knight. You are a piece up.',
        ideas: ['tempo'],
        marks: ['f5e4'],
      },
      {
        san: 'Bd3',
        why: 'White offers a trade to get some development.',
        ideas: ['trades'],
        marks: ['d3e4:red'],
      },
      {
        san: 'Bxd3',
        why: 'When you are a piece up, trades are your friend: every trade brings you closer to an easy win.',
        ideas: ['trades'],
        marks: ['e4d3'],
      },
      {
        san: 'Qxd3',
        why: 'White takes back.',
      },
      {
        san: 'e6',
        why: 'Calm development: open the f8-bishop, then ...Nf6, ...Be7 and castle. No need to hurry, just stay safe.',
        ideas: ['development', 'castle'],
        marks: ['f8e7'],
      },
    ],
    plan: 'Develop everything (...Nf6, ...Nd7, ...Be7, ...O-O), keep your pieces protected and trade pieces whenever you can. A piece up, a simple, safe position wins by itself.',
  },
  {
    id: 'ck-d4-guard',
    name: '6.Bd3? The d4-pawn loses its guard',
    kind: 'trap',
    from: { line: 'main', ply: 10 },
    often: 'sometimes',
    summary:
      'White offers the bishop trade with 6.Bd3 (or plays 6.Qf3), but that cuts the queen off from d4: take the pawn with ...Qxd4 and you are a clean pawn up.',
    moves: [
      {
        san: 'Bd3',
        why: 'White wants to trade your good bishop. But the bishop on d3 stands between White\'s queen and the d4-pawn, which now has no defender.',
        mistake: true,
        marks: ['d8d4', 'd1d4:red'],
        deeper:
          '6.Qf3? is the same mistake: the queen leaves d1, and ...Qxd4 wins the pawn. Whenever White\'s queen or a piece leaves the d-file, look at d4.',
      },
      {
        san: 'Qxd4',
        why: 'Take the free pawn. Your queen is safe on d4: White has no quick way to trap it or attack it with gain of time.',
        ideas: ['early-queen'],
        marks: ['d8d4'],
        whyNot: [
          {
            san: 'Bxd3',
            text: 'Not bad, but it lets White off the hook: after Qxd3 the queen defends d4 again. Take the pawn first; the bishop trade can wait.',
          },
        ],
      },
      {
        san: 'N1e2',
        why: 'White develops and attacks your queen with the knight, hoping to gain time.',
        ideas: ['tempo'],
        marks: ['e2d4:red'],
      },
      {
        san: 'Qd6',
        why: 'The queen steps back to a safe square where it still covers the centre and keeps an eye on f4 and g3.',
        marks: ['d6g3'],
      },
      {
        san: 'Nf4',
        why: 'The knight comes to f4 to attack your bishop on g6.',
        marks: ['f4g6:red'],
      },
      {
        san: 'Nf6',
        why: 'Develop and stay calm. If White takes on g6, you take back with the h-pawn and your rook gets the h-file.',
        ideas: ['development'],
        marks: ['h7g6'],
      },
      {
        san: 'O-O',
        why: 'White castles, hoping for quick play in exchange for the pawn.',
        ideas: ['castle'],
      },
      {
        san: 'Nbd7',
        why: 'Develops the last knight; it guards f6 and e5.',
        ideas: ['development'],
        marks: ['d7e5'],
      },
      {
        san: 'Qe2',
        why: 'White brings the queen to the e-file.',
        marks: ['e2e7:red'],
      },
      {
        san: 'e6',
        why: 'Closes the e-file and opens the f8-bishop. Next ...Be7 and ...O-O, with a healthy extra pawn.',
        ideas: ['development', 'castle'],
        marks: ['f8e7', 'e8g8'],
      },
    ],
    plan: 'Castle (short, or long with ...O-O-O since your queen and knight are already out), trade pieces and keep your position solid. You are a clean pawn up with no weaknesses.',
  },
  {
    id: 'ck-ne5-early',
    name: '8.Ne5? The knight jumps in too early',
    kind: 'trap',
    from: { line: 'main', ply: 14 },
    often: 'sometimes',
    summary:
      'White jumps into e5 to hit your bishop, but your d7-knight covers e5: trade on e5, then ...Qa5+ and ...Qxe5+ win the pawn that took back.',
    moves: [
      {
        san: 'Ne5',
        why: 'White jumps into the centre to attack your bishop on g6. But your knight on d7 guards e5, so the knight can simply be taken.',
        mistake: true,
        marks: ['e5g6:red', 'd7e5'],
      },
      {
        san: 'Nxe5',
        why: 'Take the knight. White has to take back with the d-pawn, and that pawn on e5 will have no defender.',
        ideas: ['trades'],
        marks: ['d7e5'],
      },
      {
        san: 'dxe5',
        why: 'White takes back. The e5-pawn stands alone, far from its friends.',
        marks: ['e5'],
      },
      {
        san: 'Qa5+',
        why: 'A check that also attacks the e5-pawn along the fifth rank. White has to deal with the check first.',
        ideas: ['tempo'],
        marks: ['a5e1', 'a5e5'],
      },
      {
        san: 'c3',
        why: 'White blocks the check.',
        marks: ['c3'],
      },
      {
        san: 'Qxe5+',
        why: 'You win the pawn, with check again.',
        marks: ['e5e1'],
      },
      {
        san: 'Be2',
        why: 'White blocks the check and develops.',
        marks: ['e2'],
      },
      {
        san: 'Qc7',
        why: 'The queen goes back to a safe square, where it still looks at the kingside. You are a clean pawn up.',
        marks: ['c7g3'],
      },
    ],
    plan: 'Develop with ...e6, ...Nf6, ...Bd6 or ...Be7, and castle. Keep your pieces protected and trade when you can: the extra pawn will tell in the endgame.',
  },
  {
    id: 'ck-nh5',
    name: '6.Nh5? The knight goes too far',
    kind: 'trap',
    from: { line: 'main', ply: 10 },
    often: 'rare',
    summary:
      'White\'s knight jumps to h5 to hit g7, but it stands on the same rank as a5: ...Qa5+ gives check and attacks the knight at the same time, and you win it.',
    moves: [
      {
        san: 'Nh5',
        why: 'White\'s knight attacks g7, hoping for quick play on the kingside. But on h5 it is protected only by the queen, and it stands on your queen\'s fifth rank.',
        mistake: true,
        marks: ['h5g7:red', 'a5h5'],
      },
      {
        san: 'Qa5+',
        why: 'A double attack: check to the king, and along the fifth rank the queen also hits the knight on h5.',
        ideas: ['fork-trick'],
        marks: ['a5e1', 'a5h5'],
        whyNot: [
          {
            san: 'Bxh5',
            text: 'It wins nothing: after Qxh5 you have only traded bishop for knight. The check comes first, then take the knight with the queen.',
          },
        ],
      },
      {
        san: 'Bd2',
        why: 'White blocks the check, but can\'t defend the knight at the same time.',
        marks: ['d2'],
      },
      {
        san: 'Qxh5',
        why: 'You take the knight. Your queen is safe on h5, and you are a piece up.',
        marks: ['h5'],
      },
      {
        san: 'Be2',
        why: 'White develops with a gain of time: the bishop attacks your queen.',
        ideas: ['tempo'],
        marks: ['e2h5:red'],
      },
      {
        san: 'Qf5',
        why: 'The queen steps to a safe square where it still watches the centre. Now develop and keep everything protected.',
        marks: ['f5c2'],
      },
    ],
    plan: 'Develop with ...Nf6, ...Nd7, ...e6 and ...Be7, and castle. A piece up, you just need to stay safe and trade pieces.',
  },
  // ---------------------------------------------------------------- Your own mistakes to avoid
  {
    id: 'ck-smothered',
    name: '4...Nd7 5.Qe2 Ngf6?? The smothered mate',
    kind: 'trap',
    from: { line: 'main', ply: 7 },
    often: 'sometimes',
    summary:
      'In the 4...Nd7 line, if White plays 5.Qe2, the natural 5...Ngf6?? loses at once to 6.Nd6 mate: your king is boxed in by its own pieces.',
    moves: [
      {
        san: 'Nd7',
        why: 'The Karpov line: a good move that prepares ...Ngf6. (In this course you play 4...Bf5, but you should know this trap.)',
        ideas: ['development'],
        marks: ['d7f6'],
      },
      {
        san: 'Qe2',
        why: 'An odd-looking move that sets a trap: the queen lines up with your king on the e-file. Now the e7-pawn can\'t take anything on d6.',
        marks: ['e2e7:red', 'e4d6:red'],
      },
      {
        san: 'Ngf6',
        why: 'The natural move ...and a blunder. With the knight on d7, the bishop on f8, the queen on d8 and the e7-pawn pinned, your king has no square to run to.',
        mistake: true,
        marks: ['e4d6:red'],
        deeper:
          'Against 5.Qe2 play 5...Ndf6 instead: the d7-knight goes to f6, so d7 is free for your king and nothing is pinned. Always look at the squares around your king when the queen lines up on its file.',
      },
      {
        san: 'Nd6#',
        why: 'Checkmate. The e7-pawn can\'t take the knight because it is pinned to the king by the queen on e2, and every square around your king is taken by your own pieces: a smothered mate.',
        marks: ['d6e8:red', 'e2e7:red'],
      },
    ],
    plan: 'Remember the picture: when White\'s queen is on e2 facing your king, don\'t block your own king in. In the 4...Nd7 line answer 5.Qe2 with 5...Ndf6.',
  },
  {
    id: 'ck-no-h6',
    name: '6.h4 Nd7? Forgetting ...h6',
    kind: 'trap',
    from: { line: 'main', ply: 11 },
    often: 'common',
    summary:
      'If you answer 6.h4 with a developing move instead of ...h6, then 7.h5 hits your bishop, which has no square on its diagonal (h7 is blocked by your own pawn) and is lost for a knight.',
    moves: [
      {
        san: 'Nd7',
        why: 'A natural developing move, but it ignores White\'s threat of h5.',
        mistake: true,
        marks: ['h4h5:red', 'h7'],
      },
      {
        san: 'h5',
        why: 'The pawn hits your bishop. Its squares: h7 is blocked by your own pawn, and f5 and e4 are covered by White\'s knight on g3.',
        ideas: ['trapped-piece'],
        marks: ['h5g6:red', 'g3f5:red', 'g3e4:red'],
      },
      {
        san: 'Bf5',
        why: 'The best of the bad choices: the knight will take the bishop, but you have a trick ready to win the knight back.',
        marks: ['g3f5:red', 'd8a5'],
      },
      {
        san: 'Nxf5',
        why: 'White takes your bishop with the knight and gets the bishop pair.',
        marks: ['f5'],
      },
      {
        san: 'Qa5+',
        why: 'A check that also attacks the knight on f5: this is how you win the piece back.',
        ideas: ['fork-trick'],
        marks: ['a5e1', 'a5f5'],
      },
      {
        san: 'Bd2',
        why: 'White blocks the check with a developing move.',
        marks: ['d2'],
      },
      {
        san: 'Qxf5',
        why: 'You win the knight back. Material is equal, but White has the two bishops, lots of space and a lead in development.',
        marks: ['f5'],
      },
      {
        san: 'Bd3',
        why: 'White develops with a gain of time: the bishop attacks your queen.',
        ideas: ['tempo'],
        marks: ['d3f5:red'],
      },
      {
        san: 'Qe6+',
        why: 'The queen escapes with check.',
        marks: ['e6e1'],
      },
      {
        san: 'Kf1',
        why: 'White steps aside. The king is a little awkward, but White\'s pieces are much more active than yours.',
      },
    ],
    plan: 'You are not lost, but White has the two bishops and an easy game, and the engine sees White clearly better. The lesson: when White plays h4, answer ...h6 at once, so that h7 is free for your bishop.',
  },
  {
    id: 'ck-early-e5',
    name: '10...e5? Opening the d-file too soon',
    kind: 'trap',
    from: { line: 'main', ply: 19 },
    often: 'sometimes',
    summary:
      'Pushing ...e5 while the queens face each other on the d-file loses a pawn: after dxe5 you can\'t take back, because ...Nxe5 Qxd8+ Rxd8 Nxe5 wins your knight.',
    moves: [
      {
        san: 'e5',
        why: 'It looks like the freeing move from the plan, but it comes too early: your queen on d8 and White\'s queen on d3 face each other on the d-file, and only your knight on d7 is in between.',
        mistake: true,
        marks: ['d3d8:red', 'e5d4'],
      },
      {
        san: 'dxe5',
        why: 'White takes the pawn. If you take back with ...Nxe5, the d-file opens: Qxd8+ Rxd8 Nxe5 and White wins your knight.',
        marks: ['d3d8:red', 'f3e5:red'],
      },
      {
        san: 'Qc7',
        why: 'The best you have: get the queen off the d-file and hope to win e5 back later. But White simply defends it, and you are a pawn down.',
        marks: ['c7e5'],
      },
      {
        san: 'O-O',
        why: 'White castles and keeps the extra pawn: the knight on f3 guards e5.',
        ideas: ['castle'],
        marks: ['f3e5'],
      },
    ],
    plan: 'You are a pawn down with your king still in the centre. The lesson: free your position with ...c5 or ...e5 only after you have developed, castled and taken your queen off the d-file (...Qc7).',
  },
];
