import type { Comp } from "../../types";

export default {
  slug: "set19-ionic-spark-elise",
  name: "Ionic Spark Elise",
  set: 19,
  tier: "X",
  playstyle: "Reroll",
  difficulty: "Easy",
  summary:
    "A 1-cost reroll comp built around three-star Elise. Elise (Jeweled Gauntlet, Hand Of Justice and Striker's Flail) carries alongside Gwen (Jeweled Gauntlet, Striker's Flail and Void Staff). The board runs 7 Ionic Spark, 3 Frontman and 2 Arcanist.",
  board: [
    { apiName: "DA_Swain19", hex: 0 },
    {
      apiName: "DA_Shyvana19",
      hex: 5,
      items: ["TFT_Item_Crownguard", "TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption"],
    },
    {
      apiName: "DA_Elise19",
      hex: 6,
      star: 3,
      carry: true,
      items: ["TFT_Item_JeweledGauntlet", "TFT_Item_UnstableConcoction", "TFT_Item_PowerGauntlet"],
    },
    { apiName: "DA_Annie19", hex: 11 },
    {
      apiName: "DA_Gwen19",
      hex: 12,
      carry: true,
      items: ["TFT_Item_JeweledGauntlet", "TFT_Item_PowerGauntlet", "TFT_Item_StatikkShiv"],
    },
    { apiName: "DA_Aurora19", hex: 13, items: ["TFT_Item_Morellonomicon", "TFT_Item_SpearOfShojin"] },
    { apiName: "DA_Tibbers19", hex: 19 },
    { apiName: "DA_Jinx19", hex: 20, items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_InfinityEdge"] },
  ],
  early: [
    { apiName: "DA_Annie19", hex: 22 },
    { apiName: "DA_Yunara19", hex: 23 },
    { apiName: "DA_Sett19", hex: 24 },
    { apiName: "DA_Elise19", hex: 25, carry: true, items: ["TFT_Item_JeweledGauntlet", "TFT_Item_UnstableConcoction"] },
  ],
  augments: [
    "DA_Elise19_HeroAugment",
    "DA_MissedConnections",
    "DA_VerticalityIII",
    "DA_IonicSpark19_OurHeartsAligned",
    "DA_19_IonicSparkCirclet",
    "DA_GroupHugI",
    "DA_GroupHugII",
    "DA_SpiritOfRedemption",
  ],
  tips: [
    "On carousels and early slams, look for Jeweled Gauntlet, Hand Of Justice, Giant's Belt and Sparring Gloves.",
    "At level 9, add Nunu & Willump to the board.",
    "Favor item and economy augments, in that order.",
  ],
  updatedAt: "2026-12-15",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-bite-marks-elise",
  },
} satisfies Comp;
