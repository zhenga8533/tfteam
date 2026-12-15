import type { Comp } from "../../types";

export default {
  slug: "set19-jazz-bard",
  name: "Jazz Bard",
  set: 19,
  tier: "C",
  playstyle: "Reroll",
  difficulty: "Easy",
  summary:
    "A 3-cost reroll comp built around three-star Bard. Bard (Jeweled Gauntlet, Striker's Flail and Nashor's Tooth) carries. The board runs 2 Arcanist, 2 Bodyguard and 2 Frontman.",
  board: [
    {
      apiName: "DA_Amumu19",
      hex: 3,
      star: 3,
      items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Crownguard", "TFT_Item_Redemption"],
    },
    { apiName: "DA_KSante19", hex: 15 },
    { apiName: "DA_Galio19", hex: 16 },
    { apiName: "DA_Swain19", hex: 17 },
    { apiName: "DA_Jax19", hex: 18 },
    {
      apiName: "DA_Bard19",
      hex: 21,
      star: 3,
      carry: true,
      items: ["TFT_Item_JeweledGauntlet", "TFT_Item_PowerGauntlet", "TFT_Item_Leviathan"],
    },
    { apiName: "DA_Mel19", hex: 23, items: ["TFT_Item_Morellonomicon", "TFT_Item_StatikkShiv"] },
  ],
  early: [
    { apiName: "DA_Bard19", hex: 22, carry: true, items: ["TFT_Item_JeweledGauntlet", "TFT_Item_Leviathan"] },
    { apiName: "DA_Yunara19", hex: 23 },
    { apiName: "DA_Sett19", hex: 24 },
    { apiName: "DA_Elise19", hex: 25, items: ["TFT_Item_GargoyleStoneplate"] },
  ],
  augments: [
    "DA_LegionOfThrees",
    "DA_Jazz19_DigOnThis",
    "DA_19_JazzCirclet",
    "DA_SoloPlate",
    "DA_FighterApprentice",
    "DA_HeroicGrabBagPlusPlus",
    "DA_PrismaticTicket",
    "DA_ChampDeliveryPlus",
  ],
  tips: [
    "On carousels and early slams, look for Jeweled Gauntlet, Nashor's Tooth, Gargoyle Stoneplate and Giant's Belt.",
    "At level 9, add Vi to the board.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-12-15",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-sad-sax",
  },
} satisfies Comp;
