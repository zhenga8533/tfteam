import type { Comp } from "../../types";

export default {
  slug: "set19-swiftstriker-ashe",
  name: "Swiftstriker Ashe",
  set: 19,
  tier: "C",
  playstyle: "Reroll",
  difficulty: "Medium",
  summary:
    "A 2-cost reroll comp built around three-star Ashe. Ashe (Deathblade, Last Whisper and Infinity Edge) carries alongside Jax (Bloodthirster, Spear of Shojin and Titan's Resolve). The board runs 3 Swiftstriker, 3 Beach Pop and 2 Bodyguard.",
  board: [
    { apiName: "DA_Galio19", hex: 11 },
    {
      apiName: "DA_Renekton19",
      hex: 12,
      star: 3,
      items: ["TFT_Item_Redemption", "TFT_Item_WarmogsArmor", "TFT_Item_RedBuff"],
    },
    { apiName: "DA_KSante19", hex: 14 },
    { apiName: "DA_Vi19", hex: 18 },
    {
      apiName: "DA_Jax19",
      hex: 20,
      star: 3,
      carry: true,
      items: ["TFT_Item_Bloodthirster", "TFT_Item_SpearOfShojin", "TFT_Item_TitansResolve"],
    },
    { apiName: "DA_Bard19", hex: 21 },
    { apiName: "DA_Zac19", hex: 25 },
    {
      apiName: "DA_Ashe19",
      hex: 26,
      carry: true,
      items: ["TFT_Item_Deathblade", "TFT_Item_LastWhisper", "TFT_Item_InfinityEdge"],
    },
  ],
  early: [
    { apiName: "DA_Ashe19", hex: 22, carry: true, items: ["TFT_Item_InfinityEdge", "TFT_Item_LastWhisper"] },
    { apiName: "DA_Yunara19", hex: 23 },
    { apiName: "DA_Taric19", hex: 24 },
    { apiName: "DA_Renekton19", hex: 25 },
  ],
  augments: [
    "DA_CarveAPath",
    "DA_MarksmanApprentice",
    "DA_Swordsmith",
    "DA_SwordSmith1",
    "DA_SwordOverflow",
    "DA_Swiftstriker19_DeathByAThousandCuts",
    "DA_StatsOnStatsII",
    "DA_TradeSector",
  ],
  tips: [
    "On carousels and early slams, look for B.F. Sword, Sparring Gloves, Recurve Bow and Giant's Belt.",
    "At level 9, add Braum and Yorick to the board.",
    "Ashe can also hold Gold Collector, Gambler's Blade and Flickerblades.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-12-17",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-ashe-reroll",
  },
} satisfies Comp;
