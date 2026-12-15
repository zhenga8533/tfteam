import type { Comp } from "../../types";

export default {
  slug: "set19-beach-pop-renekton",
  name: "Beach Pop Renekton",
  set: 19,
  tier: "X",
  playstyle: "Reroll",
  difficulty: "Easy",
  summary:
    "A 2-cost reroll comp built around three-star Renekton. Renekton (Sterak's Gage, Infinity Edge and Hand Of Justice) carries alongside Ashe (Last Whisper, Red Buff and Guinsoo's Rageblade). The board runs 3 Swiftstriker, 3 Beach Pop and 2 Bodyguard.",
  board: [
    {
      apiName: "DA_KSante19",
      hex: 3,
      items: ["TFT_Item_Crownguard", "TFT_Item_WarmogsArmor", "TFT_Item_GargoyleStoneplate"],
    },
    { apiName: "DA_Galio19", hex: 7 },
    { apiName: "DA_Taric19", hex: 8 },
    {
      apiName: "DA_Renekton19",
      hex: 14,
      star: 3,
      carry: true,
      items: ["TFT_Item_SteraksGage", "TFT_Item_InfinityEdge", "TFT_Item_UnstableConcoction"],
    },
    { apiName: "DA_Vi19", hex: 16 },
    {
      apiName: "DA_Ashe19",
      hex: 21,
      star: 3,
      carry: true,
      items: ["TFT_Item_LastWhisper", "TFT_Item_RapidFireCannon", "TFT_Item_GuinsoosRageblade"],
    },
    { apiName: "DA_Jax19", hex: 22 },
    { apiName: "DA_Bard19", hex: 27 },
  ],
  early: [
    { apiName: "DA_Renekton19", hex: 22, carry: true, items: ["TFT_Item_SteraksGage"] },
    { apiName: "DA_Taric19", hex: 23, items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Crownguard"] },
    { apiName: "DA_Sett19", hex: 24 },
    { apiName: "DA_Ashe19", hex: 25, carry: true },
  ],
  augments: [
    "DA_Renekton19_HeroAugment",
    "DA_Swordsmith",
    "DA_SwordSmith1",
    "DA_SwordOverflow",
    "DA_SoloPlate",
    "DA_HeroicGrabBagPlusPlus",
    "DA_MarksmanApprentice",
    "DA_RadiantRelic",
  ],
  tips: [
    "On carousels and early slams, look for Sterak's Gage, Gargoyle Stoneplate, Crownguard and Infinity Edge.",
    "At level 9, add Zac to the board.",
    "Favor item and economy augments, in that order.",
  ],
  updatedAt: "2026-12-14",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-lifeguard-on-duty-renekton",
  },
} satisfies Comp;
