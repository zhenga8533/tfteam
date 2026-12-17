import type { Comp } from "../../types";

export default {
  slug: "set19-renegade-graves",
  name: "Renegade Graves",
  set: 19,
  tier: "C",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary:
    "A level 8 comp that rolls for Graves. Graves (Hand Of Justice, Striker's Flail and Sterak's Gage) carries. The board runs 5 Renegade, 4 Juggernaut and 3 Beach Pop.",
  board: [
    {
      apiName: "DA_Zac19",
      hex: 1,
      items: ["TFT_Item_FrozenHeart", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"],
    },
    { apiName: "DA_Yorick19", hex: 2 },
    {
      apiName: "DA_Graves19",
      hex: 7,
      carry: true,
      items: ["TFT_Item_UnstableConcoction", "TFT_Item_PowerGauntlet", "TFT_Item_SteraksGage"],
    },
    { apiName: "DA_Vi19", hex: 9 },
    { apiName: "DA_Aurora19", hex: 15, items: ["TFT_Item_Morellonomicon", "TFT_Item_SpearOfShojin"] },
    { apiName: "DA_Pyke19", hex: 16, items: ["TFT_Item_ThiefsGloves"] },
    { apiName: "DA_Samira19", hex: 21 },
    { apiName: "DA_Evelynn19", hex: 25 },
    { apiName: "DA_Taric19", hex: 27 },
  ],
  early: [
    { apiName: "DA_Kayn19", hex: 22, items: ["TFT_Item_SteraksGage", "TFT_Item_UnstableConcoction"] },
    { apiName: "DA_Olaf19", hex: 23 },
    { apiName: "DA_Katarina19", hex: 24 },
    { apiName: "DA_Taric19", hex: 25, items: ["TFT_Item_SpectralGauntlet"] },
  ],
  augments: [
    "DA_Slammin",
    "DA_PatientStudy",
    "DA_AdvancedLoanPlus",
    "DA_SwordSmith1",
    "DA_Swordsmith",
    "DA_SwordOverflow",
    "DA_EpicRolldown",
    "DA_19_RenegadeCrown",
  ],
  tips: [
    "On carousels and early slams, look for Hand Of Justice, Sterak's Gage, Chain Vest and Giant's Belt.",
    "At level 9, add Braum, Kayle and Locke to the board.",
    "Graves can also hold Hellfire Hatchet, Titanic Hydra and Death's Defiance.",
    "Favor economy, item and combat augments, in that order.",
  ],
  updatedAt: "2026-12-16",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-graves-juggs",
  },
} satisfies Comp;
