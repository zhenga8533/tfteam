import type { Comp } from "../../types";

export default {
  slug: "set19-pentakill-mordekaiser",
  name: "Pentakill Mordekaiser",
  set: 19,
  tier: "A",
  playstyle: "Fast 8",
  difficulty: "Hard",
  summary:
    "A level 8 comp that rolls for Mordekaiser. Mordekaiser (Edge of Night, Guinsoo's Rageblade and Bloodthirster) carries alongside Garen (Crownguard, Sterak's Gage and Protector's Vow). The board runs 5 Pentakill, 3 Choreographer and 2 Arcanist.",
  board: [
    {
      apiName: "DA_Garen19",
      hex: 2,
      carry: true,
      items: ["TFT_Item_Crownguard", "TFT_Item_SteraksGage", "TFT_Item_FrozenHeart"],
    },
    { apiName: "DA_Yorick19", hex: 3 },
    { apiName: "DA_Viego19", hex: 4, items: ["TFT_Item_ThiefsGloves"] },
    { apiName: "DA_Olaf19", hex: 6 },
    {
      apiName: "DA_Mordekaiser19",
      hex: 14,
      carry: true,
      items: ["TFT_Item_GuardianAngel", "TFT_Item_GuinsoosRageblade", "TFT_Item_Bloodthirster"],
    },
    {
      apiName: "DA_Nidalee19",
      hex: 21,
      carry: true,
      items: ["TFT_Item_Morellonomicon", "TFT_Item_StatikkShiv", "TFT_Item_JeweledGauntlet"],
    },
    { apiName: "DA_Karthus19", hex: 24 },
    { apiName: "DA_Mel19", hex: 27 },
  ],
  early: [
    { apiName: "DA_Karthus19", hex: 22 },
    { apiName: "DA_Gnar19", hex: 23, items: ["TFT_Item_GuinsoosRageblade"] },
    { apiName: "DA_Olaf19", hex: 24 },
    { apiName: "DA_Annie19", hex: 25 },
  ],
  augments: [
    "DA_SpeedyDoubleKill",
    "DA_Pentakill19_GatheringStorm",
    "DA_ClutteredMind",
    "DA_BodyguardTraining",
    "DA_ComebackStory",
    "DA_BaronsLair",
    "DA_19_ChoreographerCrown",
    "DA_CalculatedLoss",
  ],
  tips: [
    "On carousels and early slams, look for Guinsoo's Rageblade, Needlessly Large Rod, Recurve Bow and B.F. Sword.",
    "At level 9, add Rakan and Yone to the board.",
    "Favor economy, item and combat augments, in that order.",
  ],
  updatedAt: "2026-12-17",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-chordekaiser",
  },
} satisfies Comp;
