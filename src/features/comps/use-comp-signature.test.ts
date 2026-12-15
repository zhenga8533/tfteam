import { describe, expect, it } from "vitest";
import type { Champion, Trait } from "@/lib/data/schema";
import { boardSignature } from "./use-comp-signature";

const champion = (apiName: string, cost: number, traits: string[]) =>
  ({ apiName, name: apiName, cost, traits }) as Champion;
const trait = (apiName: string, minUnits: number[]): Trait => ({
  apiName,
  name: apiName,
  desc: "",
  icon: "",
  breakpoints: minUnits.map((min, i) => ({ minUnits: min, maxUnits: 99, style: i + 1, variables: {} })),
  source: "champion",
});

const champions = [
  champion("Ahri", 4, ["Mage", "Fae"]),
  champion("Lux", 3, ["Mage", "Fae"]),
  champion("Zyra", 2, ["Mage"]),
  champion("Sett", 5, ["Brawler"]),
];
const data = {
  championsByApi: new Map(champions.map((entry) => [entry.apiName, entry])),
  traitsByApi: new Map([trait("Mage", [2, 3]), trait("Fae", [2]), trait("Brawler", [1, 2])].map((t) => [t.apiName, t])),
  itemsByApi: new Map(),
};

describe("boardSignature", () => {
  it("leaves flex units out of the carries and traits", () => {
    const core = [
      { apiName: "Ahri", hex: 0, items: ["A", "B", "C"] },
      { apiName: "Lux", hex: 1 },
      { apiName: "Zyra", hex: 2 },
    ];
    const flex = { apiName: "Sett", hex: 3, items: ["A", "B", "C"], flex: true };
    expect(boardSignature(core, data)).toBe("Ahri|Fae+Mage");
    expect(boardSignature([...core, flex], data)).toBe("Ahri|Fae+Mage");
  });
});
