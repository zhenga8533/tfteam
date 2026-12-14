import { describe, expect, it } from "vitest";
import type { BoardRow } from "../store/types.ts";
import { uniqueBoards } from "./boards.ts";

const row = (matchId: string, placement: number): BoardRow => [matchId, 0, "diamond", placement, 8, [], [], {}];

describe("uniqueBoards", () => {
  it("counts a match stored twice once, in the first chunk that holds it, on every pass", () => {
    const unique = uniqueBoards();
    const a = { key: "a" };
    const b = { key: "b" };
    const chunkA = [row("NA1_1", 1), row("NA1_1", 2), row("NA1_2", 1)];
    const chunkB = [row("NA1_2", 1), row("NA1_3", 1), row("NA1_3", 1)];
    expect(unique(a, chunkA)).toHaveLength(3);
    expect(unique(b, chunkB)).toEqual([row("NA1_3", 1)]);
    // A later pass over one chunk keeps the same boards.
    expect(unique(b, chunkB)).toEqual([row("NA1_3", 1)]);
    expect(unique(a, chunkA)).toHaveLength(3);
    expect(unique.dropped()).toBe(2);
  });
});
