import type { Comp } from "../../types";

export default {
  slug: "set19-prodigy-malzahar",
  name: "Prodigy Malzahar",
  set: 19,
  tier: "B",
  playstyle: "Reroll",
  difficulty: "Medium",
  summary:
    "A 3-cost reroll comp built around three-star Malzahar. Malzahar (Rabadon's Deathcap, Jeweled Gauntlet and Striker's Flail) carries. The board runs 5 Prodigy, 2 Juggernaut and 2 Manager.",
  board: [
    {
      apiName: "DA_Amumu19",
      hex: 3,
      star: 3,
      items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_WarmogsArmor"],
    },
    { apiName: "DA_DrMundo19", hex: 16 },
    { apiName: "DA_Ekko19", hex: 17 },
    { apiName: "DA_Braum19", hex: 18, star: 3 },
    { apiName: "DA_Neeko19", hex: 24 },
    { apiName: "DA_Lux19", hex: 25 },
    { apiName: "DA_Alune19", hex: 26, items: ["TFT_Item_Morellonomicon", "TFT_Item_BlueBuff"] },
    {
      apiName: "DA_Malzahar19",
      hex: 27,
      star: 3,
      carry: true,
      items: ["TFT_Item_RabadonsDeathcap", "TFT_Item_JeweledGauntlet", "TFT_Item_PowerGauntlet"],
    },
  ],
  early: [
    {
      apiName: "DA_Malzahar19",
      hex: 22,
      carry: true,
      items: ["TFT_Item_RabadonsDeathcap", "TFT_Item_JeweledGauntlet"],
    },
    { apiName: "DA_Neeko19", hex: 23 },
    { apiName: "DA_Kennen19", hex: 24 },
    { apiName: "DA_Lillia19", hex: 25, items: ["TFT_Item_GargoyleStoneplate"] },
  ],
  augments: [
    "DA_StaffSmith1",
    "DA_Staffsmith",
    "DA_CookingPot",
    "DA_DeadlierCaps",
    "DA_WandOverflow",
    "DA_ChaliceOfPowerAugment",
    "DA_SoloPlate",
    "DA_HeroicGrabBagPlusPlus",
  ],
  tips: [
    "On carousels and early slams, look for Gargoyle Stoneplate, Rabadon's Deathcap, Jeweled Gauntlet and Needlessly Large Rod.",
    "At level 9, add Baron Nashor, Leona and Leona to the board.",
    "Amumu can also hold Prodigy Emblem.",
    "Malzahar can also hold Eternal Pact.",
    "Favor economy, item and combat augments, in that order.",
  ],
  updatedAt: "2026-12-17",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-malzahar-prodigy",
  },
} satisfies Comp;
