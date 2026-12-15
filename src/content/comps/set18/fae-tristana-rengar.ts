import type { Comp } from "../../types";

export default {
  slug: "set18-fae-tristana-rengar",
  name: "Fae Tristana & Rengar",
  set: 18,
  tier: "C",
  playstyle: "Reroll",
  difficulty: "Medium",
  summary:
    "A 3-cost reroll comp built around three-star Tristana. Tristana (Guinsoo's Rageblade, Deathblade and Hextech Gunblade) carries alongside Rengar (Edge of Night, Fae Emblem and Quicksilver). The board runs 4 Fae, 3 Sprykin and 2 Defender.",
  board: [
    { apiName: "DA_18_Lillia", hex: 0 },
    { apiName: "DA_18_Rakan", hex: 1 },
    { apiName: "DA_18_Kobuko", hex: 2 },
    { apiName: "DA_Vi18", hex: 3 },
    {
      apiName: "DA_18_Rammus",
      hex: 4,
      items: ["TFT_Item_Crownguard", "TFT_Item_RedBuff", "TFT_Item_GargoyleStoneplate"],
    },
    {
      apiName: "DA_18_Rengar",
      hex: 20,
      star: 3,
      carry: true,
      items: ["TFT_Item_GuardianAngel", "DA_18_EmblemFae", "TFT_Item_Quicksilver"],
    },
    { apiName: "DA_18_Sivir", hex: 25, items: ["TFT_Item_LastWhisper"] },
    {
      apiName: "DA_18_Tristana",
      hex: 27,
      star: 3,
      carry: true,
      items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_Deathblade", "TFT_Item_HextechGunblade"],
    },
  ],
  early: [
    { apiName: "DA_18_Yorick", hex: 2 },
    { apiName: "DA_18_Rakan", hex: 3 },
    { apiName: "DA_18_Rengar", hex: 4, carry: true },
    { apiName: "DA_18_Xayah", hex: 24 },
  ],
  augments: ["DA_LegionOfThrees"],
  tips: [
    "On carousels and early slams, look for Guinsoo's Rageblade, Edge of Night, Negatron Cloak and Recurve Bow.",
    "Rengar can also hold Edge of Night, Guinsoo's Rageblade and Sprykin Emblem.",
    "Favor item and economy augments, in that order.",
  ],
  updatedAt: "2026-11-30",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-18-fae-tristana-copy",
  },
} satisfies Comp;
