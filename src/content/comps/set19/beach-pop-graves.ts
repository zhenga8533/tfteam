import type { Comp } from "../../types";

export default {
  slug: "set19-beach-pop-graves",
  name: "Beach Pop Graves",
  set: 19,
  tier: "B",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary:
    "A level 8 comp that rolls for Graves. Graves (Hand Of Justice, Sterak's Gage and Quicksilver) carries alongside Yuumi (Morellonomicon, Void Staff and Beach Pop Emblem). The board runs 7 Beach Pop, 2 Encore and 2 Frontman.",
  board: [
    {
      apiName: "DA_Zac19",
      hex: 3,
      items: ["TFT_Item_WarmogsArmor", "TFT_Item_GargoyleStoneplate", "TFT_Item_Crownguard"],
    },
    { apiName: "DA_Illaoi19", hex: 11 },
    {
      apiName: "DA_Graves19",
      hex: 14,
      carry: true,
      items: ["TFT_Item_UnstableConcoction", "TFT_Item_SteraksGage", "TFT_Item_Quicksilver"],
    },
    { apiName: "DA_Pyke19", hex: 16, items: ["TFT_Item_ThiefsGloves"] },
    { apiName: "DA_Taric19", hex: 17 },
    { apiName: "DA_Renekton19", hex: 18 },
    {
      apiName: "DA_Taliyah19",
      hex: 21,
      carry: true,
      items: ["TFT_Item_SpearOfShojin", "TFT_Item_JeweledGauntlet", "TFT_Item_RabadonsDeathcap"],
    },
    {
      apiName: "DA_Yuumi19",
      hex: 22,
      carry: true,
      items: ["TFT_Item_Morellonomicon", "TFT_Item_StatikkShiv", "DA_Oceansong19_Emblem"],
    },
    { apiName: "DA_Zoe19", hex: 27 },
  ],
  early: [
    { apiName: "DA_Renekton19", hex: 22, items: ["TFT_Item_SteraksGage", "TFT_Item_GargoyleStoneplate"] },
    { apiName: "DA_Zoe19", hex: 23, items: ["TFT_Item_SpearOfShojin", "TFT_Item_JeweledGauntlet"] },
    { apiName: "DA_Taric19", hex: 24 },
    { apiName: "DA_Annie19", hex: 25 },
  ],
  augments: [
    "DA_EpicRolldown",
    "DA_BodyguardTraining",
    "DA_19_OceanSongCrown",
    "DA_Staffsmith",
    "DA_DuoQueue",
    "DA_GildedSteel",
    "DA_BaronsLair",
    "DA_PortableForge",
  ],
  tips: [
    "On carousels and early slams, look for Gargoyle Stoneplate, B.F. Sword, Tear of the Goddess and Giant's Belt.",
    "At level 9, add Lucian and Galio to the board.",
    "Graves can also hold Titanic Hydra, Hellfire Hatchet and Gold Collector.",
    "Graves can also hold Wit's End and Fishbones.",
    "Favor economy, item and combat augments, in that order.",
  ],
  updatedAt: "2026-12-15",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-beach-rock",
  },
} satisfies Comp;
