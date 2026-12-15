import type { Comp } from "../../types";

export default {
  slug: "set19-swiftstriker-zeri",
  name: "Swiftstriker Zeri",
  set: 19,
  tier: "A",
  playstyle: "Fast 9",
  difficulty: "Hard",
  summary:
    "A level 9 comp that caps its board around Zeri. Zeri (Spear of Shojin, Infinity Edge and Last Whisper) carries alongside Nunu & Willump (Morellonomicon, Ionic Spark and Adaptive Helm). The board runs 3 Jazz, 3 Swiftstriker and 2 Bodyguard.",
  board: [
    { apiName: "DA_Galio19", hex: 1 },
    { apiName: "DA_Smeech19", hex: 2 },
    { apiName: "DA_Leona19", hex: 3 },
    { apiName: "DA_Vi19", hex: 4, items: ["TFT_Item_SteraksGage", "TFT_Item_Bloodthirster"] },
    {
      apiName: "DA_DrMundo19",
      hex: 5,
      items: ["TFT_Item_WarmogsArmor", "TFT_Item_DragonsClaw", "TFT_Item_BrambleVest"],
    },
    { apiName: "DA_Jax19", hex: 7 },
    {
      apiName: "DA_Nunu19",
      hex: 13,
      carry: true,
      items: ["TFT_Item_Morellonomicon", "TFT_Item_IonicSpark", "TFT_Item_AdaptiveHelm"],
    },
    { apiName: "DA_Bard19", hex: 21 },
    {
      apiName: "DA_Zeri19",
      hex: 27,
      carry: true,
      items: ["TFT_Item_SpearOfShojin", "TFT_Item_InfinityEdge", "TFT_Item_LastWhisper"],
    },
  ],
  early: [
    { apiName: "DA_Ezreal19", hex: 22, items: ["TFT_Item_SpearOfShojin", "TFT_Item_InfinityEdge"] },
    { apiName: "DA_Sett19", hex: 23 },
    { apiName: "DA_Elise19", hex: 24 },
    { apiName: "DA_Lucian19", hex: 25 },
  ],
  augments: [
    "DA_CarveAPath",
    "DA_LuxurySubscription",
    "DA_BirthdayReunion",
    "DA_BirthdayPresent",
    "DA_LateGameSpecialist",
    "DA_LateGameScaling",
    "DA_DuoQueue",
    "DA_LevelUp",
  ],
  tips: [
    "On carousels and early slams, look for Spear of Shojin, B.F. Sword, Sparring Gloves and Recurve Bow.",
    "At level 9, add Gragas, Alistar and Rakan to the board.",
    "Zeri can also hold 2× Spear of Shojin and Infinity Edge.",
    "Favor economy, item and combat augments, in that order.",
  ],
  updatedAt: "2026-12-15",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-goth-baddie",
  },
} satisfies Comp;
