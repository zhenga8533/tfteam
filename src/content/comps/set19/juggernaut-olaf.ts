import type { Comp } from "../../types";

export default {
  slug: "set19-juggernaut-olaf",
  name: "Juggernaut Olaf",
  set: 19,
  tier: "X",
  playstyle: "Reroll",
  difficulty: "Easy",
  summary:
    "A 1-cost reroll comp built around three-star Olaf. Olaf (Guinsoo's Rageblade, Kraken's Fury and Infinity Edge) carries. The board runs 6 Juggernaut, 3 Pentakill and 2 Arcanist.",
  board: [
    { apiName: "DA_Zac19", hex: 1 },
    { apiName: "DA_Yorick19", hex: 2 },
    { apiName: "DA_Braum19", hex: 3 },
    { apiName: "DA_Annie19", hex: 4, star: 3 },
    {
      apiName: "DA_Taric19",
      hex: 5,
      star: 3,
      items: ["TFT_Item_SpectralGauntlet", "TFT_Item_Crownguard", "TFT_Item_FrozenHeart"],
    },
    { apiName: "DA_Karthus19", hex: 21, star: 3 },
    {
      apiName: "DA_Olaf19",
      hex: 27,
      star: 3,
      carry: true,
      items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_RunaansHurricane", "TFT_Item_InfinityEdge"],
    },
  ],
  early: [
    { apiName: "DA_Karthus19", hex: 22 },
    { apiName: "DA_Olaf19", hex: 23, carry: true },
    { apiName: "DA_Gnar19", hex: 24 },
    { apiName: "DA_Annie19", hex: 25 },
  ],
  augments: [
    "DA_Olaf19_HeroAugment",
    "DA_MissedConnections",
    "DA_Swordsmith",
    "DA_BoxingLessons",
    "DA_Ascension",
    "DA_ThatsThatEspresso",
    "DA_AllThatShimmers+",
    "DA_PortableForge",
  ],
  tips: [
    "On carousels and early slams, look for Guinsoo's Rageblade, Kraken's Fury, B.F. Sword and Sparring Gloves.",
    "At level 9, add Graves to the board.",
    "Favor item and economy augments, in that order.",
  ],
  updatedAt: "2026-12-15",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-axe-crescendo-olaf",
  },
} satisfies Comp;
