import type { Comp } from "../../types";

export default {
  slug: "set18-riftbeast-mama-beak",
  name: "Riftbeast Mama Beak",
  set: 18,
  tier: "X",
  playstyle: "Reroll",
  difficulty: "Medium",
  summary:
    "A 3-cost reroll comp built around three-star Mama Beak. Mama Beak (Fae Emblem, Guinsoo's Rageblade and Titan's Resolve) carries. The board runs 4 Fae, 3 Elderwood and 3 Riftbeast.",
  board: [
    { apiName: "DA_18_Lillia", hex: 0 },
    { apiName: "DA_Scuttlecrab18", hex: 2 },
    { apiName: "DA_18_Rakan", hex: 3 },
    { apiName: "DA_18_Alistar", hex: 4 },
    { apiName: "DA_Krug18", hex: 5, items: ["TFT_Item_RedBuff", "TFT_Item_SpectralGauntlet"] },
    {
      apiName: "DA_18_Hecarim",
      hex: 6,
      star: 3,
      items: ["TFT_Item_FrozenHeart", "TFT_Item_WarmogsArmor", "TFT_Item_Redemption"],
    },
    { apiName: "DA_18_Xayah", hex: 26 },
    {
      apiName: "DA_CrimsonRaptor18",
      hex: 27,
      star: 3,
      carry: true,
      items: ["DA_18_EmblemFae", "TFT_Item_GuinsoosRageblade", "TFT_Item_TitansResolve"],
    },
  ],
  early: [
    { apiName: "DA_Scuttlecrab18", hex: 2 },
    { apiName: "DA_18_Rakan", hex: 3 },
    { apiName: "DA_CrimsonRaptor18", hex: 23, carry: true, items: ["TFT_Item_GuinsoosRageblade"] },
    { apiName: "DA_18_Xayah", hex: 24 },
  ],
  augments: [
    "DA_URF",
    "DA_UrfsGrabBag",
    "DA_18_FaeTraitAugment",
    "DA_PandorasItemsIII",
    "DA_ItsMeBaby",
    "DA_ChampDeliveryPlus",
  ],
  tips: [
    "On carousels and early slams, look for Protector's Vow, Guinsoo's Rageblade, Recurve Bow and Giant's Belt.",
    "At level 9, add Ivern and Gnar to the board.",
    "Mama Beak can also hold Flickerblades and Radiant Guinsoo's Rageblade.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-11-30",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-18-mama-faek",
  },
} satisfies Comp;
