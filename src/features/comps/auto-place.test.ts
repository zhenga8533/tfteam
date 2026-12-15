import { describe, expect, it } from "vitest";
import type { Champion } from "@/lib/data/schema";
import { autoPlace, guideLines } from "./auto-place";

const champion = (apiName: string, range: number) => ({ apiName, stats: { range } }) as unknown as Champion;
const championsByApi = new Map(
  [
    champion("Tank", 1),
    champion("Bruiser", 1),
    champion("Mage", 4),
    champion("Carry", 4),
    champion("Diver", 1),
    champion("Skirmisher", 2),
  ].map((c) => [c.apiName, c]),
);

describe("autoPlace", () => {
  const placed = new Map(
    autoPlace(
      [
        { apiName: "Mage" },
        { apiName: "Carry", carry: true },
        { apiName: "Tank" },
        { apiName: "Bruiser" },
        { apiName: "Diver", carry: true },
        { apiName: "Skirmisher" },
      ],
      championsByApi,
    ).map((unit) => [unit.apiName, unit.hex]),
  );
  const row = (name: string) => Math.floor(placed.get(name)! / 7);
  const col = (name: string) => placed.get(name)! % 7;

  it("puts ranged carries in a back corner and other ranged units in the back row", () => {
    expect([row("Carry"), col("Carry")]).toEqual([3, 0]);
    expect(row("Mage")).toBe(3);
  });

  it("puts melee units in front with tanks before melee carries in the center", () => {
    expect([row("Tank"), col("Tank")]).toEqual([0, 3]);
    expect([row("Bruiser"), col("Bruiser")]).toEqual([0, 2]);
    expect(row("Diver")).toBe(0);
  });

  it("puts mid-range units just behind the frontline", () => {
    expect([row("Skirmisher"), col("Skirmisher")]).toEqual([1, 3]);
  });

  it("never stacks two units on one hex", () => {
    expect(new Set(placed.values()).size).toBe(placed.size);
  });

  it("keeps known positions and places the rest around them", () => {
    const guided = new Map(
      autoPlace(
        [{ apiName: "Carry", carry: true }, { apiName: "Tank" }, { apiName: "Bruiser" }],
        championsByApi,
        new Map([
          ["Carry", 27],
          ["Tank", 2],
        ]),
      ).map((unit) => [unit.apiName, unit.hex]),
    );
    expect(guided.get("Carry")).toBe(27);
    expect(guided.get("Tank")).toBe(2);
    expect(guided.get("Bruiser")).toBe(3);
  });
});

describe("guideLines", () => {
  const hex = (row: number, col = 3) => row * 7 + col;
  const lines = guideLines([
    {
      board: [
        { apiName: "Tank", hex: hex(0) },
        { apiName: "Flex", hex: hex(1) },
        { apiName: "Carry", hex: hex(3) },
      ],
    },
    {
      board: [
        { apiName: "Tank", hex: hex(1) },
        { apiName: "Flex", hex: hex(3) },
        { apiName: "Carry", hex: hex(3, 0) },
      ],
    },
  ]);

  it("puts each champion in the line nearest its average row", () => {
    expect(Object.fromEntries(lines)).toEqual({ Tank: "front", Flex: "middle", Carry: "back" });
  });

  // A partial set's data has no attack ranges.
  const rangeless = new Map(["Tank", "Flex", "Carry", "Unseen"].map((apiName) => [apiName, { apiName } as Champion]));
  const placed = new Map(
    autoPlace(
      [{ apiName: "Carry", carry: true }, { apiName: "Tank" }, { apiName: "Flex" }, { apiName: "Unseen" }],
      rangeless,
      new Map(),
      lines,
    ).map((unit) => [unit.apiName, Math.floor(unit.hex / 7)]),
  );

  it("places champions without a range where the guides put them", () => {
    expect(placed.get("Tank")).toBe(0);
    expect(placed.get("Flex")).toBe(1);
    expect(placed.get("Carry")).toBe(3);
  });

  it("leaves champions no guide places at the back", () => {
    expect(placed.get("Unseen")).toBe(3);
  });

  it("prefers a known range to the guides", () => {
    const [unit] = autoPlace([{ apiName: "Tank" }], championsByApi, new Map(), new Map([["Tank", "back"]]));
    expect(Math.floor(unit!.hex / 7)).toBe(0);
  });
});
