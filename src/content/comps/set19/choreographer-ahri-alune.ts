import type { Comp } from "../../types";

export default {
  slug: "set19-choreographer-ahri-alune",
  name: "Choreographer Ahri & Alune",
  set: 19,
  tier: "B",
  playstyle: "Fast 8",
  difficulty: "Easy",
  summary:
    "A level 8 comp that rolls for Ahri. Ahri (Spear of Shojin, Rabadon's Deathcap and Jeweled Gauntlet) carries alongside Alune (Morellonomicon, Spear of Shojin and Jeweled Gauntlet). The board runs 3 Choreographer, 3 Heartsteel and 2 Bodyguard.",
  board: [
    {
      apiName: "DA_Garen19",
      hex: 4,
      carry: true,
      items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_SteraksGage", "TFT_Item_SteraksGage"],
    },
    { apiName: "DA_Leona19", hex: 19 },
    { apiName: "DA_KSante19", hex: 22 },
    { apiName: "DA_Viego19", hex: 23 },
    { apiName: "DA_Yone19", hex: 24, items: ["TFT_Item_ThiefsGloves"] },
    {
      apiName: "DA_Alune19",
      hex: 25,
      carry: true,
      items: ["TFT_Item_Morellonomicon", "TFT_Item_SpearOfShojin", "TFT_Item_JeweledGauntlet"],
    },
    { apiName: "DA_Malzahar19", hex: 26 },
    {
      apiName: "DA_19_Ahri",
      hex: 27,
      carry: true,
      items: ["TFT_Item_SpearOfShojin", "TFT_Item_RabadonsDeathcap", "TFT_Item_JeweledGauntlet"],
    },
  ],
  early: [
    { apiName: "DA_Ekko19", hex: 22 },
    { apiName: "DA_Elise19", hex: 23 },
    { apiName: "DA_Lux19", hex: 24, items: ["TFT_Item_SpearOfShojin", "TFT_Item_JeweledGauntlet"] },
    { apiName: "DA_Annie19", hex: 25 },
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
    "On carousels and early slams, look for Jeweled Gauntlet, Gargoyle Stoneplate, Tear of the Goddess and Needlessly Large Rod.",
    "At level 9, add Aphelios, Dr. Mundo and Nidalee to the board.",
    "Favor economy and item augments, in that order.",
  ],
  updatedAt: "2026-12-17",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-ahri-alune",
  },
} satisfies Comp;
