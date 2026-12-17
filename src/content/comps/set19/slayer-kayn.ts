import type { Comp } from "../../types";

export default {
  slug: "set19-slayer-kayn",
  name: "Slayer Kayn",
  set: 19,
  tier: "C",
  playstyle: "Reroll",
  difficulty: "Easy",
  summary:
    "A 1-cost reroll comp built around three-star Kayn. Kayn (Infinity Edge, Sterak's Gage and Hand Of Justice) carries alongside Katarina (Edge of Night, Jeweled Gauntlet and Hand Of Justice). The board runs 4 Slayer, 3 Heartsteel and 2 Bodyguard.",
  board: [
    {
      apiName: "DA_Kayn19",
      hex: 0,
      star: 3,
      carry: true,
      items: ["TFT_Item_InfinityEdge", "TFT_Item_SteraksGage", "TFT_Item_UnstableConcoction"],
    },
    {
      apiName: "DA_Sett19",
      hex: 7,
      star: 3,
      items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_RedBuff", "TFT_Item_SpectralGauntlet"],
    },
    {
      apiName: "DA_Katarina19",
      hex: 14,
      star: 3,
      carry: true,
      items: ["TFT_Item_GuardianAngel", "TFT_Item_JeweledGauntlet", "TFT_Item_UnstableConcoction"],
    },
    { apiName: "DA_Nasus19", hex: 18 },
    { apiName: "DA_KSante19", hex: 19 },
    { apiName: "DA_Elise19", hex: 20, star: 3 },
    { apiName: "DA_Briar19", hex: 21 },
    { apiName: "DA_Camille19", hex: 23 },
  ],
  early: [
    { apiName: "DA_Kayn19", hex: 22, carry: true, items: ["TFT_Item_InfinityEdge", "TFT_Item_SteraksGage"] },
    { apiName: "DA_Katarina19", hex: 23, carry: true },
    { apiName: "DA_Elise19", hex: 24 },
    { apiName: "DA_Sett19", hex: 25 },
  ],
  augments: [
    "DA_EarlyLearnings",
    "DA_NoScoutNoPivot",
    "DA_SwordSmith1",
    "DA_Swordsmith",
    "DA_InfinityProtection",
    "DA_PortableForge",
    "DA_MissedConnections",
    "DA_Augment19_Heartsteel_BigSolo",
  ],
  tips: [
    "On carousels and early slams, look for Infinity Edge, Sterak's Gage, Sparring Gloves and Chain Vest.",
    "At level 9, add Shyvana and Yone to the board.",
    "Katarina can also hold Lich Bane, Seeker's Armguard and Wit's End.",
    "Kayn can also hold Mittens, Gold Collector and Death's Defiance.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-12-16",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-kaynarina",
  },
} satisfies Comp;
