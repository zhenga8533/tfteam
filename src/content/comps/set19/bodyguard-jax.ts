import type { Comp } from "../../types";

export default {
  slug: "set19-bodyguard-jax",
  name: "Bodyguard Jax",
  set: 19,
  tier: "S",
  playstyle: "Reroll",
  difficulty: "Easy",
  summary:
    "A 2-cost reroll comp built around three-star Jax. Jax (Titan's Resolve, Bloodthirster and Spear of Shojin) carries alongside Seraphine (Morellonomicon, Void Staff and Spear of Shojin). The board runs 6 Bodyguard and 1 Heartsteel.",
  board: [
    {
      apiName: "DA_Nasus19",
      hex: 1,
      star: 3,
      items: ["TFT_Item_WarmogsArmor", "TFT_Item_Redemption", "TFT_Item_Crownguard"],
    },
    { apiName: "DA_KSante19", hex: 3 },
    { apiName: "DA_Vi19", hex: 4, items: ["TFT_Item_ThiefsGloves"] },
    { apiName: "DA_Lillia19", hex: 5, star: 3 },
    { apiName: "DA_Kennen19", hex: 6, star: 3 },
    {
      apiName: "DA_Jax19",
      hex: 7,
      star: 3,
      carry: true,
      items: ["TFT_Item_TitansResolve", "TFT_Item_Bloodthirster", "TFT_Item_SpearOfShojin"],
    },
    { apiName: "DA_Leona19", hex: 15 },
    {
      apiName: "DA_Seraphine19_Indie",
      hex: 21,
      star: 3,
      carry: true,
      items: ["TFT_Item_Morellonomicon", "TFT_Item_StatikkShiv", "TFT_Item_SpearOfShojin"],
    },
  ],
  early: [
    {
      apiName: "DA_Jax19",
      hex: 22,
      carry: true,
      items: ["TFT_Item_SpearOfShojin", "TFT_Item_TitansResolve", "TFT_Item_Bloodthirster"],
    },
    { apiName: "DA_Yunara19", hex: 23 },
    { apiName: "DA_Kennen19", hex: 24 },
    { apiName: "DA_Annie19", hex: 25 },
  ],
  augments: [
    "DA_PortableForge",
    "DA_LivingForge",
    "DA_ForgedInStrength",
    "DA_HeroicGrabBag",
    "DA_SubmitToThePit",
    "DA_StatsOnStats",
    "DA_StatsOnStatsII",
    "DA_BoxingLessons",
  ],
  tips: [
    "On carousels and early slams, look for Spear of Shojin, Titan's Resolve, Bloodthirster and Giant's Belt.",
    "At level 9, add Zeri and Tibbers to the board.",
    "Jax can also hold Dawncore and Lich Bane.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-12-17",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-jaxdd",
  },
} satisfies Comp;
