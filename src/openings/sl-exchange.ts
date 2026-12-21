// The Slav Defence: the Exchange Slav (3.cxd5), 3.Nc3, 3.e3 and White's other 3rd moves.
// See slav.ts. Every line is checked with Stockfish.
import type { Line } from './types.ts';

export const exchangeLines: Line[] = [
  // ---------------------------------------------------------------- The Exchange Slav
  {
    id: 'exch-main',
    name: '3.cxd5: the Exchange Slav',
    kind: 'branch',
    from: { line: 'main', ply: 4 },
    often: 'common',
    summary:
      'White trades on d5 at once and gets a symmetrical, quiet position: you copy White\'s set-up with ...Nf6, ...Nc6, ...Bf5 BEFORE ...e6, keep an eye on b7, and fight for the open c-file with ...Rc8.',
    moves: [
      {
        san: 'cxd5',
        why: 'White trades the c-pawn for your d-pawn. Many club players choose this because it looks safe and simple: the position becomes very symmetrical.',
        ideas: ['center'],
        marks: ['c4d5'],
        deeper:
          'Your Caro-Kann has the same idea: 1.e4 c6 2.d4 d5 3.exd5 cxd5, the Exchange Variation. There White\'s pawn left e4; here it leaves c4. The result is different: here BOTH c-files open, the pawns are almost a mirror image (a, b, d, e, f, g, h for both sides) and nobody has a weakness. A quiet game, where the better-placed pieces win.',
      },
      {
        san: 'cxd5',
        why: 'Take back with the c-pawn: your pawn stays on d5, in the centre. The c-file is now open for both sides.',
        ideas: ['center', 'half-open-file'],
        marks: ['c6d5', 'c8c1'],
        deeper:
          'The c-file is the only open file in this structure, so it is the most important file on the board. Later, the side whose rook stands on c8 (or c1) first often controls the game. Keep that in mind: ...Rc8 is one of your key moves.',
      },
      {
        san: 'Nc3',
        why: 'White develops and hits d5 a second time.',
        ideas: ['development'],
        marks: ['c3d5:red'],
      },
      {
        san: 'Nf6',
        why: 'You develop and guard d5 again: now the knight and your queen both guard it, against White\'s one attacker.',
        ideas: ['development'],
        marks: ['f6d5', 'd8d5'],
      },
      {
        san: 'Nf3',
        why: 'White develops the other knight and covers e5.',
        ideas: ['development'],
        deeper:
          'Move orders: 4.Nf3 Nf6 5.Nc3 is the same position. White can also start with 4.Bf4 or 5.Bf4 (the London-style move order): see "5.Bf4 and 7.Qb3: the London-style Exchange".',
      },
      {
        san: 'Nc6',
        why: 'Your second knight comes out and hits d4. In a symmetrical position, the side that develops faster is the one that will be better: just copy White and develop.',
        ideas: ['development'],
        marks: ['c6d4', 'c6e5'],
        whyNot: [
          {
            san: 'Bf5',
            alsoGood: true,
            text: 'Playable (the engine finds it only a little worse), but awkward: Qb3 hits b7 and d5 at once, and you have to go back with ...Bc8. Develop the knight first: then ...Bf5 next move, when ...Na5 or ...Bb4 can answer Qb3.',
          },
          {
            san: 'e6',
            alsoGood: true,
            text: 'Solid and fine, but it shuts your light bishop in behind the e6-pawn for good. The Slav rule, as in your Caro-Kann: bishop out first, then ...e6.',
          },
        ],
      },
      {
        san: 'Bf4',
        why: 'White\'s dark bishop goes outside the pawn chain to f4, where it watches b8, c7 and e5.',
        ideas: ['development'],
        marks: ['f4b8:red', 'f4c7:red'],
      },
      {
        san: 'Bf5',
        why: 'Your light bishop does the same: out to f5 BEFORE ...e6, exactly as in your Caro-Kann. It\'s a mirror image now.',
        ideas: ['development', 'bad-bishop'],
        marks: ['c8f5', 'f5b1'],
        deeper:
          'Your pawns will stand on d5 and e6, both light squares. A light bishop behind them would be a "bad bishop", blocked by its own pawns. On f5 it is outside the chain and active. Notice the price: c8 is now empty, so nothing guards b7 any more. That is why White\'s queen likes b3 in these lines.',
      },
      {
        san: 'e3',
        why: 'White opens the diagonal for the f1-bishop and backs up d4.',
        ideas: ['development'],
        marks: ['f1b5:red'],
      },
      {
        san: 'e6',
        why: 'Now the wall: ...e6 backs up d5 and frees your f8-bishop, which can go to b4, d6 or e7.',
        ideas: ['development'],
        marks: ['e6d5', 'f8b4'],
        whyNot: [
          {
            san: 'Nh5',
            alsoGood: true,
            text: 'Also good: the knight chases the f4-bishop and you get the bishop pair. But your knight goes to the edge; ...e6 is the calm, normal move.',
          },
        ],
      },
      {
        san: 'Bb5',
        why: 'White pins your c6-knight against your king. The idea: Ne5 and Qa4 next, piling up on c6, where the pinned knight can\'t move.',
        ideas: ['pin'],
        marks: ['b5e8:red', 'f3e5:red', 'd1a4:red'],
        deeper:
          'White\'s other main move here is 8.Qb3, hitting b7: see "8.Qb3: the queen hits b7".',
      },
      {
        san: 'Nd7',
        why: 'The knight steps back to guard e5, so White\'s knight can\'t jump there. That takes the sting out of the pin: White needs Ne5 to pile up on c6.',
        ideas: ['pin', 'prophylaxis'],
        marks: ['d7e5', 'f3e5:red'],
        whyNot: [
          {
            san: 'Be7',
            text: 'Natural, but 9.Ne5! attacks the pinned c6-knight, and after ...O-O 10.Bxc6 bxc6 11.Nxc6 White wins a pawn and hits your queen and e7-bishop. Against a pin, first stop the piece that wants to attack the pinned one.',
          },
          {
            san: 'Bb4',
            alsoGood: true,
            text: 'Also good: you pin White\'s c3-knight back. ...Nd7 is the safer move because it stops Ne5 for good.',
          },
        ],
      },
      {
        san: 'Qa4',
        why: 'White adds the queen to the pin: now c6 is attacked by the queen and only waits for more.',
        ideas: ['pin'],
        marks: ['a4c6:red', 'b5c6:red'],
      },
      {
        san: 'Rc8',
        why: 'Your rook takes the open c-file and guards c6 a second time. Now the knight on c6 is safe, and your rook is on the best file of the board.',
        ideas: ['half-open-file'],
        marks: ['c8c6', 'c8c1'],
        whyNot: [
          {
            san: 'Qb6',
            alsoGood: true,
            text: 'Also playable: the queen guards c6 and hits b2. ...Rc8 is simpler: the rook belongs on the c-file anyway.',
          },
        ],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
      },
      {
        san: 'Be7',
        why: 'Your last minor piece develops, and your king can castle next move.',
        ideas: ['development'],
        marks: ['e8g8'],
        whyNot: [
          {
            san: 'a6',
            alsoGood: true,
            text: 'Also good: you ask the bishop at once. After Bxc6 Rxc6 your rook stands well, but White has traded a bishop for a knight. ...Be7 first gets your king safe.',
          },
        ],
      },
      {
        san: 'Rac1',
        why: 'White\'s rook comes to the c-file too: in this structure everyone wants the c-file.',
        ideas: ['half-open-file'],
        marks: ['c1c6:red'],
      },
      {
        san: 'O-O',
        why: 'You castle. Your king is safe, your pieces are out, and the c6-knight is guarded twice.',
        ideas: ['castle'],
      },
    ],
    plan:
      'A quiet, equal position. Ask White\'s bishop with ...a6 (if Bxc6, take back with the rook or the b-pawn), and bring the queen to b6 to hit b2 and double on the c-file. Trade rooks on the c-file when White doubles there: an equal endgame is a fine result for Black. Watch two things: b7 (no ...Bf5 leaving it alone while White\'s queen looks at it) and e5 (keep the d7-knight there until White\'s knight can\'t use e5).',
  },
  {
    id: 'exch-qb3',
    name: '8.Qb3: the queen hits b7',
    kind: 'branch',
    from: { line: 'exch-main', ply: 14 },
    often: 'common',
    summary:
      'White\'s queen attacks b7, which lost its guard when your bishop went to f5. You block the b-file with ...Bb4: the bishop also pins the c3-knight, and you end up with the open c-file.',
    moves: [
      {
        san: 'Qb3',
        why: 'The queen attacks b7: your bishop left c8, so nothing guards it any more. It also looks at d5.',
        ideas: ['early-queen'],
        marks: ['b3b7:red', 'b3d5:red'],
      },
      {
        san: 'Bb4',
        why: 'The bishop steps between: the queen on b3 no longer sees b7. And from b4 the bishop pins White\'s c3-knight to the king.',
        ideas: ['pin', 'development'],
        marks: ['b4c3', 'b3b7:red', 'b4'],
        whyNot: [
          {
            san: 'Be7',
            text: 'It forgets b7: Qxb7 takes the pawn and attacks your c6-knight, and Bb5+ follows. See "8...Be7? Forgetting b7".',
          },
          {
            san: 'Rb8',
            text: 'A blunder: the f4-bishop sees b8, and Bxb8 wins your rook. See "8...Rb8?? The f4-bishop sees b8".',
          },
          {
            san: 'Qb6',
            alsoGood: true,
            text: 'Also fine: you guard b7 and offer a queen trade. After Qxb6 axb6 your pawns are doubled, but the a-file opens for your rook. ...Bb4 keeps the pawns healthy.',
          },
        ],
        deeper:
          'This is the main idea against Qb3 in the whole Slav: when b7 hangs, look for a piece that can stand in the way on the b-file (...Bb4, ...Na5 hitting the queen), or a queen move that guards it (...Qb6, ...Qc7, ...Qd7). Only when nothing else works, the bishop goes back to c8.',
      },
      {
        san: 'Bb5',
        why: 'White pins your c6-knight in return.',
        ideas: ['pin'],
        marks: ['b5e8:red'],
      },
      {
        san: 'O-O',
        why: 'Castle: your king steps out of the pin, so the c6-knight is free again.',
        ideas: ['castle', 'pin'],
        marks: ['e8g8'],
        whyNot: [
          {
            san: 'Bxc3+',
            alsoGood: true,
            text: 'Also good: you take first and give White doubled pawns after bxc3. Castling first is simpler: your king leaves the pin.',
          },
        ],
      },
      {
        san: 'Bxc6',
        why: 'White trades the bishop for your knight.',
        ideas: ['trades'],
      },
      {
        san: 'Bxc3+',
        why: 'First take on c3 with check: White must take back before saving anything.',
        ideas: ['trades'],
        marks: ['b4c3'],
        whyNot: [
          {
            san: 'bxc6',
            text: 'A blunder: the c6-knight was the only guard of your b4-bishop, and Qxb4 takes it. Take on c3 first, with check.',
          },
        ],
      },
      {
        san: 'Qxc3',
        why: 'White takes back with the queen, so the pawns stay healthy.',
      },
      {
        san: 'Rc8',
        why: 'The rook comes to the open c-file and attacks the bishop on c6.',
        ideas: ['half-open-file'],
        marks: ['c8c6'],
        whyNot: [
          {
            san: 'bxc6',
            alsoGood: true,
            text: 'Also playable, but your pawns are weaker (c6 and a7 are loose). ...Rc8 takes back on c6 with the rook, which then stands on the open file.',
          },
        ],
      },
      {
        san: 'Qb4',
        why: 'White\'s queen keeps an eye on b7 and on your f8-rook.',
        marks: ['b4b7:red'],
      },
      {
        san: 'Rxc6',
        why: 'Take the bishop. Your rook now stands on the open c-file, and both sides have the same material.',
        ideas: ['half-open-file'],
        marks: ['c6c1'],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
      },
      {
        san: 'Qb6',
        why: 'The queen guards b7 and offers a trade. In the endgame your rook on c6 will be the most active piece.',
        ideas: ['trades'],
        marks: ['b6b7', 'b6b4'],
      },
      {
        san: 'Qxb6',
        why: 'White trades queens.',
        ideas: ['trades'],
      },
      {
        san: 'Rxb6',
        why: 'Take back with the rook: it hits b2 at once.',
        marks: ['b6b2'],
      },
    ],
    plan:
      'A calm endgame where your rooks are a little more active: bring the other rook to c8, hit b2 and the c-file, and play ...Ne4 or ...Nd7 to keep White\'s knight off e5. The engine sees you slightly better; it\'s a solid, easy position to play.',
  },
  {
    id: 'exch-bf4',
    name: '5.Bf4 and 7.Qb3: the London-style Exchange',
    kind: 'branch',
    from: { line: 'exch-main', ply: 8 },
    often: 'common',
    summary:
      'White plays Bf4 and e3 before Nf3, then hits b7 with Qb3: you answer with ...Na5, hitting the queen, and after Qa4+ Bd7 Qc2 your rook comes to c8.',
    moves: [
      {
        san: 'Bf4',
        why: 'The London-style move order: the bishop goes to f4 before the knight comes to f3. White can also play it a move earlier: 4.Bf4 Nc6 5.e3 Nf6 6.Nc3 is the same position as here.',
        ideas: ['development'],
        marks: ['f4b8:red'],
      },
      {
        san: 'Nc6',
        why: 'Develop and hit d4, just as in the main line.',
        ideas: ['development'],
        marks: ['c6d4'],
      },
      {
        san: 'e3',
        why: 'White backs up d4 and opens the f1-bishop.',
        ideas: ['development'],
      },
      {
        san: 'Bf5',
        why: 'Your bishop comes out before ...e6, as always in the Slav.',
        ideas: ['development', 'bad-bishop'],
        marks: ['c8f5'],
        whyNot: [
          {
            san: 'e6',
            alsoGood: true,
            text: 'Solid, but your bishop stays inside. Out first, then ...e6.',
          },
        ],
      },
      {
        san: 'Qb3',
        why: 'With the knight still on g1, White goes for b7 at once.',
        ideas: ['early-queen'],
        marks: ['b3b7:red'],
        deeper:
          'If White plays 7.Nf3 instead, you play 7...e6 and you are back in "3.cxd5: the Exchange Slav".',
      },
      {
        san: 'Na5',
        why: 'The knight attacks the queen and chases it off the b-file before it can take on b7.',
        ideas: ['tempo', 'early-queen'],
        marks: ['a5b3', 'b3b7:red'],
        whyNot: [
          {
            san: 'Qb6',
            alsoGood: true,
            text: 'Also fine: you offer the queen trade. After Qxb6 axb6 the a-file opens for your rook, but your b-pawns are doubled. ...Na5 keeps the pawns healthy.',
          },
          {
            san: 'Bc8',
            text: 'Back home: b7 is safe, but you have lost two moves and White can play Nb5 with ideas on c7. Better to hit the queen.',
          },
        ],
      },
      {
        san: 'Qa4+',
        why: 'The queen moves away with check and attacks your knight on a5.',
        marks: ['a4e8:red', 'a4a5:red'],
      },
      {
        san: 'Bd7',
        why: 'Block the check with the bishop, which now attacks the queen. Your knight on a5 is guarded by your queen.',
        ideas: ['tempo'],
        marks: ['d7a4', 'd8a5'],
        whyNot: [
          {
            san: 'Nc6',
            alsoGood: true,
            text: 'Also fine: the knight blocks and goes back. But ...Bd7 attacks the queen again: White has to move it a third time.',
          },
        ],
      },
      {
        san: 'Qc2',
        why: 'The queen goes back to safety on c2, on the c-file.',
        marks: ['c2c8:red'],
        deeper:
          'The queen has moved three times and ended up on c2. You have used two knight moves and a bishop move, and your pieces are fine where they stand: nobody won anything. White must not take the a5-knight: Qxa5?? Qxa5, as your queen guards it.',
      },
      {
        san: 'Rc8',
        why: 'The rook takes the c-file, against White\'s queen.',
        ideas: ['half-open-file'],
        marks: ['c8c2'],
      },
      {
        san: 'Nf3',
        why: 'White develops the last knight.',
        ideas: ['development'],
      },
      {
        san: 'e6',
        why: 'Now the wall, which also opens your f8-bishop.',
        ideas: ['development'],
        marks: ['f8b4'],
      },
      {
        san: 'Bd3',
        why: 'White develops the bishop and gets ready to castle.',
        ideas: ['development'],
      },
      {
        san: 'Bb4',
        why: 'The bishop pins the c3-knight, so White\'s queen on c2 is less safe on the c-file.',
        ideas: ['pin', 'development'],
        marks: ['b4c3', 'c8c2'],
      },
    ],
    plan:
      'Castle, then play on the c-file: ...Bxc3 and ...Nc4 (hitting b2 and e3) are your ideas. Your a5-knight can come back via c4 or c6. White wants to castle and play Ne5. The engine calls it equal.',
  },

  // ---------------------------------------------------------------- Exchange Slav: traps
  {
    id: 'exch-qxd5',
    name: '9.Qxd5?? The f6-knight guards d5',
    kind: 'trap',
    from: { line: 'exch-bf4', ply: 14 },
    often: 'sometimes',
    summary:
      'After 7.Qb3 Na5 White checks on b5 instead of a4, and when ...Bd7 hits the queen it runs to d5 grabbing a pawn: but your f6-knight guards d5, and you win the queen for a knight.',
    moves: [
      {
        san: 'Qb5+',
        why: 'White checks from b5 instead of a4. Not a mistake yet.',
        marks: ['b5e8:red'],
      },
      {
        san: 'Bd7',
        why: 'Block the check with the bishop, which attacks the queen.',
        ideas: ['tempo'],
        marks: ['d7b5'],
      },
      {
        san: 'Qxd5',
        why: 'The queen escapes and grabs a pawn at the same time, or so White thinks: your knight on f6 guards d5.',
        mistake: true,
        marks: ['f6d5'],
      },
      {
        san: 'Nxd5',
        why: 'Take the queen.',
        marks: ['f6d5'],
      },
      {
        san: 'Nxd5',
        why: 'White takes the knight back. White has a knight and a pawn for the queen.',
      },
      {
        san: 'e6',
        why: 'Chase the knight away with a pawn and open your f8-bishop.',
        ideas: ['tempo', 'development'],
        marks: ['e6d5'],
      },
      {
        san: 'Nc3',
        why: 'The knight goes back.',
      },
      {
        san: 'Bb4',
        why: 'Develop with a pin: your bishop pins the knight to White\'s king.',
        ideas: ['pin', 'development'],
        marks: ['b4c3'],
      },
    ],
    plan:
      'You are a queen for a knight up. Castle, put a rook on the c-file and trade pieces: every trade brings you closer to a won endgame. The lesson for both sides: before a piece goes to a square, count who guards it.',
  },
  {
    id: 'exch-be7',
    name: '8...Be7? Forgetting b7',
    kind: 'trap',
    from: { line: 'exch-qb3', ply: 15 },
    often: 'common',
    summary:
      'After 8.Qb3 the quiet ...Be7 leaves b7 alone: Qxb7 wins the pawn, and Bb5+ follows, so your king can\'t castle.',
    moves: [
      {
        san: 'Be7',
        why: 'A calm developing move, but your bishop on f5 has left c8, and nothing guards b7 against the queen on b3.',
        mistake: true,
        marks: ['b3b7:red'],
      },
      {
        san: 'Qxb7',
        why: 'White takes the pawn and attacks your c6-knight.',
        marks: ['b7c6:red', 'b7a8:red'],
      },
      {
        san: 'Na5',
        why: 'The knight steps away and hits the queen.',
        marks: ['a5b7'],
      },
      {
        san: 'Bb5+',
        why: 'White checks. Your king has to move: blocking with ...Nd7 loses even more, because the queen is still next to your a8-rook.',
        marks: ['b5e8:red'],
      },
      {
        san: 'Kf8',
        why: 'The king steps aside. It can no longer castle, and you are a pawn down.',
        marks: ['a5b7'],
      },
    ],
    plan:
      'White\'s queen steps back to a6 or c7 next. You are a pawn down and your king can\'t castle: bring the h8-rook out with ...h6 and ...Kg8 (or ...g6 and ...Kg7), and use the c-file. White is clearly better. The lesson: after ...Bf5, every time White\'s queen can reach b3, ask who guards b7. Here ...Bb4 was the answer.',
  },
  {
    id: 'exch-rb8',
    name: '8...Rb8?? The f4-bishop sees b8',
    kind: 'trap',
    from: { line: 'exch-qb3', ply: 15 },
    often: 'sometimes',
    summary:
      'Guarding b7 with ...Rb8 is the first idea that comes to mind, but White\'s bishop on f4 looks straight down the diagonal to b8: Bxb8 wins the rook.',
    moves: [
      {
        san: 'Rb8',
        why: 'The rook guards b7. But look at the diagonal from f4: e5, d6, c7, b8 are all empty.',
        mistake: true,
        marks: ['f4b8:red'],
      },
      {
        san: 'Bxb8',
        why: 'White\'s bishop takes the rook.',
        marks: ['f4b8:red'],
      },
      {
        san: 'Qxb8',
        why: 'You take back, but you have lost a rook for a bishop (the "exchange").',
      },
    ],
    plan:
      'You are an exchange down: play on with ...Bb4, ...O-O and active pieces, but White is much better. The lesson, one of the most common at club level: before you put a piece on a square, look along every line that leads there (files, ranks AND diagonals) for an enemy piece.',
  },

  // ---------------------------------------------------------------- 3.Nc3
  {
    id: 'three-nc3',
    name: '3.Nc3: with e3 and the Qb3 trick',
    kind: 'branch',
    from: { line: 'main', ply: 4 },
    often: 'common',
    summary:
      'White develops the queen\'s knight first and plays e3. Your bishop comes to f5, and if White trades on d5 and plays Qb3, b7 and d5 are both hit: the simplest answer is ...Bc8, back home.',
    moves: [
      {
        san: 'Nc3',
        why: 'White develops and adds a second attacker on d5.',
        ideas: ['development'],
        marks: ['c3d5:red'],
      },
      {
        san: 'Nf6',
        why: 'Develop and guard d5 again.',
        ideas: ['development'],
        marks: ['f6d5'],
        deeper:
          'If White now plays 4.Nf3, you are in the main line. 4.cxd5 cxd5 leads to the Exchange Slav (see "3.cxd5: the Exchange Slav"), and 4.Bg5 is another try: see "4.Bg5: the bishop pins".',
      },
      {
        san: 'e3',
        why: 'White backs up d4, but the c1-bishop is now shut in behind the e3-pawn.',
        ideas: ['bad-bishop'],
        marks: ['e3d4', 'c1'],
      },
      {
        san: 'Bf5',
        why: 'Your bishop comes out at once, before ...e6. With White\'s bishop shut in, yours is the better one.',
        ideas: ['development', 'bad-bishop'],
        marks: ['c8f5'],
        whyNot: [
          {
            san: 'a6',
            alsoGood: true,
            text: 'Also good: a different system, with ...b5 ideas, which strong players like. ...Bf5 keeps your usual Slav set-up.',
          },
          {
            san: 'e6',
            alsoGood: true,
            text: 'Solid (this is the Semi-Slav), but your light bishop is shut in. Keep it for later; the Slav idea is bishop first.',
          },
        ],
        deeper:
          'If White plays 5.Nf3, you answer 5...e6 and reach a normal Slav position with ...Bf5 and ...e6. The line here shows White\'s sharpest try: trading on d5 and going for b7.',
      },
      {
        san: 'cxd5',
        why: 'White trades first, so that d5 is guarded only by your knight.',
        marks: ['c4d5'],
      },
      {
        san: 'cxd5',
        why: 'Take back with the pawn and keep a pawn in the centre.',
        ideas: ['center'],
      },
      {
        san: 'Qb3',
        why: 'The trick: the queen attacks b7 (no longer guarded by your bishop) and d5 (now attacked twice, by the knight and the queen).',
        ideas: ['early-queen'],
        marks: ['b3b7:red', 'b3d5:red', 'c3d5:red'],
      },
      {
        san: 'Bc8',
        why: 'The bishop goes back and guards b7 again. You lose two moves, but White\'s queen on b3 is not well placed either, and you have no weakness.',
        ideas: ['prophylaxis'],
        marks: ['f5c8', 'c8b7'],
        whyNot: [
          {
            san: 'Qb6',
            text: 'The natural reply, but it loses a pawn: Nxd5! takes and attacks your queen, and if ...Qxb3, Nxf6+ comes with check before White takes back. See "6...Qb6? The knight takes with a threat".',
          },
          {
            san: 'Nc6',
            alsoGood: true,
            text: 'Also good, and bolder: you offer b7. After Qxb7 Bd7 Qb3 Rb8 (or ...e5) White\'s queen has used many moves and your pieces are very active. The engine likes it, but you must know the follow-up.',
          },
          {
            san: 'Qc7',
            text: 'Same problem as ...Qb6: Nxd5 takes the pawn, because your knight on f6 is the only guard and Nxf6+ would come with check.',
          },
        ],
        deeper:
          'Going back looks shameful, but count what each side has: you have no weak pawn, and White\'s bishop on c1 is still locked in by its own e3-pawn. A beginner\'s rule worth keeping: when a pawn is attacked twice and you can\'t guard it well, a calm retreat is better than a fancy move that loses it.',
      },
      {
        san: 'Nf3',
        why: 'White develops the king\'s knight.',
        ideas: ['development'],
      },
      {
        san: 'e6',
        why: 'Now the wall: d5 is guarded twice and the f8-bishop can come out. Your light bishop will come out later via d7 or, after ...b6, via b7.',
        ideas: ['development'],
        marks: ['e6d5', 'f8d6'],
      },
      {
        san: 'Bd3',
        why: 'White develops and aims at your kingside.',
        ideas: ['development'],
        marks: ['d3h7:red'],
      },
      {
        san: 'Nc6',
        why: 'Develop and hit d4. Now b7 is no longer your worry: the queen on b3 sees only a guarded pawn.',
        ideas: ['development'],
        marks: ['c6d4'],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
      },
      {
        san: 'Bd6',
        why: 'Your bishop develops and gets your king ready to castle.',
        ideas: ['development', 'castle'],
        marks: ['e8g8'],
      },
    ],
    plan:
      'Castle, then bring the light bishop out with ...Bd7 or ...b6 and ...Bb7. Put a rook on c8 against White\'s queen on the c-file. Your structure is the same as in the Exchange Slav: solid, with the open c-file to fight for. The engine sees White a little better, which is normal for Black.',
  },
  {
    id: 'three-bg5',
    name: '4.Bg5: the bishop pins',
    kind: 'branch',
    from: { line: 'three-nc3', ply: 6 },
    often: 'sometimes',
    summary:
      'White pins your f6-knight. You jump to e4, attacking the g5-bishop and the c3-knight at once; after the knights trade, ...h6 chases the bishop and you have a comfortable game.',
    moves: [
      {
        san: 'Bg5',
        why: 'White pins your knight against the queen, aiming to take on f6 and win d5.',
        ideas: ['pin'],
        marks: ['g5d8:red', 'g5f6:red'],
      },
      {
        san: 'Ne4',
        why: 'The knight jumps out of the pin and attacks TWO things: the bishop on g5 and the knight on c3. White has to look after both.',
        ideas: ['tempo', 'pin'],
        marks: ['e4g5', 'e4c3'],
        whyNot: [
          {
            san: 'Bf5',
            alsoGood: true,
            text: 'Playable too, but after Bxf6 your pawns get broken (exf6 or gxf6). ...Ne4 hits the bishop first and avoids that.',
          },
          {
            san: 'dxc4',
            alsoGood: true,
            text: 'Also good (the engine\'s favourite): you grab c4 and try to keep it with ...b5. But it gets sharp fast. ...Ne4 is simpler.',
          },
        ],
      },
      {
        san: 'Nxe4',
        why: 'White trades knights, the safest way to deal with both threats.',
        ideas: ['trades'],
        deeper:
          '5.Bf4 is also common: then ...Qa5 hits the c3-knight a second time and eyes the queenside. And watch White\'s careless moves: 5.e3?? leaves the bishop on g5 hanging (see "5.e3?? The bishop on g5 hangs").',
      },
      {
        san: 'dxe4',
        why: 'Take back with the pawn. Your new e4-pawn takes the f3 and d3 squares from White\'s pieces.',
        marks: ['e4f3', 'e4d3'],
      },
      {
        san: 'Qd2',
        why: 'White guards d4 and gets ready to castle long.',
        marks: ['d2d4'],
        deeper:
          'Careful, White: 6.e3?? loses the bishop to ...Qa5+, which checks the king and hits the bishop on g5 at once.',
      },
      {
        san: 'h6',
        why: 'Ask the bishop: it has to decide where to go, and it will never come back to the pin.',
        ideas: ['tempo'],
        marks: ['h6g5'],
      },
      {
        san: 'Bf4',
        why: 'The bishop moves to f4, where it watches e5.',
      },
      {
        san: 'Nd7',
        why: 'The last knight develops and gets ready for ...e5, your central break.',
        ideas: ['development', 'pawn-break'],
        marks: ['e7e5', 'd7e5'],
      },
    ],
    plan:
      'Play ...e5 to open the centre, or ...Nf6 and ...Bf5 to protect your e4-pawn. Then ...e6 or ...e5 and castle. The engine calls it equal; your pawn on e4 cramps White\'s kingside development.',
  },
  {
    id: 'three-bg5-e3',
    name: '5.e3?? The bishop on g5 hangs',
    kind: 'trap',
    from: { line: 'three-bg5', ply: 8 },
    often: 'sometimes',
    summary:
      'After 4.Bg5 Ne4 your knight attacks the g5-bishop. If White plays a "normal" move like 5.e3, ...Nxg5 just takes it.',
    moves: [
      {
        san: 'e3',
        why: 'A normal developing move. But White forgot what ...Ne4 attacked: the bishop on g5 has no guard.',
        mistake: true,
        marks: ['e4g5'],
        deeper:
          'Any move that doesn\'t look after g5 loses the bishop (5.Nf3 would guard it). Ask after each of your opponent\'s moves: what does this piece attack now?',
      },
      {
        san: 'Nxg5',
        why: 'Take the bishop. You are a whole piece up.',
        marks: ['e4g5'],
      },
    ],
    plan:
      'You are a piece up. Develop with ...e6, ...Be7 or ...Bb4, castle, and trade pieces. Your knight on g5 can come back to e6 or f7 later: it is safe on g5 for now (h4 can chase it, so watch that).',
  },
  {
    id: 'three-nc3-qb6',
    name: '6...Qb6? The knight takes with a threat',
    kind: 'trap',
    from: { line: 'three-nc3', ply: 11 },
    often: 'common',
    summary:
      'After 3.Nc3 Nf6 4.e3 Bf5 5.cxd5 cxd5 6.Qb3, offering a queen trade with ...Qb6 looks like the Slav move, but Nxd5! wins a pawn: if ...Qxb3, Nxf6+ comes with check first.',
    moves: [
      {
        san: 'Qb6',
        why: 'It looks natural: you guard b7 and offer to trade queens. But d5 is attacked twice and guarded only once, and the knight on c3 can take it with a threat.',
        mistake: true,
        marks: ['c3d5:red', 'b3d5:red'],
      },
      {
        san: 'Nxd5',
        why: 'The knight takes d5 and attacks your queen on b6.',
        marks: ['d5b6:red', 'd5f6:red'],
      },
      {
        san: 'Qxb3',
        why: 'You take the queen, hoping for axb3 Nxd5. But White doesn\'t have to take back at once.',
        marks: ['b6b3'],
        deeper:
          'If you take the knight instead (...Nxd5), Qxd5 and White is simply a pawn up. There is no good way out.',
      },
      {
        san: 'Nxf6+',
        why: 'First the knight takes your knight WITH CHECK. A move that checks comes before everything else: you must answer it.',
        marks: ['f6e8:red'],
      },
      {
        san: 'gxf6',
        why: 'You must take back (or move the king).',
      },
      {
        san: 'axb3',
        why: 'Now White takes back the queen. White is a pawn up, and your kingside pawns are broken.',
        marks: ['f7', 'f6', 'h7'],
      },
    ],
    plan:
      'You are a pawn down with weak pawns: hard, but not lost. Use the open g-file (...Rg8) and the bishop pair if you get it. The lesson: before offering a trade, check what the opponent\'s pieces can take WITH A THREAT. Here ...Bc8 was the calm answer.',
  },

  // ---------------------------------------------------------------- 3.e3
  {
    id: 'three-e3',
    name: '3.e3: White shuts in the bishop',
    kind: 'branch',
    from: { line: 'main', ply: 4 },
    often: 'common',
    summary:
      'White plays a quiet e3, locking in the c1-bishop. You answer 3...Bf5 at once, the best moment for it, then ...e6, ...Nd7 and ...Ngf6; if White offers the trade with Bd3, take it.',
    moves: [
      {
        san: 'e3',
        why: 'A quiet move: White backs up d4 and gets ready for Bd3. But the c1-bishop is now shut in behind the e3-pawn.',
        ideas: ['bad-bishop'],
        marks: ['e3d4', 'c1'],
      },
      {
        san: 'Bf5',
        why: 'Your bishop comes out immediately: White\'s bishop is locked in, yours is free. This is the moment you want in every Slav.',
        ideas: ['development', 'bad-bishop'],
        marks: ['c8f5', 'f5b1'],
        whyNot: [
          {
            san: 'Nf6',
            alsoGood: true,
            text: 'Also good and very normal: after 4.Nc3 you are in "3.Nc3: with e3 and the Qb3 trick", and after 4.Nf3 in a main-line Slav. ...Bf5 first is the most direct.',
          },
        ],
        deeper:
          'The Slav\'s whole point is that your light bishop comes out before ...e6. Here White has already given up on getting the c1-bishop out quickly, so you have nothing to fear: ...Bf5 now and ...e6 next.',
      },
      {
        san: 'Nc3',
        why: 'White develops and hits d5.',
        ideas: ['development'],
        marks: ['c3d5:red'],
        deeper:
          'If 4.Qb3 at once, see "4.Qb3: b7 again". If 4.Bd3, simply trade bishops with ...Bxd3 Qxd3 e6: same plan as below.',
      },
      {
        san: 'e6',
        why: 'Your bishop is out, so now the wall: d5 is guarded twice, and the f8-bishop is free.',
        ideas: ['development'],
        marks: ['e6d5'],
      },
      {
        san: 'Nf3',
        why: 'White develops the king\'s knight.',
        ideas: ['development'],
      },
      {
        san: 'Nd7',
        why: 'The knight goes to d7, where it supports ...e5 or ...c5 later and lets your other knight come to f6.',
        ideas: ['development'],
        marks: ['d7e5', 'g8f6'],
        whyNot: [
          {
            san: 'Nf6',
            alsoGood: true,
            text: 'Also good: then Nh4 can chase your bishop (...Bg6 is fine). ...Nd7 first keeps more options.',
          },
        ],
      },
      {
        san: 'Bd3',
        why: 'White offers to trade the light-squared bishops: your f5-bishop is a good piece, so White wants it gone.',
        ideas: ['trades'],
        marks: ['d3f5:red'],
      },
      {
        san: 'Bxd3',
        why: 'Take: after Qxd3 the queen leaves d1, and you have traded off your only possible "bad" piece.',
        ideas: ['trades'],
        marks: ['f5d3'],
        whyNot: [
          {
            san: 'Bg6',
            alsoGood: true,
            text: 'Also fine: the bishop keeps the diagonal and after Bxg6 hxg6 your h-file opens. Trading is simpler.',
          },
        ],
      },
      {
        san: 'Qxd3',
        why: 'White takes back.',
      },
      {
        san: 'Ngf6',
        why: 'Your second knight comes out and guards d5 and h7.',
        ideas: ['development'],
        marks: ['f6d5', 'f6h7'],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
      },
      {
        san: 'Bd6',
        why: 'The bishop develops toward the kingside and you are ready to castle.',
        ideas: ['development'],
        marks: ['d6h2', 'e8g8'],
        whyNot: [
          {
            san: 'Bb4',
            alsoGood: true,
            text: 'Also good: the bishop pins the c3-knight. ...Bd6 keeps it near your king.',
          },
        ],
      },
      {
        san: 'e4',
        why: 'White pushes for the centre: e4 hits d5.',
        ideas: ['pawn-break'],
        marks: ['e4d5:red'],
      },
      {
        san: 'dxe4',
        why: 'Take: don\'t let White push e5 and gain space with tempo.',
        ideas: ['center'],
      },
      {
        san: 'Nxe4',
        why: 'White takes back with the knight.',
      },
      {
        san: 'Nxe4',
        why: 'Trade the knights: fewer pieces means less space for White to use.',
        ideas: ['trades'],
      },
      {
        san: 'Qxe4',
        why: 'White takes back with the queen.',
      },
      {
        san: 'O-O',
        why: 'You castle. Your position is solid and has no weakness.',
        ideas: ['castle'],
      },
    ],
    plan:
      'Bring the knight to f6 to chase the e4-queen, then play ...Qc7 and ...c5 or ...e5 to hit White\'s d4-pawn. White has a bit more central space, but nothing to attack. The engine sees a small plus for White, which is normal.',
  },
  {
    id: 'three-e3-qb3',
    name: '4.Qb3: b7 again',
    kind: 'branch',
    from: { line: 'three-e3', ply: 6 },
    often: 'sometimes',
    summary:
      'Right after 3...Bf5, White\'s queen goes to b3 against b7. You offer the queen trade with ...Qb6; after Qxb6 axb6 your rook gets the a-file and the position is calm.',
    moves: [
      {
        san: 'Qb3',
        why: 'The queen hits b7, which your bishop no longer guards.',
        ideas: ['early-queen'],
        marks: ['b3b7:red'],
      },
      {
        san: 'Qb6',
        why: 'Guard b7 and offer a queen trade. Here d5 is not in danger (no knight on c3 yet), so this is safe.',
        ideas: ['trades', 'early-queen'],
        marks: ['b6b7', 'b6b3'],
        whyNot: [
          {
            san: 'Nf6',
            text: 'It forgets b7: Qxb7 takes a pawn and hits your rook on a8. See "4...Nf6? Forgetting b7 again".',
          },
          {
            san: 'Qc7',
            alsoGood: true,
            text: 'Also good, the engine\'s favourite: the queen guards b7 and keeps the queens on. ...Qb6 is simpler: trading queens takes the danger out.',
          },
        ],
      },
      {
        san: 'Qxb6',
        why: 'White trades queens.',
        ideas: ['trades'],
      },
      {
        san: 'axb6',
        why: 'Take back toward the centre. Your b-pawns are doubled, but your a8-rook now sees down the open a-file.',
        marks: ['a8a2'],
        deeper:
          'Doubled pawns are usually a weakness, but here the extra b6-pawn guards c5 and a5, and the open a-file gives your rook a job at once. With queens off, this is a quiet, equal endgame.',
      },
      {
        san: 'cxd5',
        why: 'White trades in the centre.',
      },
      {
        san: 'cxd5',
        why: 'Take back with the pawn: your d5-pawn stays in the centre.',
        ideas: ['center'],
      },
      {
        san: 'Nc3',
        why: 'White develops and hits d5.',
        ideas: ['development'],
      },
      {
        san: 'e6',
        why: 'Guard d5 and open the f8-bishop.',
        ideas: ['development'],
        marks: ['e6d5'],
      },
      {
        san: 'Bb5+',
        why: 'White checks.',
        marks: ['b5e8:red'],
      },
      {
        san: 'Nc6',
        why: 'Block with the knight, which also develops.',
        ideas: ['development'],
        marks: ['c6b4'],
      },
    ],
    plan:
      'Develop the rest (...Nf6, ...Bd6 or ...Bb4, ...Ke7 is fine without queens) and use your a-rook on the a-file. A calm, equal endgame. If White plays Nb5 toward c7 or d6, ...Kd7 or ...Rc8 covers it.',
  },
  {
    id: 'three-e3-nf6',
    name: '4...Nf6? Forgetting b7 again',
    kind: 'trap',
    from: { line: 'three-e3-qb3', ply: 7 },
    often: 'common',
    summary:
      'After 3.e3 Bf5 4.Qb3, the natural ...Nf6 develops but forgets that b7 lost its guard: Qxb7 wins a pawn and puts White\'s queen next to your rook.',
    moves: [
      {
        san: 'Nf6',
        why: 'A good developing move in general, but it does nothing about the attack on b7.',
        mistake: true,
        marks: ['b3b7:red'],
      },
      {
        san: 'Qxb7',
        why: 'White takes the pawn and attacks your rook on a8 and your knight on b8.',
        marks: ['b7a8:red'],
      },
      {
        san: 'Nbd7',
        why: 'The knight develops and gets out of the queen\'s way; next ...Rb8 chases the queen.',
        marks: ['a8b8'],
      },
    ],
    plan:
      'You are a pawn down. Try to win time against the queen with ...Rb8 and ...e5, but it is White who is better. Remember the rule: when your bishop leaves c8, ask "who guards b7 now?" every time White\'s queen can reach b3.',
  },

  // ---------------------------------------------------------------- 3.Qb3 and 3.Qc2
  {
    id: 'three-qb3',
    name: '3.Qb3: an early queen',
    kind: 'branch',
    from: { line: 'main', ply: 4 },
    often: 'rare',
    summary:
      'White guards c4 with the queen. You take on c4 first: after Qxc4 the queen has left b3, and your bishop comes to f5 with no worry about b7.',
    moves: [
      {
        san: 'Qb3',
        why: 'The queen guards c4 and looks at b7 and d5.',
        ideas: ['early-queen'],
        marks: ['b3b7:red', 'b3d5:red'],
      },
      {
        san: 'dxc4',
        why: 'Take on c4: White\'s queen has to take back and leave the b-file. Then your bishop can come to f5 without b7 hanging.',
        ideas: ['early-queen'],
        marks: ['d5c4', 'b3b7:red'],
        whyNot: [
          {
            san: 'Bf5',
            text: 'Too early: Qxb7 wins a pawn at once, and your rook on a8 is next. See "3...Bf5? b7 hangs".',
          },
          {
            san: 'Nf6',
            alsoGood: true,
            text: 'Also good: after 4.Nf3 dxc4 5.Qxc4 Bf5 you get the same idea.',
          },
        ],
      },
      {
        san: 'Qxc4',
        why: 'The queen takes back.',
      },
      {
        san: 'Bf5',
        why: 'Now the bishop comes out: the queen is on c4, not on b3, so b7 is safe.',
        ideas: ['development', 'bad-bishop'],
        marks: ['c8f5'],
      },
      {
        san: 'Nf3',
        why: 'White develops.',
        ideas: ['development'],
      },
      {
        san: 'Nf6',
        why: 'Develop: the knight covers e4 and guards h7.',
        ideas: ['development'],
        marks: ['f6e4'],
      },
      {
        san: 'Nc3',
        why: 'White develops.',
        ideas: ['development'],
      },
      {
        san: 'e6',
        why: 'Your bishop is out, so ...e6 opens the f8-bishop. Next ...Nbd7 and ...Be7, then castle.',
        ideas: ['development'],
        marks: ['f8e7'],
      },
    ],
    plan:
      'Play ...Nbd7, ...Be7 and ...O-O, then hit the queen with ...Nb6 or ...Nd5. Later ...c5 or ...e5 frees your game. White\'s queen on c4 will need to move again. The engine calls it equal.',
  },
  {
    id: 'three-qb3-bf5',
    name: '3...Bf5? b7 hangs',
    kind: 'trap',
    from: { line: 'three-qb3', ply: 5 },
    often: 'sometimes',
    summary:
      'The Slav reflex ...Bf5 is wrong when White\'s queen already stands on b3: Qxb7 takes the pawn, and your rook on a8 is the next target.',
    moves: [
      {
        san: 'Bf5',
        why: 'The usual Slav move, but White\'s queen is already looking at b7, and the bishop was its only guard.',
        mistake: true,
        marks: ['b3b7:red'],
      },
      {
        san: 'Qxb7',
        why: 'The queen takes b7 and attacks your rook on a8 and your knight on b8.',
        marks: ['b7a8:red', 'b7b8:red'],
      },
      {
        san: 'Nd7',
        why: 'The knight comes out and the queen on d8 now guards the a8-rook.',
        marks: ['d8a8'],
      },
      {
        san: 'Nf3',
        why: 'White develops.',
        ideas: ['development'],
      },
      {
        san: 'dxc4',
        why: 'Take a pawn back.',
      },
      {
        san: 'Qxc6',
        why: 'White takes c6 too: two pawns for one.',
        marks: ['c6a8:red'],
      },
      {
        san: 'Rc8',
        why: 'The rook steps off a8 and hits the queen.',
        marks: ['c8c6'],
      },
      {
        san: 'Qa4',
        why: 'The queen goes back.',
      },
    ],
    plan:
      'You are a pawn down. Develop fast (...Nf6, ...e6, ...Be7, castle) and use the time White spent moving the queen. The lesson: when White\'s queen is on b3, the c8-bishop stays home until b7 is safe.',
  },
  {
    id: 'three-qc2',
    name: '3.Qc2: another early queen',
    kind: 'branch',
    from: { line: 'main', ply: 4 },
    often: 'rare',
    summary:
      'Like 3.Qb3: you take on c4, White\'s queen takes back, and your bishop comes to f5 with b7 safe.',
    moves: [
      {
        san: 'Qc2',
        why: 'The queen guards c4 and watches e4.',
        ideas: ['early-queen'],
        marks: ['c2c4'],
      },
      {
        san: 'dxc4',
        why: 'Take: after Qxc4 it\'s the same position as "3.Qb3: an early queen".',
        whyNot: [
          {
            san: 'Nf6',
            alsoGood: true,
            text: 'Also good: develop and wait. ...dxc4 is simplest, because it reaches a position you already know.',
          },
        ],
      },
      {
        san: 'Qxc4',
        why: 'The queen takes back.',
      },
      {
        san: 'Bf5',
        why: 'The bishop comes out: b7 is safe with the queen on c4.',
        ideas: ['development', 'bad-bishop'],
        marks: ['c8f5'],
      },
    ],
    plan: 'Continue as in "3.Qb3: an early queen": ...Nf6, ...e6, ...Nbd7, ...Be7 and castle. Then ...Nb6 or ...Nd5 to chase the queen.',
  },
];
