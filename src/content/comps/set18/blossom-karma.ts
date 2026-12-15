import type { Comp } from "../../types";

export default {
  slug: "set18-blossom-karma",
  name: "Blossom Karma",
  set: 18,
  tier: "A",
  playstyle: "Reroll",
  difficulty: "Medium",
  summary:
    "A 2-cost reroll comp built around three-star Karma. Karma (Blue Buff, Rabadon's Deathcap and Jeweled Gauntlet) carries alongside Yunara (Deathblade, Spear of Shojin and Last Whisper). The board runs 3 Solar, 3 Blossom and 2 Executioner.",
  board: [
    {
      apiName: "DA_18_Sejuani",
      hex: 4,
      star: 3,
      items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_GargoyleStoneplate"],
    },
    { apiName: "DA_18_Leona", hex: 15, star: 3 },
    { apiName: "DA_18_Yorick", hex: 16, star: 3 },
    {
      apiName: "DA_18_Yunara",
      hex: 20,
      star: 3,
      carry: true,
      items: ["TFT_Item_Deathblade", "TFT_Item_SpearOfShojin", "TFT_Item_LastWhisper"],
    },
    { apiName: "DA_18_Azir", hex: 21 },
    { apiName: "DA_18_Kayle", hex: 23 },
    { apiName: "DA_18_LeBlanc", hex: 26, items: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon"] },
    {
      apiName: "DA_Karma18",
      hex: 27,
      star: 3,
      carry: true,
      items: ["TFT_Item_BlueBuff", "TFT_Item_RabadonsDeathcap", "TFT_Item_JeweledGauntlet"],
    },
  ],
  early: [
    { apiName: "DA_18_Yorick", hex: 3, items: ["TFT_Item_GargoyleStoneplate"] },
    { apiName: "DA_18_LeBlanc", hex: 23 },
    { apiName: "DA_Karma18", hex: 24, carry: true, items: ["TFT_Item_JeweledGauntlet"] },
    { apiName: "DA_18_Yunara", hex: 25, carry: true },
  ],
  augments: [
    "DA_SwordOverflow",
    "DA_SoloPlate",
    "DA_PandorasBench",
    "DA_PrismaticTicket",
    "DA_18_WispRebatePlusPlus",
    "DA_Hustler",
  ],
  tips: [
    "On carousels and early slams, look for Jeweled Gauntlet, Gargoyle Stoneplate, Tear of the Goddess and Recurve Bow.",
    "At level 9, add Fiddlesticks and Soraka to the board.",
    "Karma can also hold Eternal Pact and Executioner Emblem.",
    "Yunara can also hold Dawncore, Spear of Shojin and Deathblade.",
    "Favor economy, item and combat augments, in that order.",
  ],
  updatedAt: "2026-11-30",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-18-solara-yunara",
  },
} satisfies Comp;
