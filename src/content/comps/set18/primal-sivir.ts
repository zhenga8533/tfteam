import type { Comp } from "../../types";

export default {
  slug: "set18-primal-sivir",
  name: "Primal Sivir",
  set: 18,
  tier: "B",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary:
    "A level 8 comp that rolls for Sivir. Sivir (Infinity Edge, Deathblade and Blue Buff) carries alongside Nidalee (Sterak's Gage, Bloodthirster and Edge of Night). The board runs 2 Adaptor, 2 Defender and 2 Fae.",
  board: [
    { apiName: "DA_18_Lillia", hex: 0, items: ["TFT_Item_FrozenHeart", "TFT_Item_FrozenHeart"] },
    { apiName: "DA_18_Rakan", hex: 1 },
    { apiName: "DA_18_Shen", hex: 2 },
    { apiName: "DA_Sentinel18", hex: 3 },
    {
      apiName: "DA_Amumu18",
      hex: 4,
      items: ["TFT_Item_WarmogsArmor", "TFT_Item_Redemption", "TFT_Item_GargoyleStoneplate"],
    },
    {
      apiName: "DA_Nidalee18_AP",
      hex: 20,
      carry: true,
      items: ["TFT_Item_SteraksGage", "TFT_Item_Bloodthirster", "TFT_Item_GuardianAngel"],
    },
    { apiName: "DA_KogMaw18_AD", hex: 26 },
    {
      apiName: "DA_18_Sivir",
      hex: 27,
      carry: true,
      items: ["TFT_Item_InfinityEdge", "TFT_Item_Deathblade", "TFT_Item_BlueBuff"],
    },
  ],
  early: [
    { apiName: "DA_Scuttlecrab18", hex: 2 },
    { apiName: "DA_18_Yorick", hex: 3 },
    { apiName: "DA_Gromp18_AP", hex: 23 },
    { apiName: "DA_Cinderling18", hex: 24, items: ["TFT_Item_BlueBuff", "TFT_Item_InfinityEdge"] },
  ],
  augments: [
    "DA_Swordsmith",
    "DA_SwordOverflow",
    "DA_CyberneticImplants_Gold",
    "DA_BoxingLessons",
    "DA_BronzeForLifeII",
    "DA_BronzeForLifeI",
  ],
  tips: [
    "On carousels and early slams, look for Blue Buff, Infinity Edge, Chain Vest and B.F. Sword.",
    "At level 9, add Tristana and Taric to the board.",
    "Sivir can also hold Fae Emblem.",
    "Nidalee can also hold Hunter Emblem, Silvermere Dawn and Blue Buff.",
    "Favor economy, item and combat augments, in that order.",
  ],
  updatedAt: "2026-11-30",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-18-primal-hunters",
  },
} satisfies Comp;
