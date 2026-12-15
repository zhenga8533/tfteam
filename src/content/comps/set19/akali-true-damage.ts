import type { Comp } from "../../types";

export default {
  slug: "set19-akali-true-damage",
  name: "Akali (True Damage)",
  set: 19,
  tier: "C",
  playstyle: "Fast 8",
  difficulty: "Hard",
  summary:
    "A level 8 comp that rolls for Akali (True Damage). Akali (True Damage) (Jeweled Gauntlet and Hand Of Justice) carries alongside Yasuo (Infinity Edge, Sterak's Gage and Bloodthirster). The board runs 5 True Damage, 2 Juggernaut and 2 Renegade.",
  board: [
    {
      apiName: "DA_Yasuo19",
      hex: 0,
      carry: true,
      items: ["TFT_Item_InfinityEdge", "TFT_Item_SteraksGage", "TFT_Item_Bloodthirster"],
    },
    {
      apiName: "DA_Yorick19",
      hex: 1,
      items: ["TFT_Item_SpectralGauntlet", "TFT_Item_FrozenHeart", "TFT_Item_Redemption"],
    },
    { apiName: "DA_Yone19", hex: 2, items: ["TFT_Item_ThiefsGloves"] },
    { apiName: "DA_Pyke19", hex: 3, items: ["TFT_Item_GuardianAngel", "TFT_Item_UnstableConcoction"] },
    {
      apiName: "DA_Akali_TrueDamage19",
      hex: 4,
      carry: true,
      items: ["TFT_Item_JeweledGauntlet", "TFT_Item_UnstableConcoction"],
    },
    { apiName: "DA_Ekko19", hex: 5 },
    { apiName: "DA_Kennen19", hex: 6 },
    { apiName: "DA_Qiyana19", hex: 13 },
  ],
  early: [
    { apiName: "DA_Lillia19", hex: 22 },
    { apiName: "DA_Ekko19", hex: 23 },
    { apiName: "DA_Kennen19", hex: 24 },
    { apiName: "DA_Qiyana19", hex: 25 },
  ],
  augments: [
    "DA_BoxingLessons",
    "DA_TrueDamage19_PainIntoPassion",
    "DA_UpwardMobility",
    "DA_HardBargain",
    "DA_ZekesHeraldAugment",
    "DA_FighterFlightII",
  ],
  tips: [
    "On carousels and early slams, look for B.F. Sword, Giant's Belt, Sparring Gloves and Chain Vest.",
    "Favor economy and item augments, in that order.",
  ],
  updatedAt: "2026-12-15",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-gu-damage",
  },
} satisfies Comp;
