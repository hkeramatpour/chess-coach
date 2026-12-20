// The Caro-Kann Defence, for Black: the Advance Variation (3.e5) and the Fantasy Variation (3.f3).
// See caro-kann.ts. Every line is checked with Stockfish.
import type { Line } from './types.ts';

export const advanceLines: Line[] = [
  // ---------------------------------------------------------------- The Advance Variation
  {
    id: 'adv-main',
    name: '3.e5: the Advance Variation',
    kind: 'branch',
    from: { line: 'main', ply: 4 },
    often: 'very common',
    summary:
      'White pushes past with 3.e5 and builds a d4–e5 pawn chain: you bring the bishop to f5 before ...e6, then hit the base of the chain with ...c5, ...Nc6 and ...Nf5.',
    moves: [
      {
        san: 'e5',
        why: 'White pushes past your d5-pawn instead of taking it. The pawns on d4 and e5 form a chain that grabs space on the kingside and takes the f6 square away from your knight.',
        ideas: ['space', 'pawn-chain'],
        marks: ['d4', 'e5', 'e5f6:red'],
        deeper:
          'The centre is now closed: no pawn can be traded on d5 or e4. In closed centres, pawn breaks decide the game. White\'s chain d4–e5 points at your kingside, so White\'s chances are there (f4–f5, g4, h4). Your chain c6–d5 points at the queenside, and your break is ...c5, hitting d4, the base of White\'s chain. The e5-pawn is protected by d4; d4 is protected only by pieces (and a pawn on c3 if White plays it).',
      },
      {
        san: 'Bf5',
        why: 'The same rule as in the main line: the light-squared bishop comes out first, before ...e6 closes its diagonal.',
        ideas: ['bad-bishop', 'development'],
        marks: ['c8f5', 'f5b1'],
        whyNot: [
          {
            san: 'c5',
            alsoGood: true,
            text: 'Just as good: you hit the base of the chain at once. But then the bishop on c8 often stays at home; ...Bf5 first gives it a life, and ...c5 comes a move or two later.',
          },
          {
            san: 'Bg4',
            text: 'A blunder: the bishop stands on the d1–g4 diagonal, and White\'s queen simply takes it, Qxg4.',
          },
        ],
        deeper:
          'In the French Defence (1.e4 e6 2.d4 d5 3.e5) Black has the same pawns but the c8-bishop is shut in behind e6 for a long time. In the Caro-Kann Advance it gets out first, and then ...e6 builds a solid wall behind it. The price: the bishop on f5 can become a target for White\'s g- and h-pawns (g4, h4), so always check that it has a safe square.',
      },
      {
        san: 'Nf3',
        why: 'White develops the knight, which guards d4 and e5, and prepares to castle.',
        ideas: ['development'],
        marks: ['f3d4', 'f3e5'],
      },
      {
        san: 'e6',
        why: 'Now that the bishop is out, ...e6 builds the wall: it backs up d5 and opens the way for your f8-bishop.',
        ideas: ['development'],
        marks: ['e6d5', 'f8b4'],
        whyNot: [
          {
            san: 'c5',
            text: 'Too early: after dxc5 your f8-bishop is still shut in, so you can\'t take back on c5, and White keeps the pawn with Bb5+ and b4. Play ...e6 first, so that ...Bxc5 is always possible.',
          },
        ],
      },
      {
        san: 'Be2',
        why: 'A quiet, solid set-up: the bishop gets ready for castling and shields the knight on f3.',
        ideas: ['development', 'castle'],
        marks: ['e1g1'],
      },
      {
        san: 'c5',
        why: 'The key move of the Advance: you attack the chain at its base. d4 holds up e5, so every attack on d4 is also an attack on White\'s space.',
        ideas: ['pawn-chain', 'pawn-break'],
        marks: ['c5d4', 'd4', 'e5'],
        whyNot: [
          {
            san: 'Nd7',
            alsoGood: true,
            text: 'Also good: the knight covers e5 and you can play ...Ne7 and ...c5 later. But ...c5 is the heart of your plan, and it rarely hurts to play it now.',
          },
        ],
        deeper:
          'Aron Nimzowitsch\'s rule: attack a pawn chain at its base. The head of the chain (e5) is protected by d4; the base (d4) can only be protected by pieces and by c3. If d4 falls or has to take on c5, the e5-pawn loses its support and White\'s space goes with it. That is why all your pieces now look at d4: ...Nc6, ...Qb6, ...Ne7–f5.',
      },
      {
        san: 'O-O',
        why: 'White castles. The king is safe, and White hopes to keep the centre closed.',
        ideas: ['castle'],
      },
      {
        san: 'Nc6',
        why: 'The second attacker on d4: the knight hits it from c6. White has to keep defending the base of the chain.',
        ideas: ['pawn-chain', 'development'],
        marks: ['c6d4', 'c5d4'],
        whyNot: [
          {
            san: 'Nd7',
            text: 'Too passive: from d7 the knight doesn\'t hit d4. White answers c4 and opens the centre while your king is still at home.',
          },
          {
            san: 'cxd4',
            text: 'Releases the tension too soon: after Nxd4 White\'s knight sits in the centre and hits your bishop on f5. Keep the pressure; take on d4 only once White plays c3.',
          },
        ],
      },
      {
        san: 'c3',
        why: 'White backs up d4 with a pawn, the strongest defender of all.',
        ideas: ['pawn-chain'],
        marks: ['c3d4'],
      },
      {
        san: 'cxd4',
        why: 'You trade on d4. After cxd4 the d4-pawn has no pawn friend any more, only pieces can defend it, and the c-file opens for your rook.',
        ideas: ['pawn-chain', 'half-open-file'],
        marks: ['c5d4', 'a8c8'],
        whyNot: [
          {
            san: 'Bg4',
            alsoGood: true,
            text: 'Also good: you hit the knight that guards d4 first. The trade on d4 can come next move.',
          },
          {
            san: 'Nge7',
            text: 'It lets White take on c5: after dxc5 White holds the extra pawn with b4. While White can take on c5, decide yourself: trade on d4 first.',
          },
        ],
      },
      {
        san: 'cxd4',
        why: 'White takes back. The d4-pawn now stands alone at the base of the chain.',
        marks: ['d4'],
      },
      {
        san: 'Nge7',
        why: 'The knight heads for f5, where it will hit d4 a third time. It goes via e7 because f6 is taken away by the e5-pawn.',
        ideas: ['development', 'pawn-chain'],
        marks: ['e7f5', 'f5d4'],
      },
      {
        san: 'Nc3',
        why: 'White develops the last knight.',
        ideas: ['development'],
      },
      {
        san: 'Bg4',
        why: 'The bishop makes room on f5 for your knight, and it hits the f3-knight, one of the guards of d4. ...Bxf3 can take a defender away.',
        ideas: ['pawn-chain', 'trades'],
        marks: ['g4f3', 'e7f5'],
        whyNot: [
          {
            san: 'Nc8',
            alsoGood: true,
            text: 'Also good (a strong player\'s move): the knight goes to b6 and c4. ...Bg4 and ...Nf5 is the simpler plan, with every piece aiming at d4.',
          },
          {
            san: 'h6',
            alsoGood: true,
            text: 'Also fine: it gives your bishop a home on h7 against g4. But ...Bg4 brings a new attacker to the fight for d4 at once.',
          },
        ],
      },
      {
        san: 'Be3',
        why: 'White guards d4 once more with the bishop.',
        ideas: ['development'],
        marks: ['e3d4'],
      },
      {
        san: 'Nf5',
        why: 'The knight hits d4 and the bishop on e3. Your pieces all point at d4; White\'s pieces are tied to defending it.',
        ideas: ['pawn-chain'],
        marks: ['f5d4', 'c6d4', 'f5e3'],
        whyNot: [
          {
            san: 'Qd7',
            alsoGood: true,
            text: 'Also fine: the queen connects your rooks. But ...Nf5 puts more pressure on d4 right away.',
          },
        ],
      },
    ],
    plan:
      'Keep piling up on d4: ...Bxf3 can remove one guard, ...Qb6 hits d4 and b2, and your rook goes to c8 on the open file. Then ...Be7 and ...O-O. White has more space on the kingside and will try f4–f5 or g4 there; you play on the queenside and in the centre. The engine sees White a little better: that\'s normal for Black, and your plan is clear.',
  },
  {
    id: 'adv-be3',
    name: '6.Be3: guarding d4 with the bishop',
    kind: 'branch',
    from: { line: 'adv-main', ply: 10 },
    often: 'common',
    summary:
      'White guards d4 with 6.Be3 before castling: take on d4, bring the knights to e7 and c6, and trade the strong d4-knight.',
    moves: [
      {
        san: 'Be3',
        why: 'White guards d4 with the bishop at once, so that ...cxd4 can be met with Nxd4.',
        ideas: ['development', 'pawn-chain'],
        marks: ['e3d4'],
      },
      {
        san: 'cxd4',
        why: 'You trade on d4 now. White has to take back with a piece, and the base of the chain is gone: White keeps e5 but loses the pawn that held it.',
        ideas: ['pawn-chain'],
        marks: ['c5d4'],
        whyNot: [
          {
            san: 'Qb6',
            alsoGood: true,
            text: 'Also good, but sharp: the queen hits b2 and d4, and White can give up the b2-pawn with Nc3 for quick play against your queen. Taking on d4 keeps things simple.',
          },
        ],
      },
      {
        san: 'Nxd4',
        why: 'White takes back with the knight, which now stands in the centre and attacks your bishop on f5.',
        marks: ['d4f5:red'],
      },
      {
        san: 'Ne7',
        why: 'Develops the knight and guards the bishop: if Nxf5, you take back with the knight, which then hits e3 and d4.',
        ideas: ['development'],
        marks: ['e7f5', 'b8c6'],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
      },
      {
        san: 'Nbc6',
        why: 'The second knight comes out and attacks the d4-knight. If White lets you, ...Nxd4 trades White\'s best piece, and your knight from e7 reaches f5.',
        ideas: ['development', 'trades'],
        marks: ['c6d4', 'e7f5'],
      },
    ],
    plan:
      'Trade on d4 when you can, then put a knight on f5 and the queen on b6 or c7. The e5-pawn is now on its own: you can hit it later with ...Qc7, ...Ng6 or ...f6. Castle short after ...Be7.',
  },
  {
    id: 'adv-c3',
    name: '4.c3: the pawn backs up d4 first',
    kind: 'branch',
    from: { line: 'adv-main', ply: 6 },
    often: 'common',
    summary:
      'White props up d4 with 4.c3 before developing: you play the same moves (...e6, ...c5, ...Nc6), and the game runs into the main Advance line.',
    moves: [
      {
        san: 'c3',
        why: 'White makes d4 strong before you can attack it: the c3-pawn will protect it. The chain is now c3–d4–e5.',
        ideas: ['pawn-chain'],
        marks: ['c3d4', 'd4e5'],
      },
      {
        san: 'e6',
        why: 'Your usual wall: it backs up d5 and opens the f8-bishop. Your bishop is already out on f5.',
        ideas: ['development'],
        marks: ['f8e7'],
      },
      {
        san: 'Be2',
        why: 'White develops the bishop and gets ready to castle.',
        ideas: ['development'],
      },
      {
        san: 'c5',
        why: 'Strike at the base of the chain anyway. Even with c3 behind it, d4 is the pawn to attack: if it ever has to leave, e5 falls.',
        ideas: ['pawn-chain', 'pawn-break'],
        marks: ['c5d4'],
      },
      {
        san: 'Nf3',
        why: 'White develops the knight, which guards d4.',
        ideas: ['development'],
        marks: ['f3d4'],
      },
      {
        san: 'Nc6',
        why: 'One more attacker on d4.',
        ideas: ['pawn-chain'],
        marks: ['c6d4'],
      },
      {
        san: 'O-O',
        why: 'White castles. This is exactly the position of the main Advance line, only reached in another order.',
        ideas: ['castle'],
      },
    ],
    plan:
      'You are back in the main Advance line: take on d4 (...cxd4), bring the g8-knight to f5 via e7 (after ...Bg4 frees f5), and keep all your pieces aiming at d4. Different move orders often lead to the same position: know the plan, not just the moves.',
  },
  {
    id: 'adv-nc3-g4',
    name: '4.Nc3 e6 5.g4: White chases the bishop',
    kind: 'branch',
    from: { line: 'adv-main', ply: 6 },
    often: 'sometimes',
    summary:
      'White throws the g- and h-pawns at your bishop: tuck it away on g6, hit the centre with ...c5, answer h4 with ...h5 so the bishop has h7, and use the time White spends on pawn moves.',
    moves: [
      {
        san: 'Nc3',
        why: 'White develops and prepares an aggressive plan: g4 to chase your bishop.',
        ideas: ['development'],
        marks: ['g2g4:red'],
      },
      {
        san: 'e6',
        why: 'Your usual wall behind the bishop: it backs up d5 and opens the f8-bishop.',
        ideas: ['development'],
        marks: ['f8b4'],
      },
      {
        san: 'g4',
        why: 'White chases the bishop with a pawn. It costs White safety (the kingside pawns go forward), but it grabs space and time.',
        ideas: ['space', 'tempo'],
        marks: ['g4f5:red'],
      },
      {
        san: 'Bg6',
        why: 'The bishop steps back and stays on its diagonal, the b1–h7 diagonal. From g6 it still watches e4, d3 and c2.',
        ideas: ['bad-bishop'],
        marks: ['g6b1'],
        whyNot: [
          {
            san: 'Be4',
            text: 'The bishop is not safe on e4: Nxe4 dxe4 and White wins your e4-pawn later with Bg2. Keep the bishop on its diagonal, out of the knight\'s reach.',
          },
        ],
      },
      {
        san: 'Nge2',
        why: 'White develops the knight toward f4, where it will hit your bishop on g6, and it keeps d4 defended.',
        ideas: ['development'],
        marks: ['e2f4:red', 'f4g6:red'],
      },
      {
        san: 'c5',
        why: 'When the opponent attacks on the wing, hit back in the centre. ...c5 attacks d4, the base of White\'s chain, while White\'s pieces are busy on the kingside.',
        ideas: ['pawn-chain', 'counter-center'],
        marks: ['c5d4'],
        whyNot: [
          {
            san: 'f6',
            alsoGood: true,
            text: 'Also playable: it hits the head of the chain (e5). But it loosens your own king, and ...c5 is the clearer plan.',
          },
        ],
      },
      {
        san: 'h4',
        why: 'White threatens h5. After h5 your bishop on g6 would be stuck: h7 is blocked by your own pawn, f5 is covered by the g4-pawn, and on e4 it gets hunted by the knight and f3.',
        ideas: ['trapped-piece'],
        marks: ['h4h5:red', 'h5g6:red', 'g4f5:red'],
      },
      {
        san: 'h5',
        why: 'Stops h5 for good and frees h7 for your bishop. Now the bishop always has a safe square.',
        ideas: ['prophylaxis', 'trapped-piece'],
        marks: ['g6h7', 'h4h5:red'],
        whyNot: [
          {
            san: 'Nc6',
            text: 'It forgets the bishop: h5 Be4, and the bishop is hunted (Rh3, then Nxe4 or f3). You lose your good bishop for a knight and a lot of time.',
          },
          {
            san: 'h6',
            alsoGood: true,
            text: 'Playable too: it also frees h7 for the bishop. But White gets to push f4 and f5 with a pawn storm; ...h5 stops White\'s pawns.',
          },
        ],
        deeper:
          'Count the bishop\'s squares before every move in this line. With the h-pawn on h7 and White\'s pawns on g4 and h5, the bishop on g6 has no square on its diagonal: h7 is blocked, f5 is covered, and on e4 it is hit by the knight and by f3. ...h5 (or ...h6) is the one move that gives it room.',
      },
      {
        san: 'Nf4',
        why: 'The knight hits your bishop on g6 and the h5-pawn twice (with the g4-pawn).',
        marks: ['f4g6:red', 'f4h5:red', 'g4h5:red'],
      },
      {
        san: 'Bh7',
        why: 'The bishop goes to its safe square. Thanks to ...h5 it is still on the b1–h7 diagonal.',
        marks: ['h7b1'],
      },
      {
        san: 'Nxh5',
        why: 'White takes the h5-pawn. You have given a pawn, but White\'s kingside pawns stand far forward and loose, and White\'s pieces are scattered.',
        marks: ['h5'],
      },
      {
        san: 'Nc6',
        why: 'Develops with a threat: the knight hits d4 together with the c5-pawn. Your pieces come out fast while White\'s are on the edge.',
        ideas: ['development', 'pawn-chain'],
        marks: ['c6d4', 'c5d4'],
      },
      {
        san: 'dxc5',
        why: 'White gives up the base of the chain to stop the pressure. Now e5 has no pawn behind it.',
        marks: ['e5'],
      },
      {
        san: 'Bxc5',
        why: 'You take back with a developing move. The bishop on c5 looks at f2, and the e5-pawn is a target.',
        ideas: ['development'],
        marks: ['c5f2', 'e5'],
      },
    ],
    plan:
      'You are a pawn down, but the engine sees the game as equal: White\'s kingside pawns are loose, the e5-pawn has lost its support, and you are ahead in development. Bring the queen out (...Qb6 or ...Qc7), hit e5 with ...Nge7–g6 or ...Qc7, and use the h-file for your rook. Castling long is often the safest place for your king here.',
  },
  {
    id: 'adv-g4',
    name: '4.g4: the pawn chases the bishop at once',
    kind: 'branch',
    from: { line: 'adv-main', ply: 6 },
    often: 'sometimes',
    summary:
      'White kicks your bishop with 4.g4: go to e4 (hitting the h1-rook), then back to g6, and answer h4 with ...h5 so the bishop always has h7.',
    moves: [
      {
        san: 'g4',
        why: 'White chases your bishop with a pawn at once. It gains space but loosens White\'s kingside, and it opens the long diagonal toward the h1-rook.',
        ideas: ['space', 'tempo'],
        marks: ['g4f5:red', 'e4h1'],
      },
      {
        san: 'Be4',
        why: 'The bishop jumps to the centre and attacks the rook on h1 (g2 is empty now). White has to spend a move on f3.',
        ideas: ['tempo'],
        marks: ['e4h1'],
        whyNot: [
          {
            san: 'Bg6',
            alsoGood: true,
            text: 'Also good, the same idea without the extra tempo: the bishop sits on g6, and you answer h4 with ...h5.',
          },
        ],
      },
      {
        san: 'f3',
        why: 'White blocks the diagonal and attacks your bishop again.',
        marks: ['f3e4:red'],
        deeper:
          'f3 is the only good move. 5.Nc3?? (or 5.Nd2, 5.Bd3) attacks the bishop, but the bishop simply takes the rook on h1: see "5.Nc3?? The rook in the corner".',
      },
      {
        san: 'Bg6',
        why: 'The bishop goes back to its diagonal. White has spent two pawn moves (g4, f3) that weaken the kingside.',
        marks: ['g6b1'],
        whyNot: [
          {
            san: 'e6',
            text: 'A blunder: the bishop on e4 is still attacked, and fxe4 wins it. Always ask what the opponent\'s last move attacks.',
          },
        ],
      },
      {
        san: 'h4',
        why: 'White threatens h5, which would leave your bishop with no square: h7 is blocked by your pawn, f5 by the g4-pawn, e4 by f3.',
        ideas: ['trapped-piece'],
        marks: ['h4h5:red', 'h5g6:red'],
      },
      {
        san: 'h5',
        why: 'Stops h5 and frees h7 for the bishop. It also hits g4, so the h-file may open for your rook.',
        ideas: ['prophylaxis', 'trapped-piece'],
        marks: ['g6h7', 'h5g4'],
        whyNot: [
          {
            san: 'e6',
            text: 'A blunder: h5 traps the bishop (h7 blocked, f5 and e4 covered), and you get only a pawn for it.',
          },
        ],
      },
      {
        san: 'Nh3',
        why: 'White develops the knight toward f4, to hit your bishop and the h5-pawn.',
        ideas: ['development'],
        marks: ['h3f4'],
      },
      {
        san: 'e6',
        why: 'Now ...e6 is safe: your bishop has h7. The wall backs up d5 and opens the f8-bishop.',
        ideas: ['development'],
        marks: ['f8e7'],
      },
      {
        san: 'Nf4',
        why: 'The knight hits g6 and h5.',
        marks: ['f4g6:red', 'f4h5:red'],
      },
      {
        san: 'Ne7',
        why: 'Develops and guards the bishop on g6: if Nxg6, you take back with the knight.',
        ideas: ['development'],
        marks: ['e7g6'],
      },
      {
        san: 'Nc3',
        why: 'White develops the other knight.',
        ideas: ['development'],
      },
      {
        san: 'hxg4',
        why: 'You open the h-file: your rook on h8 now faces White\'s h4-pawn.',
        ideas: ['half-open-file'],
        marks: ['h8h4'],
      },
      {
        san: 'fxg4',
        why: 'White takes back. White\'s kingside pawns are spread out, and White\'s king has nowhere fully safe to go.',
        marks: ['g4', 'h4'],
      },
      {
        san: 'Bh7',
        why: 'The bishop steps out of the f4-knight\'s reach and stays on its diagonal.',
        marks: ['h7b1'],
      },
    ],
    plan:
      'Hit the base of the chain with ...c5 and bring the b8-knight to c6. White\'s kingside pawns are far forward and loose: the h4-pawn and the e5-pawn can become targets. Keep your king in the centre or castle long; short castling would walk into White\'s pawns.',
  },
  {
    id: 'adv-bd3',
    name: '4.Bd3: offering the bishop trade',
    kind: 'branch',
    from: { line: 'adv-main', ply: 6 },
    often: 'common',
    summary:
      'White offers to trade bishops with 4.Bd3: take it (...Bxd3), then ...e6, ...c5 and ...Nc6 against d4 as usual.',
    moves: [
      {
        san: 'Bd3',
        why: 'White offers a bishop trade: White\'s bishop is a good one, yours is your best piece.',
        ideas: ['trades'],
        marks: ['d3f5:red'],
      },
      {
        san: 'Bxd3',
        why: 'Take: the trade suits you. Your light-squared bishop is the piece that could get shut in, and White\'s queen spends a move taking back.',
        ideas: ['trades', 'bad-bishop'],
        marks: ['f5d3'],
        whyNot: [
          {
            san: 'e6',
            text: 'Routine, but a mistake here: Bxf5 exf5 leaves you with doubled f-pawns and holes on e5 and e6. See "4.Bd3 e6? The routine move".',
          },
          {
            san: 'Bg6',
            text: 'It avoids the trade but loses time: e6! hits f7, and your position gets shaky. The trade on d3 is simple and good.',
          },
        ],
      },
      {
        san: 'Qxd3',
        why: 'White takes back with the queen.',
        marks: ['d3'],
      },
      {
        san: 'e6',
        why: 'Your wall: it backs up d5 and opens the f8-bishop. With the light-squared bishops gone, your pawns on light squares are no problem at all.',
        ideas: ['development', 'bad-bishop'],
        marks: ['f8b4'],
        whyNot: [
          {
            san: 'Qa5+',
            alsoGood: true,
            text: 'Also fine: the queen comes out with check and can go to a6 to offer a queen trade. ...e6 first is the calmer way.',
          },
        ],
      },
      {
        san: 'Nf3',
        why: 'White develops and guards d4 and e5.',
        ideas: ['development'],
        marks: ['f3d4'],
      },
      {
        san: 'c5',
        why: 'Your usual break: hit the base of the chain.',
        ideas: ['pawn-chain', 'pawn-break'],
        marks: ['c5d4'],
      },
      {
        san: 'c3',
        why: 'White backs up d4 with a pawn.',
        ideas: ['pawn-chain'],
        marks: ['c3d4'],
      },
      {
        san: 'Nc6',
        why: 'Another attacker on d4.',
        ideas: ['pawn-chain', 'development'],
        marks: ['c6d4'],
      },
      {
        san: 'O-O',
        why: 'White castles.',
        ideas: ['castle'],
      },
      {
        san: 'Qb6',
        why: 'The queen joins the attack on d4 and also hits b2. White\'s c1-bishop is tied to guarding b2.',
        ideas: ['pawn-chain'],
        marks: ['b6d4', 'b6b2'],
      },
    ],
    plan:
      'Take on d4 when it suits you (...cxd4), bring the g8-knight to f5 via e7, and put a rook on c8 for the open c-file. Without light-squared bishops, the light squares in White\'s camp (d3, c4) are good homes for your knights. Castle short after ...Be7.',
  },
  {
    id: 'adv-h4',
    name: '4.h4: the h-pawn goes first',
    kind: 'branch',
    from: { line: 'adv-main', ply: 6 },
    often: 'sometimes',
    summary:
      'White pushes 4.h4 to trap your bishop with g4 and h5 later: answer ...h5 at once, so the bishop always has h7, then play ...e6 and ...c5 as usual.',
    moves: [
      {
        san: 'h4',
        why: 'White prepares g4 and h5 to hunt your bishop. Watch out: the routine ...e6 now loses the bishop (see "4.h4 e6?? The bishop has no square").',
        ideas: ['trapped-piece', 'space'],
        marks: ['h4h5:red', 'g2g4:red'],
      },
      {
        san: 'h5',
        why: 'Stops the h-pawn and frees h7 for your bishop. Now g4 can be met by ...Be4 or ...Bg6, and the bishop is never trapped.',
        ideas: ['prophylaxis', 'trapped-piece'],
        marks: ['g6h7', 'h4h5:red'],
        whyNot: [
          {
            san: 'h6',
            alsoGood: true,
            text: 'Also playable: it frees h7 too. But after g4 Be4 f3 Bh7 White gains a lot of space for free. ...h5 stops the pawns.',
          },
          {
            san: 'e6',
            text: 'A blunder: g4 Be4 f3, and the bishop is trapped (g6 runs into h5, f5 is covered, h7 is blocked).',
          },
        ],
        deeper:
          'The price of ...h5 is the g5 square: White\'s bishop can sit there (Bg5) and nothing can chase it with a pawn. That\'s a small price; the h5-pawn also stops g4 from ever coming with gain of time.',
      },
      {
        san: 'c4',
        why: 'White hits d5 from the side, to open the centre while your pieces are at home.',
        ideas: ['center'],
        marks: ['c4d5:red'],
      },
      {
        san: 'e6',
        why: 'The wall: d5 stays protected, and your f8-bishop is free.',
        ideas: ['development'],
        marks: ['e6d5'],
        whyNot: [
          {
            san: 'dxc4',
            alsoGood: true,
            text: 'Also good: after Bxc4 e6 you have a solid position and the d5 square for a knight. ...e6 keeps more tension.',
          },
        ],
      },
      {
        san: 'Nc3',
        why: 'White adds pressure on d5.',
        ideas: ['development'],
        marks: ['c3d5:red'],
      },
      {
        san: 'Ne7',
        why: 'The knight guards d5 once more and is ready for c6, f5 or g6.',
        ideas: ['development'],
        marks: ['e7d5'],
      },
      {
        san: 'Nf3',
        why: 'White develops the king\'s knight.',
        ideas: ['development'],
      },
      {
        san: 'Nd7',
        why: 'Develops the other knight. It can go to b6 to hit c4, or support ...c5 later.',
        ideas: ['development'],
        marks: ['d7b6'],
      },
      {
        san: 'cxd5',
        why: 'White releases the tension.',
        marks: ['d5'],
      },
      {
        san: 'cxd5',
        why: 'Take back with the c-pawn: your pawn on d5 stays solid, and the c-file opens for your rook.',
        ideas: ['half-open-file'],
        marks: ['a8c8'],
      },
      {
        san: 'Be2',
        why: 'White develops the bishop.',
        ideas: ['development'],
      },
      {
        san: 'Nc6',
        why: 'The knight heads for c6, where it hits d4 and b4.',
        ideas: ['pawn-chain'],
        marks: ['c6d4'],
      },
    ],
    plan:
      'Your structure is solid and your pieces are coming out. Play ...Be7 (it also eyes the h4-pawn), ...Nb6 or ...Rc8, and attack d4. Castle short once your bishop is developed: White\'s h-pawn is already blocked by yours, so an attack there is slow.',
  },
  // ---------------------------------------------------------------- The Fantasy Variation
  {
    id: 'fantasy-main',
    name: '3.f3: the Fantasy Variation',
    kind: 'branch',
    from: { line: 'main', ply: 4 },
    often: 'sometimes',
    summary:
      'White backs up e4 with 3.f3: take on e4, and after fxe4 strike back with ...e5, using the e1–h4 diagonal that f3 opened (...Qh4+).',
    moves: [
      {
        san: 'f3',
        why: 'White protects e4 with a pawn, so that a trade on e4 is answered by fxe4 and White keeps two pawns in the centre.',
        ideas: ['center'],
        marks: ['f3e4', 'e1h4:red'],
        deeper:
          'f3 has a cost: it takes the knight\'s best square, and the e1–h4 diagonal, which leads straight to White\'s king, is open. A queen on h4 now gives check. Keep that diagonal in mind for the whole game.',
      },
      {
        san: 'dxe4',
        why: 'You take on e4 so that White has to take back with the f-pawn, which leaves the king a little open.',
        ideas: ['counter-center'],
        marks: ['d5e4'],
        whyNot: [
          {
            san: 'e6',
            alsoGood: true,
            text: 'Just as good: a solid French-style set-up, and ...c5 later. Its downside is the c8-bishop, which stays behind the e6-pawn. ...dxe4 and ...e5 give you open lines and easy plans.',
          },
        ],
      },
      {
        san: 'fxe4',
        why: 'White takes back and keeps two pawns in the centre, but the king\'s diagonal (e1–h4) is now open.',
        marks: ['d4', 'e4', 'e1h4:red'],
      },
      {
        san: 'e5',
        why: 'Strike at once: ...e5 hits d4, and your queen is ready for ...Qh4+ along the open diagonal. White\'s big centre is under fire.',
        ideas: ['counter-center', 'pawn-break'],
        marks: ['e5d4', 'd8h4'],
        whyNot: [
          {
            san: 'Nf6',
            text: 'It runs into e5: the knight is chased back with gain of time and White\'s centre grows. Hit the centre with a pawn first.',
          },
        ],
        deeper:
          'If White ignores the threat on the diagonal, ...Qh4+ comes. Many natural moves lose material here: 5.dxe5? Qh4+ wins the e4-pawn with check, and 5.d5? Qh4+ wins the h1-rook (see "5.d5? The queen check on h4"). Only 5.Nf3, which covers h4, really keeps the balance.',
      },
      {
        san: 'Nf3',
        why: 'The best move: the knight attacks e5 and covers h4, so ...Qh4+ is no longer possible.',
        ideas: ['development'],
        marks: ['f3e5:red', 'f3h4'],
      },
      {
        san: 'Bg4',
        why: 'The bishop pins the knight to White\'s queen: the knight that attacks e5 and guards h4 can\'t move freely.',
        ideas: ['pin'],
        marks: ['g4d1', 'g4f3'],
        whyNot: [
          {
            san: 'Bd6',
            text: 'It defends e5, but dxe5 hits the bishop, and ...Bxe5 runs into Nxe5: you are simply a pawn down. The pin on f3 keeps e5 safe without that.',
          },
        ],
      },
      {
        san: 'Bc4',
        why: 'White develops the bishop toward f7, your weak spot near the king.',
        ideas: ['f7'],
        marks: ['c4f7:red'],
      },
      {
        san: 'Nd7',
        why: 'Defends e5 a second time. From d7 the knight can go to f6 next, and it doesn\'t block your c-pawn or your queen.',
        ideas: ['development'],
        marks: ['d7e5', 'd7f6'],
        whyNot: [
          {
            san: 'Nf6',
            text: 'It leaves e5 without a guard, and that opens f7 to a trick: Bxf7+ wins a pawn and drives your king to e7, stuck in the centre. Guard e5 with ...Nd7 first.',
          },
        ],
      },
      {
        san: 'O-O',
        why: 'White castles. White\'s rook now looks down the open f-file at f7.',
        ideas: ['castle'],
        marks: ['f1f7:red'],
      },
      {
        san: 'Ngf6',
        why: 'Develops the knight, guards the kingside and hits e4.',
        ideas: ['development'],
        marks: ['f6e4'],
      },
      {
        san: 'c3',
        why: 'White backs up d4 with a pawn.',
        marks: ['c3d4'],
      },
      {
        san: 'Bd6',
        why: 'The bishop guards e5 and prepares castling. Your centre stands firm.',
        ideas: ['development', 'castle'],
        marks: ['d6e5', 'e8g8'],
      },
    ],
    plan:
      'Castle short, bring the queen to e7 or c7, and keep e5 well guarded. Watch f7: White\'s bishop on c4 and rook on f1 both aim at it. Later ...exd4 or ...b5 (kicking the c4-bishop) can open the game for your pieces. The position is equal.',
  },

  // ---------------------------------------------------------------- White's mistakes you punish
  {
    id: 'adv-rook-h1',
    name: '4.g4 Be4 5.Nc3?? The rook in the corner',
    kind: 'trap',
    from: { line: 'adv-g4', ply: 8 },
    often: 'sometimes',
    summary:
      'After 4.g4 Be4 White attacks your bishop with a developing move (5.Nc3 or 5.Nd2) and forgets the long diagonal: ...Bxh1 wins a whole rook.',
    moves: [
      {
        san: 'Nc3',
        why: 'A natural developing move that attacks your bishop. But g4 has emptied g2: the bishop now sees all the way to the rook on h1.',
        mistake: true,
        marks: ['e4h1', 'c3e4:red'],
        deeper:
          '5.Nd2?? and 5.Bd3?? lose the rook the same way. Only 5.f3 blocks the diagonal. When a pawn moves, ask what squares and lines it opened.',
      },
      {
        san: 'Bxh1',
        why: 'Take the rook. You are a whole rook up for nothing.',
        marks: ['e4h1'],
      },
      {
        san: 'f3',
        why: 'White shuts the bishop in the corner, hoping to win it later with Kf2.',
        ideas: ['trapped-piece'],
        marks: ['f3', 'h1'],
      },
      {
        san: 'e6',
        why: 'Calm development. The bishop can wait: even if White wins it back one day, you are still ahead.',
        ideas: ['development'],
        marks: ['f8e7'],
      },
      {
        san: 'Be3',
        why: 'White develops.',
        ideas: ['development'],
      },
      {
        san: 'Ne7',
        why: 'The knight heads for g6 and h4, where it hits f3 and frees the way out for your bishop.',
        ideas: ['development'],
        marks: ['e7g6', 'g6h4', 'h4f3'],
      },
    ],
    plan:
      'Bring the knight to g6 and h4 to attack f3, or push ...h5 to open lines, and the bishop comes out via g2. Even if the bishop is lost one day, you are still the exchange up (a rook for a bishop). Develop, castle and trade pieces.',
  },
  {
    id: 'adv-d4-falls',
    name: '11.Bd3? The d4-pawn falls',
    kind: 'trap',
    from: { line: 'adv-main', ply: 20 },
    often: 'sometimes',
    summary:
      'White attacks your f5-knight with 11.Bd3, but the bishop on e2 was shielding the queen from your g4-bishop: ...Nfxd4 wins the d4-pawn.',
    moves: [
      {
        san: 'Bd3',
        why: 'White attacks your knight on f5. But the bishop on e2 stood between your g4-bishop and White\'s queen. Now the f3-knight is pinned, and d4 has lost a real defender.',
        mistake: true,
        marks: ['d3f5:red', 'g4d1', 'f5d4'],
      },
      {
        san: 'Nfxd4',
        why: 'Take the pawn. If Nxd4, then ...Bxd1 takes the queen: the knight on f3 couldn\'t move.',
        ideas: ['pin', 'pawn-chain'],
        marks: ['f5d4', 'g4d1'],
      },
      {
        san: 'Bxd4',
        why: 'White takes the knight with the bishop instead.',
        marks: ['e3d4'],
      },
      {
        san: 'Bxf3',
        why: 'First remove the knight that guards d4...',
        ideas: ['trades'],
        marks: ['g4f3', 'c6d4'],
      },
      {
        san: 'Qxf3',
        why: 'White takes back with the queen.',
      },
      {
        san: 'Nxd4',
        why: '...and now take the bishop on d4. Your knight hits the queen, and you are a clean pawn up.',
        marks: ['c6d4', 'd4f3'],
      },
      {
        san: 'Qe3',
        why: 'The queen steps away and attacks your knight.',
        marks: ['e3d4:red'],
      },
      {
        san: 'Nc6',
        why: 'The knight goes back to safety. White\'s centre has lost its base, and the e5-pawn stands alone.',
        marks: ['c6e5'],
      },
    ],
    plan:
      'You are a pawn up with a solid position. Develop with ...Be7 and ...O-O, put a rook on c8, and trade pieces: the e5-pawn will become a target too.',
  },
  {
    id: 'fantasy-qh4',
    name: '5.d5? The queen check on h4',
    kind: 'trap',
    from: { line: 'fantasy-main', ply: 8 },
    often: 'sometimes',
    summary:
      'In the Fantasy, White pushes 5.d5 to attack c6 and forgets the open e1–h4 diagonal: ...Qh4+ and ...Qxe4+ win the rook on h1.',
    moves: [
      {
        san: 'd5',
        why: 'White pushes to attack your c6-pawn and gain space. But it leaves e4 without a pawn guard, and the e1–h4 diagonal is still open.',
        mistake: true,
        marks: ['d5c6:red', 'd8h4'],
        deeper:
          'Other natural moves lose material in the same way: 5.dxe5? Qh4+ wins the e4-pawn with check, and 5.c3? or 5.Be3? allow ...Qh4+ too. Only 5.Nf3 covers h4.',
      },
      {
        san: 'Qh4+',
        why: 'Check along the diagonal that the f-pawn used to guard.',
        ideas: ['early-queen'],
        marks: ['h4e1'],
      },
      {
        san: 'g3',
        why: 'White blocks the check. But now the queen can take e4 with check.',
        marks: ['g3'],
      },
      {
        san: 'Qxe4+',
        why: 'A fork: check to the king and an attack on the rook on h1.',
        ideas: ['fork-trick'],
        marks: ['e4e1', 'e4h1'],
      },
      {
        san: 'Qe2',
        why: 'White blocks the check.',
        marks: ['e2'],
      },
      {
        san: 'Qxh1',
        why: 'You take the rook. You are a rook up.',
        marks: ['h1'],
      },
      {
        san: 'Qxe5+',
        why: 'White takes the e5-pawn with check, hoping to attack your king.',
        marks: ['e5e8:red'],
      },
      {
        san: 'Be7',
        why: 'Block the check with a developing move. Your king is safe, and next you can castle or play ...Nf6.',
        ideas: ['development'],
        marks: ['e7', 'e8g8'],
      },
    ],
    plan:
      'You are a rook up. Your queen can grab the g1-knight too (...Qxg1) or come back to safety; then develop with ...Nf6 and ...Nd7, castle and trade pieces.',
  },

  // ---------------------------------------------------------------- Your own mistakes to avoid
  {
    id: 'adv-h4-e6',
    name: '4.h4 e6?? The bishop has no square',
    kind: 'trap',
    from: { line: 'adv-h4', ply: 7 },
    often: 'common',
    summary:
      'Against 4.h4, the routine 4...e6?? loses the bishop: g4 Be4 f3, and it has no safe square left. Answer 4.h4 with ...h5.',
    moves: [
      {
        san: 'e6',
        why: 'The usual move in the Advance, but here it ignores White\'s threat: the h-pawn is ready to join g4 and f3 in a hunt for your bishop.',
        mistake: true,
        marks: ['h4h5:red', 'g2g4:red'],
      },
      {
        san: 'g4',
        why: 'The pawn chases the bishop.',
        ideas: ['trapped-piece'],
        marks: ['g4f5:red'],
      },
      {
        san: 'Be4',
        why: 'The best square, hitting the h1-rook. But White has an answer.',
        marks: ['e4h1'],
      },
      {
        san: 'f3',
        why: 'The bishop is attacked again, and look at its squares: g6 runs into h5, f5 is covered by the g4-pawn, h7 is blocked by your own pawn.',
        ideas: ['trapped-piece'],
        marks: ['f3e4:red', 'h4h5:red', 'g4f5:red'],
      },
      {
        san: 'Bxc2',
        why: 'The bishop is lost anyway, so you take a pawn for it.',
        marks: ['e4c2'],
      },
      {
        san: 'Qxc2',
        why: 'White wins the bishop for a pawn.',
        marks: ['c2'],
      },
    ],
    plan:
      'You are a piece for a pawn down. The lesson: when White pushes h4 (or g4), count your bishop\'s squares first and play ...h5 (or ...h6) so it always has h7. ...e6 comes after that.',
  },
  {
    id: 'adv-bd3-e6',
    name: '4.Bd3 e6? The routine move',
    kind: 'trap',
    from: { line: 'adv-bd3', ply: 7 },
    often: 'sometimes',
    summary:
      'Against 4.Bd3, the routine 4...e6? lets White take on f5: exf5 leaves you with doubled f-pawns and holes on e5 and e6. Take on d3 instead.',
    moves: [
      {
        san: 'e6',
        why: 'The usual wall, but White\'s bishop is attacking yours and you didn\'t answer. If White takes on f5, you must take back with the e-pawn.',
        mistake: true,
        marks: ['d3f5:red'],
      },
      {
        san: 'Bxf5',
        why: 'White trades bishops on f5.',
        ideas: ['trades'],
        marks: ['f5'],
      },
      {
        san: 'exf5',
        why: 'You have to take back with the e-pawn: now you have two f-pawns, and the e6 square is a hole that White\'s knight can use (Ne2–f4 or Nd2–f3–g5).',
        marks: ['f5', 'f7', 'e6:red'],
      },
    ],
    plan:
      'Your pawns are damaged and White has an easy plan: bring the knights to the holes around your pawns and press on the light squares. The lesson: when White offers a bishop trade with Bd3, take it with ...Bxd3, so you decide how the pawns stand.',
  },
];
