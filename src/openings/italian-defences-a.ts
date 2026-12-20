// Black's other replies against the Italian (part a). See italian.ts for the format.
import type { Line } from './types.ts';

export const defencesA: Line[] = [
  // ---------------------------------------------------------------- Sicilian: the Alapin
  {
    id: 'sicilian-alapin',
    name: '1...c5 Sicilian: the Alapin (2.c3)',
    kind: 'branch',
    from: { line: 'main', ply: 1 },
    moves: [
      {
        san: 'c5',
        why: 'The Sicilian Defence, the most popular answer to 1.e4. Black fights for d4 with a side pawn instead of copying you, which makes the game unbalanced.',
        ideas: ['center'],
        marks: ['c5d4:red'],
        deeper:
          'After 1...e5 the position is symmetrical. After 1...c5 it is not: Black hopes to trade the c-pawn for your d-pawn later, which leaves Black with two central pawns (d and e) against your one, and an open c-file for the rooks. You get space and quick development in return. That trade of "a side pawn for a central pawn" is the whole logic of the Sicilian, and the reason it is so rich.',
      },
      {
        san: 'c3',
        why: 'Prepares d4. If Black takes on d4, you take back with the c-pawn and keep two pawns in the centre. It is the same idea as c3 in the Italian.',
        ideas: ['center', 'pawn-break'],
        marks: ['c3d4'],
        deeper:
          'This is the Alapin Variation, named after Semyon Alapin, a Russian master of the late 1800s. Grandmaster Evgeny Sveshnikov played it his whole life. The drawback is small but real: the pawn on c3 takes your b1-knight\'s best square, so you can\'t develop with Nc3 and gain time against Black\'s pieces in the centre.',
        whyNot: [
          {
            san: 'Nf3',
            alsoGood: true,
            text: 'The Open Sicilian (2.Nf3 and 3.d4) is the main road and very good, but Sicilian players study those sharp lines for years. With 2.c3 you play your own simple setup instead of their homework.',
          },
        ],
      },
      {
        san: 'Nf6',
        why: 'Black attacks e4 at once. Black is using the drawback of 2.c3: you can\'t defend e4 with Nc3 any more.',
        marks: ['f6e4:red'],
        whyNot: [
          {
            san: 'd5',
            alsoGood: true,
            text: 'The other main reply: 3.exd5 Qxd5 4.d4. Black\'s queen comes out early, and you can\'t chase it with Nc3 (your pawn is on c3). Don\'t hunt it: play Nf3, Be2, O-O and Be3, and the queen will have to move anyway when your pieces arrive.',
          },
        ],
      },
      {
        san: 'e5',
        why: 'Push with tempo: the knight is attacked and must move again. The e5 pawn also takes the d6 and f6 squares away from Black\'s pieces.',
        ideas: ['tempo'],
        marks: ['e5f6', 'e5d6'],
        whyNot: [
          {
            san: 'Bd3',
            text: 'It defends e4, but the bishop blocks your d-pawn, the pawn the whole 2.c3 plan is about.',
          },
        ],
      },
      {
        san: 'Nd5',
        why: 'The best square: in the centre and safe for now. Chasing it with c4 would leave holes in your own centre.',
        marks: ['d5'],
        whyNot: [
          {
            san: 'Ng4',
            text: 'The knight simply hangs: 4.Qxg4.',
          },
          {
            san: 'Ne4',
            text: 'Looks active, but the knight has no way back. 4.d3 attacks it and every escape square is covered. See the line "3...Ne4? the trapped knight".',
          },
          {
            san: 'Ng8',
            text: 'Safe, but the knight is back home: Black has spent two moves for nothing, and you play d4 with a free hand.',
          },
        ],
      },
      {
        san: 'd4',
        why: 'Builds the big centre that 2.c3 prepared. If Black takes on d4, you recapture with the c-pawn.',
        ideas: ['center'],
        marks: ['c3d4', 'd4c5'],
        whyNot: [
          {
            san: 'Nf3',
            alsoGood: true,
            text: 'Also good and often played: develop first, push d4 next move.',
          },
          {
            san: 'c4',
            text: 'It kicks the knight, but your d-pawn loses its support and d4 becomes a hole. After 4...Nb4 the knight eyes d3 and c2, and Black is better.',
          },
        ],
      },
      {
        san: 'cxd4',
        why: 'Black trades the c-pawn for your d-pawn: the main Sicilian idea, a side pawn for a central one.',
        whyNot: [
          {
            san: 'd6',
            alsoGood: true,
            text: 'Attacks e5 first. Also good: after 5.Nf3 you get the same kind of game.',
          },
        ],
      },
      {
        san: 'cxd4',
        why: 'Take back toward the centre. Now you have pawns on d4 and e5: lots of space, and Black\'s pieces have fewer good squares.',
        ideas: ['center'],
        marks: ['d4', 'e5'],
        whyNot: [
          {
            san: 'Qxd4',
            alsoGood: true,
            text: 'Playable, but the queen in the centre becomes a target: ...e6 and ...Nc6 will hit it and gain time.',
          },
        ],
      },
      {
        san: 'd6',
        why: 'Black attacks e5 at once. A big pawn centre is strong, but also a target: Black wants to break it before you finish developing.',
        ideas: ['pawn-break'],
        marks: ['d6e5:red'],
        whyNot: [
          {
            san: 'e6',
            alsoGood: true,
            text: 'A calmer setup (...e6, ...Nc6, ...d6 later). Your plan doesn\'t change: Nf3, Bc4 or Bd3, O-O.',
          },
        ],
      },
      {
        san: 'Nf3',
        why: 'Develops and defends e5 and d4 at the same time.',
        ideas: ['development'],
        marks: ['f3e5', 'f3d4'],
        whyNot: [
          {
            san: 'exd6',
            alsoGood: true,
            text: 'Playable, but it trades your proudest pawn: after 6...Qxd6 Black\'s queen is active and your d4 pawn stands alone.',
          },
          {
            san: 'f4',
            text: 'Defends e5 with a pawn, but after 6...dxe5 7.fxe5 your centre is overstretched and your king\'s side is open. Develop pieces, not pawns.',
          },
          {
            san: 'Bc4',
            alsoGood: true,
            text: 'Also good: the same position after 6...Nb6 7.Bb3 and Nf3 later.',
          },
        ],
      },
      {
        san: 'Nc6',
        why: 'Another attacker on d4 and e5: Black piles up on your centre.',
        ideas: ['development'],
        marks: ['c6d4:red', 'c6e5:red'],
      },
      {
        san: 'Bc4',
        why: 'Develops with a threat: the bishop attacks the d5-knight, so Black has to spend another move on it.',
        ideas: ['tempo', 'development'],
        marks: ['c4d5'],
      },
      {
        san: 'Nb6',
        why: 'The knight retreats and attacks your bishop in return.',
        marks: ['b6c4:red'],
        whyNot: [
          {
            san: 'Ndb4',
            text: 'Tempting (the knight eyes c2 and d3), but 8.d5! attacks the c6-knight, and Black\'s knights get in each other\'s way. The engine gives you about +4.',
          },
        ],
      },
      {
        san: 'Bb5',
        why: 'Pins the c6-knight to Black\'s king. That knight is one of Black\'s attackers on d4 and e5, so the pin takes the sting out of Black\'s pressure.',
        ideas: ['pin'],
        marks: ['b5c6', 'e8'],
        whyNot: [
          {
            san: 'Bb3',
            alsoGood: true,
            text: 'The other main move, just as good: the bishop stays on the a2–g8 diagonal, aimed at f7.',
          },
          {
            san: 'Be2',
            text: 'Too passive: after 8...dxe5 9.dxe5 Qxd1+ the queens come off and your lonely e5 pawn becomes a target.',
          },
          {
            san: 'exd6',
            text: 'Forgets the bishop: 8...Nxc4 and you are a piece down.',
          },
        ],
        deeper:
          'Usually Black now plays 8...dxe5 9.Nxe5 Bd7, and after Nc3 and O-O your d4 pawn has no pawns on the c- or e-file beside it: an isolated queen pawn (IQP). That is the typical result of the Alapin, and a great structure to learn, because it comes up in dozens of openings. You get open lines and active pieces; Black gets a fixed target on d4 and the square d5 in front of it.',
      },
    ],
    plan: 'Expect 8...dxe5 9.Nxe5 Bd7. Play Nc3 and O-O, then Re1, Be3 or Bg5, and use your active pieces before Black finishes developing. If your d4 pawn ends up isolated, that\'s the IQP: attack with your pieces and avoid trading them, because the pawn gets weaker as pieces leave the board. Black wants to blockade d5 with a knight and trade pieces.',
    summary: '1...c5 Sicilian: play 2.c3 and 3.d4 for a big centre; after 2...Nf6 push 3.e5 and chase the knight.',
  },
  {
    id: 'sicilian-alapin-ne4',
    name: '3...Ne4? the trapped knight',
    kind: 'trap',
    from: { line: 'sicilian-alapin', ply: 5 },
    moves: [
      {
        san: 'Ne4',
        mistake: true,
        why: 'The knight looks proud in the centre, but it has no way back: your e5 pawn covers d6 and f6, and every other square is taken or guarded.',
        marks: ['e4', 'e5d6', 'e5f6'],
      },
      {
        san: 'd3',
        why: 'Kicks the knight, and opens the c1-bishop\'s diagonal to g5 at the same time. Now every square the knight can go to is covered.',
        marks: ['d3e4', 'c1g5'],
        deeper:
          'A piece that has no safe squares can be trapped even in the middle of the board. Before you put a knight on an advanced square, count its retreats: a knight on e4 that can\'t go back to f6 or d6 depends on nobody attacking it.',
      },
      {
        san: 'Nxf2',
        why: 'Black gives the knight for a pawn, rather than lose it for nothing.',
        whyNot: [
          {
            san: 'Ng5',
            text: '5.Bxg5: the bishop that d3 just let out takes it.',
          },
          {
            san: 'Ng3',
            text: '5.hxg3, and the knight is gone for nothing.',
          },
        ],
      },
      {
        san: 'Kxf2',
        why: 'Take it. Your king has moved, but Black has no developed pieces to attack it with.',
      },
      {
        san: 'd6',
        why: 'Black opens lines and hopes your king on f2 becomes a target.',
        marks: ['d6e5:red'],
      },
      {
        san: 'Nf3',
        why: 'Develops and defends e5. You are a knight up for a pawn.',
        ideas: ['development'],
        marks: ['f3e5'],
      },
    ],
    plan: 'You are a piece up for a pawn (the engine says about +4). Develop everything (Be2, Bf4, Nbd2), walk the king to g1 when it is convenient, and trade pieces: the more pieces come off, the easier the extra knight wins.',
    summary: '3...Ne4? puts the knight on a square with no way back: 4.d3 traps it.',
  },

  // ---------------------------------------------------------------- French: the Advance
  {
    id: 'french-advance',
    name: '1...e6 French: the Advance (3.e5)',
    kind: 'branch',
    from: { line: 'main', ply: 1 },
    moves: [
      {
        san: 'e6',
        why: 'The French Defence: Black prepares ...d5 to attack your e4 pawn, from behind a solid wall of pawns.',
        marks: ['e6d5'],
        deeper:
          'The name comes from a correspondence match between Paris and London in 1834, where the Paris team played it. The French is famous for its solidity and for its one big problem: the c8-bishop. After ...e6 and ...d5 it is locked behind its own pawns. French players call it "the bad bishop", and much of their strategy is about freeing or trading it.',
      },
      {
        san: 'd4',
        why: 'Take the whole centre: two pawns side by side on d4 and e4. Black allowed it, so you take it.',
        ideas: ['center'],
        marks: ['d4', 'e4'],
      },
      {
        san: 'd5',
        why: 'The point of 1...e6: Black attacks e4, and the e6 pawn supports d5.',
        marks: ['d5e4:red'],
      },
      {
        san: 'e5',
        why: 'The Advance: the pawn steps past the attack and grabs space. On e5 it takes f6 away from Black\'s knight, so Black\'s pieces have less room.',
        ideas: ['center'],
        marks: ['e5f6', 'e5d6'],
        deeper:
          'Your pawns now form a chain: d4 supports e5. Aron Nimzowitsch, who loved this structure, taught the rule: attack a pawn chain at its base. The base of your chain is d4, so Black will hit it with ...c5. The base of Black\'s chain (d5–e6) is e6, and the chains point to where each side should play: yours points to the kingside (more space for you there), Black\'s points to the queenside.',
        whyNot: [
          {
            san: 'Nc3',
            alsoGood: true,
            text: 'Defends e4 and keeps the tension: the main line, and excellent, but full of theory (3...Bb4, the Winawer, is a whole world).',
          },
          {
            san: 'exd5',
            alsoGood: true,
            text: 'The Exchange: 3...exd5 gives a symmetrical, very calm position, and Black\'s c8-bishop is free again. Fine, but it gives Black an easy life.',
          },
        ],
      },
      {
        san: 'c5',
        why: 'Black attacks the base of your pawn chain, d4. If d4 falls, the e5 pawn loses its support.',
        ideas: ['pawn-break'],
        marks: ['c5d4:red'],
        whyNot: [
          {
            san: 'b6',
            alsoGood: true,
            text: 'Playable for Black: it prepares ...Ba6 to trade the bad bishop. But it does nothing against your centre, so after 4.c3 you keep your space without a fight.',
          },
          {
            san: 'f6',
            text: 'Attacks e5 from the front, but it opens the e8–h5 diagonal to Black\'s king: 4.Bd3 and Qh5+ is coming.',
          },
        ],
      },
      {
        san: 'c3',
        why: 'Supports d4 with a pawn: if Black takes on d4, you take back with the c-pawn and your chain stays whole.',
        ideas: ['center'],
        marks: ['c3d4'],
        deeper:
          'This is the key position of the Advance French. The whole game turns around d4: Black piles up on it with ...Nc6, ...Qb6 and ...Nge7–f5, and you defend it with c3, Nf3 and sometimes Be3 or Be2. Count attackers and defenders on d4 after every move: as long as you have enough, your space advantage stays. (Steinitz and Nimzowitsch sometimes even gave up d4 with dxc5 to control d4 with pieces instead, but that is an expert\'s idea.)',
      },
      {
        san: 'Nc6',
        why: 'Develops and adds a second attacker on d4.',
        ideas: ['development'],
        marks: ['c6d4:red', 'c5d4:red'],
        whyNot: [
          {
            san: 'Qb6',
            alsoGood: true,
            text: 'The same idea in another order: the queen hits d4 and b2.',
          },
        ],
      },
      {
        san: 'Nf3',
        why: 'Develops and defends d4 again (and e5). d4 now has three defenders: the c3 pawn, the knight and the queen.',
        ideas: ['development'],
        marks: ['f3d4', 'f3e5'],
        whyNot: [
          {
            san: 'Bd3',
            text: 'Natural, but too early: 5...cxd4 6.cxd4 Nxd4 and the pawn is simply lost, because your own bishop on d3 blocks the queen from defending d4.',
          },
          {
            san: 'f4',
            text: 'Supports e5, but d4 is what Black attacks, and f4 blocks your c1-bishop. Black piles up on d4 with ...Qb6 and ...Nh6–f5.',
          },
        ],
      },
      {
        san: 'Qb6',
        why: 'The queen adds a third attacker on d4 and also eyes your b2 pawn. This is Black\'s main pressure plan.',
        marks: ['b6d4:red', 'b6b2:red'],
        whyNot: [
          {
            san: 'Bd7',
            alsoGood: true,
            text: 'The engine\'s favourite: Black develops first and keeps ...Qb6 for later. Same plan for you: Be2, O-O, and keep d4 defended.',
          },
        ],
      },
      {
        san: 'a3',
        why: 'Prepares b2–b4: you gain space on the queenside and attack the c5 pawn, the one that hits your d4. It also takes b4 away from Black\'s pieces.',
        ideas: ['prophylaxis', 'pawn-break'],
        marks: ['b2b4', 'b4c5'],
        whyNot: [
          {
            san: 'Bd3',
            alsoGood: true,
            text: 'The sharper choice, and it hides a trap. See the line "6.Bd3: the Bb5+ trap".',
          },
          {
            san: 'Bb5',
            text: 'Pins the knight, but the queen on b6 just takes the bishop: 6...Qxb5.',
          },
          {
            san: 'dxc5',
            text: 'Gives up the base of your chain: after 6...Bxc5 Black\'s bishop comes out, and bishop and queen line up against f2.',
          },
        ],
      },
      {
        san: 'c4',
        why: 'Black closes the queenside so that b4 no longer attacks c5, and the c4 pawn takes b3 and d3 from your pieces. The price: the pressure on d4 is gone.',
        marks: ['c4b3', 'c4d3'],
        deeper:
          'Releasing the tension changes the game. Before, everything was about d4; now the centre is locked, and both sides play on the wings: Black on the queenside, you on the kingside, exactly where the pawn chains point. In locked positions speed matters less and good squares matter more: knights become strong, and the side with more space (you) has more room to manoeuvre.',
        whyNot: [
          {
            san: 'Nh6',
            alsoGood: true,
            text: 'Also good: the knight heads for f5 to hit d4 a fourth time.',
          },
        ],
      },
      {
        san: 'Nbd2',
        why: 'Develops and already attacks c4. Later the knight can go to f1 and g3, or support b3 to break Black\'s queenside.',
        ideas: ['development'],
        marks: ['d2c4', 'd2f1'],
        whyNot: [
          {
            san: 'b4',
            text: 'Black takes en passant: 7...cxb3!, and your a3 and c3 pawns are left weak.',
          },
          {
            san: 'Be2',
            alsoGood: true,
            text: 'Also good: the same moves in another order.',
          },
        ],
      },
      {
        san: 'Na5',
        why: 'The knight heads for b3, a hole now that your a- and c-pawns have moved. From b3 it would hit your a1-rook and c1-bishop.',
        marks: ['a5b3:red', 'b3'],
      },
      {
        san: 'Rb1',
        why: 'The rook leaves a1 before ...Nb3 can attack it, and defends b2, so your c1-bishop is free to come out.',
        ideas: ['prophylaxis'],
        marks: ['b1b2'],
        whyNot: [
          {
            san: 'Be2',
            alsoGood: true,
            text: 'Also good: develop first, Rb1 next.',
          },
          {
            san: 'h4',
            alsoGood: true,
            text: 'The engine likes it too: grab space on the kingside at once, where your pawn chain points.',
          },
        ],
      },
    ],
    plan: 'The centre is locked, so play on the kingside, where e5 gives you space: Be2, h4–h5, and Nf1–g3 or Ng5, castling when it suits you. Black plays on the queenside with ...Bd7, ...Nb3 and often ...O-O-O. Keep an eye on d4 and b2, and if Black plays ...f6 to attack e5, think about exf6 to open lines for your pieces.',
    summary: '1...e6 French: push 3.e5 for space, hold d4 with c3 and Nf3, and play on the kingside.',
  },
  {
    id: 'french-advance-bd3',
    name: '6.Bd3: the Bb5+ trap',
    kind: 'trap',
    from: { line: 'french-advance', ply: 10 },
    moves: [
      {
        san: 'Bd3',
        why: 'Develops and gets ready to castle. It also sets a trap: the bishop blocks your queen from defending d4, so d4 looks loose. That is the bait.',
        marks: ['d3:yellow', 'd1d4:yellow'],
      },
      {
        san: 'cxd4',
        why: 'Black removes the c3 pawn\'s support first.',
      },
      {
        san: 'cxd4',
        why: 'Take back. Now d4 has one defender (the knight) against two attackers (the c6-knight and the queen).',
        marks: ['c6d4:red', 'b6d4:red', 'f3d4'],
      },
      {
        san: 'Nxd4',
        mistake: true,
        why: 'Black counts two attackers against one defender and grabs the pawn. It looks right, but Black hasn\'t looked at your bishop.',
        whyNot: [
          {
            san: 'Bd7',
            alsoGood: true,
            text: 'The correct move: it covers b5 first, so the Bb5+ trick won\'t work any more.',
          },
        ],
      },
      {
        san: 'Nxd4',
        why: 'Take the knight. If Black takes back with the queen, the trap closes.',
      },
      {
        san: 'Qxd4',
        mistake: true,
        why: 'Black takes back and is a pawn up, for one move.',
      },
      {
        san: 'Bb5+',
        why: 'The bishop moves with check, and by moving it uncovers your queen on d1: now the queen attacks Black\'s queen on d4. Black must answer the check first.',
        marks: ['b5e8', 'd1d4'],
        deeper:
          'This is a discovered attack: one piece moves out of the way and the piece behind it attacks. When the moving piece also gives check, it is a "discovered attack with check", one of the strongest tactics there is, because the opponent can only deal with one threat. Whenever your piece stands between your queen or rook and an enemy piece, ask: "can it move away with a threat?"',
      },
      {
        san: 'Bd7',
        why: 'Blocks the check. Every answer to the check loses the queen.',
      },
      {
        san: 'Bxd7+',
        why: 'Trade the bishops first, with check: Black has to take back, and the queen on d4 is still hanging.',
        marks: ['d1d4'],
        whyNot: [
          {
            san: 'Qxd4',
            alsoGood: true,
            text: 'Also wins the queen, but after 10...Bxb5 Black gets your bishop too. Taking with check first trades your bishop instead of losing it.',
          },
        ],
      },
      {
        san: 'Kxd7',
        why: 'Black takes back.',
      },
      {
        san: 'Qxd4',
        why: 'Wins the queen.',
      },
    ],
    plan: 'You are a queen up for a pawn (the engine says about +8), and Black\'s king on d7 can never castle. Castle, develop, trade pieces. If Black plays the correct 7...Bd7 instead of grabbing, the trick is off (...Bxb5 would answer Bb5+). Then play 8.Be2 for a calm game, or 8.O-O and let d4 go: that is the Milner-Barry Gambit, a pawn for fast development, deep theory for later.',
    summary: '6.Bd3 sets a trap: if Black grabs d4 with 7...Nxd4? 8.Nxd4 Qxd4, then 9.Bb5+ uncovers your queen and wins Black\'s.',
  },

  // ---------------------------------------------------------------- Caro-Kann: the Advance
  {
    id: 'caro-advance',
    name: '1...c6 Caro-Kann: the Advance, short system',
    kind: 'branch',
    from: { line: 'main', ply: 1 },
    moves: [
      {
        san: 'c6',
        why: 'The Caro-Kann: Black prepares ...d5, supported by the c-pawn. Solid like the French, but the c8-bishop won\'t be shut in.',
        marks: ['c6d5'],
        deeper:
          'Named after Horatio Caro and Marcus Kann, who analysed it in the 1880s. The idea: after ...d5 and exd5 cxd5, Black keeps a pawn in the centre, and unlike in the French Black can bring the c8-bishop out before playing ...e6. World champions Botvinnik, Petrosian, Karpov and Anand have all trusted it. Its reputation: very hard to beat, a little passive.',
      },
      {
        san: 'd4',
        why: 'Take the centre with both pawns, as against the French.',
        ideas: ['center'],
        marks: ['d4', 'e4'],
        whyNot: [
          {
            san: 'Nc3',
            alsoGood: true,
            text: 'Also good: develop first and play d4 later.',
          },
          {
            san: 'Bc4',
            text: 'The Italian habit, but here 2...d5 hits the bishop at once and Black gains time.',
          },
        ],
      },
      {
        san: 'd5',
        why: 'Attacks e4. If you take, ...cxd5 and Black still has a pawn in the centre.',
        marks: ['d5e4:red'],
      },
      {
        san: 'e5',
        why: 'The Advance: gain space and take f6 from Black\'s knight. The fight is now about whether Black can attack your centre before your pieces are ready.',
        ideas: ['center'],
        marks: ['e5f6', 'e5d6'],
        whyNot: [
          {
            san: 'Nc3',
            alsoGood: true,
            text: 'The Classical: 3...dxe4 4.Nxe4 Bf5. Also excellent, and more open.',
          },
          {
            san: 'exd5',
            alsoGood: true,
            text: 'The Exchange: 3...cxd5 and Bd3, c3, Nf3. Calm and fine, but Black\'s position is very solid.',
          },
        ],
      },
      {
        san: 'Bf5',
        why: 'The point of the Caro-Kann: the bishop comes out before ...e6 locks it in. In the French this bishop stays stuck.',
        ideas: ['development'],
        marks: ['f5b1'],
        whyNot: [
          {
            san: 'c5',
            alsoGood: true,
            text: 'Also good: Black hits d4 at once and plays it like a French a move later.',
          },
          {
            san: 'Bg4',
            text: 'The bishop simply hangs: 4.Qxg4.',
          },
        ],
      },
      {
        san: 'Nf3',
        why: 'Develops and defends d4 calmly. This starts the "short system": Nf3, Be2, O-O, then c3 or c4.',
        ideas: ['development'],
        marks: ['f3d4'],
        deeper:
          'The short system is named after Nigel Short, the English grandmaster who played for the world title in 1993 and made this quiet setup popular. White doesn\'t try to refute anything: he keeps the extra space, finishes development, and only then decides where to break. The sharp alternatives are 4.h4 (chasing the bishop with h4–h5) and 4.Nc3 with g4, the "Bayonet". They are good, but full of theory.',
        whyNot: [
          {
            san: 'h4',
            alsoGood: true,
            text: 'A sharp try that the engine likes too: chase the bishop with h4–h5. Good, but it needs exact play.',
          },
          {
            san: 'Nc3',
            alsoGood: true,
            text: 'Also good, a more aggressive setup (often with g4 later).',
          },
        ],
      },
      {
        san: 'e6',
        why: 'Opens the f8-bishop\'s diagonal and supports d5. The c8-bishop is already outside, so ...e6 costs Black nothing.',
        ideas: ['development'],
        marks: ['f8b4'],
      },
      {
        san: 'Be2',
        why: 'A modest square, but a smart one: on e2 the bishop doesn\'t face Black\'s f5-bishop, so it can\'t be traded off. You get ready to castle.',
        ideas: ['development', 'trades'],
        whyNot: [
          {
            san: 'Bd3',
            alsoGood: true,
            text: 'Playable, but it offers to trade bishops, and that helps Black: the f5-bishop is Black\'s good piece, and trades relieve the side with less space.',
          },
          {
            san: 'Nh4',
            text: 'Chases the bishop, but 5...Qxh4 takes the knight: ...e6 opened the queen\'s diagonal.',
          },
        ],
      },
      {
        san: 'c5',
        why: 'Black hits d4, the base of your pawn chain, exactly as in the French.',
        ideas: ['pawn-break'],
        marks: ['c5d4:red'],
        whyNot: [
          {
            san: 'Nd7',
            alsoGood: true,
            text: 'Also good: development first, ...c5 or ...Ne7 later.',
          },
          {
            san: 'Qb6',
            text: 'Aims at b2 and d4, but both are defended (b2 by the c1-bishop). After 6.O-O the queen usually has to go back.',
          },
        ],
      },
      {
        san: 'Be3',
        why: 'Adds a defender to d4. And if ...cxd4, you take back with the knight, which then attacks the f5-bishop and gains time.',
        ideas: ['tempo'],
        marks: ['e3d4', 'd4f5'],
        whyNot: [
          {
            san: 'O-O',
            alsoGood: true,
            text: 'Also good: castle first, Be3 next.',
          },
          {
            san: 'c3',
            alsoGood: true,
            text: 'Also good: support d4 with a pawn, as against the French.',
          },
          {
            san: 'dxc5',
            text: 'Gives up the base of your chain: after 6...Bxc5 Black\'s bishop is active and your e5 pawn has lost its support.',
          },
        ],
      },
      {
        san: 'Nd7',
        why: 'Develops and adds pressure on e5. Black keeps the tension on d4.',
        ideas: ['tension'],
        marks: ['d7e5:red'],
        whyNot: [
          {
            san: 'Qb6',
            alsoGood: true,
            text: 'The engine\'s favourite: the queen hits b2 and d4.',
          },
          {
            san: 'cxd4',
            alsoGood: true,
            text: 'Fine too, but after 7.Nxd4 your knight hits the f5-bishop, the point of 6.Be3.',
          },
        ],
      },
      {
        san: 'O-O',
        why: 'King safety first. Your centre is stable, so there is no hurry to do anything else.',
        ideas: ['castle'],
        whyNot: [
          {
            san: 'dxc5',
            text: 'Gives up your centre: after 7...Bxc5 the dark-squared bishops come off and Black\'s pieces become active.',
          },
        ],
      },
      {
        san: 'Ne7',
        why: 'The knight heads for c6 (another attacker on d4) or g6 (against e5).',
        ideas: ['development'],
        marks: ['e7c6', 'e7g6'],
        whyNot: [
          {
            san: 'cxd4',
            text: '8.Nxd4 hits the f5-bishop, Black has to spend a move on it, and your knight sits strongly on d4.',
          },
        ],
      },
      {
        san: 'Nbd2',
        why: 'Develops the last minor piece and prepares c2–c4 to attack Black\'s d5 pawn.',
        ideas: ['development', 'pawn-break'],
        marks: ['c2c4', 'c4d5'],
        whyNot: [
          {
            san: 'c4',
            alsoGood: true,
            text: 'The engine\'s favourite: hit d5 at once. Sharper.',
          },
        ],
      },
    ],
    plan: 'Next comes c4 (or c3 for a quieter game): attack d5 and open the c-file for your rooks, while Black\'s king is still in the centre. Whenever Black takes on d4, recapture with the knight to hit the f5-bishop. Black wants ...Nc6 and ...Qb6 against d4 and b2, and ...f6 or ...Ng6 against e5.',
    summary: '1...c6 Caro-Kann: push 3.e5, then the calm short system: Nf3, Be2, Be3 and O-O, holding d4.',
  },
];
