import type { Comp } from "../../types";

export default {
  slug: "set19-classical-jhin",
  name: "Classical Jhin",
  set: 19,
  tier: "A",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary:
    "A level 8 comp that rolls for Jhin. Jhin (Deathblade, Infinity Edge and Last Whisper) carries. The board runs 4 Classical, 2 Arcanist and 2 Bodyguard.",
  board: [
    {
      apiName: "DA_Thresh19",
      hex: 4,
      items: ["TFT_Item_Redemption", "TFT_Item_Crownguard", "TFT_Item_GargoyleStoneplate"],
    },
    { apiName: "DA_KSante19", hex: 15 },
    { apiName: "DA_Nasus19", hex: 16 },
    { apiName: "DA_Vladimir19", hex: 17, items: ["TFT_Item_BlueBuff", "TFT_Item_Morellonomicon"] },
    { apiName: "DA_Galio19", hex: 18 },
    { apiName: "DA_Mel19", hex: 21 },
    { apiName: "DA_Lucian19", hex: 25 },
    {
      apiName: "DA_Jhin19",
      hex: 27,
      carry: true,
      items: ["TFT_Item_Deathblade", "TFT_Item_InfinityEdge", "TFT_Item_LastWhisper"],
    },
  ],
  early: [
    { apiName: "DA_Samira19", hex: 22, items: ["TFT_Item_InfinityEdge", "TFT_Item_LastWhisper"] },
    { apiName: "DA_RenataGlasc19", hex: 23 },
    { apiName: "DA_Lillia19", hex: 24 },
    { apiName: "DA_Nasus19", hex: 25, items: ["TFT_Item_GargoyleStoneplate"] },
  ],
  augments: [
    "DA_SwordSmith1",
    "DA_Swordsmith",
    "DA_SwordOverflow",
    "DA_19_VirtuososCirclet",
    "DA_Classical19_CombatAugment",
    "DA_EpicRolldown",
    "DA_DeadlierBlades",
    "DA_FocusedFire",
  ],
  tips: [
    "On carousels and early slams, look for Gargoyle Stoneplate, B.F. Sword, Sparring Gloves and Recurve Bow.",
    "Jhin can also hold Gold Collector, Fishbones and Hitmaker Emblem.",
    "Favor economy, item and combat augments, in that order.",
  ],
  updatedAt: "2026-12-15",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-jhin-flex",
  },
} satisfies Comp;
