import type { Comp } from "../../types";

export default {
  slug: "set19-bodyguard-evelynn",
  name: "Bodyguard Evelynn",
  set: 19,
  tier: "B",
  playstyle: "Reroll",
  difficulty: "Easy",
  summary:
    "A 1-cost reroll comp built around three-star Evelynn. Evelynn (Jeweled Gauntlet, Striker's Flail and Rabadon's Deathcap) carries alongside Seraphine (Void Staff, Morellonomicon and Spear of Shojin). The board runs 2 Bodyguard, 2 Juggernaut and 2 Prodigy.",
  board: [
    {
      apiName: "DA_Evelynn19",
      hex: 0,
      star: 3,
      carry: true,
      items: ["TFT_Item_JeweledGauntlet", "TFT_Item_PowerGauntlet", "TFT_Item_RabadonsDeathcap"],
    },
    {
      apiName: "DA_Gragas19",
      hex: 2,
      star: 3,
      items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_Crownguard"],
    },
    { apiName: "DA_Leona19", hex: 3 },
    { apiName: "DA_Ekko19", hex: 4 },
    { apiName: "DA_Lillia19", hex: 5, star: 3 },
    { apiName: "DA_Neeko19", hex: 21, star: 3 },
    {
      apiName: "DA_Seraphine19_Indie",
      hex: 22,
      star: 3,
      carry: true,
      items: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon", "TFT_Item_SpearOfShojin"],
    },
    { apiName: "DA_Kaisa19", hex: 23 },
  ],
  early: [
    { apiName: "DA_Seraphine19_Indie", hex: 22, carry: true },
    { apiName: "DA_Lillia19", hex: 23 },
    { apiName: "DA_Kennen19", hex: 24 },
    { apiName: "DA_Neeko19", hex: 25, items: ["TFT_Item_SpearOfShojin", "TFT_Item_JeweledGauntlet"] },
  ],
  augments: [
    "DA_DeadlierCaps",
    "DA_PrismaticTicket",
    "DA_PandorasBench",
    "DA_KDA19_StarPower",
    "DA_ChaliceOfPowerAugment",
    "DA_Staffsmith",
    "DA_StaffSmith1",
    "DA_NoScoutNoPivot",
  ],
  tips: [
    "On carousels and early slams, look for Spear of Shojin, Jeweled Gauntlet, Gargoyle Stoneplate and Tear of the Goddess.",
    "Seraphine can also hold K/DA Emblem.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-12-17",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-kda-reroll",
  },
} satisfies Comp;
