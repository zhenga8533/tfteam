import type { Comp } from "../../types";

export default {
  slug: "set19-heartsteel-sett",
  name: "Heartsteel Sett",
  set: 19,
  tier: "X",
  playstyle: "Reroll",
  difficulty: "Easy",
  summary:
    "A 1-cost reroll comp built around three-star Sett. Sett (Infinity Edge, Hand Of Justice and Striker's Flail) carries alongside Aphelios (Guinsoo's Rageblade, Last Whisper and Red Buff). The board runs 7 Heartsteel, 2 Bodyguard and 2 Manager.",
  board: [
    { apiName: "DA_KSante19", hex: 2 },
    { apiName: "DA_Kayn19", hex: 3 },
    { apiName: "DA_Yone19", hex: 4 },
    {
      apiName: "DA_Leona19",
      hex: 5,
      items: ["TFT_Item_FrozenHeart", "TFT_Item_Crownguard", "TFT_Item_GargoyleStoneplate"],
    },
    { apiName: "DA_Alune19", hex: 21 },
    { apiName: "DA_Ezreal19", hex: 25 },
    {
      apiName: "DA_Aphelios19",
      hex: 26,
      carry: true,
      items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_LastWhisper", "TFT_Item_RapidFireCannon"],
    },
    {
      apiName: "DA_Sett19",
      hex: 27,
      star: 3,
      carry: true,
      items: ["TFT_Item_InfinityEdge", "TFT_Item_UnstableConcoction", "TFT_Item_PowerGauntlet"],
    },
  ],
  early: [
    { apiName: "DA_Elise19", hex: 22 },
    { apiName: "DA_Sett19", hex: 23, carry: true, items: ["TFT_Item_InfinityEdge", "TFT_Item_UnstableConcoction"] },
    { apiName: "DA_Kayn19", hex: 24 },
    { apiName: "DA_Ezreal19", hex: 25 },
  ],
  augments: [
    "DA_Sett19_HeroAugment",
    "DA_MissedConnections",
    "DA_VerticalityIII",
    "DA_19_HeartsteelCirclet",
    "DA_Augment19_Heartsteel_BigSolo",
    "DA_MarksmanApprentice",
    "DA_UrfsGrabBag",
    "DA_ItsMeBaby",
  ],
  tips: [
    "On carousels and early slams, look for Infinity Edge, Hand Of Justice, Giant's Belt and Sparring Gloves.",
    "At level 9, add Dr. Mundo to the board.",
    "Sett can also hold Infinity Edge, Silvermere Dawn and Blue Buff.",
    "Favor item and economy augments, in that order.",
  ],
  updatedAt: "2026-12-15",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-punch-line-sett",
  },
} satisfies Comp;
