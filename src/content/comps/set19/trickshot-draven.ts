import type { Comp } from "../../types";

export default {
  slug: "set19-trickshot-draven",
  name: "Trickshot Draven",
  set: 19,
  tier: "B",
  playstyle: "Reroll",
  difficulty: "Medium",
  summary:
    "A 3-cost reroll comp built around three-star Draven. Draven (Infinity Edge, Spear of Shojin and Deathblade) carries alongside Kai'Sa (Guinsoo's Rageblade, Kraken's Fury and Last Whisper). The board runs 4 Trickshot, 3 Illbeats and 3 Rock.",
  board: [
    { apiName: "DA_Illaoi19", hex: 1 },
    { apiName: "DA_Swain19", hex: 2 },
    { apiName: "DA_Olaf19", hex: 3 },
    {
      apiName: "DA_Braum19",
      hex: 4,
      star: 3,
      items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Crownguard", "TFT_Item_FrozenHeart"],
    },
    { apiName: "DA_Vayne19", hex: 21 },
    {
      apiName: "DA_Kaisa19",
      hex: 25,
      star: 3,
      carry: true,
      items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_RunaansHurricane", "TFT_Item_LastWhisper"],
    },
    {
      apiName: "DA_Draven19",
      hex: 26,
      star: 3,
      carry: true,
      items: ["TFT_Item_InfinityEdge", "TFT_Item_SpearOfShojin", "TFT_Item_Deathblade"],
    },
    { apiName: "DA_TwistedFate19", hex: 27 },
  ],
  early: [
    { apiName: "DA_Draven19", hex: 22, carry: true, items: ["TFT_Item_InfinityEdge", "TFT_Item_SpearOfShojin"] },
    { apiName: "DA_Taric19", hex: 23 },
    { apiName: "DA_Gnar19", hex: 24 },
    { apiName: "DA_Olaf19", hex: 25 },
  ],
  augments: [
    "DA_Swordsmith",
    "DA_SwordSmith1",
    "DA_SwordOverflow",
    "DA_ChampDeliveryPlus",
    "DA_FocusedFire",
    "DA_SoloPlate",
    "DA_AllThatShimmers",
    "DA_LegionOfThrees",
  ],
  tips: [
    "On carousels and early slams, look for Infinity Edge, B.F. Sword, Tear of the Goddess and Recurve Bow.",
    "At level 9, add Gnar, Gragas and Yorick to the board.",
    "Kai'Sa can also hold Titanic Hydra and Gambler's Blade.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-12-15",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-draven-kaisa",
  },
} satisfies Comp;
