import type { Comp } from "../../types";

export default {
  slug: "set19-rock-vayne-vladimir",
  name: "Rock Vayne & Vladimir",
  set: 19,
  tier: "B",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary:
    "A level 8 comp that rolls for Vayne. Vayne (Guinsoo's Rageblade, Infinity Edge and Last Whisper) carries alongside Vladimir (Blue Buff, Morellonomicon and Void Staff). The board runs 3 Rock, 2 Arcanist and 2 Classical.",
  board: [
    { apiName: "DA_Swain19", hex: 0 },
    { apiName: "DA_Galio19", hex: 2 },
    { apiName: "DA_Yone19", hex: 3 },
    { apiName: "DA_Smeech19", hex: 4 },
    { apiName: "DA_Rell19", hex: 5, items: ["TFT_Item_WarmogsArmor", "TFT_Item_FrozenHeart", "TFT_Item_Crownguard"] },
    {
      apiName: "DA_Vladimir19",
      hex: 18,
      carry: true,
      items: ["TFT_Item_BlueBuff", "TFT_Item_Morellonomicon", "TFT_Item_StatikkShiv"],
    },
    { apiName: "DA_Pyke19", hex: 20, items: ["TFT_Item_GuardianAngel", "TFT_Item_SteraksGage"] },
    { apiName: "DA_Samira19", hex: 26 },
    {
      apiName: "DA_Vayne19",
      hex: 27,
      carry: true,
      items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_InfinityEdge", "TFT_Item_LastWhisper"],
    },
  ],
  early: [
    { apiName: "DA_Karthus19", hex: 22 },
    { apiName: "DA_Taric19", hex: 23 },
    { apiName: "DA_Olaf19", hex: 24 },
    { apiName: "DA_Gnar19", hex: 25, items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_LastWhisper"] },
  ],
  augments: [
    "DA_BodyguardTraining",
    "DA_HoldTheLine",
    "DA_FocusedFire",
    "DA_CyberneticImplants_Gold",
    "DA_ThatsThatEspresso",
    "DA_AdvancedLoanPlus",
    "DA_CheatCode",
    "DA_CapitalGainsI",
  ],
  tips: [
    "On carousels and early slams, look for Guinsoo's Rageblade, Recurve Bow, B.F. Sword and Sparring Gloves.",
    "At level 9, add Alistar to the board.",
    "Vayne can also hold Gold Collector, Gambler's Blade and Flickerblades.",
    "Favor economy, item and combat augments, in that order.",
  ],
  updatedAt: "2026-12-15",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-jazz-vayne",
  },
} satisfies Comp;
