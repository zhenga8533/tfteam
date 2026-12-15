import type { Comp } from "../../types";

export default {
  slug: "set18-elderwood-ezreal",
  name: "Elderwood Ezreal",
  set: 18,
  tier: "B",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary:
    "A level 8 comp that rolls for Ezreal. Ezreal (Spear of Shojin, Last Whisper and Deathblade) carries alongside Soraka (Spear of Shojin, Rabadon's Deathcap and Elderwood Emblem). The board runs 7 Elderwood, 2 Flora Fatalis and 3 Executioner.",
  board: [
    { apiName: "DA_18_Ornn", hex: 1 },
    { apiName: "DA_18_Kennen", hex: 2 },
    { apiName: "DA_18_Hecarim", hex: 4, items: ["TFT_Item_DragonsClaw", "TFT_Item_BrambleVest", "TFT_Item_RedBuff"] },
    { apiName: "DA_Fiddlesticks18", hex: 5 },
    { apiName: "DA_18_GnarSmall", hex: 10, items: ["TFT_Item_ThiefsGloves"] },
    { apiName: "DA_Lux18_Base", hex: 21, items: ["TFT_Item_SpearOfShojin", "DA_18_EmblemElderwood"] },
    { apiName: "DA_18_Ivern", hex: 23, items: ["DA_18_EmblemElderwood"] },
    {
      apiName: "DA_18_Soraka",
      hex: 25,
      carry: true,
      items: ["TFT_Item_SpearOfShojin", "TFT_Item_RabadonsDeathcap", "DA_18_EmblemElderwood"],
    },
    {
      apiName: "DA_18_Ezreal",
      hex: 27,
      carry: true,
      items: ["TFT_Item_SpearOfShojin", "TFT_Item_LastWhisper", "TFT_Item_Deathblade"],
    },
  ],
  early: [
    { apiName: "DA_18_Shen", hex: 2 },
    { apiName: "DA_18_Ornn", hex: 3 },
    { apiName: "DA_18_Varus", hex: 23, items: ["TFT_Item_SpearOfShojin", "TFT_Item_LastWhisper"] },
    { apiName: "DA_18_Xayah", hex: 24 },
  ],
  augments: [
    "DA_18_ElderwoodTraitAugment",
    "DA_BodyguardTraining",
    "DA_18_LuxAugmentII",
    "DA_SwordOverflow",
    "DA_Swordsmith",
    "DA_Staffsmith",
    "DA_WandOverflow",
    "DA_CommerceCore",
  ],
  tips: [
    "On carousels and early slams, look for Spear of Shojin, B.F. Sword, Sparring Gloves and Recurve Bow.",
    "At level 9, add LeBlanc and Lillia to the board.",
    "Ezreal can also hold Dawncore and Gold Collector.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-11-30",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-18-elderwood-executioners",
  },
} satisfies Comp;
