import type { Comp } from "../../types";

export default {
  slug: "set19-swiftstriker-kayle",
  name: "Swiftstriker Kayle",
  set: 19,
  tier: "A",
  playstyle: "Fast 8",
  difficulty: "Easy",
  summary:
    "A level 8 comp that rolls for Kayle. Kayle (Jeweled Gauntlet, Striker's Flail and Red Buff) carries. The board runs 3 Swiftstriker, 3 Pentakill and 3 Rock.",
  board: [
    {
      apiName: "DA_Yorick19",
      hex: 3,
      items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_GargoyleStoneplate", "TFT_Item_FrozenHeart"],
    },
    { apiName: "DA_Locke19", hex: 9, items: ["TFT_Item_ThiefsGloves"] },
    { apiName: "DA_Swain19", hex: 10 },
    { apiName: "DA_Galio19", hex: 20 },
    {
      apiName: "DA_Kayle19",
      hex: 21,
      carry: true,
      items: ["TFT_Item_JeweledGauntlet", "TFT_Item_PowerGauntlet", "TFT_Item_RapidFireCannon"],
    },
    { apiName: "DA_Mel19", hex: 22, items: ["TFT_Item_StatikkShiv", "TFT_Item_SpearOfShojin"] },
    { apiName: "DA_Bard19", hex: 23 },
    { apiName: "DA_Olaf19", hex: 27 },
  ],
  early: [
    { apiName: "DA_Renekton19", hex: 22 },
    { apiName: "DA_Zoe19", hex: 23 },
    { apiName: "DA_Kobuko19", hex: 24 },
    { apiName: "DA_Ziggs19", hex: 25, items: ["TFT_Item_JeweledGauntlet", "TFT_Item_RapidFireCannon"] },
  ],
  augments: [
    "DA_LuckyGlovesPlus",
    "DA_BandOfThievesIIPlus",
    "DA_Staffsmith",
    "DA_BandOfThievesIIPlusPlus",
    "DA_Ascension",
    "DA_SpeedyDoubleKill",
    "DA_ShimmerscaleEssence",
    "DA_TacticiansKitchen",
  ],
  tips: [
    "On carousels and early slams, look for Red Buff, Jeweled Gauntlet, Needlessly Large Rod and Chain Vest.",
    "At level 9, add Ziggs to the board.",
    "Kayle can also hold Statikk Shiv.",
    "Favor item and economy augments, in that order.",
  ],
  updatedAt: "2026-12-17",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-jazz-pentakill",
  },
} satisfies Comp;
