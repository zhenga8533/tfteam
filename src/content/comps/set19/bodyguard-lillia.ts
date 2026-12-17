import type { Comp } from "../../types";

export default {
  slug: "set19-bodyguard-lillia",
  name: "Bodyguard Lillia",
  set: 19,
  tier: "X",
  playstyle: "Reroll",
  difficulty: "Easy",
  summary:
    "A 1-cost reroll comp built around three-star Lillia. Lillia (Bloodthirster, Titan's Resolve and Archangel's Staff) carries alongside Seraphine (Void Staff, Morellonomicon and K/DA Emblem). The board runs 2 Bodyguard, 2 Juggernaut and 2 Prodigy.",
  board: [
    {
      apiName: "DA_Lillia19",
      hex: 0,
      star: 3,
      carry: true,
      items: ["TFT_Item_Bloodthirster", "TFT_Item_TitansResolve", "TFT_Item_ArchangelsStaff"],
    },
    {
      apiName: "DA_Gragas19",
      hex: 1,
      star: 3,
      items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_Crownguard"],
    },
    { apiName: "DA_Ekko19", hex: 2 },
    { apiName: "DA_Leona19", hex: 3 },
    { apiName: "DA_Evelynn19", hex: 6 },
    { apiName: "DA_Neeko19", hex: 21, star: 3, items: ["TFT_Item_SpearOfShojin", "TFT_Item_JeweledGauntlet"] },
    {
      apiName: "DA_Seraphine19_Indie",
      hex: 22,
      star: 3,
      carry: true,
      items: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon", "DA_KDA19_Emblem"],
    },
    { apiName: "DA_19_Ahri", hex: 23 },
  ],
  early: [
    { apiName: "DA_Kennen19", hex: 22 },
    { apiName: "DA_Neeko19", hex: 23 },
    {
      apiName: "DA_Lillia19",
      hex: 24,
      carry: true,
      items: ["TFT_Item_ArchangelsStaff", "TFT_Item_Bloodthirster", "TFT_Item_TitansResolve"],
    },
    { apiName: "DA_Seraphine19_Indie", hex: 25, carry: true },
  ],
  augments: [
    "DA_Lillia19_HeroAugment",
    "DA_MissedConnections",
    "DA_ConstructACompanion",
    "DA_Ascension",
    "DA_ChaliceOfPowerAugment",
    "DA_CryMeARiver",
    "DA_VerticalityIII",
    "DA_SeraphimsStaff",
  ],
  tips: [
    "On carousels and early slams, look for Bloodthirster, Archangel's Staff, Titan's Resolve and Needlessly Large Rod.",
    "At level 9, add Akali (K/DA) to the board.",
    "Favor item and economy augments, in that order.",
  ],
  updatedAt: "2026-12-17",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-dancin-n-prancin-lillia",
  },
} satisfies Comp;
