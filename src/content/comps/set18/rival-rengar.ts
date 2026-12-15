import type { Comp } from "../../types";

export default {
  slug: "set18-rival-rengar",
  name: "Rival Rengar",
  set: 18,
  tier: "X",
  playstyle: "Reroll",
  difficulty: "Medium",
  summary:
    "A 3-cost reroll comp built around three-star Rengar. Rengar (Titan's Resolve, Guinsoo's Rageblade and Ravager Emblem) carries alongside Diana (Jeweled Gauntlet, Hand Of Justice and Ionic Spark). The board runs 4 Ravager, 3 Riftbeast and 3 Vanguard.",
  board: [
    {
      apiName: "DA_18_Hecarim",
      hex: 3,
      star: 3,
      items: ["TFT_Item_RedBuff", "TFT_Item_GargoyleStoneplate", "TFT_Item_SpectralGauntlet"],
    },
    { apiName: "DA_Sentinel18", hex: 9 },
    {
      apiName: "DA_18_Diana",
      hex: 10,
      star: 3,
      carry: true,
      items: ["TFT_Item_JeweledGauntlet", "TFT_Item_UnstableConcoction", "TFT_Item_IonicSpark"],
    },
    { apiName: "DA_Murkwolf18", hex: 16 },
    { apiName: "DA_Brambleback18", hex: 17 },
    {
      apiName: "DA_18_Rengar",
      hex: 18,
      star: 3,
      carry: true,
      items: ["TFT_Item_TitansResolve", "TFT_Item_GuinsoosRageblade", "DA_18_EmblemSlayer"],
    },
    { apiName: "DA_18_Aphelios", hex: 27 },
  ],
  early: [
    { apiName: "DA_18_Rengar", hex: 1, carry: true, items: ["TFT_Item_GuinsoosRageblade", "DA_18_EmblemSlayer"] },
    { apiName: "DA_18_Rakan", hex: 2 },
    { apiName: "DA_18_Akali_AD", hex: 3 },
    { apiName: "DA_18_Diana", hex: 4, carry: true },
  ],
  augments: ["DA_LegionOfThrees", "DA_GroupHugI", "DA_GroupHugII", "DA_ChampDelivery"],
  tips: [
    "On carousels and early slams, look for Ravager Emblem, Guinsoo's Rageblade, Titan's Resolve and Recurve Bow.",
    "At level 9, add Akali and Warwick to the board.",
    "Rengar can also hold Mittens, Rapid Firecannon and Hellfire Hatchet.",
    "Rengar can also hold Flickerblades, Infinity Force and Titanic Hydra.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-11-30",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-18-rengar-rr",
  },
} satisfies Comp;
