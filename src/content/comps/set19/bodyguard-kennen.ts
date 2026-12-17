import type { Comp } from "../../types";

export default {
  slug: "set19-bodyguard-kennen",
  name: "Bodyguard Kennen",
  set: 19,
  tier: "X",
  playstyle: "Reroll",
  difficulty: "Easy",
  summary:
    "A 1-cost reroll comp built around three-star Kennen. Kennen (Jeweled Gauntlet, Hand Of Justice and Striker's Flail) carries alongside Akali (True Damage) (Morellonomicon, Ionic Spark and Edge of Night). The board runs 6 Bodyguard, 3 True Damage and 1 Heartsteel.",
  board: [
    {
      apiName: "DA_Kennen19",
      hex: 0,
      star: 3,
      carry: true,
      items: ["TFT_Item_JeweledGauntlet", "TFT_Item_UnstableConcoction", "TFT_Item_PowerGauntlet"],
    },
    {
      apiName: "DA_Leona19",
      hex: 1,
      items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_FrozenHeart", "TFT_Item_WarmogsArmor"],
    },
    {
      apiName: "DA_Akali_TrueDamage19",
      hex: 7,
      carry: true,
      items: ["TFT_Item_Morellonomicon", "TFT_Item_IonicSpark", "TFT_Item_GuardianAngel"],
    },
    { apiName: "DA_Jax19", hex: 17 },
    { apiName: "DA_Ekko19", hex: 18 },
    { apiName: "DA_Lillia19", hex: 19 },
    { apiName: "DA_Nasus19", hex: 20 },
    { apiName: "DA_KSante19", hex: 27 },
  ],
  early: [
    { apiName: "DA_Lillia19", hex: 22 },
    { apiName: "DA_Qiyana19", hex: 23 },
    {
      apiName: "DA_Kennen19",
      hex: 24,
      carry: true,
      items: ["TFT_Item_JeweledGauntlet", "TFT_Item_UnstableConcoction"],
    },
    { apiName: "DA_Ekko19", hex: 25 },
  ],
  augments: [
    "DA_Kennen19_HeroAugment",
    "DA_MissedConnections",
    "DA_BoxingLessons",
    "DA_CyberneticUplink_Gold",
    "DA_CryMeARiver",
    "DA_SpiritOfRedemption",
    "DA_PandorasItemsIIPlus",
    "DA_MagicRoll",
  ],
  tips: [
    "On carousels and early slams, look for Jeweled Gauntlet, Hand Of Justice, Giant's Belt and Sparring Gloves.",
    "At level 9, add Vi and Yasuo to the board.",
    "Kennen can also hold Dawncore, Luden's Tempest and Seeker's Armguard.",
    "Favor item and economy augments, in that order.",
  ],
  updatedAt: "2026-12-17",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-hes-electric-kennen",
  },
} satisfies Comp;
