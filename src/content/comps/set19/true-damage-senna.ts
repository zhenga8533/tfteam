import type { Comp } from "../../types";

export default {
  slug: "set19-true-damage-senna",
  name: "True Damage Senna",
  set: 19,
  tier: "B",
  playstyle: "Reroll",
  difficulty: "Hard",
  summary:
    "A 3-cost reroll comp built around three-star Senna. Senna (2× Spear of Shojin and Infinity Edge) carries alongside Yasuo (Sterak's Gage, Infinity Edge and Hand Of Justice). The board runs 5 True Damage, 2 Hitmaker and 2 Slayer.",
  board: [
    {
      apiName: "DA_Amumu19",
      hex: 4,
      star: 3,
      items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_Crownguard"],
    },
    {
      apiName: "DA_Yasuo19",
      hex: 19,
      carry: true,
      items: ["TFT_Item_SteraksGage", "TFT_Item_InfinityEdge", "TFT_Item_UnstableConcoction"],
    },
    { apiName: "DA_Ekko19", hex: 21 },
    { apiName: "DA_Kennen19", hex: 22 },
    { apiName: "DA_Yone19", hex: 23 },
    { apiName: "DA_Akali_TrueDamage19", hex: 25, items: ["TFT_Item_GuardianAngel", "TFT_Item_Morellonomicon"] },
    { apiName: "DA_Xayah19", hex: 26, items: ["TFT_Item_LastWhisper"] },
    {
      apiName: "DA_Senna19",
      hex: 27,
      star: 3,
      carry: true,
      items: ["TFT_Item_SpearOfShojin", "TFT_Item_InfinityEdge", "TFT_Item_SpearOfShojin"],
    },
  ],
  early: [
    { apiName: "DA_Senna19", hex: 22, carry: true, items: ["TFT_Item_SpearOfShojin", "TFT_Item_InfinityEdge"] },
    { apiName: "DA_Lillia19", hex: 23 },
    { apiName: "DA_Kennen19", hex: 24 },
    { apiName: "DA_Qiyana19", hex: 25 },
  ],
  augments: [
    "DA_TrueDamage19_PainIntoPassion",
    "DA_HeroicGrabBagPlusPlus",
    "DA_Swordsmith",
    "DA_LegionOfThrees",
    "DA_FocusedFire",
    "DA_GlassCannon_Gold",
    "DA_CarveAPath",
    "DA_19_TrueDamageCrown",
  ],
  tips: [
    "On carousels and early slams, look for Spear of Shojin, Infinity Edge, Gargoyle Stoneplate and Sparring Gloves.",
    "At level 9, add Qiyana and Miss Fortune to the board.",
    "Senna can also hold Gold Collector, Silvermere Dawn and Fishbones.",
    "Favor economy and item augments, in that order.",
  ],
  updatedAt: "2026-12-16",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-sad-senna",
  },
} satisfies Comp;
