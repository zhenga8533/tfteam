import type { Comp } from "../../types";

export default {
  slug: "set19-gu-feng-xayah",
  name: "Gu Feng Xayah",
  set: 19,
  tier: "B",
  playstyle: "Fast 8",
  difficulty: "Hard",
  summary:
    "A level 8 comp that rolls for Xayah. Xayah (Blue Buff, Infinity Edge and Striker's Flail) carries alongside Yuumi (Morellonomicon, Spear of Shojin and Void Staff). The board runs 3 Jazz, 2 Encore and 2 Frontman.",
  board: [
    {
      apiName: "DA_Wukong19",
      hex: 2,
      items: ["TFT_Item_WarmogsArmor", "TFT_Item_FrozenHeart", "TFT_Item_GargoyleStoneplate"],
    },
    { apiName: "DA_Illaoi19", hex: 3 },
    { apiName: "DA_Galio19", hex: 4 },
    { apiName: "DA_Rell19", hex: 5 },
    {
      apiName: "DA_Xayah19",
      hex: 21,
      carry: true,
      items: ["TFT_Item_BlueBuff", "TFT_Item_InfinityEdge", "TFT_Item_PowerGauntlet"],
    },
    { apiName: "DA_Lucian19", hex: 22, items: ["TFT_Item_LastWhisper"] },
    {
      apiName: "DA_Yuumi19",
      hex: 24,
      carry: true,
      items: ["TFT_Item_Morellonomicon", "TFT_Item_SpearOfShojin", "TFT_Item_StatikkShiv"],
    },
    { apiName: "DA_Smeech19", hex: 26 },
    { apiName: "DA_Yone19", hex: 27 },
  ],
  early: [
    { apiName: "DA_Samira19", hex: 22, items: ["TFT_Item_SpearOfShojin", "TFT_Item_InfinityEdge"] },
    { apiName: "DA_Jax19", hex: 23 },
    { apiName: "DA_Gnar19", hex: 24 },
    { apiName: "DA_Nasus19", hex: 25 },
  ],
  augments: [
    "DA_AllThatShimmers",
    "DA_BodyguardTraining",
    "DA_EpicRolldown",
    "DA_AugmentedPower",
    "DA_BoosterPackPlusPlus",
    "DA_SwordOverflow",
    "DA_CarveAPath",
    "DA_PromisedProtection",
  ],
  tips: [
    "On carousels and early slams, look for Infinity Edge, Tear of the Goddess, Giant's Belt and Chain Vest.",
    "At level 9, add Thresh, Jhin and Jinx to the board.",
    "Xayah can also hold Blue Buff, Infinity Edge and Striker's Flail.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-12-17",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-xayah-flex",
  },
} satisfies Comp;
