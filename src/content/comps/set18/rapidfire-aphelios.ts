import type { Comp } from "../../types";

export default {
  slug: "set18-rapidfire-aphelios",
  name: "Rapidfire Aphelios",
  set: 18,
  tier: "B",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary:
    "A level 8 comp that rolls for Aphelios. Aphelios (Kraken's Fury, Fae Emblem and Infinity Edge) carries. The board runs 4 Fae, 3 Inferno and 3 Rapidfire.",
  board: [
    {
      apiName: "DA_Amumu18",
      hex: 4,
      items: ["TFT_Item_Redemption", "TFT_Item_WarmogsArmor", "TFT_Item_GargoyleStoneplate"],
    },
    { apiName: "DA_18_Rakan", hex: 9 },
    { apiName: "DA_18_Diana", hex: 10 },
    { apiName: "DA_18_Lillia", hex: 11, items: ["TFT_Item_FrozenHeart"] },
    { apiName: "DA_18_Shen", hex: 17 },
    { apiName: "DA_18_Xayah", hex: 21 },
    { apiName: "DA_18_Varus", hex: 24 },
    {
      apiName: "DA_18_Aphelios",
      hex: 27,
      carry: true,
      items: ["TFT_Item_RunaansHurricane", "DA_18_EmblemFae", "TFT_Item_InfinityEdge"],
    },
  ],
  early: [
    { apiName: "DA_18_Shen", hex: 2 },
    { apiName: "DA_18_Ornn", hex: 3 },
    { apiName: "DA_18_Xayah", hex: 23 },
    {
      apiName: "DA_18_Varus",
      hex: 24,
      items: ["DA_18_EmblemFae", "TFT_Item_InfinityEdge", "TFT_Item_RunaansHurricane"],
    },
  ],
  augments: ["DA_OneBuffTwoBuff", "DA_Swordsmith", "DA_Replication", "DA_BlackthornTraitAugment", "DA_SalvageBinPlus"],
  tips: [
    "On carousels and early slams, look for Recurve Bow, B.F. Sword, Sparring Gloves and Chain Vest.",
    "At level 9, add Maokai to the board.",
    "Aphelios can also hold Gold Collector.",
    "Aphelios can also hold Guinsoo's Rageblade, Infinity Edge and Kraken's Fury.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-11-30",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-18-afaelios",
  },
} satisfies Comp;
