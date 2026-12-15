import type { Comp } from "../../types";

export default {
  slug: "set18-executioner-ezreal-fast-8",
  name: "Executioner Ezreal (Fast 8)",
  set: 18,
  tier: "B",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary:
    "A level 8 comp that rolls for Ezreal. Ezreal (Spear of Shojin, Deathblade and Fae Emblem) carries. The board runs 4 Fae, 2 Flora Fatalis and 3 Executioner.",
  board: [
    { apiName: "DA_18_Rakan", hex: 1 },
    { apiName: "DA_Fiddlesticks18", hex: 2 },
    { apiName: "DA_18_Hecarim", hex: 3 },
    { apiName: "DA_Amumu18", hex: 4, items: ["TFT_Item_SpectralGauntlet"] },
    { apiName: "DA_18_Lillia", hex: 6, items: ["TFT_Item_FrozenHeart", "TFT_Item_FrozenHeart", "TFT_Item_Crownguard"] },
    { apiName: "DA_18_Kennen", hex: 10 },
    { apiName: "DA_18_Xayah", hex: 21 },
    { apiName: "DA_18_Soraka", hex: 26 },
    {
      apiName: "DA_18_Ezreal",
      hex: 27,
      carry: true,
      items: ["TFT_Item_SpearOfShojin", "TFT_Item_Deathblade", "DA_18_EmblemFae"],
    },
  ],
  early: [
    { apiName: "DA_18_Rakan", hex: 2 },
    { apiName: "DA_18_Hecarim", hex: 3 },
    { apiName: "DA_18_LeBlanc", hex: 23, items: ["TFT_Item_SpearOfShojin", "DA_18_EmblemFae"] },
    { apiName: "DA_18_Xayah", hex: 24 },
  ],
  augments: [
    "DA_18_ElderwoodTraitAugment",
    "DA_BodyguardTraining",
    "DA_SwordOverflow",
    "DA_Swordsmith",
    "DA_CommerceCore",
    "DA_URF",
    "DA_UrfsGrabBag",
  ],
  tips: [
    "On carousels and early slams, look for Spear of Shojin, B.F. Sword, Sparring Gloves and Recurve Bow.",
    "At level 9, add Aphelios, Ornn and Diana to the board.",
    "Ezreal can also hold Dawncore and Gold Collector.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-11-30",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-18-fae-ezreal",
  },
} satisfies Comp;
