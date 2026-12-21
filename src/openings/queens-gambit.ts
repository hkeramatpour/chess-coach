// The Queen's Gambit, for White. Every line is checked with Stockfish (scripts/check-openings.ts).
import type { Opening } from './types.ts';
import { qgdLines } from './qg-qgd.ts';
import { d5Lines } from './qg-d5.ts';
import { indianLines } from './qg-indian.ts';
import { otherLines } from './qg-other.ts';
import { avoidLines, avoidThemes, cheatSheet, keyPositions } from './qg-extra.ts';
import { modelGames } from './qg-games.ts';

export const queensGambit: Opening = {
  id: 'queens-gambit',
  name: "Queen's Gambit",
  side: 'white',
  tagline: 'Push 1.d4 and 2.c4 to pull Black\'s d5-pawn away from the centre, then use the Carlsbad structure and the minority attack.',
  card: {
    structure:
      'After 2...e6 and the exchange cxd5 exd5, you have pawns on d4 and e3 and the half-open c-file; Black has d5 and c6 and the half-open e-file. This "Carlsbad" structure decides the plans for both sides.',
    yourPlan:
      'Develop with Nc3, Bg5, e3, Bd3, Qc2, Nf3 and castle. Then the minority attack: Rb1, b4, a4 and b5, to leave Black with a weak pawn on c6 or d5 that you attack for the rest of the game.',
    theirPlan:
      'Free the bad c8-bishop, put a knight on e4, and attack on the kingside with ...Ng6, ...Ne4 and ...f5, or trade pieces to reach a solid endgame.',
    strongWhen:
      'You like clear plans and slow pressure. The structure is the same in game after game, so once you know the plans you always know what to do, even when the moves are new.',
    weakWhen:
      'Black knows the structure too and counterattacks on the kingside in time: then you must defend calmly. Against 1...Nf6 and other first moves you need a different setup (see Their other defences).',
  },
  profile: {
    moves: '1.d4 d5 2.c4',
    style: 'Strategic: steady pressure on the centre and the queenside',
    theory: 'a lot',
    strengths: [
      'One of the soundest openings: 2.c4 attacks Black\'s centre without giving anything away (Black can\'t keep the "gambit" pawn).',
      'Long-term pressure: the Carlsbad structure and the minority attack (b4–b5) give you a plan even when nothing is happening.',
      'Few early tactics against you: your king is safe and Black\'s counterplay is slow.',
      'The plans teach real strategy: weak pawns, open files, good and bad bishops.',
    ],
    weaknesses: [
      'Black has many good defences (the QGD, the Slav, the Queen\'s Gambit Accepted, and the Indian setups after 1...Nf6), each with its own plans.',
      'Quiet games: if you like early attacks on the king, it can feel slow.',
      'Black frees the position with ...c5 or ...e5 at the right moment. If you play without a plan, Black equalises.',
      'The Indian defences (1...Nf6 with ...g6 or ...Bb4) lead to other structures you must learn as well.',
    ],
    suits: 'Patient players who like plans and pawn structures more than early tactics.',
  },
  lines: [
    {
      id: 'main',
      name: "Main line: the Exchange Variation and the minority attack",
      kind: 'main',
      moves: [
        {
          san: 'd4',
          why: 'Puts a pawn in the centre that is already defended by the queen. It frees the c1-bishop and claims e5 and c5.',
          ideas: ['center'],
          marks: ['d4e5', 'd4c5', 'c1h6'],
          deeper:
            '1.d4 openings are usually slower and more strategic than 1.e4. Because the d4-pawn is protected by the queen, Black can\'t attack it as quickly as an e4-pawn, so the fight is about structure and plans rather than early tactics.',
        },
        {
          san: 'd5',
          why: 'Black copies you: a pawn in the centre that stops e4 and claims c4 and e4.',
          ideas: ['center'],
          marks: ['d5e4:red', 'd5c4:red'],
        },
        {
          san: 'c4',
          why: 'The Queen\'s Gambit: the c-pawn attacks d5, Black\'s only pawn in the centre. If Black takes it, you will play e3 or e4 and win the pawn back with a big centre.',
          ideas: ['gambit', 'center'],
          marks: ['c4d5', 'e2e4'],
          whyNot: [
            {
              san: 'Bf4',
              alsoGood: true,
              text: 'The London System: a solid setup with Bf4, e3 and Nf3 that you can play against anything. It\'s good, but it doesn\'t challenge d5, so Black gets an easy game. This course teaches the Queen\'s Gambit because its plans teach more about structure.',
            },
          ],
          deeper:
            'It is called a gambit, but Black can\'t keep the pawn: after 2...dxc4 3.e3 b5? 4.a4 c6 5.axb5 cxb5 6.Qf3 the queen hits a8 down the long diagonal and wins material. So the question is not whether you lose a pawn, but whether Black will give up the centre to take it.',
        },
        {
          san: 'e6',
          why: 'The Queen\'s Gambit Declined: Black defends d5 with a pawn and keeps a firm foothold in the centre. The price: the light-squared bishop on c8 is now shut in behind e6 and d5.',
          ideas: ['bad-bishop'],
          marks: ['e6d5', 'c8e6:red'],
        },
        {
          san: 'Nc3',
          why: 'Develops a knight and adds a third attacker to d5 (the c4-pawn, the knight and, later, the queen). Black must keep defending it.',
          ideas: ['development'],
          marks: ['c3d5', 'c4d5'],
        },
        {
          san: 'Nf6',
          why: 'Develops and defends d5 a second time. The knight also watches e4, the square Black wants to control.',
          ideas: ['development'],
          marks: ['f6d5', 'f6e4'],
        },
        {
          san: 'cxd5',
          why: 'The Exchange Variation: you trade c-pawn for d-pawn and fix the structure at once. You get the half-open c-file, and Black gets the Carlsbad structure you will learn to play against.',
          ideas: ['carlsbad', 'half-open-file'],
          marks: ['c1c8'],
          whyNot: [
            {
              san: 'Bg5',
              alsoGood: true,
              text: 'The classical main line. It\'s just as good, but it gives Black more choices (the Cambridge Springs, the Lasker, the Tartakower). Taking on d5 first fixes the structure, so you meet the same plans every game.',
            },
          ],
          deeper:
            'Why trade a central pawn? Because the c-pawn is not a centre pawn: you trade a side pawn for Black\'s d-pawn and keep your own d4. After ...exd5 Black still has a pawn on d5, but the e-file and the c8-bishop\'s diagonal open, so it\'s a fair trade for Black too: the game becomes a battle of plans.',
        },
        {
          san: 'exd5',
          why: 'Black takes back with the pawn to keep a pawn on d5. It also opens the c8-bishop\'s diagonal and the e-file for a rook.',
          ideas: ['carlsbad'],
          marks: ['c8f5', 'e8e1'],
        },
        {
          san: 'Bg5',
          why: 'Develops the bishop and pins the f6-knight to the queen: the knight that defends d5. Black has to deal with the pin before doing anything else.',
          ideas: ['pin', 'development'],
          marks: ['g5d8', 'f6d5'],
        },
        {
          san: 'Be7',
          why: 'Breaks the pin by putting a piece between the knight and the queen, and gets ready to castle.',
          ideas: ['pin', 'castle'],
          marks: ['e7f6'],
        },
        {
          san: 'e3',
          why: 'Opens the diagonal for the f1-bishop and adds a second defender to d4. The pawn on e3 is the base of your centre in this structure.',
          ideas: ['development'],
          marks: ['f1d3', 'e3d4'],
        },
        {
          san: 'c6',
          why: 'Supports d5 with a pawn, so the d5-pawn will never be left hanging. It also opens the d8–a5 diagonal for Black\'s queen.',
          ideas: ['carlsbad'],
          marks: ['c6d5', 'd8a5'],
        },
        {
          san: 'Bd3',
          why: 'Develops the bishop to its best square: it aims at h7 and stops Black\'s c8-bishop from coming to f5 without being traded.',
          ideas: ['bad-bishop', 'development'],
          marks: ['d3h7', 'd3f5'],
        },
        {
          san: 'Nbd7',
          why: 'Develops the knight. From d7 it can go to f8 and then g6 or e6, a common route for Black in this structure.',
          ideas: ['development'],
          marks: ['d7f8'],
        },
        {
          san: 'Qc2',
          why: 'Your queen joins the bishop on the b1–h7 diagonal and covers f5, so ...Bf5 is impossible. Black\'s bad bishop stays stuck. The queen also looks down the c-file.',
          ideas: ['bad-bishop', 'half-open-file'],
          marks: ['c2h7', 'c2f5', 'c2c6'],
          deeper:
            'In the Carlsbad structure Black\'s whole opening revolves around the c8-bishop. If it reaches f5 and trades itself for your good d3-bishop, Black is comfortable. With Qc2 and Bd3 aiming at f5, a trade there would leave your queen on f5, so the bishop has to find a slower route (...Nf8–e6 or ...Nf8–g6 and then ...Be6 or ...Bg4).',
        },
        {
          san: 'O-O',
          why: 'Black brings the king to safety and gets the rook ready for e8, on the half-open e-file.',
          ideas: ['castle'],
          marks: ['f8e8'],
        },
        {
          san: 'Nf3',
          why: 'Develops the last minor piece and controls e5, so Black\'s pieces can\'t use that square. Now you can castle.',
          ideas: ['development'],
          marks: ['f3e5'],
          whyNot: [
            {
              san: 'Nge2',
              alsoGood: true,
              text: 'The knight on e2 prepares the other big plan: f3 and e4, using the centre pawns. Botvinnik played it this way. Nf3 suits the minority attack, which is this course\'s plan.',
            },
          ],
        },
        {
          san: 'Re8',
          why: 'The rook takes the half-open e-file, pressing against e3, and frees f8 for the knight\'s trip to g6.',
          ideas: ['half-open-file'],
          marks: ['e8e3'],
        },
        {
          san: 'O-O',
          why: 'Castles your king into safety. Now everything is ready for the queenside play.',
          ideas: ['castle'],
        },
        {
          san: 'Nf8',
          why: 'The knight starts its trip to g6 or e6, where it helps the kingside and makes room for the c8-bishop to come out.',
          ideas: ['knight-tour'],
          marks: ['f8g6', 'f8e6'],
        },
        {
          san: 'Rab1',
          why: 'The rook goes behind the b-pawn before it moves. This is the signal for the minority attack: b4, a4 and b5 are coming.',
          ideas: ['minority-attack'],
          marks: ['b1b5', 'b2b4'],
          deeper:
            'Count the queenside pawns: you have two (a and b), Black has three (a, b and c). Attacking with fewer pawns sounds strange, but the aim is not to break through. It is to make Black accept a weakness: after b5, either ...cxb5 leaves d5 isolated, or bxc6 leaves Black a backward c6-pawn on the half-open c-file.',
        },
        {
          san: 'Ng6',
          why: 'The knight reaches g6, where it looks at the kingside squares f4, h4 and e5. Black is turning to the kingside while you play on the queenside.',
          ideas: ['knight-tour'],
          marks: ['g6f4', 'g6h4'],
        },
        {
          san: 'b4',
          why: 'The minority attack begins: the b-pawn heads for b5 to hit c6. Your rook on b1 backs it up.',
          ideas: ['minority-attack'],
          marks: ['b4b5', 'b5c6'],
        },
        {
          san: 'a6',
          why: 'Black covers b5 with a pawn to slow the attack down.',
          ideas: ['minority-attack'],
          marks: ['a6b5:red'],
        },
        {
          san: 'a4',
          why: 'You bring the a-pawn to support b5. Now b5 will happen anyway, and if ...axb5 axb5 your rook on a1 or b1 gets an open file too.',
          ideas: ['minority-attack'],
          marks: ['a4b5'],
        },
        {
          san: 'Bd6',
          why: 'Black aims the bishop at your king and gets ready for kingside play: the race is on.',
          marks: ['d6h2:red'],
        },
        {
          san: 'b5',
          why: 'The break. Black must choose: ...axb5 axb5 opens a file for you, ...cxb5 leaves d5 isolated, and if Black does nothing you take on c6 and leave a weak c6-pawn. Every choice gives you a target.',
          ideas: ['minority-attack', 'pawn-break'],
          marks: ['b5c6', 'b5a6'],
        },
      ],
      plan: 'Whatever Black does, you will get a weak pawn to attack: on c6 (attack it with Rc1, Qc2 and a knight on a4 or e2–d4) or on d5. Keep an eye on Black\'s kingside play: ...Ne4, ...Ng5 and ...Qh4 are the usual tries, so keep a knight on f3 and the bishop on d3 to defend, and trade Black\'s attacking pieces when you can.',
    },
    ...qgdLines,
    ...d5Lines,
    ...indianLines,
    ...otherLines,
    ...avoidLines,
  ],
  mistakes: [
    {
      id: 'f6-knight',
      title: 'When the f6-knight moves too early',
      idea: 'pin',
      text: 'In the Queen\'s Gambit Declined the f6-knight does three jobs: it blocks your Bg5 pin, it defends d5, and it guards h7. When Black moves it before the position is ready, one of those jobs is left undone: you win the queen, the d5-pawn or the h7-pawn.',
      lines: ['qgd-trap-pinned-knight', 'qgd-ne4', 'qgd-trap-ne4-bd3', 'qgd-trap-nh5'],
    },
    {
      id: 'gambit-pawn',
      title: 'Holding on to the gambit pawn',
      idea: 'gambit',
      text: 'After 2...dxc4 Black is a pawn up for a moment, and it is tempting to keep it with ...b5. But those pawn moves leave holes and loose pieces on the queenside, and you get the pawn back with interest.',
      lines: ['qga-b5', 'qga-early-b5'],
    },
    {
      id: 'stray-knights',
      title: 'Knights that wander to the edge',
      idea: 'trapped-piece',
      text: 'A knight on the edge of the board has few squares. When Black sends one to a5 or b4 without a clear purpose, a pawn move or a check can trap it or pin it.',
      lines: ['kid-na5', 'marshall-nb4'],
    },
    {
      id: 'greedy',
      title: 'Greedy captures that don\'t add up',
      idea: 'trades',
      text: 'A capture is only good if the trades that follow come out in your favour. Count every capture to the end: often your queen already guards the square, and the "free" pawn or rook costs Black a piece or the queen.',
      lines: ['kid-nxe4', 'englund-greedy'],
    },
    {
      id: 'king-pawns',
      title: 'Pawn moves in front of the king',
      idea: 'castle',
      text: 'Black\'s f-, g- and h-pawns are the king\'s shelter. When Black pushes them to chase a piece, the king is left with open diagonals around it, and simple checks can decide the game.',
      lines: ['dutch-trap'],
    },
  ],
  defences: [
    'qga', 'slav', 'albin', 'chigorin', 'baltic', 'marshall-d5',
    'qgd-tarrasch', 'qgd-c6', 'qgd-be7', 'qgd-bb4', 'qgd-nxd5', 'qgd-nbd7', 'qgd-c6-early',
    'nimzo', 'nimzo-hubner', 'kid', 'grunfeld', 'budapest', 'benoni',
    'dutch', 'englund', 'e6-first', 'd6-first', 'g6-first', 'c5-first', 'nc6-first', 'b6-first',
  ],
  trapsToAvoid: avoidThemes,
  cheatSheet,
  keyPositions,
  modelGames,
};
