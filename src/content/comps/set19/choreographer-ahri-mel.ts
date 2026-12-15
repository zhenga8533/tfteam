import type { Comp } from "../../types";

export default {
  slug: "set19-choreographer-ahri-mel",
  name: "Choreographer Ahri & Mel",
  set: 19,
  tier: "B",
  playstyle: "Fast 8",
  difficulty: "Easy",
  summary:
    "A level 8 comp that rolls for Ahri. Ahri (Spear of Shojin, Rabadon's Deathcap and Jeweled Gauntlet) carries alongside Mel (Void Staff, Morellonomicon and Spear of Shojin). The board runs 3 Choreographer, 2 Arcanist and 2 Bodyguard.",
  board: [
    {
      apiName: "DA_Leona19",
      hex: 1,
      items: ["TFT_Item_WarmogsArmor", "TFT_Item_FrozenHeart", "TFT_Item_GargoyleStoneplate"],
    },
    { apiName: "DA_Smeech19", hex: 2, items: ["TFT_Item_SteraksGage", "TFT_Item_Bloodthirster"] },
    { apiName: "DA_Swain19", hex: 3 },
    { apiName: "DA_Galio19", hex: 4 },
    { apiName: "DA_Garen19", hex: 5 },
    { apiName: "DA_KSante19", hex: 6 },
    { apiName: "DA_Viego19", hex: 14 },
    {
      apiName: "DA_19_Ahri",
      hex: 21,
      carry: true,
      items: ["TFT_Item_SpearOfShojin", "TFT_Item_RabadonsDeathcap", "TFT_Item_JeweledGauntlet"],
    },
    {
      apiName: "DA_Mel19",
      hex: 23,
      carry: true,
      items: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon", "TFT_Item_SpearOfShojin"],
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
    "At level 9, add Syndra and Rakan to the board.",
    "Favor economy and item augments, in that order.",
  ],
  updatedAt: "2026-12-15",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-foxtrot-ahri",
  },
} satisfies Comp;
