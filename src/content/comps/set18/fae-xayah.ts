import type { Comp } from "../../types";

export default {
  slug: "set18-fae-xayah",
  name: "Fae Xayah",
  set: 18,
  tier: "B",
  playstyle: "Reroll",
  difficulty: "Easy",
  summary:
    "A 1-cost reroll comp built around three-star Xayah. Xayah (Deathblade, Kraken's Fury and Giant Slayer) carries. The board runs 4 Fae, 3 Solar and 2 Defender.",
  board: [
    { apiName: "DA_18_Lillia", hex: 0, items: ["TFT_Item_FrozenHeart", "TFT_Item_AdaptiveHelm"] },
    { apiName: "DA_18_Leona", hex: 1, star: 3 },
    { apiName: "DA_18_Diana", hex: 2 },
    { apiName: "DA_18_Sejuani", hex: 3, star: 3, items: ["TFT_Item_SpectralGauntlet", "TFT_Item_RedBuff"] },
    {
      apiName: "DA_18_Rakan",
      hex: 4,
      star: 3,
      items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_WarmogsArmor"],
    },
    { apiName: "DA_18_Tristana", hex: 21 },
    { apiName: "DA_18_Kayle", hex: 26, star: 3, items: ["TFT_Item_RabadonsDeathcap", "TFT_Item_GuinsoosRageblade"] },
    {
      apiName: "DA_18_Xayah",
      hex: 27,
      star: 3,
      carry: true,
      items: ["TFT_Item_Deathblade", "TFT_Item_RunaansHurricane", "TFT_Item_MadredsBloodrazor"],
    },
  ],
  early: [
    { apiName: "DA_18_Rakan", hex: 2 },
    { apiName: "DA_18_Ornn", hex: 3 },
    { apiName: "DA_18_Xayah", hex: 23, carry: true, items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_Deathblade"] },
    { apiName: "DA_18_Varus", hex: 24 },
  ],
  augments: [
    "DA_18_FaeTraitAugment",
    "DA_MissedConnections",
    "DA_SoloPlate",
    "DA_PrismaticTicket",
    "DA_URF",
    "DA_UrfsGrabBag",
    "DA_ConstructACompanion",
  ],
  tips: [
    "On carousels and early slams, look for Gargoyle Stoneplate, B.F. Sword, Recurve Bow and Needlessly Large Rod.",
    "Xayah can also hold Flickerblades, Fishbones and Titanic Hydra.",
    "Kayle can also hold Fae Emblem.",
    "Favor combat, item and economy augments, in that order.",
  ],
  updatedAt: "2026-11-30",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-18-embiggen-xayah",
  },
} satisfies Comp;
