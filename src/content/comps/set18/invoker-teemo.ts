import type { Comp } from "../../types";

export default {
  slug: "set18-invoker-teemo",
  name: "Invoker Teemo",
  set: 18,
  tier: "A",
  playstyle: "Reroll",
  difficulty: "Easy",
  summary:
    "A 2-cost reroll comp built around three-star Teemo. Teemo (Jeweled Gauntlet, Striker's Flail and Spear of Shojin) carries. The board runs 3 Invoker, 3 Elderwood and 3 Sprykin.",
  board: [
    {
      apiName: "DA_18_Alistar",
      hex: 4,
      star: 3,
      items: ["TFT_Item_WarmogsArmor", "TFT_Item_GargoyleStoneplate", "TFT_Item_GargoyleStoneplate"],
    },
    { apiName: "DA_18_Hecarim", hex: 10 },
    { apiName: "DA_Sentinel18", hex: 11 },
    { apiName: "DA_18_Kobuko", hex: 15 },
    { apiName: "DA_18_Morgana", hex: 18, items: ["TFT_Item_Morellonomicon", "TFT_Item_StatikkShiv"] },
    { apiName: "DA_18_Veigar", hex: 21 },
    { apiName: "DA_18_LeBlanc", hex: 26, star: 3, items: ["TFT_Item_SpearOfShojin", "TFT_Item_RabadonsDeathcap"] },
    {
      apiName: "DA_18_Teemo",
      hex: 27,
      star: 3,
      carry: true,
      items: ["TFT_Item_JeweledGauntlet", "TFT_Item_PowerGauntlet", "TFT_Item_SpearOfShojin"],
    },
  ],
  early: [
    { apiName: "DA_18_RekSai", hex: 2 },
    { apiName: "DA_18_Kobuko", hex: 3 },
    { apiName: "DA_18_Teemo", hex: 23, carry: true, items: ["TFT_Item_SpearOfShojin"] },
    { apiName: "DA_18_Veigar", hex: 24 },
  ],
  augments: ["DA_DeadlierCaps", "DA_SoloPlate", "DA_PandorasBench", "DA_JeweledLotus_I"],
  tips: [
    "On carousels and early slams, look for Gargoyle Stoneplate, Spear of Shojin, Void Staff and Needlessly Large Rod.",
    "At level 9, add Kog'Maw, Morgana and Gnar to the board.",
    "Teemo can also hold Radiant Rabadon's Deathcap, Spear of Shojin and Jeweled Gauntlet.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-11-30",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-18-sprykin-teemo-copy",
  },
} satisfies Comp;
