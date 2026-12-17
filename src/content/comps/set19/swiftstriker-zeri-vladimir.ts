import type { Comp } from "../../types";

export default {
  slug: "set19-swiftstriker-zeri-vladimir",
  name: "Swiftstriker Zeri & Vladimir",
  set: 19,
  tier: "B",
  playstyle: "Fast 9",
  difficulty: "Hard",
  summary:
    "A level 9 comp that caps its board around Zeri. Zeri (Spear of Shojin, Infinity Edge and Last Whisper) carries alongside Vladimir (Blue Buff, Morellonomicon and Jeweled Gauntlet). The board runs 3 Jazz, 2 Arcanist and 2 Bodyguard.",
  board: [
    {
      apiName: "DA_Rell19",
      hex: 1,
      items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Crownguard", "TFT_Item_FrozenHeart"],
    },
    { apiName: "DA_Smeech19", hex: 2, items: ["TFT_Item_Bloodthirster", "TFT_Item_SteraksGage"] },
    { apiName: "DA_Swain19", hex: 3 },
    { apiName: "DA_Galio19", hex: 4 },
    { apiName: "DA_Nasus19", hex: 5 },
    { apiName: "DA_KSante19", hex: 6 },
    {
      apiName: "DA_Vladimir19",
      hex: 17,
      carry: true,
      items: ["TFT_Item_BlueBuff", "TFT_Item_Morellonomicon", "TFT_Item_JeweledGauntlet"],
    },
    {
      apiName: "DA_Zeri19",
      hex: 21,
      carry: true,
      items: ["TFT_Item_SpearOfShojin", "TFT_Item_InfinityEdge", "TFT_Item_LastWhisper"],
    },
    { apiName: "DA_Bard19", hex: 27 },
  ],
  early: [
    { apiName: "DA_Renekton19", hex: 22 },
    { apiName: "DA_Zoe19", hex: 23, items: ["TFT_Item_BlueBuff", "TFT_Item_JeweledGauntlet"] },
    { apiName: "DA_Taric19", hex: 24 },
    { apiName: "DA_Annie19", hex: 25 },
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
    "On carousels and early slams, look for Blue Buff, Needlessly Large Rod, Sparring Gloves and Giant's Belt.",
    "At level 9, add Mel and Thresh to the board.",
    "Zeri can also hold 2× Spear of Shojin and Infinity Edge.",
    "Favor economy, item and combat augments, in that order.",
  ],
  updatedAt: "2026-12-17",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-vlad-romance",
  },
} satisfies Comp;
