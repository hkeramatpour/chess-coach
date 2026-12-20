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
];

export const IDEA_BY_ID: Record<string, Idea> = Object.fromEntries(IDEAS.map((i) => [i.id, i]));
