import { describe, expect, it } from "vitest";
import { createBoard, placeChampion, setStar, toggleFlex, addAlternative, equipItem } from "@/lib/game/board";
import { decodeShareCode, encodeShareCode } from "./share-link";

describe("share links", () => {
  let final = placeChampion(createBoard(), 24, "Ahri");
  final = setStar(equipItem(final, 24, "BlueBuff"), 24, 2);
  final = addAlternative(toggleFlex(placeChampion(final, 3, "Sett"), 3), 3, "Rammus");
  const early = placeChampion(createBoard(), 0, "Sett");
  const known = (apiName: string) => ["Ahri", "Sett", "Rammus"].includes(apiName);

  it("round-trips level boards with stars, items, flex units and alternatives", () => {
    const code = encodeShareCode(18, [
      { level: 6, board: early },
      { level: 8, board: final },
    ]);
    expect(code).toMatch(/^[A-Za-z0-9_-]+$/);
    expect(decodeShareCode(code, known)).toEqual({
      ok: true,
      set: 18,
      boards: [
        { level: 6, board: early },
        { level: 8, board: final },
      ],
    });
  });

  it("drops champions the current data doesn't have", () => {
    const code = encodeShareCode(18, [{ level: 8, board: final }]);
    const result = decodeShareCode(code, (apiName) => apiName === "Ahri");
    expect(result.ok && result.boards[0]!.board.filter(Boolean).map((unit) => unit!.apiName)).toEqual(["Ahri"]);
  });

  it("rejects broken codes", () => {
    expect(decodeShareCode("not-a-code", known).ok).toBe(false);
    expect(decodeShareCode(btoa(JSON.stringify({ v: 2 })), known).ok).toBe(false);
  });

  it("refuses a team of the wrong shape, and skips units of the wrong shape", () => {
    const code = (team: unknown) => btoa(JSON.stringify(team));
    expect(decodeShareCode(code({ v: 1, set: 18, boards: [5] }), known).ok).toBe(false);
    expect(decodeShareCode(code({ v: 1, set: 18, boards: [["x", []]] }), known).ok).toBe(false);
    const result = decodeShareCode(
      code({
        v: 1,
        set: 18,
        boards: [
          [8, [[24, "Ahri", 2, [7]], [3, "Sett", 9], "Rammus", [5, "Rammus", 1, [], null, ["Sett"]]]],
          [8, [[0, "Sett"]]],
        ],
      }),
      known,
    );
    const board = createBoard().with(5, { apiName: "Rammus", star: 1, items: [], alternatives: ["Sett"] });
    expect(result.ok && result.boards).toEqual([{ level: 8, board }]);
  });
});
