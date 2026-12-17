import type { Comp } from "../../types";

export default {
  slug: "set19-ionic-spark-jinx",
  name: "Ionic Spark Jinx",
  set: 19,
  tier: "B",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary:
    "A level 8 comp that rolls for Jinx. Jinx (Last Whisper, Infinity Edge and Guinsoo's Rageblade) carries alongside Yuumi (Blue Buff, Jeweled Gauntlet and Striker's Flail). The board runs 3 Jazz, 3 Ionic Spark and 2 Arcanist.",
  board: [
    { apiName: "DA_Galio19", hex: 1 },
    { apiName: "DA_Annie19", hex: 2 },
    { apiName: "DA_Braum19", hex: 3 },
    {
      apiName: "DA_Shyvana19",
      hex: 4,
      items: ["TFT_Item_Crownguard", "TFT_Item_FrozenHeart", "TFT_Item_GargoyleStoneplate"],
    },
    {
      apiName: "DA_Yuumi19",
      hex: 21,
      carry: true,
      items: ["TFT_Item_BlueBuff", "TFT_Item_JeweledGauntlet", "TFT_Item_PowerGauntlet"],
    },
    { apiName: "DA_Mel19", hex: 23, items: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon"] },
    { apiName: "DA_Lucian19", hex: 25 },
    { apiName: "DA_Smeech19", hex: 26, items: ["TFT_Item_SteraksGage", "TFT_Item_Bloodthirster"] },
    {
      apiName: "DA_Jinx19",
      hex: 27,
      carry: true,
      items: ["TFT_Item_LastWhisper", "TFT_Item_InfinityEdge", "TFT_Item_GuinsoosRageblade"],
    },
  ],
  early: [
    { apiName: "DA_Renekton19", hex: 22 },
    { apiName: "DA_Zoe19", hex: 23, items: ["TFT_Item_BlueBuff", "TFT_Item_JeweledGauntlet"] },
    { apiName: "DA_Annie19", hex: 24 },
    { apiName: "DA_Taric19", hex: 25 },
  ],
  augments: [
    "DA_ClutteredMind",
    "DA_PatientStudy",
    "DA_AllThatShimmers",
    "DA_DuoQueue",
    "DA_BuriedTreasuresIII",
    "DA_SmallGrabBag",
    "DA_EpicRolldown",
    "DA_CommerceCore",
  ],
  tips: [
    "On carousels and early slams, look for Blue Buff, Gargoyle Stoneplate, Needlessly Large Rod and Sparring Gloves.",
    "At level 9, add Alistar, Thresh and Vi to the board.",
    "Favor economy, item and combat augments, in that order.",
  ],
  updatedAt: "2026-12-17",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-ionic-spazz",
  },
} satisfies Comp;
