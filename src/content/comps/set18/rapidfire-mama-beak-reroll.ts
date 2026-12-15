import type { Comp } from "../../types";

export default {
  slug: "set18-rapidfire-mama-beak-reroll",
  name: "Rapidfire Mama Beak (Reroll)",
  set: 18,
  tier: "C",
  playstyle: "Reroll",
  difficulty: "Medium",
  summary:
    "A 3-cost reroll comp built around three-star Mama Beak. Mama Beak (Fae Emblem, Red Buff and Infinity Edge) carries. The board runs 4 Fae, 3 Solar and 3 Rapidfire.",
  board: [
    {
      apiName: "DA_18_Rakan",
      hex: 3,
      star: 3,
      items: ["TFT_Item_FrozenHeart", "TFT_Item_GargoyleStoneplate", "TFT_Item_Crownguard"],
    },
    { apiName: "DA_18_Sejuani", hex: 9, star: 3 },
    { apiName: "DA_18_Leona", hex: 10, star: 3 },
    { apiName: "DA_18_Lillia", hex: 19 },
    {
      apiName: "DA_CrimsonRaptor18",
      hex: 21,
      star: 3,
      carry: true,
      items: ["DA_18_EmblemFae", "TFT_Item_RapidFireCannon", "TFT_Item_InfinityEdge"],
    },
    { apiName: "DA_18_Xayah", hex: 23, star: 3, items: ["TFT_Item_LastWhisper"] },
    { apiName: "DA_18_Kayle", hex: 25, star: 3 },
  ],
  early: [
    { apiName: "DA_18_Sejuani", hex: 2 },
    { apiName: "DA_18_Rakan", hex: 3 },
    { apiName: "DA_18_Kayle", hex: 23 },
    { apiName: "DA_18_Xayah", hex: 24 },
  ],
  augments: [
    "DA_PrismaticTicket",
    "DA_URF",
    "DA_UrfsGrabBag",
    "DA_18_FaeTraitAugment",
    "DA_PandorasItemsIII",
    "DA_ItsMeBaby",
    "DA_PandorasBench",
  ],
  tips: [
    "On carousels and early slams, look for Chain Vest, Infinity Edge, Protector's Vow and Red Buff.",
    "Mama Beak can also hold Flickerblades, Titanic Hydra and Radiant Infinity Edge.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-11-30",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-18-solar-mama",
  },
} satisfies Comp;
