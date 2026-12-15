import type { Comp } from "../../types";

export default {
  slug: "set19-beach-pop-graves-fast-8",
  name: "Beach Pop Graves (Fast 8)",
  set: 19,
  tier: "B",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary:
    "A level 8 comp that rolls for Graves. Graves (Hand Of Justice, Swiftstriker Emblem and Edge of Night) carries. The board runs 4 Juggernaut, 3 Swiftstriker and 3 Beach Pop.",
  board: [
    {
      apiName: "DA_Zac19",
      hex: 1,
      items: ["TFT_Item_FrozenHeart", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"],
    },
    { apiName: "DA_Locke19", hex: 2 },
    { apiName: "DA_Yorick19", hex: 5 },
    { apiName: "DA_Olaf19", hex: 6 },
    { apiName: "DA_Pyke19", hex: 7, items: ["TFT_Item_ThiefsGloves"] },
    {
      apiName: "DA_Graves19",
      hex: 15,
      carry: true,
      items: ["TFT_Item_UnstableConcoction", "DA_Swiftstriker19_Emblem", "TFT_Item_GuardianAngel"],
    },
    { apiName: "DA_Taric19", hex: 16 },
    { apiName: "DA_Kayle19", hex: 21, items: ["TFT_Item_RapidFireCannon"] },
  ],
  early: [
    { apiName: "DA_Olaf19", hex: 22 },
    { apiName: "DA_Ziggs19", hex: 23 },
    { apiName: "DA_Gnar19", hex: 24, items: ["DA_Swiftstriker19_Emblem"] },
    { apiName: "DA_Karthus19", hex: 25 },
  ],
  augments: [
    "DA_Slammin",
    "DA_PatientStudy",
    "DA_Swordsmith",
    "DA_SwordOverflow",
    "DA_EpicRolldown",
    "DA_SpreadingRootsPlus",
    "DA_19_SwiftstrikerCirclet",
    "DA_19_SwiftstrikerCrown",
  ],
  tips: [
    "On carousels and early slams, look for Swiftstriker Emblem, Chain Vest, Giant's Belt and Hand Of Justice.",
    "Graves can also hold Hellfire Hatchet, Titanic Hydra and Death's Defiance.",
    "Favor economy, item and combat augments, in that order.",
  ],
  updatedAt: "2026-12-15",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-swiftstriker-graves",
  },
} satisfies Comp;
