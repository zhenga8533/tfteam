import { describe, expect, it } from "vitest";
import { setDataSchema, type SetData } from "../../src/lib/data/schema.ts";
import type { DataDragon } from "./ddragon.ts";
import type { InferredTrait } from "./infer-traits.ts";
import { buildPartialSet, type PartialSetInput } from "./partial-set.ts";

const entry = (id: string, name: string, group: string) => ({ id, name, image: { full: `${id}.png`, group } });
const champion = (id: string, name: string, tier: number, cost = tier) => ({
  ...entry(id, name, "tft-champion"),
  tier,
  cost,
  image: { full: `${id}_splash.png`, icon: `${id}.png`, group: "tft-champion" },
});

const dataDragon: DataDragon = {
  version: "1.2.3",
  champions: [
    champion("DA_Ahri19", "Ahri", 1),
    champion("DA_Garen19", "Garen", 2),
    champion("DA_AkaliKDA19", "Akali", 3),
    champion("DA_Akali_TrueDamage19", "Akali", 3),
    champion("DA_Sona19", "Sona", 5, 7),
    champion("DA_Baron19", "Baron Nashor", 5),
    champion("DA_Unseen19", "Unseen", 4),
  ],
  traits: [
    entry("DA_KDA19", "K/DA", "tft-trait"),
    entry("DA_TrueDamage19", "True Damage", "tft-trait"),
    entry("DA_Rock19", "Rock", "tft-trait"),
    entry("DA_Never19", "Never Active", "tft-trait"),
    entry("DA_Odd19", "Odd", "tft-trait"),
  ],
  items: [
    entry("DA_InfinityEdge", "Infinity Edge", "tft-item"),
    entry("DA_Rock19_Emblem", "Rock Emblem", "tft-item"),
    entry("DA_Radiant_InfinityEdge", "Radiant Infinity Edge", "tft-item"),
    entry("DA_Artifact_GamblersBlade", "Gambler's Blade", "tft-item"),
    entry("DA_19_Amp", "Amplifier", "tft-item"),
  ],
  augments: [
    { ...entry("DA_ClientTier", "Client Tier", "tft-augment"), description: "From the client." },
    { ...entry("DA_Kept", "Kept Augment", "tft-augment"), description: "Same name as last set." },
    { ...entry("DA_Numeral", "Numeral III", "tft-augment"), description: "Tier from the name." },
    { ...entry("DA_Mystery", "Mystery", "tft-augment"), description: "<Rules>Unknown tier</>" },
  ],
};

const previous: SetData = {
  number: 18,
  name: "Set 18",
  champions: [],
  traits: [
    // Three-breakpoint traits went bronze, silver, gold.
    {
      apiName: "Old",
      name: "Old",
      desc: "",
      icon: "",
      source: "champion",
      breakpoints: [1, 3, 5].map((style, index) => ({
        minUnits: index + 2,
        maxUnits: index + 2,
        style,
        variables: {},
      })),
    },
  ],
  items: [
    {
      apiName: "TFT_Item_InfinityEdge",
      name: "Infinity Edge",
      desc: "Crits.",
      icon: "ie.png",
      kind: "completed",
      composition: ["TFT_Item_BFSword", "TFT_Item_SparringGloves"],
      effects: { CritChance: 35 },
      unique: false,
    },
    {
      apiName: "TFT18_Emblem",
      name: "Rock Emblem",
      desc: "Last set's.",
      icon: "",
      kind: "emblem",
      composition: [],
      effects: {},
      unique: false,
    },
  ],
  itemAliases: { TFT_Item_InfinityEdge_Old: "TFT_Item_InfinityEdge", Gone: "TFT_Item_Gone" },
  championAliases: {},
  augments: [
    { apiName: "Old_Kept", name: "Kept Augment", desc: "", icon: "", tier: 2, effects: {}, associatedTraits: [] },
  ],
};

const inferred = (
  trait: string,
  members: Record<string, number>,
  minUnits: number[],
  explained = 1,
): InferredTrait => ({
  trait,
  boards: 100,
  members: new Map(Object.entries(members)),
  explained,
  doubtful: [],
  breakpoints: minUnits.map((count, tier) => ({ tier: tier + 1, minUnits: count, boards: 50 })),
});

const input: PartialSetInput = {
  number: 19,
  dataDragon,
  clientItems: [
    {
      nameId: "DA_ClientTier",
      squareIconPath: "/lol-game-data/assets/ASSETS/Maps/TFT/Icons/Augments/Hexcore/Thing_III.png",
    },
  ],
  previous,
  // Match data's names, in their own case.
  inferred: [
    inferred("da_kda19", { DA_Ahri19: 1, DA_AkaliKDA19: 1 }, [2, 4]),
    inferred("DA_TrueDamage19", { DA_Akali_TrueDamage19: 1, DA_Garen19: 2 }, [2, 3, 4]),
    inferred("DA_Rock19", { DA_Garen19: 1, DA_Ghost: 1 }, [1]),
    inferred("DA_Gone19", { DA_Ahri19: 1 }, [2]),
    // Its count isn't its champions: few boards fit.
    inferred("DA_Odd19", { DA_Ahri19: 2, DA_Sona19: 2 }, [3, 5, 7], 0.2),
  ],
  seenUnits: ["DA_Ahri19", "da_garen19", "DA_AkaliKDA19", "DA_Akali_TrueDamage19", "DA_Sona19", "DA_Ghost"],
};

describe("buildPartialSet", () => {
  const { data, report } = buildPartialSet(input);
  const champion = (id: string) => data.champions.find((entry) => entry.apiName === id);
  const trait = (id: string) => data.traits.find((entry) => entry.apiName === id);
  const item = (id: string) => data.items.find((entry) => entry.apiName === id);
  const augment = (id: string) => data.augments.find((entry) => entry.apiName === id);

  it("produces a valid set marked partial", () => {
    expect(() => setDataSchema.parse(data)).not.toThrow();
    expect(data).toMatchObject({ number: 19, name: "Set 19", partial: true });
  });

  it("gives champions their inferred traits, counting doubles, and Data Dragon's cost and art", () => {
    expect(champion("DA_Garen19")).toMatchObject({
      name: "Garen",
      cost: 2,
      traits: expect.arrayContaining(["DA_TrueDamage19", "DA_Rock19"]),
      traitCounts: { DA_TrueDamage19: 2 },
      icon: "https://ddragon.leagueoflegends.com/cdn/1.2.3/img/tft-champion/DA_Garen19.png",
      splash: "https://ddragon.leagueoflegends.com/cdn/1.2.3/img/tft-champion/DA_Garen19_splash.png",
    });
    expect(champion("DA_Garen19")!.stats).toBeUndefined();
    expect(champion("DA_Garen19")!.listedCost).toBeUndefined();
  });

  it("puts a 7-cost in the 5-cost shop tier and keeps its listed cost", () => {
    expect(champion("DA_Sona19")).toMatchObject({ cost: 5, listedCost: 7 });
  });

  it("tells same-name champions apart by the trait their id names", () => {
    expect(champion("DA_AkaliKDA19")!.name).toBe("Akali (K/DA)");
    expect(champion("DA_Akali_TrueDamage19")!.name).toBe("Akali (True Damage)");
  });

  it("keeps champions boards showed without a trait and leaves out ones never seen", () => {
    expect(champion("DA_Sona19")).toMatchObject({ traits: [], cost: 5 });
    expect(champion("DA_Baron19")).toBeUndefined();
    expect(champion("DA_Unseen19")).toBeUndefined();
    expect(report.championsWithoutTraits).toEqual(["DA_Sona19"]);
    expect(report.championsUnseen).toEqual(["DA_Baron19", "DA_Unseen19"]);
    expect(report.unmatchedUnits).toEqual(["DA_Ghost"]);
  });

  it("builds traits from inferred breakpoints with the previous set's styles", () => {
    expect(trait("DA_TrueDamage19")!.breakpoints).toEqual([
      { minUnits: 2, maxUnits: 2, style: 1, variables: {} },
      { minUnits: 3, maxUnits: 3, style: 3, variables: {} },
      { minUnits: 4, maxUnits: 25000, style: 5, variables: {} },
    ]);
    // No two-breakpoint trait last set: bronze then silver. A single breakpoint is a unique trait's.
    expect(trait("DA_KDA19")!.breakpoints.map((breakpoint) => breakpoint.style)).toEqual([1, 3]);
    expect(trait("DA_Rock19")!.breakpoints.map((breakpoint) => breakpoint.style)).toEqual([4]);
    expect(trait("DA_Never19")).toBeUndefined();
    expect(report.traitsWithoutBreakpoints).toEqual(["DA_Never19"]);
    expect(report.unmatchedTraits).toEqual(["DA_Gone19"]);
  });

  it("keeps a trait its champions don't explain, with its breakpoints but no champions", () => {
    expect(trait("DA_Odd19")).toMatchObject({ source: "champion" });
    expect(trait("DA_Odd19")!.breakpoints.map((breakpoint) => breakpoint.minUnits)).toEqual([3, 5, 7]);
    expect(data.champions.filter((entry) => entry.traits.includes("DA_Odd19"))).toEqual([]);
    expect(report.unclearTraits).toEqual(["DA_Odd19"]);
  });

  it("reuses the previous set's items by name and aliases Data Dragon's ids to them", () => {
    expect(item("TFT_Item_InfinityEdge")).toEqual(previous.items[0]);
    expect(item("DA_InfinityEdge")).toBeUndefined();
    expect(data.itemAliases).toEqual({
      DA_InfinityEdge: "TFT_Item_InfinityEdge",
      TFT_Item_InfinityEdge_Old: "TFT_Item_InfinityEdge",
    });
    expect(report).toMatchObject({ reusedItems: 1, newItems: 4 });
  });

  it("classifies new items by name, linking emblems to their trait", () => {
    expect(item("DA_Rock19_Emblem")).toMatchObject({ kind: "emblem", trait: "DA_Rock19" });
    expect(item("DA_Radiant_InfinityEdge")!.kind).toBe("radiant");
    expect(item("DA_Artifact_GamblersBlade")!.kind).toBe("artifact");
    expect(item("DA_19_Amp")!.kind).toBe("set");
  });

  it("takes augment tiers from the client's icon, the previous set, or a numeral, and leaves the rest unknown", () => {
    expect(augment("DA_ClientTier")!.tier).toBe(3);
    expect(augment("DA_Kept")!.tier).toBe(2);
    expect(augment("DA_Numeral")!.tier).toBe(3);
    expect(augment("DA_Mystery")).toMatchObject({ desc: "<Rules>Unknown tier</>" });
    expect(augment("DA_Mystery")!.tier).toBeUndefined();
    expect(report.augmentTiersGuessed).toEqual(["DA_Kept", "DA_Numeral"]);
    expect(report.augmentsWithoutTier).toEqual(["DA_Mystery"]);
  });
});
