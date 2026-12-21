// The Slav Defence: the main line (3.Nf3 Nf6 4.Nc3) and White's 4th-move choices.
// See slav.ts. Every line is checked with Stockfish.
import type { Line } from './types.ts';

export const mainLines: Line[] = [
  {
    id: 'main',
    name: 'Main line: 4.Nc3 dxc4 5.a4 Bf5',
    kind: 'main',
    often: 'very common',
    choicePly: 7,
    summary:
      'White develops with 4.Nc3: you take on c4, White wins the pawn back after a4 and e3, and you get your light bishop to f5 before ...e6, pin with ...Bb4, castle and stand solid.',
    plan:
      'A solid, healthy position: the engine sees White a tiny bit better, which is normal for Black. Your bishop on h5 pins the f3-knight; your knight on d5 is a rock. Next: ...Be7 to keep the dark squares, ...Rc8 to take the open c-file, ...Nb8–c6 to hit d4, and keep ...f6 in reserve to challenge the e5-pawn. White will try to attack on the kingside (Qe3, Ng5, f4): trades of minor pieces make that harmless.',
    moves: [
      {
        san: 'd4',
        why: 'White takes the centre with the queen\'s pawn.',
        ideas: ['center'],
        marks: ['d4'],
      },
      {
        san: 'd5',
        why: 'You take your share of the centre and stop e4.',
        ideas: ['center'],
        marks: ['d5e4'],
      },
      {
        san: 'c4',
        why: 'The Queen\'s Gambit: White attacks your d5-pawn from the side, hoping to tempt it away from the centre.',
        ideas: ['counter-center'],
        marks: ['c4d5:red'],
      },
      {
        san: 'c6',
        why: 'The Slav: you defend d5 with the c-pawn and keep the c8–h3 diagonal open for your light bishop. If White ever takes on d5, you take back with the c-pawn and keep a pawn in the centre.',
        ideas: ['center', 'bad-bishop'],
        marks: ['c6d5', 'c8f5'],
        whyNot: [
          {
            san: 'e6',
            alsoGood: true,
            text: 'The Queen\'s Gambit Declined, just as good (you know it from the White side). But ...e6 shuts in the c8-bishop. The Slav keeps that diagonal open, the same idea as your Caro-Kann.',
          },
        ],
        deeper:
          'The Slav is the Caro-Kann\'s twin: ...c6 supports ...d5, and the light-squared bishop can still come out to f5 or g4 before ...e6. Many strong players have used it all their careers because it gives Black a solid centre with no bad bishop.',
      },
      {
        san: 'Nf3',
        why: 'White develops the knight and covers e5.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Nf6',
        why: 'You develop and defend d5 a second time, so it\'s guarded by the c6-pawn, the knight and the queen.',
        ideas: ['development'],
        marks: ['f6d5'],
      },
      {
        san: 'Nc3',
        why: 'White adds a third attacker on d5 and gets ready for e4.',
        ideas: ['development'],
        marks: ['c3d5:red', 'e2e4:red'],
      },
      {
        san: 'dxc4',
        why: 'You take the pawn. White gets it back in a few moves, but in that time your light bishop comes out to f5 with nothing in its way.',
        ideas: ['tempo', 'bad-bishop'],
        marks: ['d5c4', 'c8f5'],
        whyNot: [
          {
            san: 'e6',
            alsoGood: true,
            text: 'Just as good: the Semi-Slav, a rich, sharp opening of its own. It shuts in your c8-bishop for now, and the theory is long. ...dxc4 with ...Bf5 is the simpler, classical way.',
          },
        ],
        deeper:
          'This is a fair trade of time. You give up the centre pawn for a moment; White spends moves (a4, e3, Bxc4) to win it back. Those moves are not wasted, but your bishop gets to f5 and your pieces develop freely. Black is not trying to keep the pawn here: you take it to free your game.',
      },
      {
        san: 'a4',
        why: 'White stops ...b5, which would hold on to the pawn on c4. Then the pawn will be taken back with e3 and Bxc4.',
        ideas: ['prophylaxis'],
        marks: ['a4b5:red', 'b7b5:yellow'],
      },
      {
        san: 'Bf5',
        why: 'The key Slav move: your light bishop comes out before ...e6 closes it in, just like ...Bf5 in your Caro-Kann. It also stops e4 for now.',
        ideas: ['bad-bishop', 'development'],
        marks: ['c8f5', 'f5e4'],
        whyNot: [
          {
            san: 'b5',
            text: 'Holding the pawn this way doesn\'t work any more: axb5 cxb5 Nxb5 wins the pawn back at once, and your queenside falls apart. See "5...b5? Grabbing after a4".',
          },
          {
            san: 'e6',
            alsoGood: true,
            text: 'Playable (the engine likes it only a little less), but it shuts the c8-bishop in behind its own pawns before it has come out: the very thing the Slav tries to avoid. Get the bishop out first.',
          },
          {
            san: 'Bg4',
            alsoGood: true,
            text: 'Playable too: the bishop pins the f3-knight. But after Ne5 it has to move again, and f5 is its best home.',
          },
        ],
      },
      {
        san: 'e3',
        why: 'White opens the f1-bishop\'s way to c4 to take the pawn back, and keeps d4 solid.',
        ideas: ['development'],
        marks: ['f1c4:red'],
      },
      {
        san: 'e6',
        why: 'Now that your bishop is out, ...e6 costs nothing: it frees the f8-bishop and supports the centre.',
        ideas: ['development'],
        marks: ['f8b4', 'e6d5'],
      },
      {
        san: 'Bxc4',
        why: 'White wins the pawn back. Material is equal and both sides are developing.',
        marks: ['c4'],
      },
      {
        san: 'Bb4',
        why: 'The bishop attacks the c3-knight, the piece that supports White\'s e4 push. As long as it is there, e4 is harder to play.',
        ideas: ['pin', 'development'],
        marks: ['b4c3', 'c3e4'],
        whyNot: [
          {
            san: 'Be7',
            alsoGood: true,
            text: 'Fine and solid, but a bit passive: White plays e4 more easily. On b4 the bishop fights for e4 and is safe, since the a-pawn on a4 can no longer chase it with a3–b4.',
          },
        ],
        deeper:
          'Why b4 is such a good square: White\'s a-pawn already went to a4, so it can never kick the bishop. The b4-bishop sits on a square that no White pawn can attack, eyeing c3 and, through it, the e4 square White wants for the pawn push.',
      },
      {
        san: 'O-O',
        why: 'White castles. The next idea is Qe2 and e4, to grab the centre.',
        ideas: ['castle'],
        marks: ['e3e4:red'],
      },
      {
        san: 'Nbd7',
        why: 'The knight develops to d7, where it supports ...e5 or ...c5 later and can jump to b6 to hit the c4-bishop.',
        ideas: ['development'],
        marks: ['d7e5', 'd7b6'],
        whyNot: [
          {
            san: 'O-O',
            alsoGood: true,
            text: 'Just as good: castling first is the same position after ...Nbd7. Both orders are fine.',
          },
          {
            san: 'Nd5',
            text: 'Moves the same piece twice and leaves your king in the centre: White just plays Qb3 or e4 with more development.',
          },
        ],
      },
      {
        san: 'Qe2',
        why: 'White prepares e4: the queen supports the pawn push and gets off the d-file.',
        ideas: ['center'],
        marks: ['e3e4:red'],
      },
      {
        san: 'O-O',
        why: 'Your king goes to safety before anything opens in the centre. Every minor piece is out.',
        ideas: ['castle'],
        marks: ['e8g8'],
        whyNot: [
          {
            san: 'Bg6',
            alsoGood: true,
            text: 'Also good: the bishop steps out of the way of e4 at once. Castling first is simpler: e4 comes anyway, and then ...Bg6.',
          },
        ],
      },
      {
        san: 'e4',
        why: 'White pushes in the centre and attacks your bishop on f5.',
        ideas: ['center', 'tempo'],
        marks: ['e4f5:red'],
      },
      {
        san: 'Bg6',
        why: 'The bishop steps back but stays on its good diagonal, looking at e4 and d3.',
        ideas: ['bad-bishop'],
        marks: ['g6d3', 'g6e4'],
        whyNot: [
          {
            san: 'Bxe4',
            text: 'Grabs a pawn, but Nxe4 Nxe4 Qxe4 wins it straight back, and White has the bishop pair and the centre. Keep the bishop.',
          },
        ],
      },
      {
        san: 'Bd3',
        why: 'White guards e4 and wants e5 to push your knight away.',
        ideas: ['space'],
        marks: ['e4e5:red'],
      },
      {
        san: 'Bh5',
        why: 'The bishop pins the f3-knight to the queen on e2. That knight is White\'s best defender of d4 and e5, so the pin makes White\'s centre harder to run.',
        ideas: ['pin'],
        marks: ['h5e2', 'f3d4'],
        deeper:
          'Your bishop had done its job on g6 (it can\'t take anything there), so it looks for a new target. The pin on f3 means that if the queen moves, Bxf3 can wreck White\'s kingside pawns. White often answers h3 to ask the bishop to decide, and then ...Bxf3 Qxf3 with ...e5 is a standard way to free your game.',
      },
      {
        san: 'e5',
        why: 'White kicks your knight and gains space. The e5-pawn is White\'s pride, but it gives you the d5 square for good.',
        ideas: ['space'],
        marks: ['e5f6:red', 'd5'],
      },
      {
        san: 'Nd5',
        why: 'The knight jumps to the d5 square, which White\'s pawns can no longer attack: it blocks the d-pawn and hits c3.',
        ideas: ['center'],
        marks: ['f6d5', 'd5c3'],
      },
      {
        san: 'Nxd5',
        why: 'White trades the strong knight.',
        ideas: ['trades'],
        marks: ['c3d5'],
      },
      {
        san: 'cxd5',
        why: 'Take back with the c-pawn: it keeps a pawn on d5 and opens the c-file for your rooks. You now have the same kind of structure as in the Caro-Kann\'s Advance: a solid wall on d5 and e6.',
        ideas: ['half-open-file', 'pawn-chain'],
        marks: ['c8c1', 'd5'],
        deeper:
          'Taking with the c-pawn gives you a half-open c-file and keeps your e6-pawn where it is, so the e6–d5 chain stands firm. White\'s chain d4–e5 points at your kingside, yours points at the queenside: you play on the c-file and with ...Nc6, White plays for f4–f5 or Qe3–Ng5. Your pin on f3 slows that plan down.',
      },
    ],
  },

  // ---------------------------------------------------------------- White's other 5th moves (after 4...dxc4)
  {
    id: 'm-e3',
    name: '5.e3: hold the pawn with ...b5',
    kind: 'branch',
    from: { line: 'main', ply: 8 },
    often: 'common',
    summary:
      'White plays 5.e3 without a4 first: now ...b5 safely holds the pawn on c4; after a4 b4 the knight is pushed to the edge and you develop with ...e6, ...Be7, ...Bb7 and break with ...c5.',
    plan:
      'A comfortable game. Your pieces go to good squares: ...Bb7 on the long diagonal, ...Nbd7, and the ...c5 break that opens the position for your bishops. The b4-pawn cramps White\'s queenside and White\'s knight has to walk a long way back (Na2–c1–d3). Keep an eye on your a- and b-pawns: they are a little loose, so don\'t leave them without guard.',
    moves: [
      {
        san: 'e3',
        why: 'White opens the f1-bishop to take back on c4, but without a4 first.',
        ideas: ['development'],
        marks: ['f1c4:red'],
      },
      {
        san: 'b5',
        why: 'Now ...b5 is good: the pawn defends c4, and White has no a4 ready to undermine it at once. Your c6-pawn also keeps the b5-pawn supported.',
        ideas: ['tempo'],
        marks: ['b5c4', 'c6b5'],
        whyNot: [
          {
            san: 'Bf5',
            text: 'Playable, but it lets White take back the pawn for free with Bxc4: the engine finds ...b5 clearly better, because White hasn\'t spent a move on a4 yet.',
          },
          {
            san: 'Bg4',
            text: 'The same problem: Bxc4, and White has won back the pawn with good development.',
          },
        ],
        deeper:
          'The rule for ...b5 in the Slav: hold the pawn only when White can\'t break your chain at once. After 5.a4, ...b5 runs into axb5 cxb5 Nxb5 and the pawn is simply gone. After 5.e3, White needs a4 first, and then you have ...b4 ready, with a gain of time on the c3-knight.',
      },
      {
        san: 'a4',
        why: 'White attacks the b5-pawn to break your chain.',
        ideas: ['pawn-break'],
        marks: ['a4b5:red'],
      },
      {
        san: 'b4',
        why: 'The pawn steps forward out of the a4-pawn\'s reach and hits the c3-knight. White must move the knight before doing anything else.',
        ideas: ['tempo'],
        marks: ['b4c3'],
      },
      {
        san: 'Na2',
        why: 'The knight goes to the edge, where it attacks b4. It will come back via c1 later.',
        marks: ['a2b4:red'],
      },
      {
        san: 'e6',
        why: 'Frees the f8-bishop, which will guard the b4-pawn from e7. The pawn on c4 can now go, you\'ve won time.',
        ideas: ['development'],
        marks: ['f8e7', 'e7b4'],
      },
      {
        san: 'Bxc4',
        why: 'White takes the pawn back. Material is equal.',
        marks: ['c4'],
      },
      {
        san: 'Be7',
        why: 'The bishop protects b4 and prepares castling.',
        ideas: ['development', 'castle'],
        marks: ['e7b4', 'e8g8'],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'Your king is safe too. Now the light bishop comes to b7.',
        ideas: ['castle'],
        marks: ['e8g8'],
        whyNot: [
          {
            san: 'Bb7',
            alsoGood: true,
            text: 'Just as good: the same pieces in a different order.',
          },
        ],
      },
      {
        san: 'b3',
        why: 'White prepares Bb2 and keeps your b4-pawn from going further.',
        ideas: ['development'],
        marks: ['c1b2:red'],
      },
      {
        san: 'Bb7',
        why: 'The bishop goes to the long diagonal. In this line it belongs on b7, not f5: from there it supports ...c5 and looks at White\'s king.',
        ideas: ['development', 'fianchetto'],
        marks: ['b7g2'],
      },
      {
        san: 'Bb2',
        why: 'White develops the last minor piece, aiming at your kingside.',
        ideas: ['development'],
        marks: ['b2g7:red'],
      },
      {
        san: 'c5',
        why: 'The freeing break: you hit d4 and open the long diagonal for your b7-bishop. Your position is fully equal.',
        ideas: ['pawn-break'],
        marks: ['c5d4', 'b7g2'],
      },
    ],
  },
  {
    id: 'm-bxc4',
    name: '7.Bxc4? The knight was attacked',
    kind: 'trap',
    from: { line: 'm-e3', ply: 12 },
    often: 'sometimes',
    summary:
      'White takes back the pawn on c4 by habit and forgets that ...b4 attacked the c3-knight: ...bxc3 wins a whole piece.',
    plan:
      'You are a piece for a pawn up. Finish your development (...e6, ...Be7 or ...Ba6 to trade White\'s good bishop, ...O-O), trade pieces whenever you can, and don\'t grab more pawns while your king is in the centre.',
    moves: [
      {
        san: 'Bxc4',
        why: 'White takes back the pawn without looking: the knight on c3 is still attacked by your b4-pawn.',
        mistake: true,
        marks: ['b4c3'],
        deeper:
          '7.Ne4? loses a piece in the same way: it is attacked by your f6-knight and nothing guards it, so ...Nxe4 wins it. After ...b4 the knight has to go to a2 or b1. Before every move, ask: what did the last move attack?',
      },
      {
        san: 'bxc3',
        why: 'Take the knight. You win a piece for a pawn.',
        marks: ['b4c3'],
      },
      {
        san: 'bxc3',
        why: 'White takes back. White\'s pawns are a mess and a piece is missing.',
        marks: ['c3'],
      },
      {
        san: 'e6',
        why: 'Calm development: open the way for the f8-bishop and get the king out of the centre.',
        ideas: ['development'],
        marks: ['f8e7', 'e8g8'],
      },
    ],
  },
  {
    id: 'm-e4',
    name: '5.e4 b5: the big centre gambit',
    kind: 'branch',
    from: { line: 'main', ply: 8 },
    often: 'sometimes',
    summary:
      'White builds the big centre with 5.e4: ...b5 holds the pawn (the only good answer), and after e5 Nd5 a4 e6 axb5 Nxc3 bxc3 cxb5 you keep an extra pawn; just watch your kingside.',
    plan:
      'You are a pawn up with queenside pawns that can roll forward (...a5, ...b4), and your b7-bishop goes to d5 where nothing can kick it. White will attack your king with Qg4 or Qh5, Ng5, Be2–f3 and h4: answer with ...Be7, castle, and ...h6 when the knight lands on g5. Don\'t grab more pawns until your king is safe.',
    moves: [
      {
        san: 'e4',
        why: 'White builds the big centre at once and plans to win the c4-pawn back later.',
        ideas: ['center'],
        marks: ['e4', 'd4', 'f1c4:red'],
      },
      {
        san: 'b5',
        why: 'The only good answer: the pawn holds on to c4, so White\'s bishop can\'t simply take it back. Here you keep the pawn because White hasn\'t played a4 yet.',
        ideas: ['gambit'],
        marks: ['b5c4'],
        whyNot: [
          {
            san: 'Bg4',
            text: 'Looks active, but Bxc4 takes back the pawn and White keeps the big centre with easy development. The engine finds this much worse than ...b5.',
          },
          {
            san: 'e5',
            text: 'A counter-attack in the centre that fails: Bxc4 exd4 Qb3 hits b7 and f7 at once.',
          },
        ],
        deeper:
          'Honest advice: 5.e4 is a real gambit and White gets attacking chances. The engine says ...b5 is clearly best and gives you a small edge; quieter-looking moves just hand White a beautiful centre. If you meet it in a game, keep calm: develop, castle, and let White prove the attack.',
      },
      {
        san: 'e5',
        why: 'White kicks your knight from f6, gaining space toward your king.',
        ideas: ['space'],
        marks: ['e5f6:red'],
      },
      {
        san: 'Nd5',
        why: 'The knight goes to the centre, where no pawn can chase it, and it hits c3.',
        ideas: ['center'],
        marks: ['f6d5', 'd5c3'],
        whyNot: [
          {
            san: 'b4',
            text: 'Hits the knight, but your own knight on f6 is still attacked: Na4 Nd5 Bxc4 and White has the pawn back with a fine game.',
          },
        ],
      },
      {
        san: 'a4',
        why: 'White attacks b5 to break your chain of pawns.',
        ideas: ['pawn-break'],
        marks: ['a4b5:red'],
      },
      {
        san: 'e6',
        why: 'Frees the f8-bishop and gives the d5-knight a second guard.',
        ideas: ['development'],
        marks: ['e6d5', 'f8e7'],
      },
      {
        san: 'axb5',
        why: 'White breaks the pawn chain.',
        marks: ['a4b5'],
      },
      {
        san: 'Nxc3',
        why: 'First trade the knight that supports White\'s play, so that ...cxb5 comes without problems.',
        ideas: ['trades'],
        marks: ['d5c3'],
        whyNot: [
          {
            san: 'cxb5',
            text: 'Too early: Nxb5 and White\'s knight jumps into d6 or c7 later. Trade on c3 first.',
          },
        ],
      },
      {
        san: 'bxc3',
        why: 'White takes back toward the centre.',
        marks: ['c3'],
      },
      {
        san: 'cxb5',
        why: 'Now take back: you are a pawn up, with two connected queenside pawns.',
        ideas: ['gambit'],
        marks: ['b5', 'c4'],
      },
      {
        san: 'Ng5',
        why: 'White\'s knight aims at your kingside (h7, f7, e6).',
        ideas: ['initiative'],
        marks: ['g5h7:red', 'g5f7:red'],
      },
      {
        san: 'Bb7',
        why: 'The bishop develops to the long diagonal and can go to d5 later, a square no White pawn can attack.',
        ideas: ['development'],
        marks: ['b7d5'],
      },
    ],
  },
  {
    id: 'm-b5',
    name: '5...b5? Grabbing after a4',
    kind: 'trap',
    from: { line: 'main', ply: 9 },
    often: 'common',
    summary:
      'After 5.a4 you hold the pawn with ...b5 by habit: axb5 cxb5 Nxb5 wins it back at once and leaves your queenside in pieces.',
    plan:
      'You are a pawn down with a weak a-pawn and the c4-pawn about to fall too. Develop quickly (...e6, ...Bb7, ...Be7, ...O-O) and look for play with ...Nc6–b4 or ...a6. Next time: against a4, ...Bf5 first.',
    moves: [
      {
        san: 'b5',
        why: 'You want to keep the extra pawn, as you would against 5.e3. But a4 was played exactly to stop this.',
        mistake: true,
        marks: ['a4b5:red'],
        deeper:
          'After axb5 your c6-pawn has to take back, and then the c3-knight takes on b5. The c4-pawn is left alone too, so you lose both of your gains. The idea of a4 in one picture: the a-pawn attacks the base of ...b5 before it can be supported by ...a6.',
      },
      {
        san: 'axb5',
        why: 'White takes at once. If ...cxb5, the knight takes on b5.',
        marks: ['a4b5'],
      },
      {
        san: 'cxb5',
        why: 'You take back, but the b5-pawn is guarded by nothing.',
        marks: ['b5'],
      },
      {
        san: 'Nxb5',
        why: 'The knight takes, and it eyes c7 and d6. The c4-pawn will fall soon too, and the a-file is open for White\'s rook.',
        marks: ['b5c7:red', 'a1a7:red'],
      },
    ],
  },
  {
    id: 'main-ne5',
    name: '6.Ne5: the knight jumps to c4',
    kind: 'branch',
    from: { line: 'main', ply: 10 },
    often: 'sometimes',
    summary:
      'White jumps 6.Ne5 to take back on c4 with the knight: challenge it with ...Nbd7, then ...Qc7 and the ...e5 break free your game.',
    plan:
      'The position is open and your pieces are active. White usually plays Bg2 next: answer ...f6 (solid: it guards e5 and keeps the knight) or ...Be6 to fight for c4; then ...Be7 and castle, maybe long. Watch the pin of Bf4 on your queen: keep the e5-knight defended until the queen steps off c7.',
    moves: [
      {
        san: 'Ne5',
        why: 'White aims the knight at c4 to win back the pawn, and it also eyes f7 and c6.',
        ideas: ['center'],
        marks: ['e5c4:red'],
        deeper:
          'This is the engine\'s favourite and the most testing move. White wants to take back on c4 with the knight, keep the bishop for the g2 square, and push e4 later.',
      },
      {
        san: 'Nbd7',
        why: 'Challenge the strong knight at once: if it stays, you trade it; if it takes on c4, your queen goes to c7 and you play ...e5.',
        ideas: ['development', 'trades'],
        marks: ['d7e5'],
        whyNot: [
          {
            san: 'Qc7',
            alsoGood: true,
            text: 'The same idea in another order: after Nxc4 Nbd7 g3 e5 you reach the same position.',
          },
          {
            san: 'e6',
            alsoGood: true,
            text: 'Also good, but after f3 the engine\'s best is a sharp piece sacrifice on e4. ...Nbd7 gives a clearer game.',
          },
        ],
      },
      {
        san: 'Nxc4',
        why: 'White wins the pawn back with the knight.',
        marks: ['c4'],
      },
      {
        san: 'Qc7',
        why: 'The queen covers e5 and gets ready for ...e5, the move that frees your game.',
        ideas: ['pawn-break'],
        marks: ['c7e5', 'e7e5'],
      },
      {
        san: 'g3',
        why: 'White prepares Bg2, and also Bf4 to fight for e5.',
        ideas: ['fianchetto'],
        marks: ['f1g2:red'],
      },
      {
        san: 'e5',
        why: 'The break: you hit d4 and open lines for your pieces. Your bishop on f5 is already outside the pawn chain.',
        ideas: ['pawn-break', 'counter-center'],
        marks: ['e5d4'],
      },
      {
        san: 'dxe5',
        why: 'White takes, opening the d-file.',
        marks: ['d4e5'],
      },
      {
        san: 'Nxe5',
        why: 'Take back with the knight, which now hits c4 and f3.',
        marks: ['d7e5', 'e5c4'],
      },
      {
        san: 'Bf4',
        why: 'White pins your e5-knight against the queen on c7.',
        ideas: ['pin'],
        marks: ['f4c7:red'],
      },
      {
        san: 'Nfd7',
        why: 'Defend the pinned knight with the other knight. Now e5 is held twice and the pin does nothing.',
        ideas: ['pin'],
        marks: ['d7e5', 'f4e5:red'],
      },
    ],
  },
  {
    id: 'main-nh6',
    name: '6.Nh4: White hunts the bishop',
    kind: 'branch',
    from: { line: 'main', ply: 10 },
    often: 'sometimes',
    summary:
      'White chases your f5-bishop with 6.Nh4: let it trade, ...e6 and ...exf5 gives you an extra pawn guarding e4, then ...Bb4, castle and ...Nbd7.',
    plan:
      'Your pawns on f5 and f7 look odd, but they are sound: the f5-pawn keeps White\'s pieces out of e4 and your rook can use the half-open e-file. Play ...Nbd7–b6 or ...Nd5, ...Re8, and later ...Ne4. White has the bishop pair, so keep the position closed enough for your knights.',
    moves: [
      {
        san: 'Nh4',
        why: 'White\'s knight goes to the edge to trade itself for your good bishop.',
        ideas: ['trades'],
        marks: ['h4f5:red'],
      },
      {
        san: 'e6',
        why: 'Calm development: if the knight takes on f5 you take back with the e-pawn, and the f5-pawn keeps a grip on e4.',
        ideas: ['development'],
        marks: ['e6f5', 'f8b4'],
        whyNot: [
          {
            san: 'Bg6',
            alsoGood: true,
            text: 'Also fine: after Nxg6 hxg6 your rook gets the half-open h-file. Both ways are healthy.',
          },
        ],
      },
      {
        san: 'Nxf5',
        why: 'White takes the bishop.',
        ideas: ['trades'],
        marks: ['h4f5'],
      },
      {
        san: 'exf5',
        why: 'Take back. Your e-file opens and the f5-pawn controls e4, the square White wants most.',
        ideas: ['half-open-file'],
        marks: ['f5e4', 'e8e1'],
      },
      {
        san: 'e3',
        why: 'White opens the bishop\'s path to c4.',
        ideas: ['development'],
        marks: ['f1c4:red'],
      },
      {
        san: 'Bb4',
        why: 'The bishop goes to its best square, out of reach of White\'s pawns, and pins the c3-knight.',
        ideas: ['pin', 'development'],
        marks: ['b4c3'],
      },
      {
        san: 'Bxc4',
        why: 'White wins the pawn back.',
        marks: ['c4'],
      },
      {
        san: 'O-O',
        why: 'King to safety before anything else.',
        ideas: ['castle'],
        marks: ['e8g8'],
      },
      {
        san: 'O-O',
        why: 'White castles too.',
        ideas: ['castle'],
      },
      {
        san: 'Nbd7',
        why: 'The last minor piece comes out. It can go to b6 to hit the c4-bishop or support ...Ne4.',
        ideas: ['development'],
        marks: ['d7b6', 'f6e4'],
      },
    ],
  },
  {
    id: 'main-nh4',
    name: '9.Nh4: White chases the bishop',
    kind: 'branch',
    from: { line: 'main', ply: 16 },
    often: 'common',
    summary:
      'Instead of Qe2, White chases your bishop with 9.Nh4: drop it back to g6, take back with the h-pawn, castle and play for ...e5.',
    plan:
      'White has the bishop pair, you have a solid position with the half-open h-file. Bring the queen to c7 or e7, the rooks to d8 and e8, and push ...e5 to free your game. Keep the b4-bishop where it is: no White pawn can ever kick it.',
    moves: [
      {
        san: 'Nh4',
        why: 'White wants to trade the knight for your good bishop.',
        ideas: ['trades'],
        marks: ['h4f5:red'],
      },
      {
        san: 'Bg6',
        why: 'Step back on the same diagonal. If White takes, you recapture toward the centre with the h-pawn and open the h-file for your rook.',
        ideas: ['half-open-file'],
        marks: ['h7g6', 'h8h1'],
        whyNot: [
          {
            san: 'O-O',
            alsoGood: true,
            text: 'Just as good: after Nxf5 exf5 your f5-pawn holds e4. Both are main lines.',
          },
        ],
      },
      {
        san: 'Nxg6',
        why: 'White takes the bishop and gets the bishop pair.',
        ideas: ['trades'],
        marks: ['h4g6'],
      },
      {
        san: 'hxg6',
        why: 'Take back toward the centre. Your rook on h8 now looks down the open h-file, and g6 covers f5 and h5.',
        ideas: ['half-open-file'],
        marks: ['h8h2', 'g6f5'],
      },
      {
        san: 'Qe2',
        why: 'White prepares e4 again.',
        ideas: ['center'],
        marks: ['e3e4:red'],
      },
      {
        san: 'O-O',
        why: 'Castle: your king is safe behind the f-, g- and h-pawns, and you\'re ready for ...e5 or ...Qa5.',
        ideas: ['castle'],
        marks: ['e8g8'],
      },
    ],
  },

  // ---------------------------------------------------------------- White's 4th-move choices
  {
    id: 'main-e3',
    name: '4.e3: the quiet Slav',
    kind: 'branch',
    from: { line: 'main', ply: 6 },
    often: 'very common',
    summary:
      'White plays the quiet 4.e3, shutting in the dark bishop: your light bishop comes out to f5 at once, then ...e6, ...Nbd7, ...Bd6 and castle, with a rock-solid position.',
    plan:
      'Equal and calm. Your pieces are all out and your structure has no weak point. Next: ...Nf6 to hit the queen, then ...c5 or ...e5 to free your game, and ...Qc7, ...Rad8. Keep an eye on b7 any time White\'s queen can reach b3.',
    moves: [
      {
        san: 'e3',
        why: 'White supports d4 and frees the f1-bishop, but it shuts in the c1-bishop: the very problem the Slav avoids for your c8-bishop.',
        ideas: ['bad-bishop'],
        marks: ['c1h6:red', 'e3d4'],
      },
      {
        san: 'Bf5',
        why: 'The Slav point: White\'s dark bishop is shut in, yours comes out before ...e6. Now you have the better light bishop.',
        ideas: ['bad-bishop', 'development'],
        marks: ['c8f5'],
        whyNot: [
          {
            san: 'e6',
            alsoGood: true,
            text: 'Also good (the Semi-Slav idea), but it shuts your bishop in. ...Bf5 is the Slav\'s whole point.',
          },
          {
            san: 'dxc4',
            alsoGood: true,
            text: 'Playable, but White takes back with the bishop at once (Bxc4) without having spent a4: you have helped White develop.',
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
        why: 'With the bishop out, ...e6 closes nothing. It frees the f8-bishop and makes d5 a rock.',
        ideas: ['development'],
        marks: ['e6d5', 'f8d6'],
      },
      {
        san: 'Bd3',
        why: 'White offers a trade of the light bishops.',
        ideas: ['trades'],
        marks: ['d3f5:red'],
      },
      {
        san: 'Bxd3',
        why: 'Take: once the light bishops are off, your pawns on c6, d5 and e6 (all on light squares) don\'t block anything.',
        ideas: ['trades', 'bad-bishop'],
        marks: ['f5d3'],
        whyNot: [
          {
            san: 'Bg6',
            alsoGood: true,
            text: 'Also good: you keep the bishop and let White decide. Taking is simpler.',
          },
        ],
      },
      {
        san: 'Qxd3',
        why: 'White takes back with the queen.',
        marks: ['d3'],
      },
      {
        san: 'Nbd7',
        why: 'Develops and supports the ...e5 or ...c5 break later.',
        ideas: ['development'],
        marks: ['d7e5', 'c6c5'],
      },
      {
        san: 'O-O',
        why: 'White castles and prepares e4.',
        ideas: ['castle'],
        marks: ['e3e4:red'],
      },
      {
        san: 'Bd6',
        why: 'The bishop goes to an active square, aiming at h2, and you are ready to castle.',
        ideas: ['development'],
        marks: ['d6h2', 'e8g8'],
        whyNot: [
          {
            san: 'Bb4',
            alsoGood: true,
            text: 'Also good, but careful: after Bd2 the bishop on b4 is loose, and castling at once (...O-O?) runs into Nxd5! See "8...Bb4 9.Bd2 O-O? The loose bishop".',
          },
          {
            san: 'Be7',
            alsoGood: true,
            text: 'Solid and fine too, a bit more passive.',
          },
        ],
      },
      {
        san: 'e4',
        why: 'White pushes in the centre.',
        ideas: ['center'],
        marks: ['e4d5:red'],
      },
      {
        san: 'dxe4',
        why: 'Take: it opens lines for your pieces and leads to trades, and trades help the side with less space.',
        ideas: ['trades'],
        marks: ['d5e4'],
      },
      {
        san: 'Nxe4',
        why: 'White takes back.',
        marks: ['e4'],
      },
      {
        san: 'Nxe4',
        why: 'Trade knights: one more pair of pieces off.',
        ideas: ['trades'],
        marks: ['f6e4'],
      },
      {
        san: 'Qxe4',
        why: 'White\'s queen stands in the centre.',
        marks: ['e4'],
      },
      {
        san: 'O-O',
        why: 'King to safety. Next, ...Nf6 hits the queen with gain of time.',
        ideas: ['castle'],
        marks: ['e8g8', 'd7f6'],
        whyNot: [
          {
            san: 'h6',
            alsoGood: true,
            text: 'Also good: it keeps White\'s bishop out of g5. Castling first is simpler.',
          },
        ],
      },
    ],
  },
  {
    id: 'm-e3-bb4',
    name: '8...Bb4 9.Bd2 O-O? The loose bishop',
    kind: 'trap',
    from: { line: 'main-e3', ply: 15 },
    often: 'sometimes',
    summary:
      'You put the bishop on b4 and castle by reflex after Bd2: Nxd5! uncovers an attack on your loose b4-bishop, and White wins the d5-pawn.',
    plan:
      'You are a pawn down. Play on: the position is still solid (...Rfd8, ...Nb6, ...c5). The lesson: when a piece of yours stands unprotected opposite an enemy piece with only one of White\'s pieces between them, that piece in between can move with a threat.',
    moves: [
      {
        san: 'Bb4',
        why: 'A fine developing move: the bishop pins the c3-knight.',
        ideas: ['pin'],
        marks: ['b4c3'],
      },
      {
        san: 'Bd2',
        why: 'White breaks the pin. The d2-bishop now looks at your b4-bishop through the knight.',
        ideas: ['discovered-attack'],
        marks: ['d2b4:red'],
      },
      {
        san: 'O-O',
        why: 'Natural, but now nothing guards your b4-bishop: if the c3-knight moves, the d2-bishop attacks it.',
        mistake: true,
        marks: ['d2b4:red', 'c3d5:red'],
        whyNot: [
          {
            san: 'a5',
            alsoGood: true,
            text: 'The right move: the a-pawn guards the bishop, and then you castle next.',
          },
        ],
      },
      {
        san: 'Nxd5',
        why: 'A discovered attack: the knight takes the d5-pawn and uncovers the d2-bishop on your b4-bishop. If ...exd5 or ...cxd5, then Bxb4 and White is a piece up.',
        ideas: ['discovered-attack'],
        marks: ['d2b4:red', 'c3d5'],
      },
      {
        san: 'Bxd2',
        why: 'The best you have: trade the bishop first.',
        ideas: ['trades'],
        marks: ['b4d2'],
      },
      {
        san: 'Nxf6+',
        why: 'White takes your knight with check before taking back on d2.',
        marks: ['d5f6'],
      },
      {
        san: 'Qxf6',
        why: 'Take back.',
        marks: ['d8f6'],
      },
      {
        san: 'Nxd2',
        why: 'White takes back the bishop: the material is the same, except that your d5-pawn is gone.',
        marks: ['f3d2'],
      },
    ],
  },
  {
    id: 'main-e3-nh4',
    name: '4.e3 Bf5 5.Nc3 e6 6.Nh4: the bishop hunter',
    kind: 'branch',
    from: { line: 'main-e3', ply: 10 },
    often: 'common',
    summary:
      'White chases your bishop with 6.Nh4: drop it back to g6 at once and take back with the h-pawn; then ...Nbd7, ...Bd6 and castle.',
    plan:
      'A solid, equal game. White has the bishop pair; you have the half-open h-file and a solid centre. Play ...Qe7 or ...Qc7, then ...e5 or ...dxc4 and ...c5 to open the position for your pieces.',
    moves: [
      {
        san: 'Nh4',
        why: 'White goes after your good bishop. It\'s the most popular way to fight the Slav\'s ...Bf5.',
        ideas: ['trades'],
        marks: ['h4f5:red'],
      },
      {
        san: 'Bg6',
        why: 'Move the bishop first. Here, unlike the lines with ...dxc4, letting White take on f5 is bad: your d5-pawn would lose the e6-pawn\'s support.',
        ideas: ['half-open-file'],
        marks: ['f5g6'],
        whyNot: [
          {
            san: 'Nbd7',
            text: 'Forgets the bishop: Nxf5 exf5, and then cxd5 and Qb3 hit d5 and b7 together. See "6...Nbd7? Forgetting the bishop".',
          },
          {
            san: 'Be4',
            alsoGood: true,
            text: 'Also good: after f3 Bg6 you reach a similar position, with White\'s f-pawn on f3.',
          },
        ],
      },
      {
        san: 'Nxg6',
        why: 'White takes the bishop.',
        ideas: ['trades'],
        marks: ['h4g6'],
      },
      {
        san: 'hxg6',
        why: 'Take back toward the centre: the h-file opens for your rook.',
        ideas: ['half-open-file'],
        marks: ['h8h2'],
      },
      {
        san: 'Bd3',
        why: 'White develops and looks at g6.',
        ideas: ['development'],
        marks: ['d3g6:red'],
      },
      {
        san: 'Nbd7',
        why: 'Develops and supports ...e5 later.',
        ideas: ['development'],
        marks: ['d7e5'],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
      },
      {
        san: 'Bd6',
        why: 'The bishop aims at h2: with your rook on the h-file, h2 is a real target.',
        ideas: ['development'],
        marks: ['d6h2', 'h8h2'],
      },
      {
        san: 'h3',
        why: 'White covers g4 so your pieces can\'t use it.',
        ideas: ['prophylaxis'],
        marks: ['h3g4'],
      },
      {
        san: 'O-O',
        why: 'Castle: your king is safe behind the g6-pawn, and you\'re ready for ...Qe7 and ...e5 or ...dxc4.',
        ideas: ['castle'],
        marks: ['e8g8'],
      },
    ],
  },
  {
    id: 'm-e3-nbd7',
    name: '6...Nbd7? Forgetting the bishop',
    kind: 'trap',
    from: { line: 'main-e3-nh4', ply: 11 },
    often: 'common',
    summary:
      'Against 6.Nh4 you develop by reflex and let White take on f5: after ...exf5 your d5-pawn has lost its e6 guard, and cxd5 plus Qb3 win a pawn.',
    plan:
      'You will lose a pawn (b7 or d5). Try to get your king safe and your pieces out (...Nf6, ...Be7 or ...Bd6, ...O-O) before White\'s pieces flood in. Next time: when Nh4 hits the f5-bishop, move it to g6 first.',
    moves: [
      {
        san: 'Nbd7',
        why: 'A natural developing move, but it ignores the knight on h4.',
        mistake: true,
        marks: ['h4f5:red'],
      },
      {
        san: 'Nxf5',
        why: 'White takes the bishop.',
        marks: ['h4f5'],
      },
      {
        san: 'exf5',
        why: 'You must take back, but now the e6-pawn has left: d5 is guarded only by pieces.',
        marks: ['e6f5'],
      },
      {
        san: 'cxd5',
        why: 'White opens the c-file and pulls your c-pawn away.',
        marks: ['c4d5'],
      },
      {
        san: 'Nxd5',
        why: 'Take back with the knight (after ...cxd5, Qb3 hits b7 and d5 at once).',
        marks: ['f6d5'],
      },
      {
        san: 'Nxd5',
        why: 'White trades.',
        marks: ['c3d5'],
      },
      {
        san: 'cxd5',
        why: 'You take back, but d5 is weak and b7 is unguarded.',
        marks: ['d5', 'b7'],
      },
      {
        san: 'Qb3',
        why: 'The queen hits b7 and d5 together, and Bb5 is coming with check. You can\'t hold both.',
        ideas: ['early-queen'],
        marks: ['b3b7:red', 'b3d5:red'],
      },
    ],
  },
  {
    id: 'main-e3-qb3',
    name: '4.e3 Bf5 5.Qb3: the queen hits b7',
    kind: 'branch',
    from: { line: 'main-e3', ply: 8 },
    often: 'common',
    summary:
      'Once your bishop has left c8, White\'s queen goes to b3 to hit b7: ...Qb6 meets it head-on; after c5 Qc7 your queen stands well and you play for ...e5.',
    plan:
      'White\'s c5 took the pressure off d5 but gave you a target: the c5-pawn can be hit with ...b6. Develop with ...Nbd7, ...Be7 and castle, then break with ...e5 (or ...b6). If White plays Nh4 at your bishop, ...Be4 or ...Bg6. If Bf4 hits your queen, ...Qc8.',
    moves: [
      {
        san: 'Qb3',
        why: 'White\'s queen attacks b7, which your bishop no longer guards.',
        ideas: ['early-queen'],
        marks: ['b3b7:red'],
      },
      {
        san: 'Qb6',
        why: 'Meet the queen with your queen: b7 is guarded, and if White trades on b6 you take back with the a-pawn and get the open a-file.',
        ideas: ['early-queen', 'trades'],
        marks: ['b6b3', 'b6b7'],
        whyNot: [
          {
            san: 'e6',
            text: 'A blunder: Qxb7 wins a pawn and attacks the a8-rook. When White\'s queen reaches b3, b7 needs a guard first.',
          },
          {
            san: 'Qc7',
            alsoGood: true,
            text: 'Also good: the queen guards b7 from c7. ...Qb6 is more direct.',
          },
        ],
        deeper:
          'After Qxb6 axb6 your pawns look doubled, but the b6-pawn guards c5 and a5 and the a-file opens for your rook: a fine endgame for Black. That\'s why White usually avoids the trade.',
      },
      {
        san: 'Nc3',
        why: 'White develops and keeps the queens on.',
        ideas: ['development'],
        marks: ['c3d5:red'],
      },
      {
        san: 'e6',
        why: 'Now ...e6: b7 is safe, so develop the f8-bishop.',
        ideas: ['development'],
        marks: ['f8e7'],
      },
      {
        san: 'c5',
        why: 'White pushes your queen away and grabs space on the queenside.',
        ideas: ['space', 'tempo'],
        marks: ['c5b6:red'],
      },
      {
        san: 'Qc7',
        why: 'The queen goes to c7, where it still guards b7 and also looks at h2. The c5-pawn is now a target for ...b6.',
        ideas: ['tempo'],
        marks: ['c7h2', 'b7b6'],
        whyNot: [
          {
            san: 'Qxb3',
            text: 'Trading now helps White: axb3 and White\'s rook gets the a-file while your queenside is cramped by c5.',
          },
        ],
      },
    ],
  },
  {
    id: 'main-e3-cxd5',
    name: '4.e3 Bf5 5.cxd5 cxd5 6.Qb3',
    kind: 'branch',
    from: { line: 'main-e3', ply: 8 },
    often: 'sometimes',
    summary:
      'White trades on d5 and goes for b7: ...Qc8 guards it calmly, then ...e6 and ...Nc6 give a solid, symmetrical game.',
    plan:
      'The structure is the symmetrical Exchange Slav: nobody has a weak pawn. Develop with ...Be7 or ...Bd6, castle, and put a rook on the c-file. Your bishop on f5 is better than White\'s c1-bishop, which is still shut in by e3.',
    moves: [
      {
        san: 'cxd5',
        why: 'White trades in the centre to open the c-file.',
        marks: ['c4d5'],
      },
      {
        san: 'cxd5',
        why: 'Take back with the c-pawn: it keeps a pawn in the centre.',
        ideas: ['center'],
        marks: ['c6d5'],
      },
      {
        san: 'Qb3',
        why: 'The queen hits b7, and also d5 through the open diagonal.',
        ideas: ['early-queen'],
        marks: ['b3b7:red'],
      },
      {
        san: 'Qc8',
        why: 'The queen guards b7 from c8 and also looks down the c-file.',
        ideas: ['early-queen', 'half-open-file'],
        marks: ['c8b7', 'c8c1'],
        whyNot: [
          {
            san: 'Qb6',
            alsoGood: true,
            text: 'Playable: after Qxb6 axb6 the endgame is fine for you, just a little less comfortable than with queens on.',
          },
          {
            san: 'Nc6',
            text: 'Develops but forgets b7: Qxb7 and White wins a pawn and threatens your c6-knight and a8-rook.',
          },
        ],
      },
      {
        san: 'Nc3',
        why: 'White develops.',
        ideas: ['development'],
        marks: ['c3d5:red'],
      },
      {
        san: 'e6',
        why: 'With b7 safe, ...e6 frees the f8-bishop and supports d5.',
        ideas: ['development'],
        marks: ['e6d5', 'f8e7'],
      },
      {
        san: 'Bd2',
        why: 'White develops the bishop and connects the rooks.',
        ideas: ['development'],
      },
      {
        san: 'Nc6',
        why: 'The knight goes to its best square, eyeing b4 and d4.',
        ideas: ['development'],
        marks: ['c6b4', 'c6d4'],
      },
    ],
  },
  {
    id: 'main-qb3',
    name: '4.Qb3: the early queen',
    kind: 'branch',
    from: { line: 'main', ply: 6 },
    often: 'sometimes',
    summary:
      'White brings the queen to b3 at once: take on c4 so that the queen must recapture, and only then play ...Bf5, ...e6, ...Be7 and castle.',
    plan:
      'An equal, quiet position: your bishop is on f5 and your pawns have no weak points. Play ...Nb6 or ...Nd5 to use the centre, ...Qb6 or ...Qa5 to fight White\'s queen, and ...c5 to free your game.',
    moves: [
      {
        san: 'Qb3',
        why: 'The queen hits d5 and b7 at once.',
        ideas: ['early-queen'],
        marks: ['b3b7:red', 'b3d5:red'],
      },
      {
        san: 'dxc4',
        why: 'Take: White\'s queen has to spend another move to take back, and on c4 it no longer looks at b7.',
        ideas: ['tempo', 'early-queen'],
        marks: ['d5c4'],
        whyNot: [
          {
            san: 'Bf5',
            text: 'Natural, but it leaves b7 unguarded with White\'s queen already on b3: Qxb7 wins a pawn. See "4...Bf5? Leaving b7 to the queen".',
          },
          {
            san: 'e6',
            alsoGood: true,
            text: 'Also good: solid, but it shuts in your c8-bishop.',
          },
        ],
      },
      {
        san: 'Qxc4',
        why: 'White takes back. (4.Qc2 dxc4 5.Qxc4 leads to exactly the same position.)',
        marks: ['c4'],
      },
      {
        san: 'Bf5',
        why: 'Now the bishop comes out: b7 is no longer attacked.',
        ideas: ['bad-bishop', 'development'],
        marks: ['c8f5'],
      },
      {
        san: 'g3',
        why: 'White prepares a fianchetto.',
        ideas: ['fianchetto'],
        marks: ['f1g2:red'],
      },
      {
        san: 'e6',
        why: 'Frees the f8-bishop. Your light bishop is already outside the pawns.',
        ideas: ['development'],
        marks: ['f8e7'],
      },
      {
        san: 'Bg2',
        why: 'White\'s bishop looks down the long diagonal toward b7.',
        ideas: ['fianchetto'],
        marks: ['g2b7:red'],
      },
      {
        san: 'Be7',
        why: 'Develop and prepare castling.',
        ideas: ['development', 'castle'],
        marks: ['e8g8'],
      },
      {
        san: 'Nc3',
        why: 'White develops.',
        ideas: ['development'],
      },
      {
        san: 'Nbd7',
        why: 'The knight comes out; it can go to b6 to hit the queen.',
        ideas: ['development', 'tempo'],
        marks: ['d7b6', 'b6c4'],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'Your king is safe and every piece is out.',
        ideas: ['castle'],
        marks: ['e8g8'],
      },
    ],
  },
  {
    id: 'm-qb3-bf5',
    name: '4...Bf5? Leaving b7 to the queen',
    kind: 'trap',
    from: { line: 'main-qb3', ply: 7 },
    often: 'sometimes',
    summary:
      'Against 4.Qb3 you play the Slav\'s ...Bf5 by habit: the bishop has left c8, so Qxb7 wins a pawn and keeps hitting your pieces.',
    plan:
      'You are a pawn down. White\'s queen is far from home: develop with gain of time (...e6, ...Bb4, ...O-O) and aim for ...e5 and ...Rb8 to chase it. Next time: against an early Qb3, take on c4 first.',
    moves: [
      {
        san: 'Bf5',
        why: 'The usual Slav move, but with White\'s queen already on b3, the bishop was the only guard of b7.',
        mistake: true,
        marks: ['b3b7:red'],
      },
      {
        san: 'Qxb7',
        why: 'White takes the pawn and attacks the a8-rook.',
        marks: ['b3b7', 'b7a8:red'],
      },
      {
        san: 'Nbd7',
        why: 'The knight steps aside so that your queen guards the a8-rook. But the c6-pawn is still hanging.',
        marks: ['d7b8'],
      },
      {
        san: 'Nc3',
        why: 'White develops, adding pressure on d5.',
        ideas: ['development'],
        marks: ['c3d5:red'],
      },
      {
        san: 'e5',
        why: 'The best try: open the centre while White\'s queen is far away on b7.',
        ideas: ['counter-center'],
        marks: ['e5d4'],
      },
    ],
  },
  {
    id: 'main-qc2',
    name: '4.Qc2: the queen guards e4',
    kind: 'branch',
    from: { line: 'main', ply: 6 },
    often: 'sometimes',
    summary:
      'White puts the queen on c2 to stop ...Bf5: take on c4, and after Qxc4 your bishop comes to f5 with gain of time; then ...Nbd7, ...e6, ...Be7 and castle.',
    plan:
      'The same calm position as against 4.Qb3: your bishop is out, your pawns are solid. Next: ...Nb6 or ...Nd5, ...Qb6 or ...a5, and the ...c5 break.',
    moves: [
      {
        san: 'Qc2',
        why: 'The queen stops ...Bf5 for now (the bishop would face the queen on c2) and supports e4.',
        ideas: ['early-queen'],
        marks: ['c2f5:red', 'c2e4:red'],
      },
      {
        san: 'dxc4',
        why: 'Take: the queen must take back on c4, and then f5 is free for your bishop.',
        ideas: ['tempo'],
        marks: ['d5c4'],
        whyNot: [
          {
            san: 'g6',
            alsoGood: true,
            text: 'Also good (the Schlechter idea: ...g6 and ...Bg7). Fine, but a different kind of game from the rest of your Slav.',
          },
        ],
      },
      {
        san: 'Qxc4',
        why: 'White wins the pawn back.',
        marks: ['c4'],
      },
      {
        san: 'Bf5',
        why: 'The bishop comes out in front of the pawns, as always in the Slav.',
        ideas: ['bad-bishop', 'development'],
        marks: ['c8f5'],
      },
      {
        san: 'Nc3',
        why: 'White develops and thinks of e4.',
        ideas: ['development'],
        marks: ['e2e4:red'],
      },
      {
        san: 'Nbd7',
        why: 'Develops and gets ready for ...Nb6 to hit the queen.',
        ideas: ['development', 'tempo'],
        marks: ['d7b6'],
      },
      {
        san: 'g3',
        why: 'White fianchettoes.',
        ideas: ['fianchetto'],
      },
      {
        san: 'e6',
        why: 'Frees your dark bishop.',
        ideas: ['development'],
        marks: ['f8e7'],
      },
      {
        san: 'Bg2',
        why: 'White\'s bishop goes to the long diagonal.',
        ideas: ['fianchetto'],
        marks: ['g2b7:red'],
      },
      {
        san: 'Be7',
        why: 'Develop and prepare castling.',
        ideas: ['development', 'castle'],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'You castle too: an equal, healthy position.',
        ideas: ['castle'],
        marks: ['e8g8'],
      },
    ],
  },
  {
    id: 'main-cxd5',
    name: '4.cxd5: into the Exchange Slav',
    kind: 'branch',
    from: { line: 'main', ply: 6 },
    often: 'common',
    summary:
      'White trades on d5 after 3...Nf6: take back with the c-pawn and you have the Exchange Slav; develop with ...Nc6, ...Bf5 and ...e6.',
    plan:
      'This is the Exchange Slav, which has its own lines in this course. The symmetrical plan: ...Bd6 or ...Be7, castle, a rook to c8, and keep b7 guarded whenever White\'s queen can reach b3.',
    moves: [
      {
        san: 'cxd5',
        why: 'White trades on d5 to get a symmetrical, quiet position.',
        marks: ['c4d5'],
      },
      {
        san: 'cxd5',
        why: 'Take back with the c-pawn: it keeps a pawn in the centre and opens the c-file for both sides.',
        ideas: ['center', 'half-open-file'],
        marks: ['c6d5'],
      },
      {
        san: 'Nc3',
        why: 'White develops.',
        ideas: ['development'],
        marks: ['c3d5:red'],
      },
      {
        san: 'Nc6',
        why: 'The knight\'s best square: it eyes d4 and b4 and keeps the c-file closed for now.',
        ideas: ['development'],
        marks: ['c6d4', 'c6b4'],
      },
      {
        san: 'Bf4',
        why: 'White\'s bishop comes out before e3.',
        ideas: ['development'],
      },
      {
        san: 'Bf5',
        why: 'Copy White: your bishop comes out before ...e6.',
        ideas: ['bad-bishop', 'development'],
        marks: ['c8f5'],
      },
      {
        san: 'e3',
        why: 'White opens the f1-bishop.',
        ideas: ['development'],
      },
      {
        san: 'e6',
        why: 'Now ...e6: your bishop is already out.',
        ideas: ['development'],
        marks: ['f8d6'],
      },
    ],
  },
];
