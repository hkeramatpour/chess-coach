// The ideas library: short pieces of opening theory, linked from the moves that use them.
import type { Idea } from './types.ts';

export const IDEAS: Idea[] = [
  {
    id: 'center',
    title: 'The centre',
    short: 'Pieces in the middle of the board reach more squares and can switch sides quickly.',
    body: `A knight on e4 touches eight squares; on a1 it touches two. A bishop on d4 sweeps two long diagonals; on a1 it has one. Pieces in the centre are simply stronger, and they can swing to either wing in one or two moves.

That is why the first fight of every game is about the four squares d4, e4, d5 and e5. You can occupy them with pawns (the "classical" way: e4 and d4) or control them from a distance with pieces (the "hypermodern" way, invented in the 1920s by Nimzowitsch and Réti: let your opponent build a big centre, then attack it).

Both work. What doesn't work is ignoring the centre: the side with more central control usually gets to choose where the game is played.`,
  },
  {
    id: 'development',
    title: 'Development',
    short: 'Bring each piece out once, to a useful square, before starting anything else.',
    body: `At the start all your pieces are asleep behind the pawns. "Developing" means waking them up: knights and bishops out, king castled, rooks connected.

The rough rule: knights before bishops, each piece moved once, no early queen adventures, castle by move 8–10. Count your developed pieces versus your opponent's. If you are two or three moves ahead, look for a way to open the position: the side with more pieces in play wins open fights.

Rules are guides, not laws. Moving a piece twice is fine if it wins something or forces a weakness. But every move that doesn't develop has to pay for itself.`,
  },
  {
    id: 'tempo',
    title: 'Tempo: time is a resource',
    short: 'A move that develops and also makes a threat gains time, because the opponent must answer it.',
    body: `A "tempo" is one move's worth of time. If you develop a piece and attack something at the same time, your opponent has to spend their move answering, so you develop while they don't. You "gained a tempo".

The reverse: moving the same piece again and again, or putting a piece where it gets kicked (an early queen chased by knights and bishops) loses tempi.

In open positions time is everything: a lead of two or three tempi is often worth more than a pawn. That's the logic behind gambits: give a pawn, get time. In closed positions, time matters less, because there's nothing to attack yet.`,
  },
  {
    id: 'f7',
    title: 'The weak f7 square',
    short: 'At the start, f7 (f2 for White) is defended only by the king, so it is the natural target.',
    body: `Look at the starting position: every pawn is defended by at least one piece except f7 and f2, which only the king protects. That makes them the softest spot near each king.

Many early attacks aim there: Bc4 + Qh5 (Scholar's mate), Bc4 + Ng5 (Two Knights), Bxf7+ sacrifices. Castling helps: after O-O the rook on f8 defends f7 as well.

When you play Bc4, you are pointing at f7. When your opponent plays ...Bc5, they're pointing at f2. Always check what's aimed at your f-pawn before you move the pieces that defend it.

What you get when f7 breaks. Winning the f7-pawn is rarely just a pawn:
• Forks: a knight on f7 hits d8 and h8, where the queen and rook start (4...h6? 5.Nxf7).
• No castling: once f7 is gone or has moved, a bishop on c4 controls g8, so Black can't castle kingside. A king stuck in the centre is a target as soon as you open lines with d4.
• Open lines to the king: the e8–h5 diagonal (Qh5+, Qf3+) and the f-file open up, and squares like e6 lose their guard (Qe6# is a typical finish).
• Even when material ends up level (Bxf7+ Kxf7), the king that took on f7 stands in the open. The engine often rates that alone as worth more than a pawn.

The mistakes that let you in: ignoring Ng5 (4...h6?, 4...Be7?, 4...d6?), grabbing e4 (4...Nxe4?), taking back on d5 with the knight (5...Nxd5?, the Fried Liver), defending e5 with ...f6?, and developing the c8-bishop too early (...Bg4, answered by Qb3).`,
  },
  {
    id: 'castle',
    title: 'King safety and castling',
    short: 'Castle early: a king in the centre gets hit as soon as the centre opens.',
    body: `In the opening the centre files fill with pawns and pieces. Once pawns are exchanged, those files open, and a king still on e1 or e8 stands right in the line of fire. Castling moves the king to the side behind a wall of pawns and brings a rook to the centre at the same time: two jobs in one move.

After castling, be careful with the pawns in front of your king. Each pawn move there (h3, g4, f4…) creates holes the opponent can use. Push them only for a reason: to stop a piece from coming to g4 (h3), or to attack (g4 when your king is safe).

Leaving the opponent's king in the centre is one of the strongest advantages you can have in the opening. Open the centre fast when they haven't castled.`,
  },
  {
    id: 'pawn-break',
    title: 'Pawn breaks',
    short: 'A pawn break is the pawn move that opens the position: it decides where the fight happens.',
    body: `Pawns can't move backwards. So in quiet positions the big decisions are pawn moves that attack the opponent's pawns and open lines. In the Italian that move is d3–d4 for White and ...d6–d5 for Black.

A break works best when your pieces are ready behind it: rooks on the files that will open, knights that can jump into the new squares. Breaking too early just trades pawns and opens lines for the opponent's better-placed pieces.

A deep rule of the open games: Black is usually fine once he can play ...d5 safely. If White can stop that move, White keeps the edge.`,
  },
  {
    id: 'tension',
    title: 'Keeping the tension',
    short: "Don't release pawn tension or trade without a reason: the side who waits can choose the best moment.",
    body: `When pawns or pieces face each other (your d3 pawn, their e5 pawn, a possible d4 later), there is "tension". Whoever resolves it, by taking or pushing, usually helps the other side: they recapture and gain a tempo or an open file.

Strong players keep tension as long as it costs nothing, and improve their pieces in the meantime. Then they release it when it helps them.

That's why the slow Italian (d3 instead of d4) is so popular: White keeps the d4 break in reserve and decides later, when the pieces are perfectly placed.`,
  },
  {
    id: 'prophylaxis',
    title: 'Prophylaxis: stop their idea first',
    short: 'Ask what your opponent wants to do, and prevent it before it happens.',
    body: `Aron Nimzowitsch called it prophylaxis: before making your plan, look at your opponent's best plan and take it away. In the Italian, h3 stops ...Bg4 and ...Ng4, a4 stops ...b5, and ...h6 stops Bg5 and Ng5.

These little moves look slow, but they save you from having to react later. A position where the opponent has no good plan is often won without any fireworks.

The question to ask: "If it were their move, what would they love to play?" Then see if a quiet move can make that impossible.`,
  },
  {
    id: 'knight-tour',
    title: 'Regrouping: the long road',
    short: 'When a piece has no good square, take the long road to a better one: b1–d2–f1–g3 in the Italian.',
    body: `In the Italian White's b1 knight can't go to c3 (the c-pawn is there). Instead it travels d2, f1, then g3 or e3. Four moves for one knight! It's worth it because the centre is closed, so time matters less, and the knight ends up on a great square near the opponent's king.

This is how strategic games are played: find your worst piece and improve it. Ask "which of my pieces is doing nothing?" and give it a job.

In open positions, long trips are too slow. In closed positions, they are the main event.`,
  },
  {
    id: 'pin',
    title: 'The pin',
    short: 'A piece that cannot move without exposing something more valuable behind it is pinned.',
    body: `After ...Bg4 in the Italian, your f3 knight is pinned: if it moves, the bishop takes your queen on d1. A pin against the king is absolute (the piece legally can't move). A pin against the queen is relative: the piece can move, if what you gain is bigger than the queen.

Three ways to deal with a pin: break it by moving the piece behind (Qe2), ask the pinning piece with a pawn (h3), or ignore it when it's harmless.

Legal's trap shows the second half: a relative pin is only a pin if moving really costs something. If moving the "pinned" knight gives checkmate, the queen is just bait.`,
  },
  {
    id: 'counter-center',
    title: 'Answer a flank attack in the centre',
    short: 'When the opponent attacks early on the side, strike back in the middle.',
    body: `An attack with one or two pieces on the side of the board (...Ng4 hitting f2, an early queen) is often answered best not by defending, but by opening the centre. Your central pawn move attacks something, your pieces get open lines, and the attacking pieces are left far from home.

Wilhelm Steinitz, the first world champion, built a theory on this: an attack only succeeds if you have an advantage that justifies it. Premature attacks are refuted by counter-attacks.

In practice: when something comes at your king early, before defending ask "can I play d4 (or ...d5) now?"`,
  },
  {
    id: 'initiative',
    title: 'Initiative and gambits',
    short: 'Having the initiative means making threats the opponent must answer: it is often worth a pawn.',
    body: `The side with the initiative chooses what happens next: every move threatens something, and the opponent is busy defending. Initiative is temporary. If it doesn't turn into something concrete (material, a weak king, a lasting weakness), it fades.

Gambits trade material for initiative: you give a pawn, you get time and open lines. Against a careless opponent this works brilliantly. Against a careful one, the extra pawn often wins in the end.

In the Two Knights with 4.Ng5, White wins a pawn and Black gets the initiative. Who's better depends on who uses their trump card well.`,
  },
  {
    id: 'trades',
    title: 'Which pieces to trade',
    short: "Trade your bad pieces for their good ones, and don't trade your best attacker for nothing.",
    body: `Every trade changes the position. Ask: after the trade, whose remaining pieces are better? Trade your passive pieces for their active ones. Keep the pieces that fit your plan.

In the Italian, Black often plays ...Be6 to trade off your c4 bishop: that bishop is White's best attacker on f7, so trading it is a gain for Black. White can avoid the trade (Bb3) or take on e6 first to avoid doubled pawns.

General rules: the side with more space should avoid trades (the cramped side wants them). The side with an attack wants to keep pieces. The side ahead in material wants to trade pieces, not pawns.`,
  },
  {
    id: 'iqp',
    title: 'The isolated queen pawn',
    short: 'A d-pawn with no pawns on the c- or e-file beside it: weak in the endgame, a weapon in the middlegame.',
    body: `When your d-pawn has no neighbour on the c- or e-file, it's "isolated" (IQP). No pawn can ever defend it, and the square in front of it (d5) is a perfect home for an enemy piece, because no pawn can chase it away.

But the IQP also gives: control of e5 and c5, open files for your rooks, and active pieces. With many pieces on the board, the IQP side usually attacks. When pieces get traded, the weakness of the pawn starts to matter more and more.

So the rule is simple and deep: with an IQP, attack and avoid trades. Against an IQP, blockade the square in front of it, trade pieces, and win the pawn in the endgame. This one structure appears in the Italian, the Queen's Gambit, the Caro-Kann and many more.`,
  },
  {
    id: 'early-queen',
    title: 'The early queen',
    short: 'A queen out early can be chased by minor pieces, and every chase move develops the opponent.',
    body: `Your queen is your strongest piece, which is exactly why it's a bad early attacker: any knight or bishop attacking it forces it to move, so your opponent develops with tempo while you shuffle the queen around.

That's why Qh5 or ...Qf6 in the first moves rarely works against careful play, even though it threatens mate on f7 (Scholar's mate). It wins quickly against beginners and loses time against everyone else.

Rule: develop the minor pieces first. The queen comes out when there are safe squares for it.`,
  },
  {
    id: 'discovered-attack',
    title: 'The discovered attack',
    short: 'One piece moves out of the way, and the piece behind it attacks: two threats in one move.',
    body: `Line up two of your pieces, the front one blocking the back one's line. When the front piece moves, it can make its own threat while the back piece's attack is suddenly "discovered". The opponent can usually answer only one of them.

It is strongest when one of the two threats is check (a discovered check), because then the other threat simply happens. Examples in these lessons: Bd2 and Nd5 against a queen on a5 in the Scandinavian, Nc6+ uncovering the e-file in the Petrov trap, and Bb5+ in the French trap.

Habit to build: when your pieces stand one behind the other, ask what happens if the front one moves. And when your opponent's pieces do, ask the same question for them.`,
  },
  {
    id: 'fork-trick',
    title: 'The fork trick',
    short: '...Nxe4, and after Nxe4 the pawn fork ...d5 wins the piece back with a free centre.',
    body: `A small tactic that decides many openings: the knight takes the e4-pawn, it looks like it hangs, and after Nxe4 the pawn move ...d5 attacks two pieces at once (the knight on e4 and a bishop on c4). Black gets the piece back and has a free centre.

It works when your bishop stands on c4 and your knight on c3 guards e4 alone. It's why move order matters in quiet openings: with the bishop on e2 or b3, the fork trick doesn't work.

White has the same weapon: Nxe5, and after ...Nxe5 the pawn fork d4.`,
  },
  {
    id: 'trapped-piece',
    title: 'The trapped piece',
    short: "A piece that has no safe square to go back to can be won, even if nothing attacks it yet.",
    body: `Before you jump forward with a piece, count its way back. A knight on the rim or deep in enemy territory, a bishop shut in by pawns, a queen grabbing a far-away pawn: each can run out of squares, and then a single attack wins it.

The deep version: a piece doesn't need to be attacked to be weak. A piece with no squares is already half lost. Taking squares away (with pawn moves like a3, h3, or c3) is a quiet way to win material later.

Examples here: the knight that goes ...Ne4 and ...Nxf2 in the Alapin trap, the knight on h8 after Nxf7 and Nxh8, and the queen on a6 after Qxb7.`,
  },
  {
    id: 'pawn-chain',
    title: 'Pawn chains',
    short: 'Attack a pawn chain at its base, and play on the side the chain points to.',
    body: `A pawn chain is a diagonal line of pawns that defend each other, like White's d4–e5 against Black's e6–d5 in the French or Caro-Kann Advance. The front pawn is defended; the base (d4 for White, e6 or d5 for Black) is the one that can be attacked.

Aron Nimzowitsch, the great chess thinker of the 1920s, gave two rules. Attack the chain at its base: that is why Black plays ...c5 and ...Qb6 against d4. And play on the side the chain points to: White's chain d4–e5 points to the kingside, so White's chances are there; Black's points to the queenside.

Space is the reward of a chain: the side behind it has more room for pieces. The price is that the base needs constant defending.`,
  },
  {
    id: 'space',
    title: 'Space',
    short: 'More space means more room for your pieces; the cramped side wants to trade.',
    body: `Pawns that stand further forward claim squares behind them for your pieces. With more space, you can move pieces from one side to the other quickly; your opponent's pieces get in each other's way.

The rule that follows: the side with more space avoids trades (every trade gives the cramped side more air), and the cramped side looks for trades and pawn breaks to free itself. That's the story of the Philidor and the Pirc: Black accepts less space at first and waits for the right moment to strike back with ...c5, ...d5 or ...f5.`,
  },
  {
    id: 'fianchetto',
    title: 'The fianchetto',
    short: 'A bishop developed on g7 or b7 (g2 or b2) works along the longest diagonal of the board.',
    body: `"Fianchetto" is Italian for "little flank". Instead of developing the bishop to the centre, you push the knight's pawn one square (g6) and put the bishop behind it (Bg7). From there it sees the whole long diagonal, into the opponent's centre and queenside.

The bishop is safe and also protects your castled king. The price: the squares around it (f6, h6 for Black) get weaker, and if the bishop is traded the king loses a defender.

Openings like the Pirc, Modern, King's Indian and Dragon are built around it. Against a fianchetto, a common plan is Be3 and Qd2, aiming to trade the bishop with Bh6.`,
  },
  {
    id: 'gambit',
    title: 'Gambits: a pawn for time or the centre',
    short: 'A gambit gives a pawn to gain something bigger: development, the centre, or open lines.',
    body: `A gambit offers a pawn early to get something else in return: faster development, a bigger centre, or open lines towards the enemy king. The King's Gambit and the Danish give a pawn for a quick attack.

The Queen's Gambit is a gambit only in name. After 1.d4 d5 2.c4 dxc4, White plays e3 (or e4) and Bxc4 and gets the pawn back, because Black can't hold it without ruining the queenside. Meanwhile Black has given up the centre: White's pawns take d4 and e4.

So the real question with 2.c4 is not "will I lose a pawn?" but "will Black give up the centre to take it?" The c4-pawn attacks d5, Black's only foothold in the middle.`,
  },
  {
    id: 'carlsbad',
    title: 'The Carlsbad structure',
    short: 'White pawns a2 b2 d4 e3 against Black\'s a7 b7 c6 d5: the classic Queen\'s Gambit Exchange structure.',
    body: `After cxd5 exd5 in the Queen's Gambit Declined, the pawns usually settle like this: White has a2, b2, d4, e3 and the kingside pawns; Black has a7, b7, c6, d5 and the kingside pawns. It's named after the Carlsbad tournament of 1923, where it came up again and again.

The structure tells both sides what to do. White has two queenside pawns against Black's three, and the half-open c-file: the plan is the minority attack (b4–b5) to leave Black with a weak pawn. Black has a strong outpost on e4 and more space on the kingside: Black's plan is ...Ne4, ...f5 or a kingside attack with pieces.

White has a second plan too: Nge2, f3 and e4, using the centre pawns instead (Botvinnik's favourite). Knowing the structure is worth more than knowing the moves: the plans stay the same even when the move order changes.`,
  },
  {
    id: 'minority-attack',
    title: 'The minority attack',
    short: 'Two pawns attack three: b4–b5 forces Black to accept a weak pawn on c6 or d5.',
    body: `In the Carlsbad structure White has two queenside pawns (a, b) against Black's three (a, b, c). Attacking with the smaller group sounds odd, but it works: White pushes b4 and b5 (often with a4 first), and when b5 hits c6, Black must choose.

If Black takes (...cxb5), the d5-pawn is left isolated and weak. If Black lets White take (bxc6 bxc6), Black is left with a backward pawn on c6 on the half-open c-file, where your rooks and queen can attack it. Either way you get a fixed target to play against for the rest of the game.

Prepare it calmly: Rb1 (or Rab1) behind the b-pawn, Qc2 and the bishops ready. Keep the pawn structure in mind more than the moves: the minority attack is a slow plan, and the target it creates stays weak until the endgame.`,
  },
  {
    id: 'bad-bishop',
    title: 'Good and bad bishops',
    short: 'A bishop blocked by its own pawns on its colour is "bad"; one with open diagonals is "good".',
    body: `A bishop moves on one colour only. If your own pawns stand on that colour, they block it: the bishop is "bad". If your pawns are on the other colour, the bishop's diagonals are open: it's "good".

In the Queen's Gambit Declined, Black's pawns on d5 and e6 stand on light squares, so Black's light-squared c8-bishop is stuck behind them. That is Black's main problem in the opening, and many Black plans (...b6 and ...Bb7, ...Bf5 in the Exchange Variation, ...dxc4 and ...e5) are about freeing it.

For you, this means: when you can stop the bad bishop from getting out (Qc2 and Bd3 against ...Bf5, for example), do it. And trades help the side with the bad bishop least when the bad bishop stays on the board.`,
  },
  {
    id: 'half-open-file',
    title: 'Half-open files',
    short: 'A file with only enemy pawns on it: put your rook or queen there to attack them.',
    body: `A file is open when no pawns stand on it, and half-open when only your opponent's pawn is there. A rook on a half-open file presses against that pawn all the way down the board.

In the Queen's Gambit Exchange, after cxd5 exd5 White has the half-open c-file (only Black's c6 or c7 pawn is on it) and Black has the half-open e-file (only your e3-pawn). So your rooks belong on c1 and b1, and Black's rook on e8.

A good habit: after a pawn trade, look which files opened or half-opened for each side. That tells you where the rooks go.`,
  },
  {
    id: 'counting',
    title: 'Counting attackers and defenders',
    short: 'Before you take, push or jump to a square, count: how many of your pieces attack it, and how many of theirs defend it?',
    body: `A square, a pawn or a piece is safe to win only if you attack it more times than it is defended. Count both sides: every piece and pawn that can take on that square. If you attack it twice and it is defended twice, taking just trades pieces, and you may lose the piece you took with.

Count in order of value. If the first capture is made by a pawn or a minor piece and the defender is a bigger piece, the count isn't the whole story: a knight taken by a pawn is lost even if you "win" the exchange count later.

The same count tells you when your own piece is loose. A piece defended zero times is one move away from being lost (a fork, a discovered attack, a check that comes first). Two quick questions before every move: what does their last move attack, and is everything of mine still defended after my move?`,
  },
];

export const IDEA_BY_ID: Record<string, Idea> = Object.fromEntries(IDEAS.map((i) => [i.id, i]));
