import type { Comp } from "../../types";

export default {
  slug: "set19-encore-ezreal",
  name: "Encore Ezreal",
  set: 19,
  tier: "C",
  playstyle: "Reroll",
  difficulty: "Medium",
  summary:
    "A 2-cost reroll comp built around three-star Ezreal. Ezreal (Infinity Edge, Blue Buff and Striker's Flail) carries alongside Lucian (Spear of Shojin, Red Buff and Last Whisper). The board runs 4 Encore, 3 Heartsteel and 2 Bodyguard.",
  board: [
    {
      apiName: "DA_Nasus19",
      hex: 3,
      star: 3,
      items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Crownguard", "TFT_Item_WarmogsArmor"],
    },
    { apiName: "DA_Galio19", hex: 16 },
    { apiName: "DA_Sett19", hex: 17 },
    { apiName: "DA_KSante19", hex: 18 },
    {
      apiName: "DA_Ezreal19",
      hex: 21,
      star: 3,
      carry: true,
      items: ["TFT_Item_InfinityEdge", "TFT_Item_BlueBuff", "TFT_Item_PowerGauntlet"],
    },
    {
      apiName: "DA_Lucian19",
      hex: 22,
      star: 3,
      carry: true,
      items: ["TFT_Item_SpearOfShojin", "TFT_Item_RapidFireCannon", "TFT_Item_LastWhisper"],
    },
    { apiName: "DA_Jhin19", hex: 26 },
    { apiName: "DA_Yuumi19", hex: 27 },
  ],
  early: [
    { apiName: "DA_Ezreal19", hex: 22, carry: true, items: ["TFT_Item_BlueBuff", "TFT_Item_InfinityEdge"] },
    { apiName: "DA_Kayn19", hex: 23 },
    { apiName: "DA_Elise19", hex: 24 },
    { apiName: "DA_Sett19", hex: 25 },
  ],
  augments: [
    "DA_CarveAPath",
    "DA_DeadlierBlades",
    "DA_PrismaticTicket",
    "DA_AllThatShimmers",
    "DA_Swordsmith",
    "DA_SwordOverflow",
    "DA_Augment19_Heartsteel_SmallSquad",
  ],
  tips: [
    "On carousels and early slams, look for Blue Buff, Infinity Edge, Gargoyle Stoneplate and B.F. Sword.",
    "At level 9, add Neeko, Varus and Taliyah to the board.",
    "Ezreal can also hold Gold Collector, Dawncore and Silvermere Dawn.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-12-15",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-lucian-ez",
  },
} satisfies Comp;
