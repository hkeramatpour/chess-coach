// The Strategy modules: what each idea is, how to spot it, and what to do about it.
// The examples and the practice positions are real game positions, found by detect.ts.
import type { DrillId } from './detect.ts';

export interface Drill {
  id: DrillId;
  /** Good placement (green) or a weakness / bad placement (red). */
  kind: 'weak' | 'good' | 'bad';
  /** The practice question, e.g. "Tap every loose piece". "Yours and theirs" is added. */
  ask: string;
  /** A short label for buttons and lists, e.g. "Outposts". */
  label: string;
  /** 'play': practised by playing a move (its own page), not by tapping in Spot it. */
  mode?: 'play';
}

export interface Topic {
  id: string;
  title: string;
  /** One sentence. */
  short: string;
  /** What it is. Paragraphs separated by blank lines. */
  what: string;
  /** How to see it on the board. */
  spot: string;
  /** When it's the opponent's: how to use it. */
  theirs: string;
  /** When it's yours: how to fix it or live with it. */
  yours: string;
  /** Detectors that find it in real positions (none: a reading page only). */
  drills: Drill[];
  /** Headings for the "theirs" and "yours" paragraphs, when the usual ones don't fit. */
  heads?: [string, string];
  /** Ideas from the openings' ideas library that explain more. */
  ideas?: string[];
}

export interface Group {
  title: string;
  topics: Topic[];
}

export interface Module {
  id: string;
  name: string;
  /** One sentence for the hub card. */
  tagline: string;
  intro: string;
  /** The two questions to ask in every position. */
  questions: string[];
  groups: Group[];
}

const weaknesses: Module = {
  id: 'weaknesses',
  name: 'Weaknesses, theirs and yours',
  tagline: 'Things that can be attacked and are hard to defend: loose pieces, a weak king, weak pawns and holes. Find theirs to attack, find yours to fix.',
  intro:
    'A weakness is anything that can be attacked and is hard to defend: a piece nobody guards, a king without its pawn cover, a pawn that no other pawn can protect, a square the enemy can sit on forever.\n\nStrong players look for weaknesses all the time, on both sides of the board. Theirs tell you what to attack; yours tell you what to protect first. Most club games are decided by a weakness that one side saw and the other didn\'t.',
  questions: ['What is weak in their camp, and how can I attack it?', 'What is weak in mine, and can I fix it before they attack it?'],
  groups: [
    {
      title: 'Pieces in danger',
      topics: [
        {
          id: 'loose',
          title: 'Loose pieces',
          short: 'A piece that nothing guards. It is not lost yet, but one attack, a fork or a check, and it is.',
          what: 'A loose piece is a piece that no other piece or pawn guards. Nothing attacks it right now, so it looks fine. But "loose pieces drop off": the moment the opponent finds a move that attacks it together with something else (a fork, a check, a discovered attack), it is lost.',
          spot: 'For every piece, ask: "if it were taken, could I take back?" If not, it is loose. Look first at pieces that have moved far forward: they are the usual loose ones. (A rook still in its corner is often loose too. The practice doesn\'t ask for pieces on their starting squares, but tapping one is not wrong.)',
          theirs: 'Look for a move that attacks the loose piece and something else at the same time: a fork with a knight or a queen, a check that also hits it, or a pawn push that uncovers an attack. Two threats at once, and one of them works.',
          yours: 'Guard it, or put it on a square where it is guarded. Before every move, check: does the piece I move leave something loose behind?',
          drills: [{ id: 'loose', kind: 'weak', ask: 'Tap every loose piece (knights, bishops, rooks, queens nobody guards)', label: 'Loose pieces' }],
          ideas: ['counting', 'fork-trick'],
        },
        {
          id: 'hanging',
          title: 'Attacked more than guarded',
          short: 'A piece or pawn that can be taken right now, because the attackers outnumber the guards, or a cheaper piece attacks it.',
          what: 'A piece is in danger when it is attacked more times than it is guarded, or when something worth less attacks it (a pawn attacking a knight: even if the knight is guarded, losing it for a pawn is bad).',
          spot: 'Count. For a piece or pawn, count the enemy pieces that attack it and your pieces that guard it. More attackers than guards, or a cheaper attacker: it is hanging.',
          theirs: 'Take it, but count first, and check that the piece you take with is not then lost itself. When it is your move and their piece hangs, that is free material.',
          yours: 'Move it, guard it once more, or block the attack. And look at what their last move attacks: most hanging pieces come from not asking that question.',
          drills: [{ id: 'hanging', kind: 'weak', ask: 'Tap every piece or pawn that is attacked more than it is guarded', label: 'Hanging pieces' }],
          ideas: ['counting'],
        },
        {
          id: 'pinned',
          title: 'Pinned pieces',
          short: 'A piece that can\'t move, because something worth more stands behind it on the same line.',
          what: 'A bishop, rook or queen pins a piece when a more valuable piece stands behind it on the same line. Pinned to the king, it can\'t move at all. Pinned to the queen or a rook, it can move, but then the piece behind is lost.',
          spot: 'Follow the lines from every enemy bishop, rook and queen. If the line goes through one of your pieces and then hits your king, queen or rook, that piece is pinned. A pinned piece also doesn\'t really guard anything.',
          theirs: 'Attack the pinned piece again, with a pawn if you can: it can\'t run away. And remember it doesn\'t guard the squares it seems to guard.',
          yours: 'Break the pin: move the piece behind it out of the line, put something between, or chase the pinning piece away (h3 against a bishop on g4).',
          drills: [{ id: 'pinned', kind: 'weak', ask: 'Tap every pinned piece', label: 'Pins' }],
          ideas: ['pin'],
        },
      ],
    },
    {
      title: 'The king',
      topics: [
        {
          id: 'king-centre',
          title: 'The king stuck in the centre',
          short: 'Once the centre opens, a king still on e1 or e8 is in the line of fire.',
          what: 'In the opening the king is safest after castling. A king that stays on its starting square while the central files open (pawns traded on d4, e5…) can be attacked by rooks and the queen down those files, and the pieces around it have to defend instead of playing.',
          spot: 'Is the king still on d1/e1 (d8/e8) after move 10? Is the d- or e-file open, or has the enemy got no pawn on it, so their rooks can use it? Then the king is in danger.',
          theirs: 'Open the centre further and bring your rooks to the open files. Checks, pawn breaks in the centre and sacrifices to keep the king there are all worth looking at.',
          yours: 'Castle as soon as you can, and don\'t open the centre while your king is still there.',
          drills: [{ id: 'king-centre', kind: 'weak', ask: 'Tap every king stuck in the centre with an open file next to it', label: 'King in the centre' }],
          ideas: ['castle'],
        },
        {
          id: 'shield',
          title: 'Broken pawn cover',
          short: 'A castled king whose pawns in front have moved or gone: the squares and lines next to it are open.',
          what: 'After castling, the three pawns in front of the king (f, g and h, or a, b and c) are its shield. When they move forward or get traded, they leave holes and open lines next to the king, and the enemy queen, knights and rooks can use them.',
          spot: 'Look at the three files in front of each castled king. Is a pawn missing, or pushed far up the board? Then that side of the king is open.',
          theirs: 'Bring your queen and pieces towards the open squares and lines: a queen on h6 or h7, a rook on the open file, a knight on the hole. The attack is strongest when you bring more pieces than they can bring to defend.',
          yours: 'Don\'t push the pawns in front of your king without a reason. If the cover is already broken, keep a defender nearby (a knight on f3/f6) and trade the enemy\'s attacking pieces, especially the queen.',
          drills: [{ id: 'shield', kind: 'weak', ask: 'Tap every castled king whose pawn cover is broken (or the empty square in front of it)', label: 'Broken cover' }],
          ideas: ['castle', 'half-open-file'],
        },
        {
          id: 'back-rank',
          title: 'The weak back rank',
          short: 'A king behind three unmoved pawns has no escape square: a rook or queen on the back rank can mate.',
          what: 'Castled behind f2, g2, h2 (or f7, g7, h7), the king is safe, until the enemy gets a rook or queen to its back rank. With no square to step to, that check is mate. Even when it isn\'t mate yet, one of your pieces has to stay at home to guard the back rank.',
          spot: 'Can the king step forward? If every square in front of it is taken by its own pawns, and the enemy still has a rook or queen, the back rank is weak.',
          theirs: 'Look for checks on the back rank, and for ways to remove or distract the piece that guards it. Many tactics end with a rook check on the 1st or 8th rank.',
          yours: 'Make an escape square ("luft") in a quiet moment: h3 or g3 (h6 or g6). One small pawn move saves a lot of games.',
          drills: [{ id: 'back-rank', kind: 'weak', ask: 'Tap every king with a weak back rank', label: 'Back rank' }],
          ideas: ['castle'],
        },
      ],
    },
    {
      title: 'Pawns and the squares they leave',
      topics: [
        {
          id: 'isolated',
          title: 'Isolated pawns',
          short: 'A pawn with no pawns of its own on the files next to it: only pieces can guard it.',
          what: 'A pawn is isolated when there is no pawn of the same colour on either neighbouring file. No pawn can ever guard it, so pieces have to, and the square in front of it is a perfect place for an enemy piece, because no pawn can chase it away.\n\nAn isolated pawn is not always bad: in the middlegame it can give space and open lines (the isolated d-pawn in your Alapin and Queen\'s Gambit lines). In the endgame it is usually a target.',
          spot: 'For every pawn, look at the two files next to it. No pawn of the same colour there: isolated.',
          theirs: 'Block it with a piece (a knight in front of it is ideal), attack it with your rooks down the file, and trade pieces: the fewer pieces, the weaker the pawn.',
          yours: 'Keep pieces on the board, use the space and open lines it gives you, and look for the moment to push it and trade it off.',
          drills: [{ id: 'isolated', kind: 'weak', ask: 'Tap every isolated pawn', label: 'Isolated pawns' }],
          ideas: ['iqp'],
        },
        {
          id: 'doubled',
          title: 'Doubled pawns',
          short: 'Two pawns on the same file: they can\'t guard each other, and the front one blocks the other.',
          what: 'Doubled pawns come from taking back towards the centre (bxc3) or from trades. They are often slow and easy to block, and in the endgame two doubled pawns may not be able to make a passed pawn against one. In return, they usually open a file next to them for your rooks.',
          spot: 'Two pawns of the same colour on one file.',
          theirs: 'Fix them (put a pawn or piece in front so they can\'t move), then attack the front one. In the endgame, trade pieces and count: your pawn majority may become a passed pawn while theirs can\'t.',
          yours: 'Use the open file the trade gave you, and try to trade one of the doubled pawns off with a pawn move.',
          drills: [{ id: 'doubled', kind: 'weak', ask: 'Tap every doubled pawn', label: 'Doubled pawns' }],
        },
        {
          id: 'backward',
          title: 'Backward pawns',
          short: 'A pawn left behind by its neighbours, which can\'t move forward without being taken.',
          what: 'A backward pawn has neighbours on both or one side, but they have all moved on, so none can come back to guard it. It can\'t move forward either, because an enemy pawn controls the square in front of it. So it stays, a target on a half-open file, and the square in front of it is a hole for the enemy.',
          spot: 'A pawn whose neighbours are all further up the board, with an enemy pawn covering the square in front of it.',
          theirs: 'Put a piece on the square in front of it (it can\'t be chased away by a pawn), double your rooks on the file, and attack it.',
          yours: 'Push it as soon as it is safe, even for a pawn trade, or guard the square in front of it with pieces so it can advance.',
          drills: [{ id: 'backward', kind: 'weak', ask: 'Tap every backward pawn', label: 'Backward pawns' }],
          ideas: ['half-open-file'],
        },
        {
          id: 'hole',
          title: 'Holes',
          short: 'A square in your half that none of your pawns can ever attack again: a home for an enemy piece.',
          what: 'Pawns only move forward, so every pawn move leaves squares behind that it can never guard again. When no pawn of yours can attack a square in your half any more, it is a hole. An enemy knight (or bishop) on a hole can\'t be chased away by a pawn, and from there it hits everything around it. For the enemy, your hole is their outpost.',
          spot: 'Look at the squares on your 3rd and 4th ranks (their 5th and 6th). Can any of your pawns still move to attack it? If not, and an enemy pawn guards it or an enemy piece can reach it, it is a hole.',
          theirs: 'Bring a knight there, supported by a pawn. A knight on a central hole is often worth more than a rook.',
          yours: 'Think before pushing a pawn: which squares will it never guard again? If a hole already exists, guard it with pieces, or trade the enemy knight that wants to land there.',
          drills: [{ id: 'hole', kind: 'weak', ask: 'Tap every hole (a square a piece can use, that no pawn of its owner can attack)', label: 'Holes' }],
          ideas: ['space'],
        },
      ],
    },
  ],
};

const placement: Module = {
  id: 'placement',
  name: 'Piece placement',
  tagline: 'Every piece has squares where it works best: knights on outposts, bishops on open diagonals, rooks on open files, the king hidden or active. Learn them, then see them at a glance.',
  intro:
    'A piece is worth what it does. A knight in the centre controls eight squares, a knight in the corner two. A rook on an open file reaches the enemy camp, a rook behind its own pawns does nothing. So when nothing tactical is going on, the best plan is often simply: put your pieces on their best squares, and keep the opponent\'s off theirs.\n\nThis needs a feel that only comes from seeing many positions. Learn the ideas here, then practise until the good and bad squares jump out at you.',
  questions: ['Which of my pieces does the least? Where would it work best?', 'Which of their pieces is the strongest, and can I trade it or chase it away?'],
  groups: [
    {
      title: 'The pieces',
      topics: [
        {
          id: 'knights',
          title: 'Knights: outposts, not the rim',
          short: 'Knights love central squares that pawns can\'t attack (outposts), and are weak on the edge ("a knight on the rim is dim").',
          what: 'A knight moves slowly and only reaches nearby squares, so where it stands matters more than for any other piece. In the centre it controls 8 squares; on the edge 4, in a corner 2. Best of all is an outpost: a square in the enemy half, guarded by your pawn, that no enemy pawn can ever attack. From there the knight can\'t be chased away.',
          spot: 'Good: a knight on the 4th–6th rank, guarded by a pawn, with no enemy pawn able to attack it. Bad: a knight on the a- or h-file, far from the action.',
          theirs: 'An enemy knight on an outpost: trade it (often with a bishop), or prepare a pawn move that can chase it before it lands. A knight on the rim: keep it there by taking away its squares.',
          yours: 'Look for holes in the enemy camp and plan the route for your knight to reach them (the knight trip Nbd2–f1–g3 in your Italian and Ruy Lopez is this idea). Bring knights back from the rim unless they are doing a specific job there.',
          drills: [
            { id: 'knight-outpost', kind: 'good', ask: 'Tap every knight on an outpost', label: 'Outposts' },
            { id: 'knight-rim', kind: 'bad', ask: 'Tap every knight on the rim', label: 'On the rim' },
          ],
          ideas: ['knight-tour'],
        },
        {
          id: 'bishops',
          title: 'Bishops: open diagonals, free pawns',
          short: 'A bishop is strong on a long open diagonal and weak when its own pawns are fixed on its colour.',
          what: 'A bishop can cross the whole board in one move, if its diagonals are open. It is "good" when its own pawns stand on the other colour and don\'t get in its way, and "bad" when its own pawns are fixed on its colour: it bumps into them and only defends them. The fianchetto (g3 and Bg2) puts a bishop on the longest diagonal of all.',
          spot: 'Good: a bishop that looks far down an open diagonal. Bad: a bishop whose own central pawns are blocked on squares of its colour.',
          theirs: 'Against a bad bishop, keep the pawns fixed on its colour and trade the other pieces: its owner ends up with a bishop that can\'t do anything. Against an active bishop, block its diagonal with a pawn or trade it.',
          yours: 'Put your pawns on the opposite colour to your bishop, or get the bishop outside the pawn chain before the pawns close it in (the Caro-Kann\'s ...Bf5 before ...e6, the London\'s Bf4 before e3).',
          drills: [
            { id: 'bishop-active', kind: 'good', ask: 'Tap every bishop on a long open diagonal', label: 'Active bishops' },
            { id: 'bishop-bad', kind: 'bad', ask: 'Tap every bad bishop (its own pawns fixed on its colour)', label: 'Bad bishops' },
          ],
          ideas: ['bad-bishop', 'fianchetto'],
        },
        {
          id: 'rooks',
          title: 'Rooks: open files and the 7th rank',
          short: 'Rooks need open lines: open and half-open files, and the 7th rank, where the enemy pawns are.',
          what: 'Rooks are the last pieces to come into play, and they need open lines. A rook on an open file (no pawns) or a half-open file (only an enemy pawn) presses all the way into the enemy camp. Once it reaches the 7th rank (the enemy\'s 2nd), it attacks the pawns that are still at home and traps the king on its back rank. Two rooks on the 7th are often decisive.',
          spot: 'Good: a rook on a file with no pawn of its own, or on the enemy\'s 2nd rank attacking pawns.',
          theirs: 'Contest the open file with your own rook, or close it with a pawn. Keep an eye on your 2nd rank: don\'t let their rook in.',
          yours: 'After pawn trades, ask which files opened, and put your rooks there first. Double them (one behind the other) to push through.',
          drills: [
            { id: 'rook-open', kind: 'good', ask: 'Tap every rook on an open or half-open file', label: 'Open files' },
            { id: 'rook-seventh', kind: 'good', ask: 'Tap every rook on the 7th rank (the enemy\'s 2nd)', label: 'The 7th rank' },
          ],
          ideas: ['half-open-file'],
        },
        {
          id: 'queen',
          title: 'The queen: active, but out of reach',
          short: 'The queen is strongest in the middle of the board behind her pieces, not out early where smaller pieces chase her.',
          what: 'The queen is so valuable that every smaller piece attacking her wins time: she must move. That is why bringing her out early is bad: knights and bishops develop while chasing her. Her best squares come later, centralised (on d4, e4, d3, e2…) or close to the enemy king, where she combines with other pieces, and where pawns and minor pieces can\'t hit her.',
          spot: 'Is the queen somewhere a pawn or a minor piece can attack her with gain of time? Then she is misplaced, however active she looks.',
          theirs: 'Develop your pieces with tempo on an exposed enemy queen. Every move she makes to run away is a move she doesn\'t develop anything.',
          yours: 'Develop the minor pieces first; bring the queen out to a safe, useful square (e2, c2, d2, or b3 against b7) when the other pieces are out.',
          drills: [],
          ideas: ['early-queen', 'tempo'],
        },
        {
          id: 'king',
          title: 'The king: hidden, then active',
          short: 'In the middlegame the king hides; in the endgame, with the queens off, it becomes a fighting piece and walks to the centre.',
          what: 'With queens and many pieces on the board, the king must be safe: castled, behind its pawns. When the queens come off and few pieces are left, the danger is gone and the king becomes one of your best pieces. A king in the centre in the endgame supports its pawns, attacks the enemy\'s, and stops passed pawns. A king left on the back rank in the endgame is like playing a piece down.',
          spot: 'Middlegame: is the king castled and covered? Endgame (no queens, few pieces): has the king come up to the centre, or is it still sitting on its back rank?',
          theirs: 'In the endgame, if their king is passive, use the time: bring yours to the centre first and attack their pawns.',
          yours: 'As soon as the queens are traded, think "king up": walk it towards the centre and your pawns.',
          drills: [
            { id: 'king-active', kind: 'good', ask: 'Tap every active king in this endgame (up in the centre)', label: 'Active kings' },
            { id: 'king-passive', kind: 'bad', ask: 'Tap every king still on its back rank in this endgame', label: 'Passive kings' },
          ],
          ideas: ['castle'],
        },
      ],
    },
  ],
};

const worstPiece: Module = {
  id: 'worst-piece',
  name: 'Improve your worst piece',
  tagline: 'When nothing is happening: find the piece that does the least, and make it better with one move. A plan you can use in every quiet position.',
  intro:
    'In many positions there is no tactic and no obvious plan. Then the simplest good plan is this: find your worst piece, the one doing the least, and make it better. Your position is only as strong as its weakest part, and a piece that does nothing is like playing a piece down.\n\nHere "worst" means the piece with the fewest safe squares: squares it can go to that are not blocked by your own pieces and not covered by an enemy pawn. You can count them with your own eyes. Only knights, bishops and rooks are rated: the queen moves easily anyway, and the king has its own rules.\n\nPractice has two steps: tap your worst piece, then play a move that makes it better. The engine checks that your move doesn\'t lose anything.',
  questions: ['Which of my pieces does the least right now?', 'What one move makes it better: a new square, a pawn move that frees it, or a trade?'],
  groups: [
    {
      title: 'The idea',
      topics: [
        {
          id: 'worst-find',
          title: 'Which piece is your worst?',
          short: 'Count each piece\'s safe squares: the one with the fewest, stuck behind its own pawns or on the edge, is your worst piece.',
          what: 'Every piece wants room to work. A knight in the centre can go to 8 squares; a bishop on an open diagonal sees across the board; a rook on an open file reaches the enemy camp. Your worst piece is the one with the least room: a bishop shut in by its own pawns, a knight on the edge with nowhere to go, a rook behind its own pawn, a piece that never left its starting square.',
          spot: 'For each knight, bishop and rook, ask: "Where can it go?" Count the squares it can move to that your own pieces don\'t block and that an enemy pawn doesn\'t cover (a pawn would just chase it away). The usual suspects:\n\n• A bishop behind its own pawns on its colour (the "bad bishop").\n• A knight on the rim, or one whose squares are all covered by pawns.\n• A rook on a file closed by its own pawn, or still in the corner.\n• Any piece still on its starting square after move 12.',
          theirs: 'Their worst piece is good news for you: keep it bad. Don\'t trade it off, keep the pawns that block it where they are, and take away the squares it wants. Fighting against a side whose bishop is "a big pawn" is like playing with an extra piece.',
          yours: 'Your worst piece is your plan: when there is no tactic, ask "which piece does the least?" and fix that first. It is the answer to "I don\'t know what to do".',
          heads: ['Their worst piece', 'Your worst piece'],
          drills: [{ id: 'worst', kind: 'bad', ask: 'Tap your worst piece', label: 'Worst piece' }],
          ideas: ['bad-bishop'],
        },
        {
          id: 'worst-fix',
          title: 'Making it better',
          short: 'Three ways: move it to a better square (even two moves away), move a pawn out of its way, or trade it for one of their good pieces.',
          what: 'Once you know your worst piece, there are three ways to fix it.\n\n1. Reroute it. Find a better square, even if it takes two moves to get there: a knight goes back to come forward (Nb1–d2–f1–g3), a bishop leaves the pawn chain, a rook moves to an open file or lifts to the 3rd rank.\n\n2. Free it. Move the pawn that is in its way, or move one of your own pieces off its diagonal or file. One pawn move can turn a dead bishop into a strong one.\n\n3. Trade it. If it can\'t be improved, swap it for one of their good pieces: your bad bishop for their good knight is a great trade.',
          spot: 'Look where the piece wants to be: an outpost for a knight, an open diagonal for a bishop, an open file for a rook. Then find the shortest safe road there. If there is no road, look at what blocks it.',
          theirs: 'Watch where their worst piece wants to go and get there first: put a pawn or a piece on its dream square, or keep its diagonal closed.',
          yours: 'Improving a piece slowly is fine: two quiet moves that bring a knight from the edge to the centre are often better than one "active" move that does nothing. Just check first that nothing of yours is hanging, and that the opponent has no threat.',
          heads: ['Their worst piece', 'Your worst piece'],
          drills: [{ id: 'improve', kind: 'good', ask: 'Play a move that makes your worst piece better', label: 'Improve it' }],
          ideas: ['knight-tour'],
        },
        {
          id: 'worst-when',
          title: 'When to use it',
          short: 'In quiet positions: after you have checked for threats and tactics, and found none.',
          what: 'Improving your worst piece is the plan for quiet positions, where nobody is attacking anything. It is not the plan when something is hanging or the opponent has a threat: then that comes first.\n\nSo the order of thinking on every move is:\n\n1. What does their last move want? Is anything of mine attacked?\n2. Do I have a tactic: a check, a capture, a threat?\n3. If not: which of my pieces does the least, and how do I make it better?',
          spot: 'A quiet position: no pieces hanging, no checks or captures that win something, the kings safe. Most positions after the opening are like this, more often than you think.',
          theirs: 'When your opponent spends moves improving a piece, it is often a sign there is nothing urgent: you have time for your own plan too.',
          yours: 'Use it as your answer to "I don\'t know what to do". It also saves time on the clock: you don\'t search through every move, you ask one question.',
          heads: ['When they do it', 'When you do it'],
          drills: [],
          ideas: ['counting'],
        },
      ],
    },
  ],
};

const pawns: Module = {
  id: 'pawns',
  name: 'Pawn breaks and structures',
  tagline: 'The pawns decide where the game is played: which files open, where the pieces belong, who gets a passed pawn. Learn the structures, then find the breaks.',
  intro:
    'Pawns are the slowest pieces and the only ones that can\'t go back, so every pawn move changes the position for good. That is why the pawn structure, the shape the pawns make, tells you the plan: which side of the board to play on, which files will open, which squares your pieces want, and what to attack.\n\nThe pawn move that changes the structure is the pawn break: a pawn that steps up to an enemy pawn, so that pawns get traded and lines open. Finding the right break, at the right moment, is how strong players turn a quiet position into a plan.\n\nPractice has two parts: Spot it (tap passed pawns, chain bases and majorities, yours and theirs) and Find the break (play the pawn move that opens the game, checked by the engine).',
  questions: ['Which pawn move opens lines for my pieces, and are my pieces ready behind it?', 'What does the structure ask for: which side to play on, what to attack, which pawn to push?'],
  groups: [
    {
      title: 'Pawn breaks',
      topics: [
        {
          id: 'breaks',
          title: 'Pawn breaks: opening lines',
          short: 'A break is a pawn move that touches an enemy pawn: pawns get traded, files and diagonals open, and the game changes.',
          what: 'A pawn break is a pawn move that steps up next to an enemy pawn on a diagonal, so that one can take the other. Whatever happens next, lines open: if the pawns are traded, a file opens for the rooks; if they push past, squares change hands.\n\nEvery structure has its typical breaks: c4 or e4 against ...d5, ...c5 or ...f6 against a white pawn on d4 or e5, b4–b5 in the minority attack, f4–f5 against a king. Your opening already uses them: ...c5 and ...e5 in the Caro-Kann and the Slav, d4 in the Italian, c4 in the London.',
          spot: 'Look at each of your pawns that could step up to touch an enemy pawn. Then ask: which file or diagonal would open, and whose pieces are ready to use it? The right break opens lines where your pieces already are (your rook on that file, your bishop on that diagonal), and where the enemy king or a weak pawn is.',
          theirs: 'Know their break before they play it: if their pieces are lined up behind a pawn that can strike, that is where the game will open. Stopping it (with a pawn or a piece on the square) is often the best plan; see the module "What does my opponent want?" later.',
          yours: 'Prepare the break first: rook on the file that will open, the pawn guarded enough, your king safe. Then play it. A break played too early just opens lines for the opponent\'s better-placed pieces.',
          heads: ['Their breaks', 'Your breaks'],
          drills: [{ id: 'break', kind: 'good', ask: 'Play a pawn break', label: 'Find the break', mode: 'play' }],
          ideas: ['pawn-break', 'tension'],
        },
        {
          id: 'chains',
          title: 'Pawn chains: attack the base',
          short: 'Pawns on a diagonal that guard each other: the front is safe, the base is not. Attack the base, and play on the side the chain points to.',
          what: 'A pawn chain is a diagonal line of pawns, each one guarding the next, like White\'s c3–d4–e5 against Black\'s e6–d5 in the Advance French and the Caro-Kann Advance. Once the chains lock (the front pawns block each other), they decide the plans.\n\nThe front of a chain is guarded by the pawn behind it. The base, the last pawn, has no pawn behind it: that is the weak point. Break at the base: Black plays ...c5 against d4, White plays c4 or f4-f5 against Black\'s chain. And play on the side the chain points to: White\'s chain d4–e5 points to the kingside, so that is where White attacks.',
          spot: 'Find pawns on a diagonal that guard each other, with the front one blocked by an enemy pawn. Follow the chain back to the pawn that nothing guards: that is the base.',
          theirs: 'Their chain\'s base is your target: bring a pawn to hit it (the break), and pieces to attack it. Once the base falls, the whole chain is weak.',
          yours: 'Guard your base (pieces behind it, like Qb3 and Nf3 against ...c5 and ...Qb6), and use the space your chain gives you on the side it points to.',
          heads: ['Their chain', 'Your chain'],
          drills: [{ id: 'chain-base', kind: 'weak', ask: 'Tap the base of every locked pawn chain', label: 'Chain bases' }],
          ideas: ['pawn-chain', 'space'],
        },
      ],
    },
    {
      title: 'Structures and plans',
      topics: [
        {
          id: 'centre',
          title: 'Open or closed centre',
          short: 'Open centre: pieces and speed matter, keep your king safe. Closed centre: play on the wings, with pawn breaks.',
          what: 'The centre pawns decide the type of game.\n\nOpen centre (the d- and e-pawns traded): pieces move freely, development and king safety are everything, and an attack on a king still in the centre can be deadly. Don\'t start slow pawn plans on a wing: the game is decided by the pieces in the middle.\n\nClosed centre (the centre pawns locked into each other): nothing happens in the middle, so both sides play on the wings, usually with pawn breaks on the side their pawns point to. You have time for slow knight manoeuvres, and attacks with pawns against a castled king work, because the centre can\'t open to punish them.',
          spot: 'Look at the d- and e-files. No pawns or only one: open. Pawns blocking each other: closed. Pawns facing each other but still able to take: the centre is "in tension" and may open at any moment.',
          theirs: 'If the centre is open and their king is still there, open more lines towards it. If it is closed, see which side their pawns point to: that is where they will attack, so get ready there.',
          yours: 'Open centre: finish development, castle, put rooks on the open files. Closed centre: pick your wing (where your pawns point), and prepare your break there.',
          heads: ['Reading their position', 'Your plan'],
          drills: [],
          ideas: ['center', 'space'],
        },
        {
          id: 'passed',
          title: 'Passed pawns',
          short: 'A pawn no enemy pawn can stop. "Passed pawns must be pushed": in the endgame it can decide the game.',
          what: 'A passed pawn has no enemy pawn in front of it on its own file or the files next to it, so only pieces can stop it. Every step forward makes it more dangerous, and the enemy has to keep a piece watching it: a piece tied to a pawn is a piece that does nothing else.\n\nA passed pawn guarded by another pawn ("protected passed pawn") is especially strong, and one far from the kings ("outside passed pawn") pulls the enemy king away in the endgame.',
          spot: 'For each pawn, look straight ahead and one file to each side: no enemy pawn there that could take it or block it? Then it is passed.',
          theirs: 'Block it: put a piece right in front of it (a knight is the best blocker), and keep it there. Trade the pieces that could support it.',
          yours: 'Push it when it is safe, with your pieces behind it (a rook behind a passed pawn is the classic). In the endgame, bring your king to help it.',
          heads: ['Their passed pawn', 'Your passed pawn'],
          drills: [{ id: 'passed', kind: 'good', ask: 'Tap every passed pawn', label: 'Passed pawns' }],
        },
        {
          id: 'majority',
          title: 'Pawn majorities',
          short: 'More pawns than the enemy on one wing: pushed together, they make a passed pawn.',
          what: 'After some pawns are traded, one side often has more pawns on one wing, for example three against two on the queenside. That is a majority, and it is a plan: advance the pawns together, trade them off one by one, and the last one becomes a passed pawn.\n\nA majority on the side away from the kings (usually the queenside) is the best: you can push it without weakening your own king.',
          spot: 'Count the pawns on the queenside (a–c files) and the kingside (f–h files) for both sides. More pawns than they have on one wing: a majority.',
          theirs: 'Slow it down: put a pawn or piece in front of the leading pawn, and keep your king close to that wing in the endgame.',
          yours: 'Push the pawn that has no enemy pawn in front of it first (the "candidate"), with the others behind it to support. Trade pieces: the closer the endgame, the stronger the majority.',
          heads: ['Their majority', 'Your majority'],
          drills: [{ id: 'majority', kind: 'good', ask: 'Tap the pawns of every wing majority', label: 'Majorities' }],
        },
        {
          id: 'iqp',
          title: 'The isolated queen pawn',
          short: 'A lone d-pawn: it gives space and activity for the attack, but it is a weakness in the endgame.',
          what: 'An isolated d-pawn (no pawn of its own on the c- or e-file) comes from many openings, including the Caro-Kann Panov and the Queen\'s Gambit. It has two faces.\n\nThe side with the pawn gets space, open files (c and e) for the rooks, the strong square in front of the enemy pawns (e5 for a white knight) and attacking chances against the king. The typical break is d4–d5, opening everything.\n\nThe other side has a target: the pawn can\'t be guarded by a pawn, and the square in front of it (d5) is a perfect home for a knight. Every trade helps the defender, because in the endgame the pawn is just weak.',
          spot: 'A d-pawn with no pawn on the c- and e-files beside it. (The Weaknesses module drills isolated pawns of every file.)',
          theirs: 'Block the square in front of it with a knight, trade pieces (especially their attacking ones), then attack the pawn in the endgame.',
          yours: 'Play actively: pieces to e5 (or e4), rooks on the c- and e-files, and look for the d5 break or a kingside attack. Avoid trades.',
          heads: ['Against the isolated pawn', 'With the isolated pawn'],
          drills: [],
          ideas: ['iqp'],
        },
        {
          id: 'carlsbad',
          title: 'The Carlsbad and the minority attack',
          short: 'The structure of the Exchange Queen\'s Gambit (and, mirrored, the Caro-Kann Exchange): White attacks on the queenside with fewer pawns, Black looks to the kingside and e4.',
          what: 'After d4 and c4 against ...d5 and ...c6 (or ...e6), when White takes cxd5 and Black takes back with the e-pawn, you get the Carlsbad structure: White has pawns on d4 and e3, Black on d5 and c6. You meet it in your Queen\'s Gambit (the Exchange variation). In your Caro-Kann you meet its mirror image: after 1.e4 c6 2.d4 d5 3.exd5 cxd5 the roles swap, and Black is the one with the minority attack (...b5–b4) while White gets the e5 square and the kingside.\n\nThe plans are fixed. White plays the minority attack: two queenside pawns against three, pushed with b4–b5, to leave Black with a weak pawn on c6 or d5. Black uses the e4 square (a knight there) and plays on the kingside, or breaks with ...c5.',
          spot: 'White pawns on d4 and e3 (no c-pawn), Black pawns on d5 and c6 (no e-pawn), and a half-open c-file for White and e-file for Black.',
          theirs: 'As Black against the minority attack: meet b5 calmly (...cxb5 or let White take and play with the half-open c-file), and use your own chances: a knight on e4, pieces towards White\'s king.',
          yours: 'As White: Rb1, b4, a4, b5. Keep the queenside pressure and don\'t let Black\'s knight settle on e4 without a fight.',
          heads: ['As Black', 'As White'],
          drills: [],
          ideas: ['carlsbad', 'minority-attack'],
        },
      ],
    },
  ],
};

const trades: Module = {
  id: 'trades',
  name: 'Good and bad trades',
  tagline: 'When to swap pieces and when to keep them: trade when ahead, trade your bad pieces for their good ones, mind the bishop pair and the pawns.',
  intro:
    'Every game has moments where you can swap a piece for one of theirs. A trade looks equal (a knight for a knight, a rook for a rook), but it rarely is: it changes who has the better pieces, how the pawns look, and how close the game is to an endgame. Good players trade on purpose.\n\nThis module gives you the questions to ask before you take. Practice ("Trade or not?") shows you a trade in a real position: decide whether it is good for you, then see the reasons and the engine\'s verdict. Every position is chosen so that the reasons and the engine agree.',
  questions: ['After the trade, are my remaining pieces better or worse than theirs?', 'Does the trade bring me closer to what I want: a won endgame, a safe king, weak enemy pawns?'],
  groups: [
    {
      title: 'Before you trade, ask',
      topics: [
        {
          id: 'trade-ahead',
          title: 'Ahead? Trade pieces. Behind? Keep them.',
          short: 'When you are ahead in material, every trade of pieces brings you closer to a won endgame. When you are behind, avoid trades.',
          what: 'An extra pawn or piece counts for more as the board empties. With all the pieces on, the side that is behind can still attack, set traps and create chaos. With few pieces left, an extra piece or a passed pawn simply wins.\n\nSo the rule is: ahead in material, trade pieces (not pawns: the pawns are what you will promote). Behind, avoid trades and keep the position complicated.',
          spot: 'Count the material before you trade: pawns 1, knights and bishops 3, rooks 5, the queen 9. Then ask whether the trade makes the board emptier for the side that is ahead.',
          theirs: 'If they are ahead and offer trades, avoid them when you can: move your piece away, or keep it guarded and let them decide. Every trade you accept makes their job easier.',
          yours: 'If you are ahead, offer trades: put your piece opposite theirs, so that they must trade or retreat. Trading queens when you are a piece up is almost always right.',
          heads: ['When they are ahead', 'When you are ahead'],
          drills: [{ id: 'trade-material', kind: 'good', ask: 'Good trade or not?', label: 'Ahead or behind' }],
          ideas: ['trades'],
        },
        {
          id: 'trade-pieces',
          title: 'Trade your bad pieces, keep your good ones',
          short: 'Swap your worst piece for their best one; don\'t give your best piece for one of theirs that does nothing.',
          what: 'Two pieces of the same value are rarely worth the same on the board. A bishop shut in by its own pawns is worth less than a knight on an outpost; a rook on an open file more than a rook behind its pawns.\n\nSo before you trade, compare: is the piece I give one of my best or one of my worst? Is the piece I take one of their best or one of their worst? Trade your bad pieces for their good ones, and keep your good ones.',
          spot: 'Use the counting from "Improve your worst piece": how many safe squares does each of the two pieces have? The one with fewer is the worse piece.',
          theirs: 'If their best piece (a knight on an outpost, a bishop on a long diagonal) can be traded for one of your ordinary pieces, do it: you take away their best piece.',
          yours: 'Don\'t trade your best piece "because it\'s equal". If their piece is bad, leave it on the board: it is their problem, not yours.',
          heads: ['Their pieces', 'Your pieces'],
          drills: [{ id: 'trade-activity', kind: 'good', ask: 'Good trade or not?', label: 'Good and bad pieces' }],
          ideas: ['bad-bishop'],
        },
        {
          id: 'trade-pair',
          title: 'Bishop or knight? The bishop pair',
          short: 'Two bishops together are strong, especially in open positions: don\'t give one up for a knight without a reason.',
          what: 'A bishop and a knight are both worth about 3, but they are different. Bishops love open positions with long diagonals; knights love closed positions with outposts.\n\nTwo bishops together, the "bishop pair", cover squares of both colours and are a real advantage, more so as the position opens and the endgame comes. Giving up a bishop for a knight hands that advantage to the opponent, so do it only for a reason: to damage their pawns, to win time, or to remove a dangerous knight.',
          spot: 'Before Bxf6 or Bxc6, count the bishops: do you have both, and do they? After the trade, the side with the two bishops is often a little better.',
          theirs: 'If they have the two bishops, a knight-for-bishop trade takes it away; keep the position closed until you can.',
          yours: 'With the bishop pair, open the position (pawn breaks), and don\'t trade a bishop for a knight without a concrete reason.',
          heads: ['Their bishops', 'Your bishops'],
          drills: [{ id: 'trade-pair', kind: 'good', ask: 'Good trade or not?', label: 'The bishop pair' }],
        },
        {
          id: 'trade-pawns',
          title: 'What the recapture does to the pawns',
          short: 'Look at how they take back: a trade that leaves their pawns doubled or isolated is often worth it; one that wrecks yours is not.',
          what: 'Trades happen on squares, and someone takes back. When a pawn takes back, the pawn structure changes for good: a pawn that takes moves to another file and can become doubled, or leave a neighbour isolated.\n\nSo before you trade, look one move further: how will they take back? Bxf6 gxf6 doubles their f-pawns and opens their king; Bxc6 bxc6 gives them doubled, weak c-pawns. And the other way round: don\'t trade if their recapture leaves you with the weak pawns.',
          spot: 'Imagine the trade and the recapture, then look at the pawns: is any pawn now doubled (two on one file) or isolated (no pawn of its own on the files next to it)?',
          theirs: 'If their recapture leaves their pawns weak, the trade gives you a target for the rest of the game: attack those pawns with your rooks and pieces.',
          yours: 'Avoid trades where you must take back with a pawn that ruins your structure, unless the open file you get is worth it.',
          heads: ['Their pawns', 'Your pawns'],
          drills: [{ id: 'trade-structure', kind: 'good', ask: 'Good trade or not?', label: 'The pawns after' }],
          ideas: ['half-open-file'],
        },
        {
          id: 'trade-attack',
          title: 'Attackers, defenders and space',
          short: 'Under attack? Trade the attackers. Attacking? Trade their defenders. Cramped? Trades give you air.',
          what: 'Trades also change who is attacking. When your king is under fire, every attacking piece you trade off makes the attack weaker: trade the queen and the attack is often over. When you are the attacker, do the opposite: keep your attackers and trade off their defenders (the knight on f6 that guards h7 is the classic).\n\nSpace works the same way. The side with less room has pieces that get in each other\'s way, so it wants trades. The side with more space wants to keep pieces on, so the opponent stays cramped.',
          spot: 'Ask: which of their pieces is attacking my king, and which of their pieces defends their king? Which side has more room behind its pawns?',
          theirs: 'If they are attacking you, offer trades of their attacking pieces, above all the queen. If they have a key defender, look for a way to trade it off.',
          yours: 'When you attack, avoid trading your attackers. When you are cramped, look for trades to free your position.',
          heads: ['When they attack', 'When you attack'],
          drills: [],
          ideas: ['space', 'trades'],
        },
      ],
    },
  ],
};

const opponent: Module = {
  id: 'opponent',
  name: 'What does my opponent want?',
  tagline: 'Before your move, ask what they would do if it were their turn. Find their idea, then stop it with one quiet move: the habit that saves the most games.',
  intro:
    'Most games at every level are lost the same way: the opponent had an idea, and we didn\'t look. Strong players ask one question before each move: "What does my opponent want? If it were their move, what would they play?" Then they stop it, often with one quiet move, before it happens. That is prophylaxis.\n\nThis module trains that question on positions where nothing is attacked yet, but the opponent has a real idea: a checkmate, or a move that wins material. Practice has two steps: first play their move (what would they do?), then play yours to stop it. The engine checks that your move really works.',
  questions: ['What does their last move want? If it were their move, what would they play?', 'Which one quiet move stops it, without giving them something else?'],
  groups: [
    {
      title: 'The habit',
      topics: [
        {
          id: 'their-idea',
          title: 'If it were their move…',
          short: 'Imagine they could move again right now. What would they play? A check, a capture, an attack on something loose, a mate?',
          what: 'Every move has a purpose. After your opponent moves, ask what it wants: what does that piece attack now? What line did it open? What does it prepare for the next move?\n\nThe easiest way to see it is to imagine it is their move again. Which checks, captures and threats would they have? A piece that just moved often aims at something: your loose piece, a weak pawn, the squares around your king.',
          spot: 'Look at their last move first: what does the moved piece attack, and what did it uncover behind it? Then look at your loose pieces and your king: which of them could they hit with one move? Checks first, then captures, then threats.',
          theirs: 'Name their idea in one sentence: "they want to play Nd5 and take my bishop", "they want Qh5 and mate on h7". Once you can say it, stopping it is usually easy.',
          yours: 'Your own idea counts too, but only after you have checked theirs. A beautiful attack is no use if you are mated first.',
          heads: ['Their idea', 'Your idea'],
          drills: [{ id: 'opp-threat', kind: 'bad', ask: 'Play their move: what would they do?', label: 'Their idea' }],
          ideas: ['prophylaxis'],
        },
        {
          id: 'stop-it',
          title: 'Stop it with one quiet move',
          short: 'Move the target, guard it, cover the square they need, block the line, or take the attacker. Then check that your move doesn\'t allow something new.',
          what: 'Once you know their idea, there are only a few ways to stop it:\n\n• Move the target away (to a safe square).\n• Guard it, so taking it costs them.\n• Cover the square they need, or put a piece or pawn on it.\n• Block the line their piece uses.\n• Take the attacking piece, or trade it off.\n\nThe best of these is often the quiet one that also improves your position: a piece that guards and develops, a pawn that takes away a square for good. Sometimes a stronger threat of your own works too, but only if it really is stronger (a check, a mate threat).',
          spot: 'For each way above, ask whether you have a move that does it. Then check: does my move leave something else loose, or open a line to my king?',
          theirs: 'When they stop your idea with a quiet move, don\'t force it: look for your next idea, often on the other side of the board.',
          yours: 'Stop their idea first, then go on with your plan. Prophylaxis is not passive: a move that stops their idea and improves a piece is the best move in many positions.',
          heads: ['When they stop yours', 'When you stop theirs'],
          drills: [{ id: 'opp-stop', kind: 'good', ask: 'Play a move that stops their idea', label: 'Stop it' }],
          ideas: ['prophylaxis', 'counting'],
        },
        {
          id: 'their-plan',
          title: 'Their plan, not only their threat',
          short: 'Beyond the next move: which piece do they want to improve, which break do they want, which square do they want? Take it away first.',
          what: 'Threats are the short version of what your opponent wants. The long version is their plan: the knight heading for an outpost, the rook going to the open file, the pawn break that opens their attack.\n\nThe great defenders (Petrosian, Karpov) were famous for stopping plans before they started: a pawn move that takes away the outpost, a rook that contests the file first, a quiet king move that steps out of a future pin. You can use the other modules for this: find their worst piece and keep it bad, find their break and stop it, find their best square and take it.',
          spot: 'Ask what they would do with three free moves: which piece would they bring where? Which pawn would they push? Your answer is their plan.',
          theirs: 'Put a pawn or piece on the square their plan needs, or trade the piece their plan depends on.',
          yours: 'Your own plan works better when theirs is stopped: first take away their best idea, then carry out yours.',
          heads: ['Against their plan', 'Your plan'],
          drills: [],
          ideas: ['prophylaxis', 'pawn-break'],
        },
        {
          id: 'blunder-check',
          title: 'Your own move: what does it allow?',
          short: 'Before you play the move you chose, look at the board as if you were them: what does your move allow?',
          what: 'The same question works for your own moves. Before you play the move you chose, imagine it is on the board and ask: what can they do now? Did I leave a piece loose? Did I open a line to my king? Did I move away a piece that was guarding something?\n\nThis "blunder check" takes a few seconds, and it is the one habit that saves the most points at every level. Fast move practises exactly this with a clock.',
          spot: 'After choosing your move: checks they would have, captures they would have, and whether the piece you move was guarding something.',
          theirs: 'Their unchecked moves are your chances: when they move a defender away, look at what it was guarding.',
          yours: 'Make it a ritual: choose, check, then play. In time trouble, at least check what their next checks and captures would be.',
          heads: ['Their moves', 'Your moves'],
          drills: [],
          ideas: ['counting'],
        },
      ],
    },
  ],
};

const convert: Module = {
  id: 'convert',
  name: 'Converting an advantage',
  tagline: 'You are a piece up: now what? Keep everything safe, trade pieces, take away their counterplay, and turn the extra material into a win, without giving it back.',
  intro:
    'Winning material is half the work. The other half is converting it: turning "a piece up" into a won game. At every level, many games are lost from winning positions, not because the advantage was too small, but because the winning side relaxed, grabbed more, or played a fancy move that gave something back.\n\nThe technique is simple and always the same: first make everything safe, then trade pieces (not pawns), take away their counterplay, and only then go forward with your extra material: a passed pawn, the king in the endgame. Practice gives you real positions where you are clearly winning. Play a move that keeps it: the engine checks that the advantage is still there after it.',
  questions: ['What can they do against me? Is anything of mine loose, is my king safe?', 'Which simple, safe move brings me closer to the win: a trade, a passed pawn, the king?'],
  groups: [
    {
      title: 'The mindset',
      topics: [
        {
          id: 'keep-simple',
          title: 'Simple and safe wins',
          short: 'When you are winning, you don\'t need the best move, you need a safe one. Every move that keeps the advantage brings the win closer.',
          what: 'When you are a piece up, the game is won if nothing goes wrong. So the question changes: not "what is the strongest move?" but "what is the safest good move?" A simple move that keeps everything protected is worth more than a brilliant one that gives them a chance.\n\nThe engine often shows a sharp line that wins faster. You don\'t need it. Any move that keeps you clearly ahead is a good move, and the next one will be easier, because every trade and every quiet improvement makes the win more certain.',
          spot: 'Before you move, check three things: is anything of mine loose or attacked? Does my move leave a piece unprotected? What are their checks and captures after it? If the answers are "no, no, nothing", play it.',
          theirs: 'When you are the one behind, do the opposite: keep pieces on, make threats, complicate. A winning player who relaxes can still go wrong.',
          yours: 'Play the safe move, even if it is slow. In the Fable–Astra game (November 2026), the winning side played a knight move without checking it (37.Nb3), the knight was lost, and a +4.5 position became worse.',
          heads: ['When you are behind', 'When you are ahead'],
          drills: [{ id: 'conv-keep', kind: 'good', ask: 'Play a safe move that keeps your advantage', label: 'Keep it winning' }],
          ideas: ['counting'],
        },
        {
          id: 'counterplay',
          title: 'Take away their counterplay first',
          short: 'Before you go forward, ask what they are hoping for: an attack on your king, a passed pawn, a loose piece. Stop that first.',
          what: 'A player who is behind has only one hope: counterplay. An attack on your king, a dangerous passed pawn, a piece that annoys yours, a back-rank trick. If you stop it, they have nothing, and your extra material wins by itself.\n\nThat is why strong players, when winning, often play a quiet move first: luft for the king (h3), a rook back to guard the first rank, a pawn that takes a square away from their knight. Only then do they go forward.',
          spot: 'Use the opponent module\'s question: if it were their move, what would they play? If the answer is a check, an attack on something, or a pawn running, deal with it first.',
          theirs: 'When you are behind, look for exactly these chances: make threats, attack the king, push your own passed pawn. Even a winning opponent can go wrong under pressure.',
          yours: 'Stop their idea, then go on with your plan. A winning position does not run away; a mistake can.',
          heads: ['When you are behind', 'When you are ahead'],
          drills: [],
          ideas: ['prophylaxis'],
        },
        {
          id: 'no-cheap-checks',
          title: 'Checks that do nothing',
          short: 'A check feels strong, but if it doesn\'t win anything or help your plan, it often just drives their king to a better square, or loses the checking piece.',
          what: 'Checks are tempting: they force a reply, and it feels like progress. But a check that does nothing is a wasted move, and often worse. The king steps to a better square, and the checking piece can end up loose or trapped.\n\nThe Fable–Astra game (November 2026) was decided by two such checks. 22…Rd1+ only helped the white king step up to e2 with tempo, and the engine\'s score jumped from about +1 to +5 for White. Later, with Black better, 39…Re3+?? simply put the rook where the king could take it, and the game was lost.',
          spot: 'Before you give check, ask: what does it win or improve? Where will their king go, and is that square better for it? Can the checking piece be taken there?',
          theirs: 'When they give a pointless check, look for the square where your king is safest and most active: their check may help you.',
          yours: 'Give a check only when it wins something, forces mate, or brings your piece to a square where it wants to be anyway.',
          heads: ['Their checks', 'Your checks'],
          drills: [],
          ideas: ['counting'],
        },
      ],
    },
    {
      title: 'The technique',
      topics: [
        {
          id: 'nothing-loose',
          title: 'First, leave nothing loose',
          short: 'Their only hope is to win something back. A loose or attacked piece of yours is exactly that hope: fix it first.',
          what: 'When you are ahead, the opponent is looking for one thing: a way to win material back. Every loose piece (nothing guards it) and every attacked piece gives them that chance, through a fork, a double attack or a simple capture.\n\nSo the first job in a winning position is to make your pieces safe: move the attacked one, guard the loose one, or trade it off. It is not passive; it takes away the opponent\'s last chance.',
          spot: 'Look at each of your pieces: is it guarded? Is it attacked by something worth less? After your move, check again: did the piece you moved guard something?',
          theirs: 'When you are behind, go after their loose pieces: a double attack on two loose pieces wins one of them back.',
          yours: 'Fix it with the simplest move: move it to a safe square, guard it, or trade it. Then go on.',
          heads: ['When you are behind', 'When you are ahead'],
          drills: [{ id: 'conv-safe', kind: 'good', ask: 'Keep your piece safe without giving anything back', label: 'Leave nothing loose' }],
          ideas: ['counting'],
        },
        {
          id: 'trade-down',
          title: 'Trade pieces, not pawns',
          short: 'Every trade of pieces makes your extra material count for more. Pawns are what you will win with: keep them.',
          what: 'With a piece more on a full board, you are a bit stronger. With a piece more and nothing else left, you are overwhelmingly stronger. Each trade of a pair of pieces makes your advantage bigger, and it takes away the pieces they could attack you with.\n\nPawns are different: in the endgame, your pawns are what you queen. Trading pawns brings the game closer to a draw, because with no pawns left even a piece up is sometimes not enough. So: trade pieces, keep pawns.',
          spot: 'Look for captures where they have to take back: your rook for their rook, your bishop for their knight. Also look for moves that offer a trade: a piece put opposite theirs, guarded, so they must trade or retreat.',
          theirs: 'When you are behind, avoid trades: keep pieces on, because every trade makes your position worse. Trade pawns instead.',
          yours: 'Offer trades whenever they don\'t cost you anything. Their best pieces first: the queen, the rook on the open file, the piece that attacks your king.',
          heads: ['When you are behind', 'When you are ahead'],
          drills: [{ id: 'conv-trade', kind: 'good', ask: 'Trade a pair of pieces', label: 'Trade down' }],
          ideas: ['trades'],
        },
        {
          id: 'passed-pawn',
          title: 'Make the extra pawn count',
          short: 'In the end, extra material wins by making a new queen. A passed pawn, pushed and supported, does it.',
          what: 'Most won games are finished the same way: a passed pawn (no enemy pawn can stop it) runs up the board, and the opponent has to give a piece to stop it. That is where your extra material turns into a win.\n\n"Passed pawns must be pushed": every step forward ties down more of their pieces. Push it with your pieces behind it, so it is guarded on every step, and put a rook behind it (yours behind your pawn, or yours behind theirs).',
          spot: 'Do you have a pawn with no enemy pawn in front of it or on the files next to it? That is a passed pawn. Is the square in front of it safe?',
          theirs: 'Their passed pawn is their best counterplay: block it with a piece (a knight is ideal), right in front of it.',
          yours: 'Push it when the next square is safe, with your pieces supporting it. If it can\'t move yet, bring a piece to guard the next square first.',
          heads: ['Their passed pawn', 'Your passed pawn'],
          drills: [{ id: 'conv-passer', kind: 'good', ask: 'Push your passed pawn, safely', label: 'Push the passer' }],
          ideas: ['pawn-break'],
        },
        {
          id: 'king-up',
          title: 'In the endgame, bring the king',
          short: 'With the queens gone, the king is no longer in danger: it becomes a strong piece. Walk it to the centre and to the pawns.',
          what: 'In the middlegame the king hides. In the endgame, with the queens off, it is safe to come out, and it is worth about a minor piece: it guards your pawns, attacks theirs, and escorts a passed pawn to the queening square.\n\nA winning endgame is often won simply by the king walking up the board while the opponent\'s king stays behind.',
          spot: 'Are the queens gone? Then look at your king: is it still on the back rank? Which square towards the centre or towards the pawns is safe for it?',
          theirs: 'When their king comes up, keep yours active too: a passive king loses endgames.',
          yours: 'Before you push pawns or chase pieces, bring the king one step closer. It is rarely a wasted move.',
          heads: ['Their king', 'Your king'],
          drills: [{ id: 'conv-king', kind: 'good', ask: 'Bring your king into the game', label: 'King up' }],
          ideas: ['counting'],
        },
      ],
    },
  ],
};

const development: Module = {
  id: 'development',
  name: 'Development and the initiative',
  tagline: 'Count who has more pieces in play, finish your development, gain time with threats, and open the position when you are ahead (keep it closed when you are behind).',
  intro:
    'In the opening, time is the main currency. Every move that brings a new piece into play is worth something; every move that doesn\'t has to pay for itself. The side with more pieces out (more "developed") is stronger in any fight that starts now.\n\nThat gives the opening its logic. If you are ahead in development, open the position: a pawn break, a capture in the centre, before your opponent catches up. If you are behind, keep it closed, finish developing, and don\'t grab pawns. And whenever you can develop with a threat, do it: your opponent spends a move answering, and you gain a move. That is "the initiative": you make the threats, they react.',
  questions: ['Who has more pieces in play, and is anyone\'s king still in the centre?', 'Can I develop with a threat? If I am ahead, can I open the position now?'],
  groups: [
    {
      title: 'Development',
      topics: [
        {
          id: 'dev-count',
          title: 'Who is ahead in development?',
          short: 'Count the knights and bishops that are out, and add one for castling. Two or more ahead is a real lead.',
          what: 'A quick count tells you who is ahead: one point for each knight and bishop that has left its starting square, and one for castling. Compare the two sides.\n\nA lead of one move is normal (White starts first). Two or more is a real lead, and it is temporary: in a few moves the other side catches up. So the side that is ahead has to use it now, by opening lines, and the side behind has to keep things closed until it is ready.',
          spot: 'Look at the back ranks: which knights and bishops are still at home? Which king has castled? Count both sides. Queen moves and pawn moves don\'t count: they don\'t bring new pieces into play.',
          theirs: 'When they are behind, open the position: their pieces at home can\'t help, and their king may still be in the centre.',
          yours: 'When you are behind, don\'t open lines and don\'t grab pawns: finish developing and castle first.',
          heads: ['When they are behind', 'When you are behind'],
          drills: [{ id: 'dev-count', kind: 'weak', ask: 'Who is ahead in development?', label: 'Who is ahead?' }],
          ideas: ['development'],
        },
        {
          id: 'dev-develop',
          title: 'Develop every piece, then castle',
          short: 'Knights and bishops out, each to a useful square, then castle. Don\'t move the same piece twice without a reason.',
          what: 'The rough plan of every opening: knights and bishops out (usually knights first), castle, then connect the rooks. Each move should bring a new piece into play, to a square where it does something: controls the centre, eyes the enemy king, supports a break.\n\nMoving the same piece twice, early queen trips and pawn moves on the edge all cost time. Sometimes they are right (to win something, or to answer a threat), but each one has to pay for itself.',
          spot: 'Which of your pieces are still at home? Which one has the most useful square to go to? Is your king still in the centre with the centre about to open?',
          theirs: 'When they waste time (a second queen move, a pawn grab, a knight wandering), develop faster and look to open the position.',
          yours: 'With every move, ask: does it bring a new piece into play? If not, is there a good reason?',
          heads: ['Their pieces', 'Your pieces'],
          drills: [{ id: 'dev-develop', kind: 'good', ask: 'Develop a piece or castle', label: 'Develop' }],
          ideas: ['development', 'castle'],
        },
        {
          id: 'dev-greed',
          title: 'Behind in development? No pawn grabs',
          short: 'A pawn grabbed while your pieces are at home and your king is in the centre often costs much more than a pawn.',
          what: 'Taking a pawn costs a move, and often brings a piece (or the queen) to the side of the board. If you are already behind in development, the opponent gets two or three free moves to open lines against your king, and the pawn is soon worth nothing.\n\nIn the Fable–Astra game (November 2026), Black played 12…Nxe4 with the king still on e8, and the engine\'s score went from about +0.8 to +2.3 for White right away. 12…d4, gaining space and time, was right.',
          spot: 'Before taking a pawn, count development and look at your king: is it still in the centre? Which lines would open after the capture, and whose pieces are ready to use them?',
          theirs: 'When they grab a pawn and fall behind, don\'t defend the pawn back: develop with threats and open lines towards their king.',
          yours: 'Take the pawn only if you can finish development safely afterwards. If in doubt, develop first: the pawn is often still there later.',
          heads: ['When they grab', 'When you are tempted'],
          drills: [],
          ideas: ['development', 'gambit'],
        },
      ],
    },
    {
      title: 'The initiative',
      topics: [
        {
          id: 'dev-tempo',
          title: 'Gain time with threats',
          short: 'A move that develops and attacks something forces them to answer. You get a new piece out; they lose a move.',
          what: 'A "tempo" is one move of time. When your developing move also attacks their queen, or a piece nobody guards, they have to spend their next move saving it. You brought a new piece into play; they only moved a piece they had already moved. You gained a tempo.\n\nChasing pieces with your queen doesn\'t count: the queen is easily attacked back, and you lose the time again. The best tempo moves are knights and bishops coming out, and pawns that kick a piece while gaining space.',
          spot: 'Look at their queen and their unguarded pieces: can one of your undeveloped pieces, or a pawn, attack it with its next move, from a safe square?',
          theirs: 'When they gain tempo on your queen, think about where it will be safe for a while, so they can\'t do it again.',
          yours: 'Before a quiet developing move, check: is there a developing move that also attacks something? Then play that one.',
          heads: ['Their threats', 'Your threats'],
          drills: [{ id: 'dev-tempo', kind: 'good', ask: 'Develop or improve with a threat', label: 'Gain time' }],
          ideas: ['tempo', 'initiative'],
        },
        {
          id: 'dev-open',
          title: 'Ahead? Open the position',
          short: 'A lead in development only lasts a few moves. Use it: open lines with a pawn break or a capture in the centre.',
          what: 'Pieces need open lines to work: files for the rooks, diagonals for the bishops, squares for the knights. If your pieces are out and theirs are at home, opening the position lets yours attack while theirs can\'t help.\n\nThe tool is a pawn break (a pawn move that attacks one of theirs) or a capture in the centre. Especially when their king is still in the centre, opening the e- or d-file can decide the game. Wait too long, and they castle and catch up.',
          spot: 'Count development. If you are two or more ahead, look at your centre pawns: which one can attack theirs? Which file or diagonal would open, and whose pieces are ready to use it?',
          theirs: 'When you are behind and they try to open it, keep it closed if you can (don\'t take, block instead) and castle as fast as possible.',
          yours: 'Open it now, before the lead is gone. Check first that the break doesn\'t lose a piece: the engine checks that in practice.',
          heads: ['When you are behind', 'When you are ahead'],
          drills: [{ id: 'dev-open', kind: 'good', ask: 'Open the position', label: 'Open it' }],
          ideas: ['pawn-break', 'initiative'],
        },
        {
          id: 'dev-initiative',
          title: 'Keep the initiative',
          short: 'When you have the initiative, every move should ask a question. One slow move, and they take it over.',
          what: 'Having the initiative means you make the threats and they answer them. It is a great advantage, but a temporary one: as soon as you play a slow move, they get time to finish development, consolidate, or start threats of their own.\n\nSo when you have it, keep asking questions: develop with threats, open another line, bring one more piece into the attack. But not at any price: a threat that loses material is not a threat. Use the blunder check from "What does my opponent want?" on every attacking move.',
          spot: 'Are you making the threats, or are they? If you are, which move keeps the pressure on: another piece into play, another line opened?',
          theirs: 'When they have the initiative, the goal is to end it: trade an attacking piece, close a line, castle, even give a pawn back to finish development.',
          yours: 'Keep it with moves that threaten something, but check that each one is safe. If the attack runs out, convert: trade into a better position.',
          heads: ['When they have it', 'When you have it'],
          drills: [],
          ideas: ['initiative', 'tempo'],
        },
      ],
    },
  ],
};

const endgames: Module = {
  id: 'endgames',
  name: 'Simple endgames',
  tagline: 'King and pawn endgames, where a single move decides: the rule of the square, the opposition, key squares, the outside passed pawn, and the first rules of rook endgames.',
  intro:
    'Most won games end in an endgame, and the simplest one, king and pawn against king, decides more games than it should. A few ideas are enough to play it perfectly: the rule of the square (can the king catch the pawn?), key squares (where the attacking king must go) and the opposition (how the kings fight for those squares).\n\nThe practice positions here are made up, and every answer is exact: this endgame has been solved completely, so the app knows for every move whether it wins, draws or loses. No guessing, no engine needed. Then a few reading pages for the next step: the outside passed pawn, when to trade into a pawn endgame, and the first rules of rook endgames.',
  questions: ['Can the king catch the pawn (the square)? Where must the attacking king go (the key squares)?', 'Who has the opposition, and which king move takes it?'],
  groups: [
    {
      title: 'King and pawn',
      topics: [
        {
          id: 'eg-square',
          title: 'The rule of the square',
          short: 'Can the king catch a passed pawn on its own? Draw the square from the pawn to the queening square: if the king can step into it, yes.',
          what: 'You don\'t need to count moves to know whether a king catches a runaway pawn. Imagine a square: one side goes from the pawn to its queening square, and the square is just as wide, towards the king. If the king is inside the square (or can step into it with its move), it catches the pawn. If not, the pawn queens.\n\nTwo details: a pawn on its starting square can jump two squares, so count it from one square further. And if it is the pawn\'s move, imagine it one step further first: the square shrinks.',
          spot: 'Whenever a passed pawn runs and the other king is far away: draw the square in your head, from the pawn to the last rank and as wide. Then look at the king: inside or outside?',
          theirs: 'Their passed pawn against your king: draw the square before you go somewhere else with the king.',
          yours: 'Your passed pawn: if their king is outside the square, just push it, nothing else matters. A pawn outside the square of the king is worth a queen.',
          heads: ['Their pawn', 'Your pawn'],
          drills: [{ id: 'eg-square', kind: 'good', ask: 'Can the king catch the pawn?', label: 'The square' }],
        },
        {
          id: 'eg-key',
          title: 'Key squares: where the king must go',
          short: 'With the attacking king on a key square, the pawn always queens. For a pawn up to the 4th rank, they are the three squares two ranks in front of it.',
          what: 'In king and pawn against king, the pawn can\'t win alone: the king has to clear the way. The squares from which it always wins are the key squares. For a pawn on its 2nd, 3rd or 4th rank, they are the three squares two ranks in front of it (pawn on e4: d6, e6 and f6). For a pawn on the 5th or 6th rank, also the three squares right in front of it.\n\nSo the plan is simple: bring your king to a key square first, then push the pawn. Pushing too early is the classic mistake: the pawn runs ahead of its king, the other king gets in front of it, and it is a draw. (A rook pawn, on the a- or h-file, is different: it is often a draw even so.)',
          spot: 'Find the key squares of the pawn. Can your king reach one, or can their king stop it? The kings fight for those squares with the opposition.',
          theirs: 'Defending, keep their king off the key squares: stay in front of the pawn and use the opposition.',
          yours: 'King first, pawn later. Walk your king in front of the pawn, to a key square, and only then push.',
          heads: ['Defending', 'Attacking'],
          drills: [{ id: 'eg-win', kind: 'good', ask: 'Play the move that wins', label: 'Win it' }],
          ideas: ['counting'],
        },
        {
          id: 'eg-opposition',
          title: 'The opposition',
          short: 'Kings facing each other with one square between: the side that does NOT have to move "has the opposition", and the other king must give way.',
          what: 'Kings can\'t stand next to each other. So when they face each other with one square between them (e4 and e6), the king whose turn it is has to step aside, and the other one gets through. Having the opposition means: the kings face each other, and it is their move.\n\nThis decides king and pawn endgames. The defender holds the draw by staying in front of the pawn and taking the opposition whenever the attacking king comes up. The attacker wins by taking the opposition to reach a key square. Often the right move is one that looks like a waste of time: a king step back, to have the opposition next move.',
          spot: 'Look at the kings: are they on the same file or rank with one square between? Whose move is it? Further apart, the same counts with three or five squares between them on a file (the "distant opposition").',
          theirs: 'When they take the opposition against you, look for a pawn move to "pass": a spare pawn move gives the move back to them.',
          yours: 'Defending: stay in front of the pawn, and when their king comes up, face it. Attacking: take the opposition to make their king step aside, then go forward to a key square.',
          heads: ['Their opposition', 'Your opposition'],
          drills: [{ id: 'eg-hold', kind: 'good', ask: 'Play the move that holds the draw', label: 'Hold it' }],
          ideas: ['counting'],
        },
      ],
    },
    {
      title: 'Next steps',
      topics: [
        {
          id: 'eg-outside',
          title: 'The outside passed pawn',
          short: 'A passed pawn far from the other pawns wins pawn endgames: it pulls their king away, and your king eats the rest.',
          what: 'In a pawn endgame with pawns on both wings, a passed pawn on the far side (an "outside" passed pawn) is a huge advantage, often decisive even if the material is equal. You push it, their king has to go and stop it, and meanwhile your king walks to the other wing and takes their pawns.\n\nThat is why strong players, a pawn up, often try to make the extra pawn an outside one, and why trading into a pawn endgame with an outside passed pawn is a classic way to win.',
          spot: 'Count the pawns on each wing. Can one side make a passed pawn far from the kings? Who gets there first?',
          theirs: 'Against an outside passed pawn, keep your king near it and your pawns safe, or create a passed pawn of your own on the other side.',
          yours: 'Push it to pull their king away, then go for their pawns with yours. Don\'t push it too far: it is a decoy, it doesn\'t need to queen.',
          heads: ['Their passed pawn', 'Your passed pawn'],
          drills: [],
        },
        {
          id: 'eg-trade',
          title: 'Trading into a pawn endgame? Count first',
          short: 'A pawn endgame is the most exact endgame: a single tempo decides. Before you trade the last pieces, count it out.',
          what: 'With pieces on the board, being a pawn up is a small advantage. In a pawn endgame, it is often a win, and a slightly better king is often a win too. But it works both ways: in a pawn endgame there is no way to fix a mistake, and a single move (a tempo) decides who gets there first.\n\nSo before you trade the last pieces, look ahead: whose king is more active? Who has an outside passed pawn? Can their king get in front of your pawns? If the answers are good, trade: pawn endgames are the easiest to win. If not, keep the pieces on.',
          spot: 'When a trade would leave only kings and pawns: count each king\'s moves to the important squares, check for passed pawns, and the rule of the square for each one.',
          theirs: 'When they offer the last trade, they think the pawn endgame is good for them. Count before you take.',
          yours: 'Ahead in material or with the better king? A pawn endgame is often the cleanest win. Use the convert module\'s rule: trade pieces, not pawns.',
          heads: ['Their trade', 'Your trade'],
          drills: [],
          ideas: ['trades'],
        },
        {
          id: 'eg-rook',
          title: 'Rook endgames: the first rules',
          short: 'The most common endgame of all. Rooks belong behind passed pawns, and the defending king belongs in front of the pawn.',
          what: 'Rook endgames come up more than any other, and a few rules cover most of them:\n\n• Rooks belong behind passed pawns: behind your own (it pushes the pawn), and behind theirs (it chases it).\n• An active rook is worth a pawn: attacking pawns and checking the king, not passively guarding.\n• Cut the enemy king off: a rook on a file or rank between their king and your pawn keeps the king out of the game.\n• Defending with the king in front of the pawn: keep your rook on your 3rd rank (stopping their king coming forward), and once the pawn steps onto that rank, go to the back and check from behind. That is the famous Philidor defence, and it draws.',
          spot: 'Where is each passed pawn, and is a rook behind it? Which king is cut off? Which rook is active and which is just guarding?',
          theirs: 'When their rook is passive, attack their pawns with yours and bring your king up. When their king is cut off, try to break the cut with your king or rook.',
          yours: 'Put your rook behind the passed pawn, cut their king off, and keep your rook active. A pawn up with a passive rook is often only a draw.',
          heads: ['Defending', 'Attacking'],
          drills: [],
        },
      ],
    },
  ],
};

const plan: Module = {
  id: 'plan',
  name: 'Find the plan',
  tagline: 'Everything together: in a quiet position, what does it want? Stop their idea, fix a weakness, attack one, improve a piece, break with a pawn, or trade.',
  intro:
    'The other modules each teach one idea. In a real game nobody tells you which one the position is about. That is what a plan is: reading the position and choosing what it needs now.\n\nThere are only a handful of answers, and you know them all: stop their idea, fix a weakness of yours, attack one of theirs, improve your worst piece, open lines with a pawn break, or trade pieces. Practice shows you quiet positions from real games and asks which one the position wants. The answer is what the engine\'s own best move does, as the rules of the other modules see it. Often a move does two things at once: then both answers count.',
  questions: ['What does the position need first: is there something to stop or to fix?', 'If not: which of my ideas is the strongest here (a weakness, a piece, a break, a trade)?'],
  groups: [
    {
      title: 'Reading the position',
      topics: [
        {
          id: 'plan-pick',
          title: 'What does the position want?',
          short: 'Stop their idea, fix your weakness, attack theirs, improve your worst piece, break, or trade. One of these is what the position needs now.',
          what: 'Strong players don\'t think of a plan from nothing. They look at the position and it tells them what it needs. The urgent things come first: if they have an idea, stop it; if something of yours is weak and about to be attacked, fix it. When nothing is urgent, you have a choice: go after a weakness of theirs, bring your worst piece into the game, open lines with a pawn break, or trade pieces when trading helps.\n\nThis is a skill of seeing, not of calculating. The more positions you look at, the faster you see what each one is about. That is what the practice is for: look, choose, and compare with what the engine played.',
          spot: 'Look first at their last move and their best piece: do they want something? Then at your loose pieces and your king. Then at their weaknesses, your worst piece, the pawns that can break, and the trades on offer. Usually one of them jumps out.',
          theirs: 'Their plan matters as much as yours: the "What does my opponent want?" module trains that question.',
          yours: 'Choose one plan and play the moves that serve it. Switch only when the position changes (a new threat, a trade, an opened file).',
          heads: ['Their plan', 'Your plan'],
          drills: [{ id: 'plan-pick', kind: 'good', ask: 'What does the position want?', label: 'What\'s the plan?' }],
          ideas: ['prophylaxis', 'pawn-break', 'trades'],
        },
        {
          id: 'plan-wing',
          title: 'Play where you are stronger',
          short: 'Attack on the side of the board where you have more space, more pieces or more pawns. Your pawn chain points the way.',
          what: 'Positions are rarely equal everywhere. One side has more space on the kingside, the other more pawns on the queenside. The rule is simple: play where you are stronger. An attack where you have more pieces and pawns works; one where they are stronger doesn\'t.\n\nThe pawns tell you where: a pawn chain points towards the side where you should attack (white pawns on d4 and e5 point to the kingside), and a pawn majority on one wing is where you can make a passed pawn. Your pieces should go where your pawns point.',
          spot: 'Count the pawns and pieces on each wing. Which way do the pawn chains point? Where does each side have more space?',
          theirs: 'Expect them to play on their strong side: see it coming and prepare the defence there (or start your own play faster on the other side).',
          yours: 'Bring your pieces to the side where your pawns point, and break there with a pawn when the pieces are ready.',
          heads: ['Their side', 'Your side'],
          drills: [],
          ideas: ['pawn-chain', 'space'],
        },
        {
          id: 'plan-steps',
          title: 'A plan is a few moves, not one',
          short: 'Decide what you want (a knight on d5, a rook on the open file, the break c5), then play the moves that get you there, in a safe order.',
          what: 'A plan is not a single move. It is a goal and the few moves that reach it: "my knight goes to d5 via e3", "I double my rooks on the c-file, then play c5". Having a goal makes each move easy to find, and stops you from playing moves that don\'t belong together.\n\nTwo cautions. First, check every move on the way: your plan is not a reason to ignore their threats. Second, when the position changes (they trade the piece you were aiming at, a file opens elsewhere), make a new plan.',
          spot: 'After choosing a plan, name the target square or move, then the shortest safe way to get there.',
          theirs: 'When you see their goal (a piece heading somewhere), take the square away before it arrives.',
          yours: 'Say the goal to yourself in one sentence. If you can\'t, you don\'t have a plan yet: look again at the six answers.',
          heads: ['Their plan', 'Your plan'],
          drills: [],
          ideas: ['knight-tour', 'half-open-file'],
        },
      ],
    },
  ],
};

const space: Module = {
  id: 'space',
  name: 'Space',
  tagline: 'Who controls more of the board? Count the squares your pawns take in their half. More space: keep pieces on and squeeze. Cramped: trade pieces and break free.',
  intro:
    'Space is room to move. Pawns that have advanced take squares away from the opponent: their pieces have fewer good places to stand, and get in each other\'s way. Behind your own pawns, your pieces can move around freely and switch from one side to the other.\n\nA simple count tells you who has more: the squares in their half of the board that your pawns attack. The rules that follow are among the oldest in chess. With more space, keep the pieces on (they have room, theirs don\'t) and gain more if you can. When you are cramped, trade pieces (fewer pieces need less room) and look for a pawn break that frees your position.',
  questions: ['Who has more space: how many squares in each half do the pawns control?', 'More space: can I gain more and keep the pieces? Cramped: which trade or which break frees me?'],
  groups: [
    {
      title: 'Space',
      topics: [
        {
          id: 'space-count',
          title: 'Who has more space?',
          short: 'Count the squares in their half of the board (ranks 5–8 for White) that your pawns attack. Compare with theirs.',
          what: 'Space is hard to see as a whole, but easy to count. For each side, count the squares in the opponent\'s half that its pawns attack: for White, the squares on ranks 5 to 8; for Black, ranks 1 to 4. The side with clearly more (three or more) has more space.\n\nAdvanced centre pawns count the most: a white pawn on e5 takes d6 and f6 away from Black\'s pieces, often the best squares for a knight or a bishop.',
          spot: 'Look at the pawns that have crossed the middle, or are about to: which squares in the other half do they attack? A pawn on the 5th rank (for White) controls two squares there; one on the 4th, none yet.',
          theirs: 'When they have more space, don\'t try to win the space back with loose pawn moves: trade pieces and prepare a break.',
          yours: 'When you have more space, keep it: don\'t let them break free cheaply, and keep enough pieces on the board.',
          heads: ['Their space', 'Your space'],
          drills: [{ id: 'space-count', kind: 'good', ask: 'Who has more space?', label: 'Who has more?' }],
          ideas: ['space', 'center'],
        },
        {
          id: 'space-gain',
          title: 'Gain space with pawns',
          short: 'A pawn that steps forward, safely, takes squares away from their pieces. In the centre, it can cramp them for the whole game.',
          what: 'You gain space by pushing pawns, especially in the centre: each step into their half takes squares away from their pieces. A pawn on d5 or e5 can leave the opponent without a good square for a knight or a bishop.\n\nTwo conditions: the pawn must be safe on its new square, and it must be supported (a pawn that runs too far ahead becomes a target). Pawns can\'t move back: every pawn move leaves squares behind it that can become holes.',
          spot: 'Which of your pawns can step forward safely, and which squares in their half would it attack from there? Does the step take a good square from one of their pieces?',
          theirs: 'When their pawns advance, hit them from the side with your own pawns (a break), before they become a wall.',
          yours: 'Push when it is safe and supported, and when it takes good squares from their pieces. Then bring your pieces behind the pawns.',
          heads: ['Their pawns', 'Your pawns'],
          drills: [{ id: 'space-gain', kind: 'good', ask: 'Gain space with a pawn move', label: 'Gain space' }],
          ideas: ['space', 'center'],
        },
        {
          id: 'space-more',
          title: 'More space: keep the pieces and squeeze',
          short: 'With more space your pieces have room and theirs don\'t. Every trade gives them air: avoid trades, improve your pieces, and break when you are ready.',
          what: 'Space is an advantage that grows with the number of pieces on the board. With all the pieces on, the cramped side\'s pieces get in each other\'s way; after a few trades, they suddenly have enough room. So the side with more space usually avoids trades.\n\nThe plan is to use the room: bring pieces to the side where you want to attack, switch them quickly (they can, theirs can\'t), and open the position with a break when your pieces are ready.',
          spot: 'Do you have more space? Then look at each trade on offer: does it free their position? Where can your pieces go that theirs can\'t follow quickly?',
          theirs: 'When they are squeezing you, the same idea in reverse: trade pieces, especially their most active ones.',
          yours: 'Keep the pieces on, improve them, and break on the side where you are stronger.',
          heads: ['When they have it', 'When you have it'],
          drills: [],
          ideas: ['space', 'trades'],
        },
        {
          id: 'space-free',
          title: 'Cramped? Trade pieces and break',
          short: 'Fewer pieces need less room: trade them. Then free yourself with a pawn break that attacks their advanced pawns.',
          what: 'A cramped position is not lost, but it needs a cure. The two classic ones: trade pieces (each trade gives your remaining pieces more room) and a pawn break (a pawn move that attacks their advanced pawns, to open lines and win back squares).\n\nThe French Defence is the classic example: Black is cramped by a white pawn on e5, and plays the breaks c5 and f6 to attack it. Waiting passively usually ends badly: the side with more space has time to prepare an attack.',
          spot: 'Count the space. If you are cramped, look for a trade of pieces (best: their most active piece or your worst one), and for a pawn move that attacks one of their advanced pawns.',
          theirs: 'When they are cramped, stop their breaks before they come (put a piece or pawn on the square they need) and keep pieces on.',
          yours: 'Trade a pair of pieces, prepare the break, and play it when your pieces are ready to use the opened lines.',
          heads: ['When they are cramped', 'When you are cramped'],
          drills: [{ id: 'space-free', kind: 'good', ask: 'Free yourself: trade pieces or break', label: 'Break free' }],
          ideas: ['pawn-break', 'trades'],
        },
      ],
    },
  ],
};

export const MODULES: Module[] = [weaknesses, placement, worstPiece, pawns, trades, opponent, convert, development, endgames, plan, space];

export const topicsOf = (m: Module) => m.groups.flatMap((g) => g.topics);
export const moduleById = (id: string) => MODULES.find((m) => m.id === id);
export const DRILLS: Record<string, { drill: Drill; topic: Topic; module: Module }> = Object.fromEntries(
  MODULES.flatMap((m) => topicsOf(m).flatMap((t) => t.drills.map((d) => [d.id, { drill: d, topic: t, module: m }]))),
);
