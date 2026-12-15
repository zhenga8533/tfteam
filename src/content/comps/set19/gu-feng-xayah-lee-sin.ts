import type { Comp } from "../../types";

export default {
  slug: "set19-gu-feng-xayah-lee-sin",
  name: "Gu Feng Xayah & Lee Sin",
  set: 19,
  tier: "X",
  playstyle: "Fast 9",
  difficulty: "Hard",
  summary:
    "A level 9 comp that caps its board around Xayah. Xayah (Last Whisper, Spear of Shojin and Infinity Edge) carries alongside Lee Sin (Sterak's Gage, Edge of Night and Scroll of The Beast). The board runs 4 Gu Feng, 3 Manager and 2 Bodyguard.",
  board: [
    { apiName: "DA_KSante19", hex: 0 },
    { apiName: "DA_Leona19", hex: 1 },
    { apiName: "DA_DrMundo19", hex: 2 },
    {
      apiName: "DA_LeeSin19",
      hex: 3,
      carry: true,
      items: ["TFT_Item_SteraksGage", "TFT_Item_GuardianAngel", "DA_Heavenscale19_DangerousItem"],
    },
    {
      apiName: "DA_Wukong19",
      hex: 4,
      items: ["TFT_Item_WarmogsArmor", "TFT_Item_BrambleVest", "TFT_Item_DragonsClaw"],
    },
    { apiName: "DA_MissFortune19", hex: 21 },
    { apiName: "DA_Alune19", hex: 25 },
    { apiName: "DA_Janna19", hex: 26, items: ["TFT_Item_SpearOfShojin", "TFT_Item_Morellonomicon"] },
    {
      apiName: "DA_Xayah19",
      hex: 27,
      carry: true,
      items: ["TFT_Item_LastWhisper", "TFT_Item_SpearOfShojin", "TFT_Item_InfinityEdge"],
    },
  ],
  early: [
    { apiName: "DA_Ezreal19", hex: 22, items: ["TFT_Item_SpearOfShojin", "TFT_Item_InfinityEdge"] },
    { apiName: "DA_Sett19", hex: 23 },
    { apiName: "DA_Elise19", hex: 24 },
    { apiName: "DA_Lucian19", hex: 25 },
  ],
  augments: [
    "DA_Heavenscale19_TheImmortalJourney",
    "DA_AllThatShimmers",
    "DA_BodyguardTraining",
    "DA_EpicRolldown",
    "DA_AdvancedLoanPlus",
    "DA_AugmentedPower",
    "DA_BoosterPackPlusPlus",
    "DA_SwordOverflow",
  ],
  tips: [
    "On carousels and early slams, look for Spear of Shojin, Infinity Edge, Giant's Belt and Chain Vest.",
    "At level 9, add Rell, Malzahar and Alistar to the board.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-12-15",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-gu-feng",
  },
} satisfies Comp;
