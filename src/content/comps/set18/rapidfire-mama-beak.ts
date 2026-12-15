import type { Comp } from "../../types";

export default {
  slug: "set18-rapidfire-mama-beak",
  name: "Rapidfire Mama Beak",
  set: 18,
  tier: "S",
  playstyle: "Reroll",
  difficulty: "Medium",
  summary:
    "A 3-cost reroll comp built around three-star Mama Beak. Mama Beak (Guinsoo's Rageblade, Hextech Gunblade and Titan's Resolve) carries. The board runs 3 Rapidfire, 3 Elderwood and 3 Riftbeast.",
  board: [
    {
      apiName: "DA_18_Hecarim",
      hex: 2,
      star: 3,
      items: ["TFT_Item_WarmogsArmor", "TFT_Item_GargoyleStoneplate", "TFT_Item_FrozenHeart"],
    },
    { apiName: "DA_Krug18", hex: 3, star: 3, items: ["TFT_Item_RedBuff", "TFT_Item_SpectralGauntlet"] },
    { apiName: "DA_Sentinel18", hex: 4 },
    { apiName: "DA_18_Alistar", hex: 5 },
    {
      apiName: "DA_CrimsonRaptor18",
      hex: 21,
      star: 3,
      carry: true,
      items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_HextechGunblade", "TFT_Item_TitansResolve"],
    },
    { apiName: "DA_18_Aphelios", hex: 22 },
    { apiName: "DA_18_Zyra", hex: 23, items: ["TFT_Item_SpearOfShojin", "TFT_Item_StatikkShiv"] },
    { apiName: "DA_18_Xayah", hex: 27 },
  ],
  early: [
    { apiName: "DA_18_Shen", hex: 2 },
    { apiName: "DA_18_Ornn", hex: 3 },
    { apiName: "DA_18_Xayah", hex: 23, items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_HextechGunblade"] },
    { apiName: "DA_18_Varus", hex: 24 },
  ],
  augments: [
    "DA_SpeedyDoubleKill",
    "DA_GoldenGamble",
    "DA_ShimmerscaleEssence",
    "DA_ChampDeliveryPlus",
    "DA_GlassCannon_Silver",
  ],
  tips: [
    "On carousels and early slams, look for Guinsoo's Rageblade, Hextech Gunblade, Gargoyle Stoneplate and Chain Vest.",
    "At level 9, add Gnar to the board.",
    "Mama Beak can also hold Radiant Guinsoo's Rageblade, Hextech Gunblade and Titan's Resolve.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-11-30",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-18-mamawood",
  },
} satisfies Comp;
