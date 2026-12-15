import type { Comp } from "../../types";

export default {
  slug: "set19-beach-pop-ashe",
  name: "Beach Pop Ashe",
  set: 19,
  tier: "A",
  playstyle: "Reroll",
  difficulty: "Medium",
  summary:
    "A 2-cost reroll comp built around three-star Ashe. Ashe (Deathblade, Last Whisper and Infinity Edge) carries alongside Lulu (Spear of Shojin, Archangel's Staff and Blue Buff). The board runs 3 Beach Pop, 2 Arcanist and 2 Choreographer.",
  board: [
    {
      apiName: "DA_Annie19",
      hex: 3,
      star: 3,
      items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Crownguard", "TFT_Item_GargoyleStoneplate"],
    },
    { apiName: "DA_Taric19", hex: 8 },
    { apiName: "DA_Syndra19", hex: 14 },
    {
      apiName: "DA_Ashe19",
      hex: 21,
      star: 3,
      carry: true,
      items: ["TFT_Item_Deathblade", "TFT_Item_LastWhisper", "TFT_Item_InfinityEdge"],
    },
    {
      apiName: "DA_Lulu19",
      hex: 22,
      star: 3,
      carry: true,
      items: ["TFT_Item_SpearOfShojin", "TFT_Item_ArchangelsStaff", "TFT_Item_BlueBuff"],
    },
    { apiName: "DA_Ziggs19", hex: 27 },
  ],
  early: [
    { apiName: "DA_Ziggs19", hex: 22 },
    { apiName: "DA_Ashe19", hex: 23, carry: true, items: ["TFT_Item_LastWhisper"] },
    { apiName: "DA_Annie19", hex: 24, items: ["TFT_Item_GargoyleStoneplate"] },
    { apiName: "DA_Lulu19", hex: 25, carry: true },
  ],
  augments: [
    "DA_Swiftstriker19_DeathByAThousandCuts",
    "DA_TradeSector",
    "DA_CyberneticUplink_Gold",
    "DA_SeraphimsStaff",
    "DA_AllThatShimmers",
    "DA_PrismaticTicket",
    "DA_SoloPlate",
    "DA_CarveAPath",
  ],
  tips: [
    "On carousels and early slams, look for Gargoyle Stoneplate, Last Whisper, B.F. Sword and Sparring Gloves.",
    "At level 9, add Braum to the board.",
    "Ashe can also hold Choreographer Emblem.",
    "Ashe can also hold Gold Collector, Gambler's Blade and Flickerblades.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-12-15",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-ashe-lulu",
  },
} satisfies Comp;
