import type { Comp } from "../../types";

export default {
  slug: "set19-heartsteel-yone",
  name: "Heartsteel Yone",
  set: 19,
  tier: "B",
  playstyle: "Fast 8",
  difficulty: "Easy",
  summary:
    "A level 8 comp that rolls for Yone. Yone (Infinity Edge, Hand Of Justice and Edge of Night) carries alongside Aphelios (Guinsoo's Rageblade, Kraken's Fury and Last Whisper). The board runs 7 Heartsteel, 3 Manager and 2 Bodyguard.",
  board: [
    {
      apiName: "DA_Leona19",
      hex: 4,
      items: ["DA_Heartsteel19_Emblem", "TFT_Item_WarmogsArmor", "TFT_Item_GargoyleStoneplate"],
    },
    { apiName: "DA_KSante19", hex: 20 },
    { apiName: "DA_Sett19", hex: 21 },
    { apiName: "DA_Neeko19", hex: 22 },
    { apiName: "DA_Kayn19", hex: 23 },
    { apiName: "DA_DrMundo19", hex: 24 },
    {
      apiName: "DA_Alune19",
      hex: 25,
      carry: true,
      items: ["TFT_Item_BlueBuff", "TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon"],
    },
    {
      apiName: "DA_Yone19",
      hex: 26,
      carry: true,
      items: ["TFT_Item_InfinityEdge", "TFT_Item_UnstableConcoction", "TFT_Item_GuardianAngel"],
    },
    {
      apiName: "DA_Aphelios19",
      hex: 27,
      carry: true,
      items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_RunaansHurricane", "TFT_Item_LastWhisper"],
    },
  ],
  early: [
    { apiName: "DA_Ezreal19", hex: 22 },
    { apiName: "DA_Sett19", hex: 23 },
    { apiName: "DA_Elise19", hex: 24 },
    { apiName: "DA_Kayn19", hex: 25, items: ["TFT_Item_InfinityEdge", "TFT_Item_GuinsoosRageblade"] },
  ],
  augments: [
    "DA_19_HeartsteelCirclet",
    "DA_19_HeartsteelCrown",
    "DA_VerticalityI",
    "DA_Augment19_Heartsteel_BigSolo",
    "DA_CyberneticImplants_Gold",
    "DA_BuriedTreasuresIII",
    "DA_BodyguardTraining",
    "DA_ZZRotAugment",
  ],
  tips: [
    "On carousels and early slams, look for Infinity Edge, Gargoyle Stoneplate, Sparring Gloves and B.F. Sword.",
    "At level 9, add Ezreal to the board.",
    "Aphelios can also hold Gold Collector.",
    "Leona can also hold Frontman Emblem.",
    "Favor item and economy augments, in that order.",
  ],
  updatedAt: "2026-12-15",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-heartsteel",
  },
} satisfies Comp;
