import type { Comp } from "../../types";

export default {
  slug: "set18-adaptor-master-yi",
  name: "Adaptor Master Yi",
  set: 18,
  tier: "S",
  playstyle: "Reroll",
  difficulty: "Medium",
  summary:
    "A 3-cost reroll comp built around three-star Master Yi. Master Yi (Guinsoo's Rageblade, Edge of Night and Titan's Resolve) carries alongside Kog'Maw (Spear of Shojin, Red Buff and Giant Slayer). The board runs 3 Adaptor, 3 Blossom and 2 Brawler.",
  board: [
    {
      apiName: "DA_Vi18",
      hex: 1,
      star: 3,
      items: ["TFT_Item_WarmogsArmor", "TFT_Item_GargoyleStoneplate", "TFT_Item_GargoyleStoneplate"],
    },
    { apiName: "DA_18_Sett", hex: 6 },
    {
      apiName: "DA_18_MasterYi_AD",
      hex: 7,
      star: 3,
      carry: true,
      items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_GuardianAngel", "TFT_Item_TitansResolve"],
    },
    { apiName: "DA_Krug18", hex: 13 },
    {
      apiName: "DA_KogMaw18_AD",
      hex: 21,
      star: 3,
      carry: true,
      items: ["TFT_Item_SpearOfShojin", "TFT_Item_RapidFireCannon", "TFT_Item_MadredsBloodrazor"],
    },
    { apiName: "DA_Nidalee18_AP", hex: 22, items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_RabadonsDeathcap"] },
    { apiName: "DA_18_Yorick", hex: 27 },
  ],
  early: [
    { apiName: "DA_18_MasterYi_AD", hex: 2, carry: true },
    { apiName: "DA_18_Yorick", hex: 3 },
    { apiName: "DA_Gromp18_AP", hex: 23 },
    { apiName: "DA_Karma18", hex: 24 },
  ],
  augments: [
    "DA_LatentForge",
    "DA_ForgedInStrength",
    "DA_LivingForge",
    "DA_NestingAnvils",
    "DA_GroupHugI",
    "DA_GroupHugII",
  ],
  tips: [
    "On carousels and early slams, look for Guinsoo's Rageblade, Edge of Night, Chain Vest and Recurve Bow.",
    "At level 9, add Gromp and Sentinel to the board.",
    "Master Yi can also hold Brawler Emblem, Guinsoo's Rageblade and Edge of Night.",
    "Master Yi can also hold Hellfire Hatchet, Wit's End and Flickerblades.",
    "Favor economy, item and combat augments, in that order.",
  ],
  updatedAt: "2026-11-30",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-18-adaptor-reroll",
  },
} satisfies Comp;
