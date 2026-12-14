import { describe, expect, it } from "vitest";
import type { Trait } from "@/lib/data/schema";
import { activeBreakpointIndex, parseTraitKey, traitBreakpoint, traitKey } from "./traits";

const blossom = { apiName: "Blossom", breakpoints: [{ minUnits: 3 }, { minUnits: 5 }] } as Trait;
const traitsByApi = new Map([[blossom.apiName, blossom]]);

describe("trait keys", () => {
  it("round-trips a breakpoint", () => {
    expect(traitKey("Blossom", 5)).toBe("Blossom:5");
    expect(parseTraitKey("Blossom:5")).toEqual({ apiName: "Blossom", minUnits: 5 });
  });

  it("finds the trait and breakpoint a key names, or null", () => {
    expect(traitBreakpoint("Blossom:5", traitsByApi)).toEqual({ trait: blossom, breakpoint: { minUnits: 5 } });
    expect(traitBreakpoint("Blossom:4", traitsByApi)).toBeNull();
    expect(traitBreakpoint("Gone:5", traitsByApi)).toBeNull();
  });
});

describe("activeBreakpointIndex", () => {
  // Set 13's Emissary: active at exactly 1 or 4.
  const emissary = {
    apiName: "Emissary",
    breakpoints: [
      { minUnits: 1, maxUnits: 1 },
      { minUnits: 4, maxUnits: 4 },
    ],
  } as Trait;
  const sorcerer = {
    apiName: "Sorcerer",
    breakpoints: [
      { minUnits: 2, maxUnits: 3 },
      { minUnits: 4, maxUnits: 25000 },
    ],
  } as Trait;

  it("finds the breakpoint a count reaches", () => {
    expect([1, 2, 3, 4, 6].map((count) => activeBreakpointIndex(sorcerer, count))).toEqual([-1, 0, 0, 1, 1]);
  });

  it("leaves a count between a trait's breakpoints inactive", () => {
    expect([1, 2, 3, 4, 5].map((count) => activeBreakpointIndex(emissary, count))).toEqual([0, -1, -1, 1, -1]);
  });
});
