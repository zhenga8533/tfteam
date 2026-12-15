import type { Comp } from "../../types";

export default {
  slug: "set18-hunter-sivir",
  name: "Hunter Sivir",
  set: 18,
  tier: "B",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary:
    "A level 8 comp that rolls for Sivir. Sivir (Infinity Edge, Striker's Flail and Spear of Shojin) carries. The board runs 3 Hunter, 2 Defender and 2 Fae.",
  board: [
    {
      apiName: "DA_Amumu18",
      hex: 2,
      items: ["TFT_Item_WarmogsArmor", "TFT_Item_GargoyleStoneplate", "TFT_Item_BrambleVest"],
    },
    { apiName: "DA_18_Shen", hex: 3 },
    { apiName: "DA_Vi18", hex: 4 },
    { apiName: "DA_18_Lillia", hex: 6, items: ["TFT_Item_FrozenHeart"] },
    {
      apiName: "DA_18_Sivir",
      hex: 21,
      carry: true,
      items: ["TFT_Item_InfinityEdge", "TFT_Item_PowerGauntlet", "TFT_Item_SpearOfShojin"],
    },
    { apiName: "DA_18_Tristana", hex: 23 },
    { apiName: "DA_18_Ivern", hex: 25 },
    { apiName: "DA_18_Ashe", hex: 27, items: ["TFT_Item_RapidFireCannon", "TFT_Item_LastWhisper"] },
  ],
  early: [
    { apiName: "DA_18_Shen", hex: 1 },
    { apiName: "DA_18_Leona", hex: 2 },
    { apiName: "DA_18_Camille", hex: 3 },
    { apiName: "DA_18_Akali_AD", hex: 4, items: ["TFT_Item_InfinityEdge", "TFT_Item_SpearOfShojin"] },
  ],
  augments: ["DA_18_PrimalAugmentPlus_Nidalee", "DA_Swordsmith", "DA_DeadlierBlades"],
  tips: [
    "On carousels and early slams, look for Infinity Edge, Spear of Shojin, Recurve Bow and Giant's Belt.",
    "At level 9, add Rakan to the board.",
    "Sivir can also hold Fae Emblem, Infinity Edge and Spear of Shojin.",
    "Favor economy, item and combat augments, in that order.",
  ],
  updatedAt: "2026-11-30",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-18-primal-jungle-copy",
  },
} satisfies Comp;
