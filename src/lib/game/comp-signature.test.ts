import { describe, expect, it } from "vitest";
import { byCarry } from "./comp-signature";

describe("byCarry", () => {
  it("names comps' carries first, and never a 7-cost before a champion that can carry", () => {
    const units = [
      { apiName: "Smeech", items: 3, cost: 7 },
      { apiName: "Karma", items: 2, cost: 1 },
      { apiName: "Ahri", items: 2, cost: 4 },
      { apiName: "Sett", items: 0, cost: 5 },
    ];
    expect(byCarry(units).map((unit) => unit.apiName)).toEqual(["Ahri", "Karma", "Sett", "Smeech"]);
  });

  it("falls back to items, then cost, when nobody holds enough items to be a carry", () => {
    const units = [
      { apiName: "Karma", items: 1, cost: 1 },
      { apiName: "Smeech", items: 1, cost: 7 },
      { apiName: "Ahri", items: 1, cost: 4 },
    ];
    expect(byCarry(units).map((unit) => unit.apiName)).toEqual(["Ahri", "Karma", "Smeech"]);
  });
});
