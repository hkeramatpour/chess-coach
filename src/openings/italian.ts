// The Italian Game, for White. Every line is checked with Stockfish (scripts/check-openings.ts).
import type { Opening } from './types.ts';

export const italian: Opening = {
  id: 'italian',
  name: 'Italian Game',
  side: 'white',
  tagline: 'Develop fast, aim the bishop at f7, then build slowly and strike in the centre with d4 when your pieces are ready.',
  card: {
    structure:
      'Your pawns on e4, d3 and c3 against Black\'s e5 and d6. The centre stays closed for a long time, so the game is about placing your pieces well, not about early tactics.',
    yourPlan:
      'Castle, Re1, h3 and a4 (small moves that take squares away from Black), the knight trip b1–d2–f1–g3, then open the centre with d3–d4, or play on the kingside with Nh4–f5.',
    theirPlan:
      'Copy your setup, trade your strong c4-bishop with ...Be6, and break in the centre with ...d5 when ready.',
    strongWhen:
      'You want a calm game with all the pieces on the board. Early attacks by your opponent run into a solid wall, and careless opponents often blunder on f7.',
    weakWhen:
      'Black simply copies you and knows the plans: then it is equal and slow. If you want a sharp fight, choose the Centre Attack (5.d4) or 4.Ng5 lines.',
  },
  lines: [
    {
      id: 'main',
      name: 'Main line: the slow Italian (Giuoco Pianissimo)',
      kind: 'main',
      moves: [
        {
          san: 'e4',
          why: 'Puts a pawn in the centre and opens two diagonals at once: one for the queen and one for the f1-bishop. Two pieces are ready to come out after a single move.',
          ideas: ['center', 'development'],
          marks: ['f1c4', 'd1h5'],
          deeper:
            '1.e4 and 1.d4 are the two great families of openings. 1.e4 games tend to be open and tactical, with quick contact between the pieces. 1.d4 games are more strategic. Neither is better; they just lead to different kinds of chess.',
        },
        {
          san: 'e5',
          why: 'Black does the same: claims the centre and opens lines for the queen and bishop. The pawn on e5 also controls d4 and f4, so White can\'t easily push d4.',
          ideas: ['center'],
          marks: ['e5d4:red', 'e5f4:red'],
        },
        {
          san: 'Nf3',
          why: 'Develops a knight toward the centre and attacks the e5 pawn at the same time. A move that develops and threatens is the best kind: Black has to answer it.',
          ideas: ['development', 'tempo'],
          marks: ['f3e5'],
          whyNot: [
            {
              san: 'Qh5',
              text: 'The queen comes out to attack e5 and f7. Against careless players it can win quickly (Scholar\'s mate), but against ...Nc6, ...g6 and ...Nf6 Black develops while attacking your queen, and you keep losing time moving it.',
            },
          ],
        },
        {
          san: 'Nc6',
          why: 'Defends e5 by developing a piece, the most useful way to defend. The knight also watches d4, the square where White would like a pawn.',
          ideas: ['development'],
          marks: ['c6e5', 'c6d4'],
          whyNot: [
            {
              san: 'f6',
              text: 'Defends e5 with a pawn, but it takes the knight\'s best square and opens the diagonal to the black king. It also fails tactically: 3.Nxe5! fxe5? 4.Qh5+ and White wins. One of your own recent games went 2...f6.',
            },
          ],
        },
        {
          san: 'Bc4',
          why: 'The bishop goes to its most active square and aims straight at f7, the one square next to Black\'s king that only the king defends.',
          ideas: ['f7', 'development'],
          marks: ['c4f7', 'f7'],
          deeper:
            'This is the Italian Game, analysed by Italian players already in the 1500s and 1600s (Polerio, Greco). Its old name, Giuoco Piano, means "the quiet game". For a long time it was considered harmless at top level; in the 2010s it came back, when players found that the slow plans with c3, d3, a4 and h3 hide a lot of poison.',
          whyNot: [
            {
              san: 'Bb5',
              alsoGood: true,
              text: 'The Ruy Lopez, the most classical opening of all, and also excellent: it pressures the knight that defends e5. It is deeper and slower to learn, so we start with the Italian.',
            },
            {
              san: 'd4',
              alsoGood: true,
              text: 'The Scotch Game: open the centre at once. Also good, a more direct style.',
            },
          ],
        },
        {
          san: 'Bc5',
          why: 'Black copies you: the bishop goes to its most active square and aims at f2, your own weak point.',
          ideas: ['f7'],
          marks: ['c5f2:red'],
        },
        {
          san: 'c3',
          why: 'Prepares d4. With a pawn on c3, d4 is supported, and it would also hit the c5-bishop. As a bonus, your c4-bishop gets a safe retreat road: b3 and c2.',
          ideas: ['pawn-break', 'center'],
          marks: ['c3d4', 'd4c5'],
          whyNot: [
            {
              san: 'Nc3',
              alsoGood: true,
              text: 'Natural and fine, but the knight blocks your c-pawn, so the d4 plan loses its support. Less ambitious.',
            },
          ],
        },
        {
          san: 'Nf6',
          why: 'Develops and immediately attacks your e4 pawn. Black hits back instead of waiting.',
          marks: ['f6e4:red'],
        },
        {
          san: 'd3',
          why: 'Defends e4 with a pawn: calm and solid. You keep the d4 push in reserve for later, when your pieces are ready.',
          ideas: ['tension'],
          marks: ['d3e4'],
          deeper:
            'This is the Giuoco Pianissimo, "the very quiet game". Instead of fighting for the centre at once (5.d4, the Centre Attack), White builds slowly: castle, rook to e1, the knight from b1 to g3 via d2 and f1, and only then d3–d4. Top players love it because the position stays full of pieces and the better manoeuvrer wins.',
          whyNot: [
            {
              san: 'd4',
              alsoGood: true,
              text: 'The Centre Attack: open the centre right now. Good and sharp. See the line "5.d4 Centre Attack".',
            },
          ],
        },
        {
          san: 'd6',
          why: 'Supports e5 for good and opens the diagonal for the c8-bishop, which now eyes g4.',
          marks: ['c8g4'],
        },
        {
          san: 'O-O',
          why: 'King to safety and a rook toward the centre. Castle before the centre opens: a king in the middle is a target.',
          ideas: ['castle'],
        },
        {
          san: 'a6',
          why: 'A small, clever move: it prepares ...b5 to chase your bishop and gain queenside space, and gives the c5-bishop a safe home on a7.',
          marks: ['b7b5:red', 'c5a7'],
        },
        {
          san: 'a4',
          why: 'Stops ...b5: if Black pushes it now, you take it. It also gives your bishop a retreat square on a2 if it is ever attacked.',
          ideas: ['prophylaxis'],
          marks: ['a4b5'],
        },
        {
          san: 'Ba7',
          why: 'Black tucks the bishop away so that a later d4 or b4 can\'t hit it. From a7 it still aims at f2, through your pawns, waiting for the centre to open.',
          marks: ['a7f2:red'],
        },
        {
          san: 'h3',
          why: 'Takes g4 away from Black\'s bishop and knight. Without h3, ...Bg4 pins your knight to the queen and ...Ng4 jumps at f2. It also gives your king a little air.',
          ideas: ['prophylaxis', 'pin'],
          marks: ['h3g4', 'g4'],
        },
        {
          san: 'O-O',
          why: 'Black castles too. Both kings are safe; now the game is about piece placement.',
          ideas: ['castle'],
        },
        {
          san: 'Re1',
          why: 'The rook supports e4, so the d2-knight will be free to leave, and gets ready for the e-file if the centre opens.',
          marks: ['e1e4'],
        },
        {
          san: 'h6',
          why: 'Black\'s own prophylaxis: no Bg5 pin and no Ng5 jump.',
          ideas: ['prophylaxis'],
          marks: ['h6g5'],
        },
        {
          san: 'Nbd2',
          why: 'The b1-knight can\'t use c3 (your pawn is there), so it takes the long road: d2, then f1, then g3 or e3.',
          ideas: ['knight-tour'],
          marks: ['d2f1', 'f1g3'],
        },
        {
          san: 'Re8',
          why: 'Black copies you: the rook backs up e5 and watches the e-file.',
        },
        {
          san: 'Nf1',
          why: 'Continues the trip. On f1 the knight also guards your king\'s side; next it goes to g3 (eyeing f5 and h5) or e3 (eyeing d5 and f5).',
          ideas: ['knight-tour'],
          marks: ['f1g3', 'f1e3'],
        },
        {
          san: 'Be6',
          why: 'Black offers to trade your strong c4-bishop, your best attacker against f7. Trading it would be a small success for Black.',
          ideas: ['trades'],
          marks: ['e6c4:red'],
        },
        {
          san: 'Bxe6',
          why: 'You take first. If Black took on c4, you would recapture with the d-pawn and get doubled pawns. After ...Rxe6 Black\'s rook stands a bit awkwardly in front of its own pawns.',
          ideas: ['trades'],
          whyNot: [
            {
              san: 'Bb3',
              alsoGood: true,
              text: 'Keeps the bishop and avoids the trade. Also fine: after ...Bxb3 Qxb3 your queen is active. Both are normal.',
            },
          ],
        },
        {
          san: 'Rxe6',
          why: 'Black recaptures with the rook. (...fxe6 is also possible: doubled pawns, but an open f-file for Black\'s rook.)',
        },
        {
          san: 'Ng3',
          why: 'The knight arrives. From g3 it eyes f5, a dream square from where it hits g7, h6 and d6, and it can go there via h4 too.',
          ideas: ['knight-tour'],
          marks: ['g3f5', 'f5'],
        },
      ],
      plan: 'Your plans from here: (1) trade Black\'s a7-bishop with Be3, since it is Black\'s best piece; (2) prepare d3–d4 with Qc2 or Qb3 and Rad1, and open the centre when your pieces are ready; (3) kingside pressure with Nh4–f5; (4) queenside space with b4–b5. Black wants ...d5 or ...Ne7–g6. The position is equal but rich: the better planner wins.',
    },

    // ---------------------------------------------------------------- Two Knights
    {
      id: 'two-knights',
      name: '3...Nf6 Two Knights Defence',
      kind: 'branch',
      from: { line: 'main', ply: 5 },
      moves: [
        {
          san: 'Nf6',
          why: 'The Two Knights Defence: Black ignores the bishop and attacks your e4 pawn at once. More aggressive than 3...Bc5.',
          marks: ['f6e4:red'],
        },
        {
          san: 'd3',
          why: 'Defends e4 calmly. You could also attack with 4.Ng5 (see that line), but d3 keeps things safe and leads to the same kind of slow game as the main line.',
          ideas: ['tension'],
          marks: ['d3e4'],
          whyNot: [
            {
              san: 'Ng5',
              alsoGood: true,
              text: 'The aggressive try: attack f7 twice. Good, but sharp. See the line "4.Ng5".',
            },
          ],
        },
        {
          san: 'Be7',
          why: 'A modest, solid square for the bishop. (4...Bc5 would reach the main line.)',
        },
        {
          san: 'O-O',
          why: 'King to safety. Same plan as always: castle, then improve the pieces.',
          ideas: ['castle'],
        },
        {
          san: 'O-O',
          why: 'Black castles too.',
        },
        {
          san: 'Re1',
          why: 'Supports e4 so the b1-knight can start its trip via d2 and f1.',
          ideas: ['knight-tour'],
          marks: ['e1e4'],
        },
        {
          san: 'd6',
          why: 'Supports e5 and opens the c8-bishop.',
        },
        {
          san: 'c3',
          why: 'Prepares d4 and gives your bishop the retreat road b3–c2. The same setup as the main line.',
          ideas: ['pawn-break'],
          marks: ['c3d4'],
        },
        {
          san: 'a6',
          why: 'Prepares ...b5 to chase your bishop. (The engine slightly prefers 7...Na5, hunting the bishop at once.)',
          marks: ['b7b5:red'],
        },
        {
          san: 'a4',
          why: 'Stops ...b5, exactly as in the main line. Different move order, same ideas: this is why learning ideas beats memorising moves.',
          ideas: ['prophylaxis'],
          marks: ['a4b5'],
        },
      ],
      plan: 'The same plans as the main line: h3, Nbd2–f1–g3, Ba2 if the bishop is attacked, and d3–d4 when everything is ready. Black has a slightly more passive bishop on e7, so take your time.',
    },
    {
      id: 'ng5',
      name: '4.Ng5: attack f7 (for you)',
      kind: 'alternative',
      from: { line: 'two-knights', ply: 6 },
      moves: [
        {
          san: 'Ng5',
          why: 'Attacks f7 twice (knight and bishop), and only the king defends it. Black must react right now.',
          ideas: ['f7'],
          marks: ['g5f7', 'c4f7', 'f7'],
          deeper:
            'The great teacher Siegbert Tarrasch called 4.Ng5 "a duffer\'s move", because it moves the same piece twice and leaves development behind. Yet it is perfectly playable and remains a main line today. Rules of thumb are guides, not laws: a rule can be broken when there is a concrete reason.',
        },
        {
          san: 'd5',
          why: 'The best defence: a pawn blocks the bishop\'s diagonal to f7. (4...Bc5!?, the Traxler, is a wild counter-attack: deep theory for later.)',
          marks: ['d5c4:red'],
        },
        {
          san: 'exd5',
          why: 'You take the pawn, which still keeps your bishop\'s diagonal closed; now it is your pawn on d5, though.',
        },
        {
          san: 'Na5',
          why: 'Black does NOT take back (see the Fried Liver line for why). The knight attacks your bishop, and Black gives a pawn for fast development.',
          ideas: ['initiative'],
          marks: ['a5c4:red'],
        },
        {
          san: 'Bb5+',
          why: 'Saves the bishop with check, so Black has to answer.',
          ideas: ['tempo'],
        },
        {
          san: 'c6',
          why: 'Blocks the check and attacks the bishop again.',
          marks: ['c6b5:red'],
        },
        {
          san: 'dxc6',
          why: 'Grabs another pawn and keeps the bishop safe for now.',
        },
        {
          san: 'bxc6',
          why: 'Black recaptures and attacks your bishop once more: another tempo for Black.',
          ideas: ['tempo'],
        },
        {
          san: 'Be2',
          why: 'The bishop retreats. Count: you are a pawn up, but your knight and bishop have each moved several times, while Black\'s pieces are ready to jump.',
          ideas: ['initiative', 'development'],
        },
        {
          san: 'h6',
          why: 'Kicks your knight: yet another move you must spend.',
          marks: ['h6g5:red'],
        },
        {
          san: 'Nf3',
          why: 'Back toward the centre. (9.Nh3 is a modern alternative, keeping the f-pawn free to move.)',
        },
        {
          san: 'e4',
          why: 'Chases the knight again and grabs space.',
          marks: ['e4f3:red'],
        },
        {
          san: 'Ne5',
          why: 'The knight finds a central square where no black pawn can chase it.',
          marks: ['e5'],
        },
      ],
      plan: 'You are a pawn up, but Black has easy development and attacking chances (...Bd6, ...Qc7, ...O-O). Strong players defend this; at the start it is easier to play 4.d3. Play this line in Explore to feel what "initiative" means.',
    },
    {
      id: 'fried-liver',
      name: '5...Nxd5? Fried Liver Attack (trap for Black)',
      kind: 'trap',
      from: { line: 'ng5', ply: 9 },
      moves: [
        {
          san: 'Nxd5',
          mistake: true,
          why: 'Natural, but a mistake: the knight on d5 is a sitting target, and f7 is weak again now that the diagonal is open.',
          marks: ['c4d5', 'g5f7'],
        },
        {
          san: 'Nxf7',
          why: 'The Fried Liver Attack: sacrifice the knight to drag Black\'s king out into the open.',
          ideas: ['initiative', 'f7'],
          deeper:
            'The name comes from the Italian "fegato fritto". The engine rates 6.d4! slightly higher, because it keeps the pressure without giving a piece. 6.Nxf7 is the famous, practical way: defending as Black is very hard over the board.',
          whyNot: [
            {
              san: 'd4',
              alsoGood: true,
              text: 'The engine\'s choice: open the centre while Black\'s king is still there. Less spectacular, just as strong.',
            },
          ],
        },
        {
          san: 'Kxf7',
          why: 'Black takes. The king now stands in the open.',
        },
        {
          san: 'Qf3+',
          why: 'Check, and the queen attacks the d5-knight a second time.',
          marks: ['f3d5', 'c4d5'],
        },
        {
          san: 'Ke6',
          why: 'The king has to step forward to defend its knight.',
        },
        {
          san: 'Nc3',
          why: 'A third attacker on d5. Black\'s king is stuck defending it in the middle of the board.',
          marks: ['c3d5', 'f3d5', 'c4d5'],
        },
      ],
      plan: 'Bring everything: d4 to open the centre, O-O, Re1. Black\'s king is in the middle while your pieces arrive. Don\'t rush: keep adding attackers until something breaks.',
    },

    // ---------------------------------------------------------------- Traps and other replies
    {
      id: 'blackburne',
      name: '3...Nd4?! Blackburne Shilling trap',
      kind: 'branch',
      from: { line: 'main', ply: 5 },
      moves: [
        {
          san: 'Nd4',
          mistake: true,
          why: 'A trap move: the knight leaves e5 undefended on purpose. It is a bad move (it moves a piece twice and walks into a trade), but a sneaky one.',
          marks: ['f3e5'],
        },
        {
          san: 'Nxd4',
          why: 'The safe answer: trade off the annoying knight. After ...exd4 Black\'s pawn on d4 is a target and Black is behind in development.',
          ideas: ['trades'],
          whyNot: [
            {
              san: 'Nxe5',
              text: 'Grabbing the pawn walks into the trap: 4...Qg5! attacks your knight and the g2 pawn at once. See the line "4.Nxe5? the trap".',
            },
          ],
        },
        {
          san: 'exd4',
          why: 'Black recaptures. The pawn on d4 is cut off from its friends.',
        },
        {
          san: 'O-O',
          why: 'Castle, then attack the d4 pawn with c3, or chase Black\'s pieces with e5. You are better: Black wasted time.',
          ideas: ['castle'],
        },
      ],
      plan: 'Play c3 to open lines against d4, Re1 and e5 to gain space, and keep developing. Black\'s opening was a waste of time; punish it with fast development.',
    },
    {
      id: 'blackburne-trap',
      name: '4.Nxe5? the trap (avoid this)',
      kind: 'trap',
      from: { line: 'blackburne', ply: 6 },
      moves: [
        {
          san: 'Nxe5',
          mistake: true,
          why: 'Greedy: the pawn looks free. But the knight on e5 and the pawn on g2 are now both loose.',
          marks: ['e5'],
        },
        {
          san: 'Qg5',
          why: 'A double attack: the queen hits your knight on e5 and the g2 pawn behind your king.',
          marks: ['g5e5:red', 'g5g2:red'],
        },
        {
          san: 'Nxf7',
          mistake: true,
          why: 'Attacks the queen and the rook, but ignores the threat on g2. This loses at once.',
          marks: ['g5g2:red'],
        },
        {
          san: 'Qxg2',
          why: 'Takes g2 and now attacks your rook on h1.',
          marks: ['g2h1:red'],
        },
        {
          san: 'Rf1',
          why: 'The rook runs away…',
        },
        {
          san: 'Qxe4+',
          why: '…and the queen takes e4 with check.',
        },
        {
          san: 'Be2',
          why: 'The only way to block the check.',
        },
        {
          san: 'Nf3#',
          why: 'Checkmate. Your own pieces on e2, f1 and d1 box the king in.',
        },
      ],
      plan: 'The lesson: before grabbing something, ask "what does their last move attack?" 3...Nd4 left e5 hanging on purpose. When a strong-looking move hangs a pawn for free, look for the trap.',
    },
    {
      id: 'legal',
      name: '3...d6 and Legal\'s trap',
      kind: 'branch',
      from: { line: 'main', ply: 5 },
      moves: [
        {
          san: 'd6',
          why: 'Solid but passive: it defends e5 a second time but shuts in the f8-bishop.',
        },
        {
          san: 'Nc3',
          why: 'Develops and adds a guard to e4 and d5.',
          ideas: ['development'],
        },
        {
          san: 'Bg4',
          why: 'Pins your knight to your queen: if the knight moves, the bishop takes the queen.',
          ideas: ['pin'],
          marks: ['g4d1:red'],
        },
        {
          san: 'h3',
          why: 'Asks the bishop: take the knight, or retreat?',
          ideas: ['pin'],
          marks: ['h3g4'],
        },
        {
          san: 'Bh5',
          mistake: true,
          why: 'Keeping the pin looks natural, and it is a blunder. (5...Bxf3 6.Qxf3 was fine for Black.)',
          marks: ['h5d1:red'],
        },
        {
          san: 'Nxe5',
          why: 'A queen sacrifice! The pin is fake: if Black takes your queen, three of your pieces give mate.',
          ideas: ['pin'],
          marks: ['e5f7', 'c4f7', 'c3d5'],
          deeper:
            'Named after Sire de Légal, the strongest player in Paris around 1750 and teacher of Philidor. The deep lesson: a pin to the queen is only a real pin if moving the pinned piece costs something. Checkmate beats a queen.',
        },
        {
          san: 'Bxd1',
          mistake: true,
          why: 'Black takes the queen and loses.',
        },
        {
          san: 'Bxf7+',
          why: 'Check: the king must go to e7.',
        },
        {
          san: 'Ke7',
          why: 'The only square.',
        },
        {
          san: 'Nd5#',
          why: 'Legal\'s mate: bishop and two knights. Every escape square is covered.',
        },
      ],
      plan: 'Checkmate. Remember the picture: bishop on f7, knights on e5 and d5. If Black doesn\'t take the queen (6...dxe5 7.Qxh5), you simply win a pawn.',
    },
    {
      id: 'legal-dxe5',
      name: '6...dxe5: Black refuses the queen',
      kind: 'branch',
      from: { line: 'legal', ply: 11 },
      moves: [
        {
          san: 'dxe5',
          why: 'Black takes the knight instead. Now your queen is no longer attacked through the pin.',
        },
        {
          san: 'Qxh5',
          why: 'Take the bishop. You have won a pawn and your queen and bishop both eye f7.',
          marks: ['h5f7', 'c4f7'],
        },
      ],
      plan: 'A healthy extra pawn and active pieces. Castle, develop, and trade pieces: when you are ahead, trades bring you closer to a won endgame.',
    },
    {
      id: 'hungarian',
      name: '3...Be7 Hungarian Defence',
      kind: 'branch',
      from: { line: 'main', ply: 5 },
      moves: [
        {
          san: 'Be7',
          why: 'Very solid, very passive. Black avoids every fight about f7 but doesn\'t contest the centre.',
        },
        {
          san: 'd4',
          why: 'Black isn\'t pressuring the centre, so take it now.',
          ideas: ['center'],
          marks: ['d4e5'],
        },
        {
          san: 'exd4',
          why: 'Black gives up the centre.',
        },
        {
          san: 'Nxd4',
          why: 'Your knight takes a great central square.',
          ideas: ['center'],
        },
        {
          san: 'Nf6',
          why: 'Develops and hits e4.',
          marks: ['f6e4:red'],
        },
        {
          san: 'Nc3',
          why: 'Defends e4 and develops.',
          ideas: ['development'],
        },
        {
          san: 'O-O',
          why: 'Black castles.',
        },
        {
          san: 'O-O',
          why: 'And so do you.',
          ideas: ['castle'],
        },
      ],
      plan: 'You have more space and more central control. Plans: f4 and e5 to chase the f6-knight, or Be3, Qe2 and Rad1. Black is solid but cramped: avoid trades, since the cramped side wants them.',
    },
    {
      id: 'ng4',
      name: '5...Ng4?! early attack on f2',
      kind: 'branch',
      from: { line: 'main', ply: 9 },
      moves: [
        {
          san: 'Ng4',
          mistake: true,
          why: 'The knight and bishop both hit f2. It looks scary, but only two pieces are attacking, and they are out on their own.',
          marks: ['g4f2:red', 'c5f2:red'],
        },
        {
          san: 'd4',
          why: 'Answer a flank attack with a strike in the centre: d4 attacks the c5-bishop and also cuts its line to f2, so Black\'s attack is suddenly over.',
          ideas: ['counter-center'],
          marks: ['d4c5', 'f2:red'],
          whyNot: [
            {
              san: 'O-O',
              text: 'Castling defends f2 with the rook and king, and you are not in danger. But the engine says it throws away most of your advantage: d4 punishes Black\'s lost time.',
            },
          ],
        },
        {
          san: 'exd4',
          why: 'Black takes.',
        },
        {
          san: 'cxd4',
          why: 'Now you have the ideal centre: pawns on e4 and d4, side by side.',
          ideas: ['center'],
        },
        {
          san: 'Bb6',
          why: 'The bishop retreats.',
        },
        {
          san: 'h3',
          why: 'Kick the knight. Black\'s attack has cost two moves and achieved nothing.',
          ideas: ['tempo'],
          marks: ['h3g4'],
        },
        {
          san: 'Nf6',
          why: 'The knight goes back home.',
        },
        {
          san: 'e5',
          why: 'Kick it again! Every kick is a free move for you.',
          ideas: ['tempo'],
          marks: ['e5f6'],
        },
      ],
      plan: 'Black has wasted time and you have a big centre. Develop with Nc3 and O-O, and keep pushing Black\'s pieces back. A model of how to punish an early attack.',
    },
    {
      id: 'bg4-pin',
      name: '6...Bg4 the pin',
      kind: 'branch',
      from: { line: 'main', ply: 11 },
      moves: [
        {
          san: 'Bg4',
          why: 'Pins your knight to the queen. Annoying, but not dangerous.',
          ideas: ['pin'],
          marks: ['g4d1:red'],
        },
        {
          san: 'h3',
          why: 'Ask the bishop to decide.',
          marks: ['h3g4'],
        },
        {
          san: 'Bh5',
          why: 'Black keeps the pin. (7...Bxf3 8.Qxf3 gives you the two bishops, a small plus.)',
        },
        {
          san: 'Nbd2',
          why: 'Simply keep developing. Later you can break the pin with Re1 and Nf1–g3, which also hits the h5-bishop.',
          ideas: ['development', 'knight-tour'],
          whyNot: [
            {
              san: 'g4',
              alsoGood: true,
              text: 'Breaks the pin by force. The engine says it\'s about as good as Nbd2, but it is double-edged: Black can sacrifice with 8...Nxg4 9.hxg4 Bxg4, getting two pawns and an attack on your open king. Engines defend such positions easily; humans often don\'t. Push the pawns in front of your castled king only when you have calculated it.',
            },
          ],
        },
        {
          san: 'O-O',
          why: 'Black castles.',
        },
      ],
      plan: 'Continue with Re1, Nf1 and Ng3 to challenge the h5-bishop. Same plans as the main line: d4 when ready.',
    },
    {
      id: 'centre-attack',
      name: '5.d4 Centre Attack (for you)',
      kind: 'alternative',
      from: { line: 'main', ply: 8 },
      moves: [
        {
          san: 'd4',
          why: 'The classical, sharp approach: open the centre at once, with your pawn hitting the c5-bishop and e5.',
          ideas: ['center', 'pawn-break'],
          marks: ['d4e5', 'd4c5'],
        },
        {
          san: 'exd4',
          why: 'Black takes.',
        },
        {
          san: 'cxd4',
          why: 'You recapture and have the big centre: e4 and d4.',
          ideas: ['center'],
        },
        {
          san: 'Bb4+',
          why: 'The bishop escapes with check; it is its best square.',
        },
        {
          san: 'Bd2',
          why: 'Block the check. (7.Nc3 is the wild Møller Attack, heavy theory for later.)',
        },
        {
          san: 'Bxd2+',
          why: 'Black trades.',
        },
        {
          san: 'Nbxd2',
          why: 'Recapture with the knight, which defends e4.',
        },
        {
          san: 'd5',
          why: 'The freeing move: Black strikes back in the centre so your pawns can\'t roll forward with e5.',
          ideas: ['pawn-break'],
          marks: ['d5e4:red', 'd5c4:red'],
          deeper:
            'A deep law of open games: Black is fine as soon as ...d5 can be played safely. Much of the theory of 1.e4 e5 is about White trying to stop ...d5, and Black trying to achieve it.',
        },
        {
          san: 'exd5',
          why: 'You take.',
        },
        {
          san: 'Nxd5',
          why: 'Black recaptures; the knight sits in the middle of the board.',
        },
        {
          san: 'Qb3',
          why: 'Attacks d5 a second time and eyes b7 and f7.',
          marks: ['b3d5', 'b3b7', 'c4d5'],
        },
        {
          san: 'Nce7',
          why: 'Black defends d5 once more.',
        },
        {
          san: 'O-O',
          why: 'Castle.',
          ideas: ['castle'],
        },
        {
          san: 'O-O',
          why: 'Black castles.',
        },
      ],
      plan: 'You have an isolated queen pawn on d4: no pawn can ever defend it, but it controls e5 and c5 and gives your pieces open lines. Plan: attack with Rfe1, Ne5 and Rac1, and avoid trades. Black wants to blockade d5, trade pieces and win d4 in the endgame. Open the "isolated queen pawn" idea to learn this structure.',
    },
  ],
};
