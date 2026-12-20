// Black's other replies against the Italian (part c). See italian.ts for the format.
import type { Line } from './types.ts';

export const defencesC: Line[] = [
  {
    id: 'petrov',
    name: '2...Nf6 Petrov (Russian) Defence',
    kind: 'branch',
    from: { line: 'main', ply: 3 },
    moves: [
      {
        san: 'Nf6',
        why: 'Instead of defending e5, Black develops and attacks your e4-pawn back. Your Bc4 plan never happens: the game becomes a fight about who takes what first.',
        ideas: ['development'],
        marks: ['f6e4:red', 'f3e5'],
        deeper:
          'Named after Alexander Petrov, the first great Russian master (1830s), so it is also called the Russian Game. It has a reputation for being very solid and a little dry: world champions Karpov and Kramnik used it to make draws with Black against the best players in the world. Symmetrical openings are hard to crack, because whatever you do, Black can often do the same.',
      },
      {
        san: 'Nxe5',
        why: 'Take the pawn first. Your knight is in the centre, and Black has to deal with it before taking yours.',
        marks: ['f3e5'],
        whyNot: [
          {
            san: 'Bc4',
            text: 'Playing the Italian move anyway leaves e4 loose: 3...Nxe4! and Black has taken a central pawn for free. The engine already prefers Black.',
          },
          {
            san: 'Nc3',
            alsoGood: true,
            text: 'Defending e4 is fine too: after 3...Nc6 you get the Four Knights Game, a calm classical opening. Taking on e5 is more testing.',
          },
        ],
      },
      {
        san: 'd6',
        why: 'The correct order: first kick your knight away from e5, then take on e4. Black must not copy you right away.',
        marks: ['d6e5:red'],
        deeper:
          'Why is 3...d6 so important? Look at the e-file. If Black copies with 3...Nxe4?, your knight is still on e5, standing between your queen and Black\'s king. After 4.Qe2! the e4-knight is attacked, and as soon as it moves away, your e5-knight jumps with a discovered check from the queen (see the trap line). With ...d6 first, your knight has to leave e5, the e-file is no longer a loaded gun, and only then does Black take the pawn back.\n\nThe Stafford Gambit (3...Nc6?!) is the other famous try, very popular online because of its traps. Just take: 4.Nxc6 dxc6 5.d3, protecting e4, and you are a clean pawn up.',
        whyNot: [
          {
            san: 'Nc6',
            text: 'The Stafford Gambit: Black gives a pawn for quick development and traps against f2. Take the knight (4.Nxc6 dxc6) and play 5.d3 to keep e4 safe: you are simply a pawn up.',
          },
        ],
      },
      {
        san: 'Nf3',
        why: 'The knight goes back to its best square. From f3 it guards d4 and h4 and defends your king.',
        ideas: ['development'],
        whyNot: [
          {
            san: 'Nxf7',
            text: 'The Cochrane Gambit: a knight for two pawns to pull Black\'s king out. It is fun, but the engine says it doesn\'t work: Black keeps the extra piece.',
          },
          {
            san: 'Nc4',
            alsoGood: true,
            text: 'Also playable, but on c4 the knight blocks your bishop and can be hit by ...d5. f3 is the natural home.',
          },
        ],
      },
      {
        san: 'Nxe4',
        why: 'Now Black takes the pawn back, and it is safe: your knight has left e5, so there is no discovered check on the e-file. Material is level.',
        marks: ['f6e4'],
      },
      {
        san: 'd4',
        why: 'Take the centre. Black has no pawn on e5 any more, so d4 is free. It also opens the c1-bishop and prepares Bd3 to attack the e4-knight.',
        ideas: ['center'],
        marks: ['d4e5', 'f1d3'],
        whyNot: [
          {
            san: 'Qe2',
            alsoGood: true,
            text: 'It still hits the e4-knight, but without the discovered check it doesn\'t win anything: 5...Qe7 6.d3 Nf6 and the queens usually come off soon: a level, dull game.',
          },
        ],
      },
      {
        san: 'd5',
        why: 'Black supports the knight on e4 with a pawn and takes his share of the centre.',
        ideas: ['center'],
        marks: ['d5e4'],
      },
      {
        san: 'Bd3',
        why: 'Develops with a purpose: the bishop attacks the e4-knight, Black\'s most advanced piece, and it aims at h7 for later.',
        ideas: ['development'],
        marks: ['d3e4', 'd3h7'],
      },
      {
        san: 'Nc6',
        why: 'Develops and watches d4. Later the knight may jump to b4 to chase your bishop off d3.',
        ideas: ['development'],
        marks: ['c6d4', 'c6b4'],
        whyNot: [
          {
            san: 'Bd6',
            alsoGood: true,
            text: 'The other main move: the bishop takes the active d6 square and Black castles next. Your plan stays the same: castle, Re1 and c4.',
          },
        ],
      },
      {
        san: 'O-O',
        why: 'Castle first. The e-file is going to open, so get your king off it before Black does.',
        ideas: ['castle'],
      },
      {
        san: 'Be7',
        why: 'Black gets ready to castle too.',
        ideas: ['castle'],
      },
      {
        san: 'Re1',
        why: 'The rook goes to the half-open e-file and attacks the e4-knight a second time, together with your bishop.',
        marks: ['e1e4', 'd3e4'],
      },
      {
        san: 'Bg4',
        why: 'Develops and pins your f3-knight to your queen, so the knight can\'t help in the centre for now.',
        ideas: ['pin'],
        marks: ['g4d1:red'],
      },
      {
        san: 'c4',
        why: 'Now hit the pawn that holds everything together: d5 supports the e4-knight. If d5 falls or has to take, the knight loses its support.',
        ideas: ['pawn-break'],
        marks: ['c4d5', 'd5'],
        deeper:
          'A knight on e4 looks strong, but it stands only as long as the d5-pawn holds it. Instead of attacking the knight a third time directly, you attack its foundation. This is a key way of thinking: when a piece is well defended, attack what defends it.',
      },
    ],
    plan: 'Keep the pressure on d5 and e4: Nc3 to attack the knight a third time, and cxd5 when it helps. If the bishop on g4 annoys you, ask it with h3. The engine rates this as slightly better for you (about +0.3): the Petrov is very solid, so don\'t expect to win by force. Play good moves and wait for Black to go wrong.',
    summary: '2...Nf6: take on e5, and after 3...d6 4.Nf3 Nxe4 build calmly with d4, Bd3, O-O, Re1 and c4.',
  },
  {
    id: 'petrov-trap',
    name: '3...Nxe4? Copying White: 4.Qe2!',
    kind: 'trap',
    from: { line: 'petrov', ply: 5 },
    moves: [
      {
        san: 'Nxe4',
        why: 'Black copies you and takes back at once, forgetting that your knight still stands on e5, right on the e-file in front of Black\'s king.',
        marks: ['e5', 'e8'],
        deeper:
          'The engine only calls 3...Nxe4 a small inaccuracy, because Black has one good answer to what comes next. But that answer is hard to find over the board, and every natural move loses.',
      },
      {
        san: 'Qe2',
        why: 'The queen attacks the e4-knight. And if the knight runs away, the e-file opens: any move of your e5-knight then gives a discovered check from the queen.',
        marks: ['e2e4', 'e5c6'],
        deeper:
          'A discovered attack: one piece moves out of the way and uncovers an attack by the piece behind it. The moving piece can then attack something else, and the opponent can only answer one of the two threats. When the uncovered attack is a check, it is a discovered check, one of the strongest weapons in chess.\n\nOther tries don\'t help Black: 4...d6? 5.Nxf7! Kxf7 6.Qxe4 wins a pawn and leaves Black\'s king in the open.',
      },
      {
        san: 'Nf6',
        mistake: true,
        why: 'The most natural move: the knight goes home. But now the e-file is open between your queen and Black\'s king.',
        marks: ['e2e8'],
        whyNot: [
          {
            san: 'Qe7',
            alsoGood: true,
            text: 'Black\'s best: the queen blocks the e-file. After 5.Qxe4 d6 6.d4 dxe5 7.dxe5 you have still won a pawn, but with queens likely to come off it is a long game.',
          },
        ],
      },
      {
        san: 'Nc6+',
        why: 'Discovered check! The queen gives check along the e-file, and the knight on c6 attacks Black\'s queen. Black must answer the check, and then you take the queen.',
        marks: ['e2e8', 'c6d8'],
      },
      {
        san: 'Be7',
        why: 'Black blocks the check. Every other answer loses the queen too.',
      },
      {
        san: 'Nxd8',
        why: 'Take the queen.',
        marks: ['d8'],
        whyNot: [
          {
            san: 'Nxe7',
            text: 'Takes the wrong piece! After 6...Qxe7 Black\'s queen is safe and material is level. Always look for the biggest thing you can take.',
          },
        ],
      },
      {
        san: 'Kxd8',
        why: 'Black takes the knight back. You have won the queen for a knight.',
      },
    ],
    plan: 'You are a queen for a knight up (about +7). Develop simply: d4, Nc3, Bf4, castle, and bring your queen back to a safe square if it gets attacked. Trade pieces whenever you can: the fewer pieces left, the easier the win. And remember the pattern: a knight on e5 in front of a queen on e2 is a loaded gun.',
    summary: 'If Black copies with 3...Nxe4?, 4.Qe2! threatens a discovered check: 4...Nf6?? 5.Nc6+ wins the queen.',
  },
  {
    id: 'damiano',
    name: '2...f6? Damiano Defence: 3.Nxe5!',
    kind: 'trap',
    from: { line: 'main', ply: 3 },
    moves: [
      {
        san: 'f6',
        mistake: true,
        why: 'Defends e5 with a pawn. But it opens the diagonal from h5 to Black\'s king, takes the knight\'s best square, and the pawn doesn\'t really hold e5, as you\'ll see.',
        ideas: ['f7', 'castle'],
        marks: ['h5e8', 'e8'],
        deeper:
          'Named after Pedro Damiano, a Portuguese apothecary who wrote a chess book in 1512. Funny thing: Damiano himself wrote that this move is bad, and the opening still carries his name. A pawn defends best when the opponent can\'t simply sacrifice a piece to remove it and get a check out of it.',
      },
      {
        san: 'Nxe5',
        why: 'A knight sacrifice! If Black takes, your queen checks on h5 and wins the material back with interest.',
        ideas: ['f7', 'initiative'],
        marks: ['f3e5', 'd1h5'],
        whyNot: [
          {
            san: 'Bc4',
            alsoGood: true,
            text: 'Also good: the bishop takes g8 away from Black\'s king, as against 3...f6 in the main line. But 3.Nxe5 is stronger.',
          },
          {
            san: 'Nc3',
            text: 'Just developing gives Black time to repair the damage with ...Nc6 and ...d6. Punish the weakening now, while the h5–e8 diagonal is open.',
          },
        ],
      },
      {
        san: 'fxe5',
        mistake: true,
        why: 'Black takes the free knight. It is not free.',
        whyNot: [
          {
            san: 'Qe7',
            alsoGood: true,
            text: 'Black\'s best: the queen attacks your knight and e4. Retreat with 4.Nf3, and after 4...Qxe4+ 5.Be2 Black has won the pawn back, but his queen is out early, his king is weak, and you develop with gain of time (Nc3, O-O, Re1). The engine gives you about +1.7.',
          },
        ],
      },
      {
        san: 'Qh5+',
        why: 'Check on the diagonal that ...f6 opened. Next your queen takes on e5 with another check.',
        marks: ['h5e8', 'h5e5'],
        ideas: ['tempo'],
        deeper:
          'If Black plays 4...Ke7 instead, 5.Qxe5+ Kf7 6.Bc4+ and the king is hunted across the board: 6...d5 7.Bxd5+ Kg6, and your pieces swarm around it. The engine gives you about +4, the same as in the main line, with more chances for Black to go wrong.',
        whyNot: [
          {
            san: 'Bc4',
            text: 'Too slow: you have given a knight for one pawn, and Black now has time to defend. Only the immediate check wins the material back.',
          },
        ],
      },
      {
        san: 'g6',
        why: 'Black blocks the check with a pawn.',
      },
      {
        san: 'Qxe5+',
        why: 'A fork: the queen checks the king and attacks the rook on h8 at the same time.',
        marks: ['e5e8', 'e5h8'],
      },
      {
        san: 'Qe7',
        why: 'Black blocks the check. The h8-rook can\'t be saved.',
      },
      {
        san: 'Qxh8',
        why: 'Take the rook. You gave a knight and got a rook and two pawns.',
        marks: ['h8'],
      },
      {
        san: 'Nf6',
        why: 'Black develops and lines up an attack: the queen on e7 now eyes your e4-pawn with check, and Black hopes to chase your queen with ...Kf7 and ...Bg7.',
        marks: ['e7e4:red', 'h8'],
      },
      {
        san: 'd3',
        why: 'Protect e4, so ...Qxe4+ is no longer possible, and open the way for the c1-bishop.',
        marks: ['d3e4', 'c1g5'],
        ideas: ['development'],
      },
    ],
    plan: 'You are a rook and two pawns up for a knight (about +4.5). Your queen in the corner is your only worry: play Bg5, hitting the f6-knight, then trade on f6 to bring the queen out. Develop with Nc3 and Be2, castle, and trade pieces.',
    summary: '2...f6? is met by 3.Nxe5!: after 3...fxe5? 4.Qh5+ you win a rook and two pawns for the knight, and after 3...Qe7 you are still clearly better.',
  },
  {
    id: 'early-queen',
    name: '3...Qf6? The early queen, chased with gain of time',
    kind: 'trap',
    from: { line: 'main', ply: 5 },
    moves: [
      {
        san: 'Qf6',
        mistake: true,
        why: 'The queen comes out early to aim at f2, behind your f3-knight. It takes the f6-square from Black\'s own knight, and the queen will be a target for your pieces.',
        ideas: ['early-queen'],
        marks: ['f6f2:red', 'f2'],
        whyNot: [
          {
            san: 'Nf6',
            alsoGood: true,
            text: 'The normal move (the Two Knights Defence): develop a minor piece first. The engine rates 3...Nf6 and 3...Bc5 as fine, and 3...Qf6 as a real mistake.',
          },
        ],
      },
      {
        san: 'O-O',
        why: 'Castle first. Your king leaves the centre, and the rook on f1 joins the king in guarding f2, the square Black\'s queen is looking at.',
        ideas: ['castle'],
        marks: ['f1f2', 'f2'],
        deeper:
          'f2 is the mirror image of the weak f7 square: at the start only your king defends it. Black\'s queen on f6 is already aimed at it, with only your f3-knight in the way. If a bishop joins on c5 while your king is still on e1, your f3-knight can never move: after Nxe5?? or Ng5??, ...Qxf2 is checkmate. Castling takes all of that away before it starts.',
        whyNot: [
          {
            san: 'Nc3',
            alsoGood: true,
            text: 'Also excellent, and the engine\'s favourite: the knight heads for d5. Just know the danger: after 4...Bc5 your f3-knight must not move (5.Nxe5?? Qxf2#), so castle soon.',
          },
        ],
      },
      {
        san: 'Bc5',
        why: 'The bishop joins the queen against f2. But f2 is now guarded twice, by your rook and your king, so there is no mate there.',
        marks: ['c5f2:red', 'f6f2:red', 'f1f2'],
        ideas: ['f7'],
      },
      {
        san: 'Nc3',
        why: 'Develop with a threat in reserve: next comes Nd5, attacking the queen and the c7-pawn at the same time.',
        ideas: ['development', 'tempo'],
        marks: ['c3d5', 'd5c7'],
      },
      {
        san: 'Nd4',
        mistake: true,
        why: 'A raid: the knight joins the queen against your f3-knight, the piece that shields f2. Black wants ...Nxf3+ to break up your king.',
        marks: ['d4f3:red', 'f6f3:red'],
      },
      {
        san: 'Nxd4',
        why: 'Trade off the raider. Your f3-knight is gone, but f2 stays safe: your rook and king both guard it.',
        marks: ['f3d4'],
      },
      {
        san: 'Bxd4',
        why: 'Black takes back with the bishop, which is now far out in the centre. (6...exd4 runs into the same 7.Nd5.)',
      },
      {
        san: 'Nd5',
        why: 'Now the knight jumps in with gain of time: it attacks the queen, and it threatens Nxc7+, forking the king and the a8-rook.',
        ideas: ['tempo', 'early-queen'],
        marks: ['d5f6', 'd5c7', 'c7'],
        whyNot: [
          {
            san: 'Nb5',
            text: 'It also eyes c7 and the bishop, but it doesn\'t attack the queen: 7...Bb6 guards c7 and Black is fine. Attack the queen first, so Black has no time to cover everything.',
          },
        ],
      },
      {
        san: 'Qg6',
        mistake: true,
        why: 'The queen runs away and attacks your e4-pawn. But it no longer guards c7.',
        marks: ['g6e4:red', 'c7'],
        whyNot: [
          {
            san: 'Qc6',
            alsoGood: true,
            text: 'Black\'s best: the queen keeps guarding c7. Black is still much worse (about +3.5 for you): c3 and d4 will chase the d4-bishop, and Black\'s king is stuck in the centre.',
          },
        ],
      },
      {
        san: 'Nxc7+',
        why: 'The fork: check to the king and an attack on the a8-rook.',
        marks: ['c7e8', 'c7a8'],
      },
      {
        san: 'Kd8',
        why: 'The king has to move, and it attacks your knight. But the knight takes the rook first.',
      },
      {
        san: 'Nxa8',
        why: 'Take the rook. Your knight may be trapped in the corner later, but even then you have won a rook and a pawn for a knight.',
        marks: ['a8'],
      },
    ],
    plan: 'You are winning (about +6). Watch the e4-pawn: if Black takes it with the queen, don\'t worry, just keep developing. Play c3 to chase the d4-bishop, then d3 or d4, and bring the c1-bishop out. If Black wins your a8-knight back with ...b6 and ...Bb7, you are still the exchange and a pawn up. The big lesson: when the queen comes out early, develop your pieces toward squares where they attack it.',
    summary: 'Black brings the queen out early: castle to defend f2, then Nd5 hits the queen and c7, and a careless queen move loses the a8-rook to Nxc7+.',
  },
];
