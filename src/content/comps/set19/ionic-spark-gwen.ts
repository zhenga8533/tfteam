import type { Comp } from "../../types";

export default {
  slug: "set19-ionic-spark-gwen",
  name: "Ionic Spark Gwen",
  set: 19,
  tier: "B",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary:
    "A level 8 comp that rolls for Gwen. Gwen (Morellonomicon, Jeweled Gauntlet and Hand Of Justice) carries alongside Jinx (Guinsoo's Rageblade, Last Whisper and Infinity Edge). The board runs 7 Ionic Spark, 2 Bodyguard and 2 Frontman.",
  board: [
    {
      apiName: "DA_Shyvana19",
      hex: 3,
      items: ["TFT_Item_Redemption", "TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption"],
    },
    { apiName: "DA_Tibbers19", hex: 9 },
    { apiName: "DA_KSante19", hex: 10 },
    { apiName: "DA_Elise19", hex: 16 },
    {
      apiName: "DA_Gwen19",
      hex: 17,
      carry: true,
      items: ["TFT_Item_Morellonomicon", "TFT_Item_JeweledGauntlet", "TFT_Item_UnstableConcoction"],
    },
    { apiName: "DA_Annie19", hex: 18 },
    {
      apiName: "DA_Jinx19",
      hex: 21,
      carry: true,
      items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_LastWhisper", "TFT_Item_InfinityEdge"],
    },
    { apiName: "DA_MissFortune19", hex: 23 },
    { apiName: "DA_Aurora19", hex: 27 },
  ],
  early: [
    { apiName: "DA_Annie19", hex: 22 },
    { apiName: "DA_Elise19", hex: 23, items: ["TFT_Item_GargoyleStoneplate"] },
    { apiName: "DA_Sett19", hex: 24 },
    { apiName: "DA_Yunara19", hex: 25, items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_InfinityEdge"] },
  ],
  augments: [
    "DA_IonicSpark19_LightUpTheSky",
    "DA_VerticalityII",
    "DA_AllThatShimmers",
    "DA_BuriedTreasuresIII",
    "DA_SpreadingRootsPlus",
    "DA_SpiritOfRedemption",
    "DA_IonicSpark19_OurHeartsAligned",
    "DA_19_IonicSparkCrown",
  ],
  tips: [
    "On carousels and early slams, look for Guinsoo's Rageblade, B.F. Sword, Sparring Gloves and Giant's Belt.",
    "At level 9, add Rell, Nunu & Willump and Vi to the board.",
    "Favor economy, item and combat augments, in that order.",
  ],
  updatedAt: "2026-12-17",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-ionic-spark",
  },
} satisfies Comp;
