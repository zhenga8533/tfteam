import type { Comp } from "../../types";

export default {
  slug: "set18-riftbeast-brambleback",
  name: "Riftbeast Brambleback",
  set: 18,
  tier: "A",
  playstyle: "Fast 9",
  difficulty: "Medium",
  summary:
    "A level 9 comp that caps its board around Brambleback. Brambleback (Guinsoo's Rageblade, Edge of Night and Quicksilver) carries alongside Elder Dragon (Infinity Edge, Last Whisper and Sterak's Gage). The board runs 6 Riftbeast, 2 Brawler and 2 Invoker.",
  board: [
    {
      apiName: "DA_Krug18",
      hex: 3,
      star: 3,
      items: ["TFT_Item_WarmogsArmor", "TFT_Item_Redemption", "TFT_Item_GargoyleStoneplate"],
    },
    { apiName: "DA_Murkwolf18", hex: 14 },
    {
      apiName: "DA_18_ElderDragon",
      hex: 15,
      carry: true,
      items: ["TFT_Item_InfinityEdge", "TFT_Item_LastWhisper", "TFT_Item_SteraksGage"],
    },
    { apiName: "DA_18_GnarSmall", hex: 17 },
    { apiName: "DA_Taric18", hex: 18 },
    { apiName: "DA_Sentinel18", hex: 19 },
    {
      apiName: "DA_Brambleback18",
      hex: 21,
      carry: true,
      items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_GuardianAngel", "TFT_Item_Quicksilver"],
    },
    { apiName: "DA_18_Sentry", hex: 22 },
  ],
  early: [
    { apiName: "DA_Scuttlecrab18", hex: 2 },
    { apiName: "DA_18_Yorick", hex: 3 },
    { apiName: "DA_Murkwolf18", hex: 4, items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_GuardianAngel"] },
    { apiName: "DA_18_Sentry", hex: 24 },
  ],
  augments: [
    "DA_18_RiftbeastTraitAugment",
    "DA_BodyguardTraining",
    "DA_VerticalityII",
    "DA_VerticalityIII",
    "DA_ComebackStory",
    "DA_FrontlineFoundation",
    "DA_GroupHugI",
    "DA_GroupHugII",
  ],
  tips: [
    "On carousels and early slams, look for Guinsoo's Rageblade, Edge of Night, Giant's Belt and Sparring Gloves.",
    "At level 9, add Rakan and Sett to the board.",
    "Krug can also hold Vanguard Emblem.",
    "Sentinel can also hold Brawler Emblem and Juggernaut Emblem.",
    "Favor item, combat and economy augments, in that order.",
  ],
  updatedAt: "2026-11-30",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-18-tempo-riftbeast",
  },
} satisfies Comp;
