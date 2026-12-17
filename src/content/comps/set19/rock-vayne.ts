import type { Comp } from "../../types";

export default {
  slug: "set19-rock-vayne",
  name: "Rock Vayne",
  set: 19,
  tier: "A",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary:
    "A level 8 comp that rolls for Vayne. Vayne (Guinsoo's Rageblade, Kraken's Fury and Last Whisper) carries alongside Graves (Sterak's Gage, Hand Of Justice and Striker's Flail). The board runs 4 Juggernaut, 3 Beach Pop and 3 Pentakill.",
  board: [
    { apiName: "DA_Yorick19", hex: 4 },
    { apiName: "DA_Zac19", hex: 5, items: ["TFT_Item_FrozenHeart", "TFT_Item_GargoyleStoneplate", "TFT_Item_RedBuff"] },
    { apiName: "DA_Olaf19", hex: 10 },
    { apiName: "DA_Taric19", hex: 12 },
    { apiName: "DA_Pyke19", hex: 18 },
    {
      apiName: "DA_Graves19",
      hex: 19,
      carry: true,
      items: ["TFT_Item_SteraksGage", "TFT_Item_UnstableConcoction", "TFT_Item_PowerGauntlet"],
    },
    { apiName: "DA_Gnar19", hex: 21 },
    {
      apiName: "DA_Vayne19",
      hex: 27,
      carry: true,
      items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_RunaansHurricane", "TFT_Item_LastWhisper"],
    },
  ],
  early: [
    { apiName: "DA_Karthus19", hex: 22 },
    { apiName: "DA_Taric19", hex: 23 },
    { apiName: "DA_Olaf19", hex: 24 },
    { apiName: "DA_Gnar19", hex: 25, items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_RunaansHurricane"] },
  ],
  augments: [
    "DA_GildedSteel",
    "DA_BodyguardTraining",
    "DA_Ascension",
    "DA_FocusedFire",
    "DA_CyberneticImplants_Gold",
    "DA_ThatsThatEspresso",
    "DA_BuriedTreasuresIII",
    "DA_CheatCode",
  ],
  tips: [
    "On carousels and early slams, look for Guinsoo's Rageblade, Kraken's Fury, B.F. Sword and Sparring Gloves.",
    "At level 9, add Braum and Draven to the board.",
    "Vayne can also hold Gold Collector, Gambler's Blade and Renegade Emblem.",
    "Graves can also hold Hellfire Hatchet, Titanic Hydra and Wit's End.",
    "Favor economy, item and combat augments, in that order.",
  ],
  updatedAt: "2026-12-17",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-vayne-graves",
  },
} satisfies Comp;
