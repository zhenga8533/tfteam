import type { Comp } from "../../types";

export default {
  slug: "set18-riftbeast-brambleback-elder-dragon",
  name: "Riftbeast Brambleback & Elder Dragon",
  set: 18,
  tier: "A",
  playstyle: "Fast 9",
  difficulty: "Medium",
  summary:
    "A level 9 comp that caps its board around Brambleback. Brambleback (Edge of Night, Quicksilver and Guinsoo's Rageblade) carries alongside Elder Dragon (Infinity Edge, Striker's Flail and Deathblade). The board runs 9 Riftbeast, 2 Brawler and 2 Invoker.",
  board: [
    { apiName: "DA_Scuttlecrab18", hex: 0 },
    {
      apiName: "DA_Brambleback18",
      hex: 1,
      carry: true,
      items: ["TFT_Item_GuardianAngel", "TFT_Item_Quicksilver", "TFT_Item_GuinsoosRageblade"],
    },
    { apiName: "DA_Taric18", hex: 2 },
    { apiName: "DA_Sentinel18", hex: 3, items: ["TFT_Item_FrozenHeart"] },
    { apiName: "DA_Krug18", hex: 4, items: ["TFT_Item_WarmogsArmor", "TFT_Item_BrambleVest", "TFT_Item_DragonsClaw"] },
    {
      apiName: "DA_18_ElderDragon",
      hex: 7,
      carry: true,
      items: ["TFT_Item_InfinityEdge", "TFT_Item_PowerGauntlet", "TFT_Item_Deathblade"],
    },
    { apiName: "DA_18_GnarSmall", hex: 8, items: ["TFT_Item_ThiefsGloves"] },
    { apiName: "DA_18_Sentry", hex: 21 },
    { apiName: "DA_Gromp18_AP", hex: 23 },
    { apiName: "DA_Murkwolf18", hex: 25 },
    { apiName: "DA_CrimsonRaptor18", hex: 27 },
  ],
  early: [
    {
      apiName: "DA_Murkwolf18",
      hex: 2,
      items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_GuardianAngel", "TFT_Item_Quicksilver"],
    },
    { apiName: "DA_Scuttlecrab18", hex: 3 },
    { apiName: "DA_18_Rakan", hex: 4 },
    { apiName: "DA_18_Sentry", hex: 24 },
  ],
  augments: [
    "DA_18_RiftbeastTraitAugment",
    "DA_Coronation",
    "DA_Swordsmith",
    "DA_GroupHugI",
    "DA_GroupHugII",
    "DA_VerticalityII",
    "DA_VerticalityIII",
    "DA_BodyguardTraining",
  ],
  tips: [
    "On carousels and early slams, look for Guinsoo's Rageblade, B.F. Sword, Chain Vest and Sparring Gloves.",
    "Favor economy, item and combat augments, in that order.",
  ],
  updatedAt: "2026-11-30",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-18-10-riftbeast",
  },
} satisfies Comp;
