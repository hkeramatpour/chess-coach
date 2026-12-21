// The English Opening: 1...e5 lines (the Reversed Sicilian).
// See english.ts and types.ts for the format. "You" are White.
import type { Line } from './types.ts';

export const mainLines: Line[] = [
  // ---------------------------------------------------------------- main: the reversed Dragon
  {
    id: 'main',
    name: 'Main line: 1...e5, the Reversed Sicilian (2...Nf6 3.g3 d5)',
    kind: 'main',
    summary:
      'Black takes the centre with ...e5 and ...d5: you trade on d5, chase the knight with your fianchetto bishop and play b4–b5 on the queenside, a Sicilian Dragon with colours reversed and a move more.',
    plan:
      'The structure tells the plan: Black has the e5-pawn in the centre, you have the half-open c-file and the bishop on the long diagonal. Play on the queenside: Rb1 (or Rc1), Qc2 or Qa4, and the knight to e4 or c5 when it jumps there. The b5-pawn pushes Black\'s c6-knight away from e5 and d4, and the Bg2 looks at b7. Black plays on the other side: ...f6 to hold e5, ...Qd7 and ...Bh3 to trade your important bishop, and sometimes ...f5–f4 against your king. Don\'t let Black trade the g2-bishop for free: if ...Bh3 comes, think about Bxh3 Qxh3 or keeping the bishop with a careful king. An evaluation near +0.2 is normal here: a healthy position with a clear plan.',
    moves: [
      {
        san: 'c4',
        why: 'The English Opening: you fight for the d5-square from the side, with a pawn that can\'t be attacked easily. Your knight and bishop will join the fight for d5.',
        ideas: ['center'],
        marks: ['c4d5'],
        deeper:
          'After 1.e4 or 1.d4 you put a pawn in the centre at once. After 1.c4 you control the centre from the side, like Black does in the Sicilian (1.e4 c5). That is why the English is often called a Sicilian with colours reversed: the plans are the same, and you have one move more.',
      },
      {
        san: 'e5',
        why: 'The most common answer: Black takes the centre with a pawn, like White does after 1.e4. Black is the one playing "1.e4" now, and you are the Sicilian player with an extra move.',
        ideas: ['center'],
        marks: ['e5d4:red'],
      },
      {
        san: 'Nc3',
        why: 'Develop the knight to its best square: it adds a second fighter for d5 (with the c4-pawn) and looks at e4.',
        ideas: ['development', 'center'],
        marks: ['c3d5', 'c4d5', 'c3e4'],
        whyNot: [
          {
            san: 'g3',
            alsoGood: true,
            text: 'Just as good: the fianchetto first and the knight next move. You usually reach the same positions.',
          },
        ],
      },
      {
        san: 'Nf6',
        why: 'Black develops the knight and gets ready for ...d5, the active plan.',
        ideas: ['development'],
        marks: ['f6d5:red'],
        deeper:
          'Black\'s other main move is 2...Nc6, usually with a closed setup (...g6, ...Bg7, ...d6): see "2...Nc6 3.g3 g6: the closed English". Both are very common.',
      },
      {
        san: 'g3',
        why: 'Prepare the fianchetto: the bishop goes to g2, the long diagonal, where it looks at d5 and b7 and guards your king.',
        ideas: ['fianchetto'],
        marks: ['f1g2', 'g2b7'],
        whyNot: [
          {
            san: 'Nf3',
            alsoGood: true,
            text: 'Also good: the Four Knights English after ...Nc6. It is a little sharper (Black has ...e4 hitting the knight). The fianchetto is the simple, all-purpose plan of this course.',
          },
        ],
      },
      {
        san: 'd5',
        why: 'Black hits your c4-pawn and grabs the centre. This is a Sicilian Dragon with colours reversed: Black is playing White\'s attacking move d4, one move behind.',
        ideas: ['counter-center'],
        marks: ['d5c4:red', 'e5', 'd5'],
      },
      {
        san: 'cxd5',
        why: 'Trade your side pawn for Black\'s central pawn: the old Sicilian idea. Now Black\'s piece on d5 will be a target for your Nc3 and the bishop on g2.',
        ideas: ['center'],
        marks: ['c4d5'],
      },
      {
        san: 'Nxd5',
        why: 'Black takes back with the knight, the only good recapture. Taking with the queen loses it: 4...Qxd5?? 5.Nxd5.',
        marks: ['d5'],
      },
      {
        san: 'Bg2',
        why: 'The bishop arrives on the long diagonal and hits the d5-knight a second time. The knight is attacked twice (Nc3, Bg2) and defended once (the queen), so it has to do something.',
        ideas: ['fianchetto', 'tempo'],
        marks: ['g2d5', 'c3d5'],
        whyNot: [
          {
            san: 'Nf3',
            alsoGood: true,
            text: 'Also fine, and the engine likes it just as much. Bg2 first puts the second attacker on d5 at once, so Black has no time for anything else.',
          },
        ],
        deeper:
          'Look at the pressure count on d5: two attackers, one defender. Black has to defend the knight (5...Be6), move it (5...Nb6) or trade it (5...Nxc3). Natural developing moves like 5...Nc6? or 5...Be7? just lose the knight: see "5...Nc6? the knight on d5 hangs".',
      },
      {
        san: 'Nb6',
        why: 'The main move: the knight steps back where nothing hits it. From b6 it looks at c4 and d5.',
        marks: ['d5b6'],
        deeper:
          'Black also plays 5...Nxc3 (see "5...Nxc3: the trade gives you an extra centre pawn") and 5...Be6, holding the knight on d5. Against 5...Be6, play 6.Nf3 Nc6 7.O-O with the same plan.',
      },
      {
        san: 'Nf3',
        why: 'Develop the kingside and get ready to castle. The knight also hits e5, so Black must keep defending it.',
        ideas: ['development', 'castle'],
        marks: ['f3e5'],
      },
      {
        san: 'Nc6',
        why: 'Black develops and defends e5. This knight is now one of e5\'s guards: remember that, because a guard that walks away leaves e5 loose.',
        ideas: ['development'],
        marks: ['c6e5'],
      },
      {
        san: 'O-O',
        why: 'Castle: your king is safe behind the g2-bishop, and you can start your queenside plan.',
        ideas: ['castle'],
      },
      {
        san: 'Be7',
        why: 'Black develops the bishop and prepares to castle.',
        ideas: ['castle'],
      },
      {
        san: 'd3',
        why: 'A modest but useful move: it opens the c1-bishop and covers e4 and c4, so Black\'s knights can\'t jump there.',
        ideas: ['development', 'prophylaxis'],
        marks: ['c1e3', 'd3e4', 'd3c4'],
        whyNot: [
          {
            san: 'a3',
            alsoGood: true,
            text: 'The engine\'s slight favourite: start the queenside play at once with b4 next. Both moves are good, and you usually play both.',
          },
          {
            san: 'Nxe5',
            text: 'The pawn on e5 is guarded by the c6-knight: 8.Nxe5? Nxe5 and you have just given a knight for a pawn. See "8.Nxe5? the e5-pawn is guarded".',
          },
          {
            san: 'b4',
            text: 'Too early: without a3 the pawn is simply taken, 8.b4? Nxb4 (or 8...Bxb4), and you don\'t get enough for it.',
          },
        ],
      },
      {
        san: 'O-O',
        why: 'Black castles. Now both kings are safe and the plans begin.',
        ideas: ['castle'],
      },
      {
        san: 'a3',
        why: 'Prepare b4: with the a3-pawn behind it, the b-pawn can advance without being taken. This is the Sicilian player\'s queenside attack, just with colours reversed.',
        ideas: ['space'],
        marks: ['a3b4', 'b2b4'],
        whyNot: [
          {
            san: 'Be3',
            alsoGood: true,
            text: 'Also good: develop the bishop and hit the b6-knight. Many strong players choose it. a3 and b4 is the simplest plan to remember.',
          },
        ],
      },
      {
        san: 'Be6',
        why: 'Black develops the last minor piece. The bishop guards d5 and can later go to h3 (after ...Qd7) to trade your g2-bishop.',
        ideas: ['development'],
        marks: ['e6d5', 'e6h3:red'],
      },
      {
        san: 'b4',
        why: 'Gain space on the queenside and threaten b5, which kicks the c6-knight away from e5. It also prepares Bb2, which adds pressure to e5.',
        ideas: ['space'],
        marks: ['b4b5', 'b5c6'],
      },
      {
        san: 'a5',
        why: 'Black hits your b4-pawn at once, to stop it from advancing in comfort.',
        marks: ['a5b4:red'],
      },
      {
        san: 'b5',
        why: 'Push past: the pawn kicks the c6-knight. It also stops ...axb4, which would open the a-file for Black\'s rook.',
        ideas: ['tempo'],
        marks: ['b5c6'],
      },
      {
        san: 'Nd4',
        why: 'The knight jumps to the strong central square in front of you. It is the knight\'s best square, but it can be traded off.',
        marks: ['d4'],
      },
      {
        san: 'Bb2',
        why: 'Develop the last minor piece on the other long diagonal: the bishop hits the d4-knight and the e5-pawn behind it. If Black trades on f3, take back with the bishop and keep both bishops pointing at Black\'s centre.',
        ideas: ['development', 'fianchetto'],
        marks: ['b2d4', 'b2e5'],
        whyNot: [
          {
            san: 'Nd2',
            alsoGood: true,
            text: 'Also good: the knight heads for c4 or e4, and the g2-bishop sees b7 again. Bb2 develops the last piece first.',
          },
        ],
        deeper:
          'A common next step is Nxd4 exd4 and then Na4 or Ne4: the knight goes to c5 (an outpost made by the b5-pawn and your Bb2), and Black\'s pawn on d4 can become a target for your bishop and queen. Black usually answers ...f6 to make e5 a solid home again.',
      },
    ],
  },

  // ---------------------------------------------------------------- 2...Nc6 closed
  {
    id: 'e5-nc6',
    name: '2...Nc6 3.g3 g6: the closed English',
    kind: 'branch',
    often: 'very common',
    from: { line: 'main', ply: 3 },
    summary:
      'Black builds a closed setup (...g6, ...Bg7, ...d6, ...f5): you mirror it with g3, Bg2, d3, e3 and Nge2, then play Rb1 and b4–b5 on the queenside.',
    plan:
      'This is a closed, slow position: nobody can break through in the centre for a while, so play where you are stronger. Your pawns on c4 and d3 and the bishop on g2 give you more space on the queenside: Rb1, b4 and b5, then open a file for your rook (bxc6 or b5xa6) and put pressure on c6, c7 and b7. Black plays on the kingside: ...f4 or ...g5–g4 and ...f4, sometimes ...Qe8–h5. Your knight on e2 (not f3) keeps the f-pawn free and can go to d5 or f4. Keep an eye on your king, but don\'t panic: in these positions the side that is faster with its plan usually wins, so keep pushing your pawns.',
    moves: [
      {
        san: 'Nc6',
        why: 'Black develops and defends e5. Black often plans the same fianchetto as you, to get a closed and slow game.',
        ideas: ['development'],
        marks: ['c6e5', 'c6d4:red'],
      },
      {
        san: 'g3',
        why: 'Same plan as always: the bishop goes to g2, where it looks at d5 and down the diagonal at b7.',
        ideas: ['fianchetto'],
        marks: ['f1g2'],
      },
      {
        san: 'g6',
        why: 'Black fianchettoes too: a mirror image. This is a closed Sicilian with colours reversed.',
        ideas: ['fianchetto'],
      },
      {
        san: 'Bg2',
        why: 'The bishop takes the long diagonal. Keep it: it is your best minor piece, and it guards your king.',
        ideas: ['fianchetto'],
        marks: ['g2b7'],
      },
      {
        san: 'Bg7',
        why: 'Black\'s bishop takes the other long diagonal, aimed at your queenside.',
        ideas: ['fianchetto'],
        marks: ['g7b2:red'],
      },
      {
        san: 'd3',
        why: 'Calm and solid: d3 controls e4 and opens the c1-bishop. In closed positions you first build your setup, then attack.',
        ideas: ['development'],
        marks: ['d3e4', 'c1e3'],
        whyNot: [
          {
            san: 'Bxc6',
            text: 'Trading your best bishop for a knight gives Black the two bishops and leaves holes around your king. See "5.Bxc6? giving away the fianchetto bishop".',
          },
          {
            san: 'd4',
            text: 'Too early: after 5.d4? Nxd4 the pawn is simply lost. See "5.d4? the early break drops a pawn".',
          },
        ],
      },
      {
        san: 'd6',
        why: 'Black supports e5 and opens the c8-bishop. Black is happy to keep the centre closed.',
        ideas: ['pawn-chain'],
        marks: ['d6e5'],
      },
      {
        san: 'e3',
        why: 'The pawn on e3 takes the d4-square away from Black\'s knight and prepares Nge2. From e2 the knight leaves your f-pawn free and can go to f4 or c3-d5 later.',
        ideas: ['prophylaxis'],
        marks: ['e3d4', 'g1e2'],
        whyNot: [
          {
            san: 'Rb1',
            alsoGood: true,
            text: 'Also very good: start the b4–b5 plan at once. The order of these moves doesn\'t matter much.',
          },
          {
            san: 'e4',
            alsoGood: true,
            text: 'The Botvinnik setup (pawns on c4, d3 and e4) is fine too: it controls d5 for good. But it leaves a hole on d4 for Black\'s knight. e3 is the more flexible choice.',
          },
        ],
        deeper:
          'Why not Nf3? In closed positions with ...f5, the knight on f3 blocks your f-pawn and can be hit by ...e4. On e2 it stays safe and you keep f2–f4 as an idea for later.',
      },
      {
        san: 'f5',
        why: 'Black grabs space on the kingside: the plan is ...Nf6, ...O-O and later ...f4 or ...g5 against your king.',
        ideas: ['space'],
        marks: ['f5f4:red'],
      },
      {
        san: 'Nge2',
        why: 'Develop the knight to e2, as planned. It covers f4 and d4.',
        ideas: ['development'],
        marks: ['e2f4', 'e2d4'],
      },
      {
        san: 'Nf6',
        why: 'Black develops the last kingside piece and gets ready to castle.',
        ideas: ['development'],
      },
      {
        san: 'O-O',
        why: 'Castle: your king hides behind the g2-bishop. Now your queenside plan can start.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'Black castles too.',
        ideas: ['castle'],
      },
      {
        san: 'Rb1',
        why: 'Put the rook behind the b-pawn before you push it: when the b-file opens, the rook is ready.',
        ideas: ['half-open-file'],
        marks: ['b1b7'],
      },
      {
        san: 'a5',
        why: 'Black tries to slow down b4: now b4 can be met by ...axb4.',
        ideas: ['prophylaxis'],
        marks: ['a5b4:red'],
      },
      {
        san: 'a3',
        why: 'Support b4 with a second pawn: after ...axb4 axb4 you keep a pawn on b4 and the a-file opens too.',
        marks: ['a3b4'],
      },
      {
        san: 'Be6',
        why: 'Black develops the bishop, aimed at your c4-pawn.',
        ideas: ['development'],
        marks: ['e6c4:red'],
      },
      {
        san: 'b4',
        why: 'The pawn break: you grab space on the queenside, and the next push b5 will chase the c6-knight.',
        ideas: ['pawn-break', 'space'],
        marks: ['b4b5', 'b5c6'],
      },
    ],
  },

  // ---------------------------------------------------------------- 2...Nf6 3.g3 Bb4
  {
    id: 'e5-bb4',
    name: '2...Nf6 3.g3 Bb4: the bishop pins your knight',
    kind: 'branch',
    often: 'common',
    from: { line: 'main', ply: 5 },
    summary:
      'Black pins the c3-knight and gives up the bishop on c3: you take back with the b-pawn, build a centre with e4 and d4, and use the two bishops.',
    plan:
      'You have the two bishops and a pawn centre after d4, but your c3-pawn and the d4-pawn can become targets in an open game. Finish developing quickly: O-O, Re1 or Qb3, Ba3 (a great square for the dark-squared bishop when ...Bxc3 has gone) and Bb2. Your bishops love an open board, so open lines on the queenside and in the centre. Black wants the opposite: blockade your pawns with knights (on c4, d5) and trade pieces.',
    moves: [
      {
        san: 'Bb4',
        why: 'Black pins your knight to nothing for now, but plans ...Bxc3 to take away a defender of d5 and e4. It is a Rossolimo Sicilian with colours reversed.',
        ideas: ['pin'],
        marks: ['b4c3:red'],
      },
      {
        san: 'Bg2',
        why: 'Keep calm and develop. If Black takes on c3, your pawns are doubled but you get the two bishops and an extra centre pawn.',
        ideas: ['fianchetto', 'development'],
        marks: ['g2b7'],
      },
      {
        san: 'O-O',
        why: 'Black castles and waits for you to commit.',
        ideas: ['castle'],
      },
      {
        san: 'e4',
        why: 'Stop ...e4 forever and grab the d5-square: now Black\'s knight can\'t use e4, and your c4- and e4-pawns both watch d5.',
        ideas: ['center', 'prophylaxis'],
        marks: ['e4d5', 'c4d5'],
        whyNot: [
          {
            san: 'Nf3',
            alsoGood: true,
            text: 'Also good: after 5...e4 6.Nd4 the knight is fine in the centre. 5.e4 is simpler: it stops ...e4 before it starts.',
          },
        ],
        deeper:
          'The pawn on e4 is not loose: if Black takes it with 5...Nxe4?, you take back with the knight and Black\'s fork trick doesn\'t work. See "5...Nxe4? the fork trick that fails".',
      },
      {
        san: 'Bxc3',
        why: 'Black trades the bishop for your knight: your b-pawn takes back and your pawns are doubled.',
        ideas: ['trades'],
        marks: ['b4c3'],
      },
      {
        san: 'bxc3',
        why: 'Take back toward the centre. The doubled pawns are fine: the c3-pawn supports d4, the b-file opens for your rook, and you have the two bishops.',
        ideas: ['center', 'half-open-file'],
        marks: ['c3d4', 'b1b8'],
      },
      {
        san: 'c6',
        why: 'Black prepares ...d5 to break your pawns in the centre.',
        ideas: ['pawn-break'],
        marks: ['c6d5:red'],
      },
      {
        san: 'Ne2',
        why: 'Develop the knight to e2, where it doesn\'t block your f-pawn and supports d4 and c3.',
        ideas: ['development'],
        marks: ['e2d4'],
      },
      {
        san: 'd5',
        why: 'Black strikes in the centre to open lines before your bishops get going.',
        ideas: ['pawn-break'],
        marks: ['d5e4:red', 'd5c4:red'],
      },
      {
        san: 'cxd5',
        why: 'Trade the doubled c-pawn first: your pawn structure gets healthier.',
        ideas: ['trades'],
        marks: ['c4d5'],
      },
      {
        san: 'cxd5',
        why: 'Black takes back and keeps a pawn on d5.',
      },
      {
        san: 'exd5',
        why: 'Take again: Black\'s centre is gone, and the g2-bishop\'s diagonal opens.',
        marks: ['g2d5'],
      },
      {
        san: 'Nxd5',
        why: 'Black takes back with the knight, which now stands on a central square.',
        marks: ['d5'],
      },
      {
        san: 'd4',
        why: 'Hit e5 and open lines for your bishops: the dark-squared bishop now looks at a3 and g5. With two bishops, open positions are your friends.',
        ideas: ['center', 'pawn-break'],
        marks: ['d4e5', 'c1a3'],
        whyNot: [
          {
            san: 'O-O',
            alsoGood: true,
            text: 'Also fine: castle first and play d4 next. The engine slightly prefers to hit the centre at once.',
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- 2...Bb4
  {
    id: 'e5-bb4-2',
    name: '2...Bb4: the pin before the knight',
    kind: 'branch',
    often: 'sometimes',
    from: { line: 'main', ply: 3 },
    summary:
      'Black pins your knight at once and trades it: you take back with the b-pawn and keep your simple fianchetto plan with the two bishops.',
    plan:
      'The same ideas as in "2...Nf6 3.g3 Bb4: the bishop pins your knight": you have the two bishops and doubled c-pawns. Play Rb1 against b7, Qc2 or Qb3, and look for the d4 break once you are castled, to open lines for your bishops. If Black pushes ...e4, answer Nd4 and trade it on your terms with dxe4 later. Your c4-pawn is a little weak: keep it defended and don\'t rush.',
    moves: [
      {
        san: 'Bb4',
        why: 'Black pins your knight right away. Black is ready to give the bishop for it to weaken your pawns.',
        ideas: ['pin'],
        marks: ['b4c3:red'],
      },
      {
        san: 'g3',
        why: 'Your plan doesn\'t change: fianchetto, castle and play on the queenside.',
        ideas: ['fianchetto'],
        marks: ['f1g2'],
        whyNot: [
          {
            san: 'Nd5',
            alsoGood: true,
            text: 'The engine likes jumping into d5 to hit the bishop, and it is a good move. But it moves the same knight twice; g3 keeps your simple plan.',
          },
        ],
      },
      {
        san: 'Bxc3',
        why: 'Black gives up the bishop to double your c-pawns.',
        ideas: ['trades'],
      },
      {
        san: 'bxc3',
        why: 'Take back toward the centre: the c3-pawn will support d4, and the b-file is open for your rook.',
        ideas: ['center', 'half-open-file'],
        marks: ['c3d4', 'b1b7'],
      },
      {
        san: 'Nf6',
        why: 'Black develops the knight.',
        ideas: ['development'],
      },
      {
        san: 'Bg2',
        why: 'The bishop takes the long diagonal, now even stronger because Black has no dark-squared bishop left to fight your other bishop later.',
        ideas: ['fianchetto'],
        marks: ['g2b7'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'd3',
        why: 'A solid support for the c4-pawn and control of e4.',
        marks: ['d3e4', 'd3c4'],
      },
      {
        san: 'c6',
        why: 'Black prepares ...d5 to fight in the centre.',
        marks: ['c6d5:red'],
      },
      {
        san: 'Nf3',
        why: 'Develop and attack e5: Black has to keep defending it.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Re8',
        why: 'Black defends e5 with the rook and supports ...e4.',
        marks: ['e8e5'],
      },
      {
        san: 'O-O',
        why: 'Castle. Your king is safe and your plan is ready: Rb1, Qc2 and later d4 or a Nd2–e4 regroup.',
        ideas: ['castle'],
      },
    ],
  },

  // ---------------------------------------------------------------- 2...Nf6 3.g3 c6
  {
    id: 'e5-c6',
    name: '2...Nf6 3.g3 c6: Black wants a big centre with ...d5',
    kind: 'branch',
    often: 'sometimes',
    from: { line: 'main', ply: 5 },
    summary:
      'Black prepares ...d5 with ...c6, like your own Alapin with colours reversed: you hit the centre with Nf3, let ...e4 kick the knight to d4, and attack the pawns once they have advanced.',
    plan:
      'Black\'s pawns on d5 and e4 look big, but they are far from home and need guarding. Hit them: d3 attacks e4, the Bg2 hits it too, and the knight on b3 and a Bg5 can work against d5. After dxe4 dxe4 the e4-pawn is often weak, and Black\'s d5-square becomes yours. Castle, play Bg5 or Be3, and don\'t let Black keep both central pawns for free.',
    moves: [
      {
        san: 'c6',
        why: 'Black prepares ...d5, so that after cxd5 Black can take back with a pawn and keep a big centre. You know this idea: it is your Alapin (2.c3 and d4) with colours reversed.',
        ideas: ['center'],
        marks: ['c6d5:red'],
      },
      {
        san: 'Nf3',
        why: 'Attack the e5-pawn at once. If Black pushes ...e4, the knight goes to d4, a fine central square.',
        ideas: ['development'],
        marks: ['f3e5'],
        whyNot: [
          {
            san: 'Bg2',
            alsoGood: true,
            text: 'Also playable: 4.Bg2 d5 5.cxd5 cxd5 and Black has a nice centre, which is fine for Black. Nf3 puts pressure on e5 first.',
          },
        ],
        deeper:
          'You can also play 4.d4, hitting the centre at once: after 4...exd4 5.Qxd4 d5 6.Bg2 the game opens and your queen comes out early, but safely. Nf3 is simpler.',
      },
      {
        san: 'e4',
        why: 'Black kicks your knight away with tempo, the natural answer.',
        ideas: ['tempo'],
        marks: ['e4f3:red'],
      },
      {
        san: 'Nd4',
        why: 'The knight goes to the centre, where it is safe: no Black pawn can hit it on d4.',
        marks: ['d4'],
      },
      {
        san: 'd5',
        why: 'Black builds the big centre with pawns on d5 and e4.',
        ideas: ['center'],
        marks: ['d5', 'e4'],
      },
      {
        san: 'cxd5',
        why: 'Trade your c-pawn for Black\'s d-pawn: Black\'s centre gets smaller and the c-file opens.',
        ideas: ['trades'],
        marks: ['c4d5'],
        deeper:
          'Black can also play 6...Qb6, hitting your d4-knight and b2: the answer is 7.Nb3, and Black usually takes back on d5 next move.',
      },
      {
        san: 'cxd5',
        why: 'Black takes back with the pawn and keeps two pawns in the centre.',
        marks: ['d5', 'e4'],
      },
      {
        san: 'd3',
        why: 'Attack the e4-pawn at once, before Black can support it. Your Bg2 will hit it too.',
        ideas: ['pawn-break'],
        marks: ['d3e4'],
      },
      {
        san: 'Bc5',
        why: 'Black develops with a hit on your d4-knight.',
        marks: ['c5d4:red'],
      },
      {
        san: 'Nb3',
        why: 'Step back with tempo: the knight hits Black\'s bishop and watches d4 and c5.',
        ideas: ['tempo'],
        marks: ['b3c5'],
      },
      {
        san: 'Bb4',
        why: 'Black pins your c3-knight, which guards e4.',
        ideas: ['pin'],
        marks: ['b4c3:red'],
      },
      {
        san: 'Bg2',
        why: 'Develop with a second attacker on e4. Next you castle, and Black has to spend moves defending the centre pawns.',
        ideas: ['fianchetto', 'development'],
        marks: ['g2e4'],
      },
    ],
  },

  // ---------------------------------------------------------------- 2...d6
  {
    id: 'e5-d6',
    name: '2...d6 3.g3 f5: the slow Dutch-style setup',
    kind: 'branch',
    often: 'sometimes',
    from: { line: 'main', ply: 3 },
    summary:
      'Black builds a slow wall with ...d6 and ...f5: you set up the same way (g3, Bg2, d3, e3, Nge2) and get ready for b4–b5 on the queenside.',
    plan:
      'Like "2...Nc6 3.g3 g6: the closed English": a closed centre where each side plays on its own wing. Yours is the queenside: Rb1, b4–b5, and maybe a knight jump to d5. Black wants ...f4 or ...e4 on the kingside, and ...Qe8–h5. If Black ever leaves the e5- or f5-pawns loose, strike in the centre with d4 or e4: closed positions can open quickly.',
    moves: [
      {
        san: 'd6',
        why: 'A quiet move: Black supports e5 with a pawn and keeps the f-pawn free to come to f5.',
        ideas: ['pawn-chain'],
        marks: ['d6e5'],
      },
      {
        san: 'g3',
        why: 'Your usual fianchetto. Against slow setups the bishop on g2 is even stronger.',
        ideas: ['fianchetto'],
        marks: ['f1g2'],
      },
      {
        san: 'f5',
        why: 'Black grabs space on the kingside. Black\'s plan is a slow kingside attack.',
        ideas: ['space'],
        marks: ['f5f4:red', 'f5e4:red'],
      },
      {
        san: 'Bg2',
        why: 'The bishop takes the long diagonal: it looks at b7 and keeps your king safe.',
        ideas: ['fianchetto'],
        marks: ['g2b7'],
      },
      {
        san: 'Nf6',
        why: 'Black develops and covers e4 and d5.',
        ideas: ['development'],
      },
      {
        san: 'd3',
        why: 'Control e4: Black can\'t push ...e4 easily now, and your c1-bishop can come out.',
        ideas: ['prophylaxis'],
        marks: ['d3e4'],
      },
      {
        san: 'Be7',
        why: 'Black develops the bishop and prepares to castle.',
        ideas: ['castle'],
      },
      {
        san: 'e3',
        why: 'Take d4 away from Black\'s pieces and prepare Nge2, just as in the closed English.',
        ideas: ['prophylaxis'],
        marks: ['e3d4', 'g1e2'],
        whyNot: [
          {
            san: 'b4',
            alsoGood: true,
            text: 'Also good, and the engine\'s slight favourite: start the queenside play at once. Finishing your setup first is the calmer plan.',
          },
        ],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'Nge2',
        why: 'Develop the knight to e2, where it doesn\'t block your f-pawn and can go to f4 or d4.',
        ideas: ['development'],
        marks: ['e2f4'],
      },
      {
        san: 'c6',
        why: 'Black takes d5 away from your knight and gets ready for ...d5 or ...Na6–c7.',
        ideas: ['prophylaxis'],
        marks: ['c6d5:red'],
      },
      {
        san: 'O-O',
        why: 'Castle. Next comes Rb1 and b4–b5 against Black\'s c6-pawn.',
        ideas: ['castle'],
      },
    ],
  },

  // ---------------------------------------------------------------- 2...f5
  {
    id: 'e5-f5',
    name: '2...f5: Black pushes the f-pawn at once',
    kind: 'branch',
    often: 'rare',
    from: { line: 'main', ply: 3 },
    summary:
      'Black plays ...f5 before developing: you hit e5 at once with d4, and if Black pushes on with ...e4, the advanced pawn becomes your target.',
    plan:
      'Black\'s pawns on e4 and f5 grab space, but they are far forward and nothing has been developed behind them. Develop quickly (Nge2 or Nh3, Be2, Qb3, O-O) and attack the e4-pawn from the side with f3 when you are ready. The squares around Black\'s king (e6, g6, the a2–g8 diagonal) are weak after ...f5: a queen on b3 or a pawn on d5 makes Black\'s life harder. If Black instead takes 3...exd4 4.Qxd4, your queen is centralized and Black has no pawn in the centre.',
    moves: [
      {
        san: 'f5',
        why: 'Black supports e5 with a pawn and grabs space. But this weakens the king (the a2–g8 diagonal) and the e5-pawn now has only one pawn friend.',
        ideas: ['space'],
        marks: ['f5e4:red'],
      },
      {
        san: 'd4',
        why: 'Strike in the centre at once: Black has no knight on c6 or pawn on d6 to support e5. A flank attack is best met in the centre.',
        ideas: ['counter-center', 'pawn-break'],
        marks: ['d4e5'],
      },
      {
        san: 'e4',
        why: 'Black avoids the trade and grabs more space. But the pawn on e4 is far from home and will need protection for the rest of the game.',
        dubious: true,
        marks: ['e4', 'f5'],
        deeper:
          'Taking with 3...exd4 4.Qxd4 is a little better for Black: your queen comes to the centre, but Black can\'t hit it right away with a pawn, and after ...Nc6 you play Qe3+ or Qd3. Both lines are pleasant for you.',
      },
      {
        san: 'Bf4',
        why: 'Develop the bishop outside the pawn chain before e3, the same rule as in the London. It also watches d6 and c7.',
        ideas: ['development'],
        marks: ['f4d6', 'f4c7'],
      },
      {
        san: 'Nf6',
        why: 'Black develops and protects the e4-pawn.',
        ideas: ['development'],
        marks: ['f6e4'],
      },
      {
        san: 'e3',
        why: 'Open the f1-bishop and support d4. Next: Nge2 or Nh3, Be2 and castling, then f3 to break up Black\'s pawns.',
        ideas: ['development'],
        marks: ['f1e2', 'f2f3'],
      },
    ],
  },

  // ---------------------------------------------------------------- 5...Nxc3
  {
    id: 'e5-nxc3',
    name: '5...Nxc3: the trade gives you an extra centre pawn',
    kind: 'branch',
    often: 'common',
    from: { line: 'main', ply: 9 },
    summary:
      'Black trades knights on c3: you take back with the b-pawn and get an extra central pawn, a half-open b-file and a free long diagonal for your bishop.',
    plan:
      'Your pawn on c3 supports d4: play d4 when you are ready to open the centre against Black\'s e5. The b-file is half-open for your rook (Rb1 hits b7, which your Bg2 also looks at), and your bishop on g2 has nothing in its way. Black\'s plan is fast development and pressure on your c3-pawn. Castle, put the rook on b1, the queen on c2 or a4, and break with d4 or play d3 and Nd2–c4.',
    moves: [
      {
        san: 'Nxc3',
        why: 'Black trades the knight before it gets chased. It is a fine move, but it helps you a little.',
        ideas: ['trades'],
      },
      {
        san: 'bxc3',
        why: 'Take back toward the centre: the new c3-pawn supports d4, and the b-file opens for your rook.',
        ideas: ['center', 'half-open-file'],
        marks: ['c3d4', 'b1b7'],
      },
      {
        san: 'Nc6',
        why: 'Black develops and guards e5.',
        ideas: ['development'],
        marks: ['c6e5'],
      },
      {
        san: 'Rb1',
        why: 'The rook takes the half-open file at once and hits b7, which the Bg2 also attacks. Black must spend a move to defend it.',
        ideas: ['half-open-file'],
        marks: ['b1b7', 'g2b7'],
        whyNot: [
          {
            san: 'Nf3',
            alsoGood: true,
            text: 'Just as good: develop and castle first; Rb1 comes next.',
          },
        ],
      },
      {
        san: 'Bd6',
        why: 'Black develops and guards e5 with the bishop. b7 is guarded by the c8-bishop for now.',
        ideas: ['development'],
        marks: ['d6e5'],
      },
      {
        san: 'Nf3',
        why: 'Develop and get ready to castle. The knight hits e5 too.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'Castle too. Now play d4 to open the centre, or d3 and Nd2–c4 to hit the d6-bishop.',
        ideas: ['castle'],
        marks: ['d2d4'],
      },
    ],
  },

  // ---------------------------------------------------------------- traps: Black's mistakes
  {
    id: 'e5-hang',
    name: '5...Nc6? the knight on d5 hangs',
    kind: 'trap',
    from: { line: 'main', ply: 9 },
    summary:
      'Black develops naturally and forgets the d5-knight, attacked twice and guarded once: Nxd5 wins a piece, because ...Qxd5 runs into Bxd5.',
    plan:
      'You are a piece up. Finish developing (d3, Nf3, O-O), trade pieces when you can and avoid tricks: the more pieces come off, the bigger your extra piece becomes. Watch out for Black\'s queen and bishop chasing your queen (...Nd4, ...Bb4): keep your pieces protected.',
    moves: [
      {
        san: 'Nc6',
        why: 'A natural developing move, but Black has forgotten the knight on d5: you attack it twice (Nc3, Bg2) and only the queen guards it.',
        mistake: true,
        marks: ['c3d5', 'g2d5'],
      },
      {
        san: 'Nxd5',
        why: 'Take the knight. Black can\'t take back: after 6...Qxd5 your bishop takes the queen (7.Bxd5), because it still covers d5.',
        marks: ['c3d5', 'g2d5'],
        deeper:
          'Count attackers and defenders on every piece in the middle of the board. After 4...Nxd5 5.Bg2 the count on d5 is two against one, so Black must spend a move on it. Any other move, even a good-looking developing move like ...Nc6, ...Be7 or ...Bc5, loses the knight.',
      },
      {
        san: 'Be6',
        why: 'Black can\'t take back, so develops with a hit on your knight.',
        marks: ['e6d5:red'],
      },
      {
        san: 'Nc3',
        why: 'Bring the knight home, safe and guarding your queenside. You are a whole piece up.',
        marks: ['d5c3'],
      },
      {
        san: 'Qd7',
        why: 'Black develops the queen and hopes for ...Bh3 to trade your bishop.',
        marks: ['e6h3:red'],
      },
      {
        san: 'd3',
        why: 'Solid: open your c1-bishop and keep everything protected. Next Nf3 and O-O.',
        ideas: ['development'],
      },
    ],
  },
  {
    id: 'e5-e4',
    name: '6...e4? the pawn push that drops a pawn',
    kind: 'trap',
    from: { line: 'main', ply: 11 },
    summary:
      'Black pushes ...e4 to kick your f3-knight, but your c3-knight simply takes the pawn: you win a central pawn.',
    plan:
      'You are a pawn up with a strong centre: play d4, castle and develop the c1-bishop. Black will try to use the open lines and the e-file, so get your king safe first. Then push your central pawns (d4, later e4) and trade pieces.',
    moves: [
      {
        san: 'e4',
        why: 'Black kicks your f3-knight, a move that works in many openings. Here it doesn\'t: the e4-pawn is attacked by your c3-knight and nothing defends it.',
        mistake: true,
        marks: ['e4f3:red', 'c3e4'],
      },
      {
        san: 'Nxe4',
        why: 'Just take the pawn with the other knight. Your f3-knight is no longer attacked, and you are a pawn up.',
        marks: ['c3e4'],
        whyNot: [
          {
            san: 'Ng5',
            text: 'Running away with the attacked knight is a blunder: 7.Ng5?? Qxg5, because the queen on d8 sees g5 now that the f6-knight has gone. Before you move a piece away from a threat, look whether you can take something instead.',
          },
        ],
      },
      {
        san: 'Nc6',
        why: 'Black develops and hopes to use the open lines.',
        ideas: ['development'],
      },
      {
        san: 'O-O',
        why: 'Castle first. Your king is safe and your extra pawn stays.',
        ideas: ['castle'],
      },
      {
        san: 'Be7',
        why: 'Black develops and prepares to castle.',
        ideas: ['castle'],
      },
      {
        san: 'd4',
        why: 'Take the centre with your extra pawn: it controls e5 and c5 and opens your c1-bishop.',
        ideas: ['center'],
        marks: ['d4e5', 'c1f4'],
      },
    ],
  },
  {
    id: 'e5-nd4',
    name: '9...Nd4? the guard of e5 walks away',
    kind: 'trap',
    from: { line: 'main', ply: 17 },
    summary:
      'Black jumps to d4 with the knight that was guarding e5: you take the pawn with Nxe5.',
    plan:
      'You are a pawn up, with the two bishops and your normal plan. Keep your pieces protected, play Qc2, Rb1 and b4, and trade pieces when you can. Black has some piece activity for the pawn: don\'t rush, just consolidate.',
    moves: [
      {
        san: 'Nd4',
        why: 'The knight jumps to a nice central square. But it was the only guard of the e5-pawn, and now e5 is loose.',
        mistake: true,
        marks: ['c6d4', 'f3e5'],
      },
      {
        san: 'Nxe5',
        why: 'Take the pawn. Always ask: what was the moved piece guarding? Here the c6-knight was holding e5.',
        marks: ['f3e5'],
        whyNot: [
          {
            san: 'Nxd4',
            text: 'Trading on d4 is safe but gives Black a nice pawn on d4. Nxe5 simply wins a pawn.',
          },
        ],
      },
      {
        san: 'Bf6',
        why: 'Black hits your e5-knight and lines up the bishop on the long diagonal.',
        marks: ['f6e5:red'],
      },
      {
        san: 'Nf3',
        why: 'Step back to f3: the knight is safe and guards your king.',
        marks: ['e5f3'],
      },
      {
        san: 'Nxf3+',
        why: 'Black trades the knight with check.',
        ideas: ['trades'],
      },
      {
        san: 'Bxf3',
        why: 'Take back with the bishop. You are a clean pawn up with two bishops.',
        marks: ['g2f3'],
      },
      {
        san: 'c6',
        why: 'Black takes d5 away from your knight and tries to find play.',
      },
    ],
  },
  {
    id: 'e5-d5early',
    name: '2...d5? the central push one move too soon',
    kind: 'trap',
    from: { line: 'main', ply: 3 },
    summary:
      'Black pushes ...d5 before ...Nf6: after cxd5 the queen can\'t take back because of Nxd5, so you simply win a pawn.',
    plan:
      'You are a pawn up with a big centre. Develop (Nf3, d4, Be2 or Bd3, O-O), keep the d5-pawn protected and don\'t worry about giving the pawn back later if it lets you castle and develop. Black\'s compensation is quick development: answer it with your own.',
    moves: [
      {
        san: 'd5',
        why: 'Black copies the main line\'s ...d5, but without the knight on f6 to take back on d5.',
        mistake: true,
        marks: ['d5c4:red'],
      },
      {
        san: 'cxd5',
        why: 'Take the pawn. If 3...Qxd5??, 4.Nxd5 wins the queen: your knight guards d5.',
        ideas: ['early-queen'],
        marks: ['c4d5', 'c3d5'],
      },
      {
        san: 'Nf6',
        why: 'Black develops and plans to win the d5-pawn back later.',
        ideas: ['development'],
        marks: ['f6d5:red'],
      },
      {
        san: 'Nf3',
        why: 'Develop and attack e5. The d5-pawn is guarded by your knight on c3.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
      {
        san: 'Bd6',
        why: 'Black defends e5 with the bishop.',
        marks: ['d6e5'],
      },
      {
        san: 'e4',
        why: 'Support the d5-pawn with another pawn and take the centre.',
        ideas: ['center'],
        marks: ['e4d5'],
      },
      {
        san: 'O-O',
        why: 'Black castles.',
        ideas: ['castle'],
      },
      {
        san: 'd4',
        why: 'Open lines for your bishops and get ready to castle. Your extra pawn and your space are a real advantage.',
        ideas: ['center'],
        marks: ['d4e5'],
      },
    ],
  },
  {
    id: 'e5-nxe4',
    name: '5...Nxe4? the fork trick that fails',
    kind: 'trap',
    from: { line: 'e5-bb4', ply: 9 },
    summary:
      'Black takes your e4-pawn hoping for the fork trick ...d5, but after Nxe4 d5 cxd5 you simply stay a piece up.',
    plan:
      'You are a piece for a pawn up. Develop the kingside (Ne2, O-O), keep the d5-pawn or give it back for safety, and trade pieces. Watch Black\'s bishop on b4 and queen checks: keep your pieces protected.',
    moves: [
      {
        san: 'Nxe4',
        why: 'Black takes the pawn, hoping that after Nxe4 the pawn fork ...d5 wins the piece back.',
        mistake: true,
        marks: ['f6e4'],
      },
      {
        san: 'Nxe4',
        why: 'Take the knight. The fork trick needs both your pieces to be loose, and here it doesn\'t work.',
        ideas: ['fork-trick'],
        marks: ['c3e4'],
      },
      {
        san: 'd5',
        why: 'The fork: the pawn hits your e4-knight and the c4-pawn.',
        ideas: ['fork-trick'],
        marks: ['d5e4:red', 'd5c4:red'],
      },
      {
        san: 'cxd5',
        why: 'Just take the forking pawn. If 7...Qxd5, 8.Nc3 hits the queen with tempo, and with e4 empty your g2-bishop looks at d5 too.',
        marks: ['c4d5'],
      },
      {
        san: 'c6',
        why: 'Black tries to win the d5-pawn back.',
        marks: ['c6d5:red'],
      },
      {
        san: 'Nc3',
        why: 'The knight goes back to safety and guards d5.',
        marks: ['c3d5'],
      },
      {
        san: 'cxd5',
        why: 'Black takes the pawn.',
      },
      {
        san: 'Nxd5',
        why: 'Take back: now you are a full piece for a pawn up, and the knight is safe in the centre.',
        marks: ['d5'],
      },
      {
        san: 'Nc6',
        why: 'Black develops.',
        ideas: ['development'],
      },
      {
        san: 'Ne2',
        why: 'Develop the last knight and get ready to castle.',
        ideas: ['development', 'castle'],
      },
    ],
  },

  // ---------------------------------------------------------------- traps: your own mistakes
  {
    id: 'e5-nxe5',
    name: '8.Nxe5? the e5-pawn is guarded',
    kind: 'trap',
    from: { line: 'main', ply: 14 },
    summary:
      'You grab e5 hoping for a trick, but the c6-knight guards it: after 8.Nxe5? Nxe5 9.d4 the knight just steps away and you are a piece down for a pawn.',
    plan:
      'You are a piece down for a pawn: a lost position against good play. The lesson: before you take a pawn, count its guards. Here e5 had one guard (the c6-knight), and your 9.d4 "fork" hits only one piece, so Black simply moves it. In the real game, play the main line 8.d3 or 8.a3.',
    moves: [
      {
        san: 'Nxe5',
        why: 'It looks like a free pawn, or a trick like the fork trick. But the c6-knight guards e5.',
        mistake: true,
        marks: ['f3e5', 'c6e5:red'],
      },
      {
        san: 'Nxe5',
        why: 'Black takes back and wins a knight for a pawn.',
        marks: ['c6e5'],
      },
      {
        san: 'd4',
        why: 'The hoped-for trick: the pawn attacks the e5-knight. But a pawn attacking one piece is not a fork: the knight just moves.',
        ideas: ['fork-trick'],
        marks: ['d4e5'],
      },
      {
        san: 'Ng6',
        why: 'The knight steps away. Black is a piece for a pawn up.',
        marks: ['e5g6'],
      },
      {
        san: 'e4',
        why: 'All you can do is take space in the centre, but a piece is a piece.',
        marks: ['e4e5'],
      },
      {
        san: 'c6',
        why: 'Black calmly takes d5 away from your knight and will castle.',
      },
    ],
  },
  {
    id: 'e5-d4',
    name: '5.d4? the early break drops a pawn',
    kind: 'trap',
    from: { line: 'e5-nc6', ply: 8 },
    summary:
      'You push d4 before you are ready: the pawn is attacked by Black\'s pawn, knight and bishop and guarded only by your queen, so 5...Nxd4 wins it.',
    plan:
      'You are a pawn down. Develop (Nge2, O-O), play b3 and Bb2 against Black\'s centre and fight for activity. The lesson: a pawn break needs support. In the closed English, prepare d4 with e3 and a knight, or don\'t play it at all.',
    moves: [
      {
        san: 'd4',
        why: 'Hitting the centre looks active. But d4 is attacked three times (e5-pawn, c6-knight, g7-bishop) and defended once (your queen).',
        mistake: true,
        marks: ['e5d4:red', 'c6d4:red', 'g7d4:red'],
      },
      {
        san: 'Nxd4',
        why: 'Black takes the pawn with the knight, which is now strong in the centre.',
        marks: ['c6d4'],
      },
      {
        san: 'e3',
        why: 'Kick the knight away so you can develop.',
        ideas: ['tempo'],
        marks: ['e3d4'],
      },
      {
        san: 'Ne6',
        why: 'The knight retreats. Black is a pawn up with a solid position.',
      },
      {
        san: 'Nge2',
        why: 'Develop and castle next. You have to play a pawn down from here.',
        ideas: ['development'],
      },
      {
        san: 'd6',
        why: 'Black supports e5 and opens the c8-bishop.',
      },
      {
        san: 'O-O',
        why: 'Castle and keep fighting: b3, Bb2 and a knight to d5 give you some activity.',
        ideas: ['castle'],
      },
    ],
  },
  {
    id: 'e5-bxc6',
    name: '5.Bxc6? giving away the fianchetto bishop',
    kind: 'trap',
    from: { line: 'e5-nc6', ply: 8 },
    summary:
      'You take the c6-knight to double Black\'s pawns, but your best bishop is gone: Black gets the two bishops and the light squares around your king become weak.',
    plan:
      'Black has two bishops against bishop and knight, and your king has no light-squared bishop to guard f3, g2 and h3. Keep the position closed (d3, e4, Nf3 or Nge2), castle and avoid opening lines for Black\'s bishops. The lesson: the fianchetto bishop is part of your king\'s shelter; don\'t trade it for a knight without a very good reason.',
    moves: [
      {
        san: 'Bxc6',
        why: 'It doubles Black\'s pawns, which looks good. But you give your best minor piece for a knight, and the holes on f3 and h3 around your king stay.',
        mistake: true,
        marks: ['g2c6'],
      },
      {
        san: 'dxc6',
        why: 'Black takes back toward the centre: the d8-queen and the c8-bishop see open lines, and Black has the two bishops.',
        marks: ['c8h3:red'],
      },
      {
        san: 'd3',
        why: 'Control e4 and open the c1-bishop. Your plan from here is calm development and a closed centre.',
        ideas: ['development'],
      },
      {
        san: 'Ne7',
        why: 'Black develops and keeps the f-pawn free.',
        ideas: ['development'],
      },
      {
        san: 'Nf3',
        why: 'Develop and get ready to castle.',
        ideas: ['development'],
      },
      {
        san: 'O-O',
        why: 'Black castles and has the easier game.',
        ideas: ['castle'],
      },
      {
        san: 'O-O',
        why: 'Castle too. Now Black can aim ...Bh3 and ...Qd7 at your weak light squares.',
        ideas: ['castle'],
        marks: ['c8h3:red'],
      },
    ],
  },
];
