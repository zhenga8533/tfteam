import type { Comp } from "../../types";

export default {
  slug: "set19-pentakill-kayle",
  name: "Pentakill Kayle",
  set: 19,
  tier: "B",
  playstyle: "Fast 8",
  difficulty: "Easy",
  summary:
    "A level 8 comp that rolls for Kayle. Kayle (Jeweled Gauntlet, Void Staff and Red Buff) carries alongside Mordekaiser (Edge of Night, Guinsoo's Rageblade and Bloodthirster). The board runs 7 Pentakill, 3 Rock and 2 Arcanist.",
  board: [
    {
      apiName: "DA_Yorick19",
      hex: 2,
      items: ["TFT_Item_WarmogsArmor", "TFT_Item_DragonsClaw", "TFT_Item_BrambleVest"],
    },
    { apiName: "DA_Locke19", hex: 3, items: ["DA_Pentakill19_Emblem"] },
    { apiName: "DA_Swain19", hex: 5 },
    { apiName: "DA_Olaf19", hex: 6 },
    {
      apiName: "DA_Mordekaiser19",
      hex: 14,
      carry: true,
      items: ["TFT_Item_GuardianAngel", "TFT_Item_GuinsoosRageblade", "TFT_Item_Bloodthirster"],
    },
    { apiName: "DA_Viego19", hex: 15, items: ["TFT_Item_ThiefsGloves"] },
    {
      apiName: "DA_Kayle19",
      hex: 21,
      carry: true,
      items: ["TFT_Item_JeweledGauntlet", "TFT_Item_StatikkShiv", "TFT_Item_RapidFireCannon"],
    },
    { apiName: "DA_Karthus19", hex: 23 },
  ],
  early: [
    { apiName: "DA_Karthus19", hex: 22 },
    { apiName: "DA_Gnar19", hex: 23, items: ["TFT_Item_GuinsoosRageblade"] },
    { apiName: "DA_Olaf19", hex: 24 },
    { apiName: "DA_Annie19", hex: 25 },
  ],
  augments: [
    "DA_SpeedyDoubleKill",
    "DA_19_PentakillCrown",
    "DA_Pentakill19_GatheringStorm",
    "DA_VerticalityII",
    "DA_ClutteredMind",
    "DA_BodyguardTraining",
    "DA_ComebackStory",
    "DA_BaronsLair",
  ],
  tips: [
    "On carousels and early slams, look for Guinsoo's Rageblade, Needlessly Large Rod, Recurve Bow and B.F. Sword.",
    "At level 9, add Zeri to the board.",
    "Favor economy, item and combat augments, in that order.",
  ],
  updatedAt: "2026-12-17",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-pentakayle",
  },
} satisfies Comp;
