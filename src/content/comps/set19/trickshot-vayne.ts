import type { Comp } from "../../types";

export default {
  slug: "set19-trickshot-vayne",
  name: "Trickshot Vayne",
  set: 19,
  tier: "A",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary:
    "A level 8 comp that rolls for Vayne. Vayne (Guinsoo's Rageblade, Last Whisper and Kraken's Fury) carries. The board runs 4 Trickshot, 4 Juggernaut and 3 Pentakill.",
  board: [
    { apiName: "DA_Olaf19", hex: 0 },
    { apiName: "DA_Braum19", hex: 1 },
    { apiName: "DA_Zac19", hex: 3 },
    {
      apiName: "DA_Yorick19",
      hex: 4,
      items: ["TFT_Item_FrozenHeart", "TFT_Item_GargoyleStoneplate", "TFT_Item_Crownguard"],
    },
    { apiName: "DA_Gnar19", hex: 21 },
    { apiName: "DA_Pyke19", hex: 23 },
    { apiName: "DA_Draven19", hex: 25, items: ["TFT_Item_InfinityEdge", "TFT_Item_BlueBuff"] },
    {
      apiName: "DA_Vayne19",
      hex: 26,
      carry: true,
      items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_LastWhisper", "TFT_Item_RunaansHurricane"],
    },
    { apiName: "DA_TwistedFate19", hex: 27 },
  ],
  early: [
    { apiName: "DA_Karthus19", hex: 22 },
    { apiName: "DA_Taric19", hex: 23 },
    { apiName: "DA_Olaf19", hex: 24 },
    { apiName: "DA_Gnar19", hex: 25, items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_RunaansHurricane"] },
  ],
  augments: [
    "DA_BoxingLessons",
    "DA_GildedSteel",
    "DA_BodyguardTraining",
    "DA_Ascension",
    "DA_HoldTheLine",
    "DA_FocusedFire",
    "DA_CyberneticImplants_Gold",
    "DA_ThatsThatEspresso",
  ],
  tips: [
    "On carousels and early slams, look for Guinsoo's Rageblade, Kraken's Fury, B.F. Sword and Sparring Gloves.",
    "At level 9, add Samira and Vi to the board.",
    "Vayne can also hold Gold Collector, Gambler's Blade and Flickerblades.",
    "Favor economy, item and combat augments, in that order.",
  ],
  updatedAt: "2026-12-17",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-ad-juggs-vayne",
  },
} satisfies Comp;
