import { z } from "zod";
import { fromBase64Url, toBase64Url } from "@/lib/base64url";
import {
  BOARD_SIZE,
  type BoardUnit,
  createBoard,
  type LevelBoard,
  MAX_ITEMS,
  MAX_LEVEL,
  MIN_LEVEL,
  type StarLevel,
} from "@/lib/game/board";

/** `[hex, apiName, star, items, flex, alternatives]`, with trailing defaults dropped to keep links short. */
type SharedUnit = [number, string, number?, string[]?, 1?, string[]?];
interface SharedTeam {
  v: 1;
  set: number;
  boards: [level: number, units: SharedUnit[]][];
}

function shareUnit(hex: number, unit: BoardUnit): SharedUnit {
  const shared: SharedUnit = [hex, unit.apiName, unit.star, unit.items, unit.flex ? 1 : undefined, unit.alternatives];
  while (shared.length > 2) {
    const last = shared.at(-1);
    const isDefault =
      last === undefined || (Array.isArray(last) && last.length === 0) || (shared.length === 3 && last === 1);
    if (!isDefault) break;
    shared.pop();
  }
  return shared;
}

/** A URL-safe code for a team's level boards, for `/builder?team=…` links. */
export function encodeShareCode(set: number, boards: LevelBoard[]): string {
  const team: SharedTeam = {
    v: 1,
    set,
    boards: boards.map(({ level, board }) => [
      level,
      board.flatMap((unit, hex) => (unit ? [shareUnit(hex, unit)] : [])),
    ]),
  };
  return toBase64Url(JSON.stringify(team));
}

export type ShareDecodeResult = { ok: true; set: number; boards: LevelBoard[] } | { ok: false; error: string };

// Links come from anywhere, so their shape is checked rather than trusted. A unit that doesn't fit is skipped; a team
// that doesn't fit is refused.
const sharedTeamSchema = z.object({
  v: z.literal(1),
  set: z.number().int().positive(),
  boards: z.array(z.tuple([z.number().int().min(MIN_LEVEL).max(MAX_LEVEL), z.array(z.unknown())])).min(1),
});
const sharedUnitSchema = z.tuple([
  z
    .number()
    .int()
    .min(0)
    .max(BOARD_SIZE - 1),
  z.string(),
  z.number().int().min(1).max(3).optional(),
  z.array(z.string()).optional(),
  // JSON writes a skipped flex as null when alternatives follow it.
  z.literal(1).nullish(),
  z.array(z.string()).optional(),
]);

const BROKEN = { ok: false, error: "That team link is incomplete or broken." } as const;

/** Reads a share code; champions not in `known` (e.g. after a patch removed them) are skipped. */
export function decodeShareCode(code: string, known: (apiName: string) => boolean): ShareDecodeResult {
  let json: unknown;
  try {
    json = JSON.parse(fromBase64Url(code));
  } catch {
    return BROKEN;
  }
  const team = sharedTeamSchema.safeParse(json);
  if (!team.success) return BROKEN;
  const boards: LevelBoard[] = [];
  for (const [level, units] of team.data.boards) {
    // One board per level: a repeated level keeps the first.
    if (boards.some((board) => board.level === level)) continue;
    const board = createBoard();
    for (const raw of units) {
      const unit = sharedUnitSchema.safeParse(raw);
      if (!unit.success) continue;
      const [hex, apiName, star = 1, items = [], flex, alternatives] = unit.data;
      if (!known(apiName)) continue;
      board[hex] = {
        apiName,
        star: star as StarLevel,
        items: items.slice(0, MAX_ITEMS),
        ...(flex && { flex: true }),
        ...(alternatives?.length && { alternatives: alternatives.filter(known) }),
      };
    }
    boards.push({ level, board });
  }
  return { ok: true, set: team.data.set, boards };
}
