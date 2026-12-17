import type { Comp } from "../../types";

export default {
  slug: "set19-choreographer-ahri",
  name: "Choreographer Ahri",
  set: 19,
  tier: "A",
  playstyle: "Fast 8",
  difficulty: "Easy",
  summary:
    "A level 8 comp that rolls for Ahri. Ahri (Spear of Shojin, Rabadon's Deathcap and Jeweled Gauntlet) carries alongside Garen (Gargoyle Stoneplate and 2× Sterak's Gage). The board runs 3 Jazz, 2 Bodyguard and 2 Choreographer.",
  board: [
    {
      apiName: "DA_Garen19",
      hex: 4,
      carry: true,
      items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_SteraksGage", "TFT_Item_SteraksGage"],
    },
    { apiName: "DA_Leona19", hex: 20 },
    { apiName: "DA_Illaoi19", hex: 21 },
    { apiName: "DA_Lucian19", hex: 22 },
    { apiName: "DA_Galio19", hex: 23 },
    { apiName: "DA_KSante19", hex: 24 },
    { apiName: "DA_Smeech19", hex: 25 },
    { apiName: "DA_Yuumi19", hex: 26, items: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon"] },
    {
      apiName: "DA_19_Ahri",
      hex: 27,
      carry: true,
      items: ["TFT_Item_SpearOfShojin", "TFT_Item_RabadonsDeathcap", "TFT_Item_JeweledGauntlet"],
    },
  ],
  early: [
    { apiName: "DA_Annie19", hex: 22 },
    { apiName: "DA_Zoe19", hex: 23, items: ["TFT_Item_SpearOfShojin", "TFT_Item_JeweledGauntlet"] },
    { apiName: "DA_Taric19", hex: 24 },
    { apiName: "DA_Renekton19", hex: 25 },
  ],
  augments: [
    "DA_GlassCannon_Gold",
    "DA_Staffsmith",
    "DA_CasterApprentice",
    "DA_CyberneticUplink_Gold",
    "DA_CommerceCore",
    "DA_WandOverflow",
    "DA_CryMeARiver",
    "DA_HoldTheLine",
  ],
  tips: [
    "On carousels and early slams, look for Jeweled Gauntlet, Gargoyle Stoneplate, Tear of the Goddess and Recurve Bow.",
    "At level 9, add Dr. Mundo to the board.",
    "Favor economy and item augments, in that order.",
  ],
  updatedAt: "2026-12-17",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-ahri-yuumi",
  },
} satisfies Comp;
