import type { Comp } from "../../types";

export default {
  slug: "set19-renegade-qiyana",
  name: "Renegade Qiyana",
  set: 19,
  tier: "A",
  playstyle: "Reroll",
  difficulty: "Medium",
  summary:
    "A 2-cost reroll comp built around three-star Qiyana. Qiyana (Hand Of Justice, Edge of Night and Deathblade) carries alongside Evelynn (Jeweled Gauntlet, Rabadon's Deathcap and Hand Of Justice). The board runs 4 Renegade, 3 True Damage and 2 Bodyguard.",
  board: [
    {
      apiName: "DA_Qiyana19",
      hex: 0,
      star: 3,
      carry: true,
      items: ["TFT_Item_UnstableConcoction", "TFT_Item_GuardianAngel", "TFT_Item_Deathblade"],
    },
    {
      apiName: "DA_Gragas19",
      hex: 1,
      star: 3,
      items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_Crownguard"],
    },
    { apiName: "DA_KSante19", hex: 6 },
    { apiName: "DA_Kennen19", hex: 13 },
    {
      apiName: "DA_Evelynn19",
      hex: 14,
      star: 3,
      carry: true,
      items: ["TFT_Item_JeweledGauntlet", "TFT_Item_RabadonsDeathcap", "TFT_Item_UnstableConcoction"],
    },
    { apiName: "DA_Graves19", hex: 21, items: ["TFT_Item_ThiefsGloves"] },
    { apiName: "DA_Aurora19", hex: 22, items: ["TFT_Item_Morellonomicon"] },
    { apiName: "DA_Ekko19", hex: 27 },
  ],
  early: [
    { apiName: "DA_Evelynn19", hex: 22, carry: true },
    { apiName: "DA_Qiyana19", hex: 23, carry: true, items: ["TFT_Item_UnstableConcoction", "TFT_Item_GuardianAngel"] },
    { apiName: "DA_Kennen19", hex: 24 },
    { apiName: "DA_Ekko19", hex: 25 },
  ],
  augments: [
    "DA_Renegade19_HighRolling",
    "DA_MarksmanApprentice",
    "DA_TradeSector",
    "DA_SoloPlate",
    "DA_19_RenegadeCirclet",
    "DA_19_RenegadeCrown",
    "DA_AllThatShimmers",
    "DA_RadiantRelic",
  ],
  tips: [
    "On carousels and early slams, look for Hand Of Justice, Sparring Gloves, B.F. Sword and Chain Vest.",
    "At level 9, add Akali (True Damage) and Pyke to the board.",
    "Qiyana can also hold Infinity Force, Mittens and Gold Collector.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-12-17",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-samira-qiyana",
  },
} satisfies Comp;
