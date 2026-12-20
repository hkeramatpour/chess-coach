// Black's deviations inside the Queen's Gambit Declined (after 1.d4 d5 2.c4 e6).
// See queens-gambit.ts and types.ts for the format.
import type { Line } from './types.ts';

export const qgdLines: Line[] = [
  // ---------------------------------------------------------------- 3...c5 Tarrasch
  {
    id: 'qgd-tarrasch',
    name: '3...c5 Tarrasch Defence',
    kind: 'branch',
    from: { line: 'main', ply: 5 },
    moves: [
      {
        san: 'c5',
        why: 'The Tarrasch Defence: Black hits your d4-pawn at once instead of defending passively. Black is ready to accept an isolated pawn on d5 in return for free, active pieces.',
        ideas: ['counter-center', 'iqp'],
        marks: ['c5d4:red'],
        deeper:
          'Siegbert Tarrasch, a great teacher of the early 1900s, believed that free piece play was worth more than a perfect pawn structure. After the trades on d5 and c5 or d4, Black is usually left with a lone pawn on d5: no pawn on the c- or e-file can ever defend it. It gives Black open lines, and gives you a fixed target for the whole game.',
      },
      {
        san: 'cxd5',
        why: 'Same idea as in the main line: trade your c-pawn for Black\'s d-pawn. When Black takes back with the e-pawn, the d5-pawn has no pawn neighbours left on the e-file.',
        ideas: ['iqp'],
        marks: ['c4d5'],
      },
      {
        san: 'exd5',
        why: 'Black takes back with the pawn to keep a pawn in the centre.',
        marks: ['d5'],
      },
      {
        san: 'Nf3',
        why: 'Develops and adds a defender to d4, which Black\'s c5-pawn is attacking. From f3 the knight can later jump to d4, the square right in front of the d5-pawn.',
        ideas: ['development', 'iqp'],
        marks: ['f3d4'],
      },
      {
        san: 'Nc6',
        why: 'Black adds a second attacker on d4.',
        ideas: ['development'],
        marks: ['c6d4:red', 'c5d4:red'],
      },
      {
        san: 'g3',
        why: 'Prepares Bg2, the best square for this bishop: from g2 it looks straight down the long diagonal at d5, Black\'s weakness.',
        ideas: ['fianchetto', 'iqp'],
        marks: ['f1g2', 'g2d5'],
        deeper:
          'This is the classical answer to the Tarrasch (often called the Rubinstein setup). Against an isolated pawn the plan is simple: first control the square in front of it (d4), then trade pieces and attack it with everything. The bishop on g2 is the piece that does both: it hits d5 and it guards your king.',
      },
      {
        san: 'Nf6',
        why: 'Black develops and defends d5 with a piece.',
        ideas: ['development'],
        marks: ['f6d5'],
      },
      {
        san: 'Bg2',
        why: 'The bishop takes its place on the long diagonal, aimed at d5.',
        ideas: ['fianchetto'],
        marks: ['g2d5'],
      },
      {
        san: 'Be7',
        why: 'Black develops the bishop and gets ready to castle.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'Your king is safe behind the g2-bishop. Now you are ready to start working on the d5-pawn.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'Black castles too. Black\'s plan is active piece play: ...Be6, ...Re8 and maybe ...c4 or ...Ne4.',
        ideas: ['castle'],
      },
    ],
    plan: 'Play Bg5 (it attacks the f6-knight, one of d5\'s defenders) and dxc5 or a knight to d4 once Black\'s c-pawn has been exchanged. The square d4 in front of the isolated pawn is your best outpost: put a knight there. Then attack d5 with Rd1, Qb3 and the g2-bishop, and trade pieces: the fewer pieces on the board, the weaker the isolated pawn becomes.',
    summary: 'Black accepts an isolated d-pawn for active pieces: you fianchetto your bishop on g2, take the d4-square and attack d5.',
  },

  // ---------------------------------------------------------------- 3...c6 Triangle
  {
    id: 'qgd-c6',
    name: '3...c6 the Triangle (Semi-Slav move order)',
    kind: 'branch',
    from: { line: 'main', ply: 5 },
    moves: [
      {
        san: 'c6',
        why: 'Black builds a triangle of pawns (c6, d5, e6) before developing the knight. Black is keeping options open: the Semi-Slav with ...Nf6 or a quick ...dxc4 grabbing the pawn.',
        ideas: ['pawn-chain'],
        marks: ['c6d5', 'e6d5'],
        deeper:
          'Strong players use 3...c6 to avoid your Exchange Variation with Bg5: without a knight on f6 there is nothing for the bishop to pin. If you play 4.Nf3 Nf6, Black can reach the Semi-Slav, a sharp opening with tons of theory. The simple answer is to take on d5 at once.',
      },
      {
        san: 'cxd5',
        why: 'Take on d5 straight away, before Black can choose the Semi-Slav. After ...exd5 you have your Carlsbad structure again.',
        ideas: ['carlsbad'],
        marks: ['c4d5'],
        deeper:
          'Black can also take back with 4...cxd5. Then the pawns are symmetrical and Black\'s c8-bishop is still shut in behind e6: a quiet game where you develop normally (Nf3, Bf4, e3, Bd3) and use the open c-file. Most players prefer 4...exd5, which leads to the structure of this course.',
      },
      {
        san: 'exd5',
        why: 'Black takes back with the e-pawn: the same pawns as in the main line. The c8-bishop\'s diagonal opens, and it wants to go to f5.',
        ideas: ['carlsbad', 'bad-bishop'],
        marks: ['c8f5:red'],
      },
      {
        san: 'Qc2',
        why: 'Since Black has no knight on f6 yet, Bg5 has nothing to pin. So stop the bishop instead: from c2 the queen covers f5, and ...Bf5 would just lose the bishop.',
        ideas: ['bad-bishop'],
        marks: ['c2f5', 'c8f5:red'],
        whyNot: [
          {
            san: 'Nf3',
            alsoGood: true,
            text: 'Also fine, but then 5...Bf5 develops Black\'s problem bishop to its best square for free. Qc2 keeps it locked in, which is the whole point of the structure.',
          },
        ],
        deeper:
          'Black\'s best try is 5...g6, to play ...Bf5 next with the pawn on g6 behind it. Then develop calmly with Bf4, e3 and Bd3, and if Black\'s bishop takes on d3, take back with the queen. The holes around g6 and h6 are a small bonus for you.',
      },
      {
        san: 'Nf6',
        why: 'Black develops the knight to its natural square.',
        ideas: ['development'],
        marks: ['f6d5', 'f6e4'],
      },
      {
        san: 'Bg5',
        why: 'Now there is a knight to pin, so the bishop comes to g5, just like in the main line.',
        ideas: ['pin', 'development'],
        marks: ['g5d8'],
      },
      {
        san: 'Be7',
        why: 'Black breaks the pin.',
        ideas: ['pin'],
      },
      {
        san: 'e3',
        why: 'Opens the f1-bishop\'s diagonal and supports d4, as always in this structure.',
        ideas: ['development'],
        marks: ['f1d3'],
      },
      {
        san: 'Nbd7',
        why: 'Black develops toward f8 and g6.',
        ideas: ['development'],
      },
      {
        san: 'Bd3',
        why: 'The bishop to its best square, next to the queen on the b1–h7 diagonal.',
        ideas: ['development'],
        marks: ['d3h7'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'Nf3',
        why: 'Develops the last minor piece and controls e5.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Re8',
        why: 'The rook takes the half-open e-file.',
        ideas: ['half-open-file'],
      },
      {
        san: 'O-O',
        why: 'You castle, and you are back in the main line position after 10.O-O, just reached by a different move order.',
        ideas: ['castle'],
      },
    ],
    plan: 'This is exactly the main line position after 10.O-O, so the plan is the same: Rab1, b4, a4 and b5, the minority attack. The lesson: when Black plays ...c6 early, take on d5 at once and use Qc2 to keep the c8-bishop out of f5.',
    summary: 'Black plays ...c6 before ...Nf6: take on d5 at once and play Qc2 to stop ...Bf5, and you reach the main line by another road.',
  },

  // ---------------------------------------------------------------- 3...Be7
  {
    id: 'qgd-be7',
    name: '3...Be7 avoiding the pin',
    kind: 'branch',
    from: { line: 'main', ply: 5 },
    moves: [
      {
        san: 'Be7',
        why: 'Black develops the bishop before the knight. The idea is to make Bg5 useless: if your bishop comes to g5, Black just trades it with ...Bxg5.',
        ideas: ['development'],
        marks: ['e7g5:red'],
      },
      {
        san: 'cxd5',
        why: 'Still the best moment to take on d5 and fix the Carlsbad structure.',
        ideas: ['carlsbad'],
        marks: ['c4d5'],
      },
      {
        san: 'exd5',
        why: 'Black takes back with the pawn, as usual.',
        ideas: ['carlsbad'],
      },
      {
        san: 'Bf4',
        why: 'Bg5 would just be traded, so the bishop goes to f4 instead. It is active there, outside the pawn chain, and it controls the important squares e5 and b8.',
        ideas: ['development'],
        marks: ['f4b8', 'f4e5'],
        deeper:
          'A useful rule for this structure: develop your dark-squared bishop BEFORE you play e3, so it doesn\'t get shut in behind your own pawns. Whether it goes to g5 or f4 depends on where it can do the most work.',
      },
      {
        san: 'Nf6',
        why: 'Black develops the knight.',
        ideas: ['development'],
      },
      {
        san: 'e3',
        why: 'Now e3, with the bishop already outside. It supports d4 and opens the f1-bishop.',
        ideas: ['development'],
        marks: ['f1d3', 'e3d4'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'Bd3',
        why: 'The bishop goes to its best square, aimed at h7 and covering f5.',
        ideas: ['development', 'bad-bishop'],
        marks: ['d3h7', 'd3f5'],
      },
      {
        san: 'c6',
        why: 'Black supports d5 with a pawn: the familiar Carlsbad setup.',
        ideas: ['carlsbad'],
        marks: ['c6d5'],
      },
      {
        san: 'Qc2',
        why: 'Just like in the main line: the queen joins the bishop on the b1–h7 diagonal and stops ...Bf5.',
        ideas: ['bad-bishop'],
        marks: ['c2h7', 'c2f5'],
      },
      {
        san: 'Nbd7',
        why: 'Black develops the last knight.',
        ideas: ['development'],
      },
      {
        san: 'Nf3',
        why: 'Develops and controls e5, together with the f4-bishop.',
        ideas: ['development'],
        marks: ['f3e5', 'f4e5'],
      },
      {
        san: 'Re8',
        why: 'The rook takes the half-open e-file.',
        ideas: ['half-open-file'],
      },
      {
        san: 'O-O',
        why: 'You castle. The position is the main line with your bishop on f4 instead of g5.',
        ideas: ['castle'],
      },
    ],
    plan: 'The same plan as the main line: Rab1, b4, a4 and b5. One difference to know: the bishop on f4 can be hit by ...Nh5. If it comes, move the bishop back (to g5 or g3) instead of letting Black trade the knight for it with tempo, or answer with a move that keeps the bishop safe.',
    summary: 'Black develops the bishop first to make Bg5 pointless: take on d5 and put your bishop on f4 instead.',
  },

  // ---------------------------------------------------------------- 3...Bb4
  {
    id: 'qgd-bb4',
    name: '3...Bb4 pinning the knight',
    kind: 'branch',
    from: { line: 'main', ply: 5 },
    moves: [
      {
        san: 'Bb4',
        why: 'Black pins your c3-knight, one of the attackers of d5. It is a mix of the Queen\'s Gambit Declined and the Nimzo-Indian.',
        ideas: ['pin'],
        marks: ['b4c3:red', 'b4e1:red'],
      },
      {
        san: 'cxd5',
        why: 'Take on d5 and fix the Carlsbad structure, as usual.',
        ideas: ['carlsbad'],
        marks: ['c4d5'],
      },
      {
        san: 'exd5',
        why: 'Black takes back with the pawn.',
        ideas: ['carlsbad'],
      },
      {
        san: 'Nf3',
        why: 'Develops and defends d4. With the c3-knight pinned, it is good to have another piece watching the centre.',
        ideas: ['development'],
        marks: ['f3d4', 'f3e5'],
      },
      {
        san: 'Nf6',
        why: 'Black develops and defends d5.',
        ideas: ['development'],
        marks: ['f6d5'],
      },
      {
        san: 'Bg5',
        why: 'The bishop pins the f6-knight in return. Now both sides have a pinned knight.',
        ideas: ['pin', 'development'],
        marks: ['g5d8'],
      },
      {
        san: 'O-O',
        why: 'Black castles, so the f6-knight is no longer pinned to the queen in a dangerous way.',
        ideas: ['castle'],
      },
      {
        san: 'e3',
        why: 'Supports d4 and opens the f1-bishop. Next Bd3 and O-O.',
        ideas: ['development'],
        marks: ['f1d3'],
      },
      {
        san: 'c5',
        why: 'Black hits d4, ready to take on c3 and push ...c4 to gain space on the queenside.',
        ideas: ['counter-center'],
        marks: ['c5d4:red'],
      },
      {
        san: 'Bd3',
        why: 'Develops the bishop to its best square and gets ready to castle.',
        ideas: ['development'],
        marks: ['d3h7'],
      },
    ],
    plan: 'Castle and play Rc1. If Black takes on c3 (...Bxc3 bxc3), you get the two bishops and a pawn on c3 that supports d4. If Black pushes ...c4, your bishop drops back to c2 and your plan becomes the central push e3–e4, since the queenside is closed.',
    summary: 'Black pins your knight with ...Bb4: take on d5, develop with Nf3, Bg5, e3 and Bd3, and don\'t fear ...Bxc3, which gives you the two bishops.',
  },

  // ---------------------------------------------------------------- 4...Nxd5
  {
    id: 'qgd-nxd5',
    name: '4...Nxd5 taking back with the knight',
    kind: 'branch',
    from: { line: 'main', ply: 7 },
    moves: [
      {
        san: 'Nxd5',
        why: 'Black takes back with the knight instead of the pawn, to avoid the Carlsbad structure. The cost: Black gives up the centre.',
        marks: ['d5c3:red'],
      },
      {
        san: 'e4',
        why: 'Take the whole centre with gain of time: the pawn attacks the d5-knight, and you now have pawns on d4 and e4 against none in Black\'s centre.',
        ideas: ['center', 'tempo'],
        marks: ['e4d5', 'd4', 'e4'],
      },
      {
        san: 'Nxc3',
        why: 'Black trades knights. After bxc3 your centre gets even stronger, but Black hopes to attack it with ...c5.',
        ideas: ['trades'],
      },
      {
        san: 'bxc3',
        why: 'Take back toward the centre: the c3-pawn supports d4.',
        ideas: ['center'],
        marks: ['c3d4'],
      },
      {
        san: 'c5',
        why: 'Black attacks your centre at once, the only way to fight it.',
        ideas: ['counter-center'],
        marks: ['c5d4:red'],
      },
      {
        san: 'Nf3',
        why: 'Develops and defends d4 a second time.',
        ideas: ['development'],
        marks: ['f3d4'],
      },
      {
        san: 'cxd4',
        why: 'Black trades pawns on d4.',
      },
      {
        san: 'cxd4',
        why: 'Take back with the pawn: now you have the classic duo d4 + e4, the ideal centre.',
        ideas: ['center'],
        marks: ['d4', 'e4'],
      },
      {
        san: 'Bb4+',
        why: 'Black checks, hoping to trade pieces to reduce the power of your centre.',
        ideas: ['trades'],
        marks: ['b4e1:red'],
      },
      {
        san: 'Bd2',
        why: 'Block the check with a developing move. If Black trades bishops, your queen comes into play.',
        ideas: ['development'],
        marks: ['d2b4'],
      },
      {
        san: 'Bxd2+',
        why: 'Black trades bishops.',
        ideas: ['trades'],
      },
      {
        san: 'Qxd2',
        why: 'Take back with the queen: it defends d4 and connects with the rest of your army.',
        marks: ['d2d4'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'Bc4',
        why: 'The bishop goes to its most active square, aimed at f7 and supporting the push d5 later.',
        ideas: ['development'],
        marks: ['c4f7', 'd4d5'],
      },
    ],
    plan: 'Castle and put your rooks on d1 and e1 behind the centre pawns. Your big trump is the push d5 (or e5) at the right moment: it opens lines for your pieces toward Black\'s king. Black will press on d4 and play ...b6 and ...Bb7 against e4; keep both pawns defended and don\'t push them too early.',
    summary: 'Black takes back with the knight: 5.e4 gains time and gives you the ideal pawn centre on d4 and e4.',
  },

  // ---------------------------------------------------------------- 5...Nbd7 and the Elephant Trap
  {
    id: 'qgd-nbd7',
    name: '5...Nbd7: don\'t fall for the Elephant Trap',
    kind: 'branch',
    from: { line: 'main', ply: 9 },
    moves: [
      {
        san: 'Nbd7',
        why: 'Black develops the knight and unpins in a sneaky way: the d5-pawn looks hanging, but it is a trap.',
        ideas: ['development'],
        marks: ['d5', 'f8b4:red'],
      },
      {
        san: 'e3',
        why: 'Just continue developing. The d5-pawn is not really hanging: taking it walks into the Elephant Trap.',
        ideas: ['development'],
        marks: ['f1d3'],
        whyNot: [
          {
            san: 'Nxd5',
            text: 'The Elephant Trap: 6...Nxd5! 7.Bxd8 Bb4+ and Black takes your queen back with check, ending up a piece ahead. See the line "The Elephant Trap".',
          },
        ],
      },
      {
        san: 'c6',
        why: 'Black supports d5 with a pawn: the usual Carlsbad setup.',
        ideas: ['carlsbad'],
        marks: ['c6d5'],
      },
      {
        san: 'Bd3',
        why: 'The bishop to its best square, aimed at h7 and covering f5.',
        ideas: ['development', 'bad-bishop'],
        marks: ['d3h7', 'd3f5'],
      },
      {
        san: 'Be7',
        why: 'Black develops and gets ready to castle.',
        ideas: ['castle'],
      },
      {
        san: 'Qc2',
        why: 'The queen joins the bishop and keeps the c8-bishop out of f5.',
        ideas: ['bad-bishop'],
        marks: ['c2f5', 'c2h7'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'Nf3',
        why: 'Develops and controls e5.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Re8',
        why: 'The rook takes the half-open e-file.',
        ideas: ['half-open-file'],
      },
      {
        san: 'O-O',
        why: 'You castle, and you are back in the main line after 10.O-O.',
        ideas: ['castle'],
      },
    ],
    plan: 'This is the main line position, so carry on with Rab1, b4, a4 and b5. The lesson of this move order: when a central pawn looks free in the opening, check what the pinned piece can do once you take it.',
    summary: 'Black plays ...Nbd7 to set the Elephant Trap: don\'t take on d5, just play e3, Bd3 and Qc2 and you are back in the main line.',
  },
  {
    id: 'qgd-elephant',
    name: 'The Elephant Trap: 6.Nxd5?? loses a piece',
    kind: 'trap',
    from: { line: 'qgd-nbd7', ply: 10 },
    moves: [
      {
        san: 'Nxd5',
        mistake: true,
        why: 'It looks like a free pawn: the f6-knight is pinned, so it seems it can\'t take back. But the pin is not real.',
        marks: ['c3d5', 'f6d5:red'],
      },
      {
        san: 'Nxd5',
        why: 'Black takes back anyway, even though it leaves the queen on d8 to your bishop.',
        marks: ['g5d8:red', 'f8b4:red'],
      },
      {
        san: 'Bxd8',
        why: 'You take the queen: if you don\'t, you have simply lost your knight on d5. It looks like you are winning the queen for a knight, but Black has a surprise ready.',
        marks: ['g5d8'],
      },
      {
        san: 'Bb4+',
        why: 'The point: check! Your king has to deal with the check, and your queen on d1 can only block on d2, where Black takes it.',
        ideas: ['pin'],
        marks: ['b4e1:red', 'd1d2'],
      },
      {
        san: 'Qd2',
        why: 'The only legal move: your king can\'t step aside (d2 is covered by the bishop, and your own pawn is still on e2), so the queen has to block.',
        marks: ['b4d2:red'],
      },
      {
        san: 'Bxd2+',
        why: 'Black takes your queen with check.',
        marks: ['d2e1:red'],
      },
      {
        san: 'Kxd2',
        why: 'You take the bishop back.',
      },
      {
        san: 'Kxd8',
        why: 'Black takes your bishop on d8. Count: both queens are gone, but Black has won a knight and you won only a pawn. Black is a piece up.',
        marks: ['d8'],
      },
    ],
    plan: 'Don\'t get here! Remember the pattern: a knight pinned to the queen can still move if moving it creates something bigger, here a check on b4 that wins back the queen. In the Exchange Variation, never take on d5 while Black has a knight on d7 and the b4-square is open for the bishop. Just play e3.',
    summary: 'You grab d5 with 6.Nxd5?? and the "pinned" knight takes back: 7.Bxd8 Bb4+ wins your queen back, and Black is a piece up.',
  },

  // ---------------------------------------------------------------- 5...c6
  {
    id: 'qgd-c6-early',
    name: '5...c6: answer with Qc2',
    kind: 'branch',
    from: { line: 'main', ply: 9 },
    moves: [
      {
        san: 'c6',
        why: 'Black supports d5 with the c-pawn first. Now the d5-pawn is safe, and Black is ready to play ...Bf5.',
        ideas: ['carlsbad'],
        marks: ['c6d5', 'c8f5:red'],
      },
      {
        san: 'Qc2',
        why: 'Stop ...Bf5 at once: with the queen on c2, the bishop can\'t go to f5 without being taken.',
        ideas: ['bad-bishop'],
        marks: ['c2f5', 'c8f5:red'],
        whyNot: [
          {
            san: 'e3',
            alsoGood: true,
            text: 'Also fine: after 6...Bf5 7.Qf3 you attack the bishop and b7. It\'s a good line, but it needs more memory. Qc2 simply takes f5 away.',
          },
        ],
      },
      {
        san: 'Be7',
        why: 'Black develops and unpins.',
        ideas: ['pin'],
      },
      {
        san: 'e3',
        why: 'Supports d4 and opens the f1-bishop.',
        ideas: ['development'],
        marks: ['f1d3'],
      },
      {
        san: 'Nbd7',
        why: 'Black develops the knight.',
        ideas: ['development'],
      },
      {
        san: 'Bd3',
        why: 'The bishop goes to d3, next to the queen on the same diagonal.',
        ideas: ['development'],
        marks: ['d3h7'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'Nf3',
        why: 'Develops and controls e5.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Re8',
        why: 'The rook takes the half-open e-file.',
        ideas: ['half-open-file'],
      },
      {
        san: 'O-O',
        why: 'You castle, and you are in the main line position after 10.O-O.',
        ideas: ['castle'],
      },
    ],
    plan: 'The main line plan: Rab1, b4, a4 and b5. Whenever Black can play ...Bf5 for free, ask yourself whether Qc2 (or Bd3) can stop it: keeping the c8-bishop locked in is half of White\'s game in this structure.',
    summary: 'Black plays ...c6 early to prepare ...Bf5: Qc2 stops it, and you reach the main line.',
  },

  // ---------------------------------------------------------------- Black's mistakes: 6...Ne4?
  {
    id: 'qgd-ne4',
    name: '6...Ne4? leaves d5 without defence',
    kind: 'trap',
    from: { line: 'main', ply: 11 },
    moves: [
      {
        san: 'Ne4',
        mistake: true,
        why: 'Black wants to trade pieces with an active knight, but the f6-knight was the only piece defending d5.',
        marks: ['f6e4', 'd5:red'],
      },
      {
        san: 'Bxe7',
        why: 'Take the bishop with a threat: Black has to take back, and nothing will protect d5 after that.',
        ideas: ['trades'],
        marks: ['g5e7'],
        deeper:
          'Black\'s best try is 7...Nxc3, a counter-attack on your queen: 8.Bxd8 Nxd1 9.Bxc7 Nxb2 and the queens are gone. Material is level, but the engine still gives you a clear advantage (about +1.5) in the endgame that follows.',
      },
      {
        san: 'Qxe7',
        why: 'Black takes back with the queen.',
      },
      {
        san: 'Nxd5',
        why: 'The d5-pawn is free: the knight on e4 has left it, and the queen on e7 doesn\'t defend it. You are a clean pawn up.',
        marks: ['c3d5'],
      },
      {
        san: 'Qd6',
        why: 'Black attacks your knight and gets ready to check on b4.',
        marks: ['d6d5:red', 'd6b4:red'],
      },
      {
        san: 'Nc3',
        why: 'The knight goes home, where it defends your position and attacks the e4-knight. You stay a pawn up.',
        marks: ['c3e4'],
      },
    ],
    plan: 'You are a healthy pawn up (engine: about +2). Develop with Nf3, Bd3 and O-O, trade pieces, and head for an endgame: every trade makes your extra pawn count more.',
    summary: 'Black jumps into e4 too early: 7.Bxe7 and 8.Nxd5 win the d5-pawn that the knight was defending.',
  },

  // ---------------------------------------------------------------- Black's mistakes: 5...Ne4?? out of the pin
  {
    id: 'qgd-trap-pinned-knight',
    name: '5...Ne4?? the pinned knight walks away',
    kind: 'trap',
    from: { line: 'main', ply: 9 },
    moves: [
      {
        san: 'Ne4',
        mistake: true,
        why: 'Black jumps forward to attack your c3-knight and forgets the pin: the f6-knight was the only thing standing between your g5-bishop and Black\'s queen.',
        ideas: ['pin'],
        marks: ['f6e4', 'g5d8'],
      },
      {
        san: 'Bxd8',
        why: 'Take the queen! When a pinned piece moves away, whatever stood behind it is left hanging.',
        ideas: ['pin'],
        marks: ['g5d8'],
        whyNot: [
          {
            san: 'Nxe4',
            text: 'Trading knights first throws the win away: 6...dxe4 7.Bxd8 Bb4+ 8.Qd2 Bxd2+ 9.Kxd2 Kxd8 and material is level. It is the same check on b4 as in the Elephant Trap. Take the queen first.',
          },
        ],
      },
      {
        san: 'Kxd8',
        why: 'Black takes your bishop back. You have won a queen for a bishop.',
      },
      {
        san: 'Nxe4',
        why: 'Trade off Black\'s most active piece. When you are far ahead, every trade brings you closer to a simple, winning endgame.',
        ideas: ['trades'],
        marks: ['c3e4'],
      },
      {
        san: 'dxe4',
        why: 'Black takes back with the pawn.',
      },
      {
        san: 'e3',
        why: 'Open the f1-bishop and calmly finish your development. With a queen more, the only job left is to stay safe.',
        ideas: ['development'],
        marks: ['f1c4'],
      },
    ],
    plan: 'You are a queen for a bishop up (engine: about +6). Develop the rest of your pieces (Ne2, Bc4 or Be2, O-O), keep your king safe, and trade pieces whenever you can. Don\'t hurry to win more: just don\'t give anything back.',
    summary: 'Black moves the pinned f6-knight with 5...Ne4?? and you simply take the queen with 6.Bxd8.',
  },

  // ---------------------------------------------------------------- Black's mistakes: 7...Ne4? with your bishop on d3
  {
    id: 'qgd-trap-ne4-bd3',
    name: '7...Ne4? after Bd3: d5 and the knight both fall',
    kind: 'trap',
    from: { line: 'main', ply: 11 },
    moves: [
      {
        san: 'O-O',
        why: 'Black castles first and keeps ...c6 for later.',
        ideas: ['castle'],
      },
      {
        san: 'Bd3',
        why: 'The bishop goes to its best square, aimed at h7 and also at e4.',
        ideas: ['development'],
        marks: ['d3h7'],
      },
      {
        san: 'Ne4',
        mistake: true,
        why: 'Black wants to trade pieces, but the f6-knight was defending d5, and on e4 the knight is held only by that same d5-pawn.',
        marks: ['f6e4', 'd5:red', 'd3e4'],
      },
      {
        san: 'Bxe7',
        why: 'Trade bishops first, so that Black has to spend a move taking back.',
        ideas: ['trades'],
        marks: ['g5e7'],
      },
      {
        san: 'Qxe7',
        why: 'Black takes back with the queen.',
      },
      {
        san: 'Nxd5',
        why: 'Two attacks at once: the knight hits Black\'s queen, and with the d5-pawn gone, nothing defends the e4-knight against your d3-bishop.',
        ideas: ['tempo'],
        marks: ['d5e7', 'd3e4'],
        deeper:
          'Black can\'t save both. The engine\'s best try is 9...Qh4, going after your kingside, but after 10.g3 the knight is lost anyway: 10...Nxg3 11.fxg3 only gets two pawns for it.',
      },
      {
        san: 'Qd6',
        why: 'The queen escapes and attacks your knight, but the e4-knight is still hanging.',
        marks: ['d6d5:red'],
      },
      {
        san: 'Bxe4',
        why: 'Take the knight. Your d5-knight is now defended by the bishop, and you are a piece and a pawn up.',
        marks: ['e4d5'],
      },
    ],
    plan: 'You are a piece and a pawn up (engine: about +7). Finish development with Ne2 and O-O, retreat the d5-knight to c3 when Black kicks it with ...c6, and trade pieces. Remember the pattern: when the f6-knight leaves, check whether d5 has lost its defender.',
    summary: 'Black jumps to e4 with your bishop already on d3: Bxe7 and Nxd5 hit the queen and the undefended knight at once, and you win a pawn and a piece.',
  },

  // ---------------------------------------------------------------- Black's mistakes: 9...Nh5? and h7
  {
    id: 'qgd-trap-nh5',
    name: '9...Nh5? leaves h7 to your queen and bishop',
    kind: 'trap',
    from: { line: 'main', ply: 17 },
    moves: [
      {
        san: 'Nh5',
        mistake: true,
        why: 'Black opens the e7-bishop\'s diagonal to trade off your g5-bishop. But the f6-knight was the only piece defending h7, and your queen and bishop are both aiming there.',
        marks: ['f6h5', 'c2h7', 'h7:red'],
      },
      {
        san: 'Bxe7',
        why: 'Your bishop was attacked, so trade it first: Black has to take back, and h7 is still hanging.',
        ideas: ['trades'],
        marks: ['g5e7', 'd3h7'],
      },
      {
        san: 'Qxe7',
        why: 'Black takes back with the queen.',
      },
      {
        san: 'Bxh7+',
        why: 'Take the pawn with check. This is why the queen and bishop stand on the same b1–h7 diagonal.',
        marks: ['d3h7', 'c2h7'],
      },
      {
        san: 'Kh8',
        why: 'The king steps aside and attacks your bishop.',
        marks: ['h8h7:red'],
      },
      {
        san: 'Bd3',
        why: 'Bring the bishop home. You are a clean pawn up, and Black\'s king has lost the pawn in front of it.',
        marks: ['h7d3'],
      },
      {
        san: 'Nf4',
        why: 'The knight attacks your bishop and the g2-pawn.',
        marks: ['f4d3:red', 'f4g2:red'],
      },
      {
        san: 'O-O',
        why: 'Castle: your king now guards g2, and if the knight takes on d3, the queen takes back.',
        ideas: ['castle'],
        marks: ['g1g2'],
      },
      {
        san: 'Nxd3',
        why: 'Black takes the bishop.',
        ideas: ['trades'],
      },
      {
        san: 'Qxd3',
        why: 'Take back. You keep an extra pawn in a safe position.',
      },
    ],
    plan: 'You are a healthy pawn up (engine: about +1.8). Keep it simple: put your rooks on the c- and e-files, play the minority attack (Rab1, b4, b5) or the central push e3–e4, and trade pieces. Every trade makes the extra pawn count more.',
    summary: 'Black moves the f6-knight to h5, so nothing defends h7 any more: trade bishops with Bxe7 and take the pawn with Bxh7+.',
  },
];
