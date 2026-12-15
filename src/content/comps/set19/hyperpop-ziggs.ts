import type { Comp } from "../../types";

export default {
  slug: "set19-hyperpop-ziggs",
  name: "Hyperpop Ziggs",
  set: 19,
  tier: "A",
  playstyle: "Reroll",
  difficulty: "Easy",
  summary:
    "A 1-cost reroll comp built around three-star Ziggs. Ziggs (Guinsoo's Rageblade, Jeweled Gauntlet and Striker's Flail) carries alongside Seraphine (Void Staff, Morellonomicon and Spear of Shojin). The board runs 5 Hyperpop, 2 Arcanist and 2 Frontman.",
  board: [
    {
      apiName: "DA_Kobuko19",
      hex: 3,
      star: 3,
      items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption"],
    },
    { apiName: "DA_Swain19", hex: 9 },
    {
      apiName: "DA_Ziggs19",
      hex: 21,
      star: 3,
      carry: true,
      items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_JeweledGauntlet", "TFT_Item_PowerGauntlet"],
    },
    {
      apiName: "DA_Seraphine19_Indie",
      hex: 22,
      star: 3,
      carry: true,
      items: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon", "TFT_Item_SpearOfShojin"],
    },
    { apiName: "DA_Teemo19", hex: 23 },
    { apiName: "DA_Lulu19", hex: 24, star: 3 },
    { apiName: "DA_Tristana19", hex: 27 },
  ],
  early: [
    { apiName: "DA_Seraphine19_Indie", hex: 22, carry: true },
    { apiName: "DA_Kobuko19", hex: 23, items: ["TFT_Item_GargoyleStoneplate"] },
    { apiName: "DA_Ziggs19", hex: 24, carry: true, items: ["TFT_Item_GuinsoosRageblade"] },
    { apiName: "DA_Lulu19", hex: 25 },
  ],
  augments: [
    "DA_Glitterbomb19_RerollExe",
    "DA_CasterApprentice",
    "DA_PrismaticTicket",
    "DA_StaffSmith1",
    "DA_Staffsmith",
    "DA_SoloPlate",
    "DA_EarlyLearnings",
    "DA_NoScoutNoPivot",
  ],
  tips: [
    "On carousels and early slams, look for Gargoyle Stoneplate, Guinsoo's Rageblade, Needlessly Large Rod and Sparring Gloves.",
    "Favor economy, item and combat augments, in that order.",
  ],
  updatedAt: "2026-12-15",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-hyperpop-reroll",
  },
} satisfies Comp;
