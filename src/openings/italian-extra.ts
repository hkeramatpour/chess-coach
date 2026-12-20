// The Italian Game: traps to avoid (your own mistakes), the cheat sheet, and key positions for Train.
// See types.ts for the format and italian.ts for the lessons these refer to.
import type { KeyPosition, Line, MistakeTheme } from './types.ts';

/** Lines that show a mistake of yours (marked `mistake: true`) and how the opponent punishes it. */
export const avoidLines: Line[] = [];

/** Your own common mistakes, grouped by idea. Lines may come from avoidLines or from italian.ts. */
export const avoidThemes: MistakeTheme[] = [];

/** The few things to remember about the Italian. */
export const cheatSheet: string[] = [];

/** "What would you play here, and why?" positions for Train. */
export const keyPositions: KeyPosition[] = [];
