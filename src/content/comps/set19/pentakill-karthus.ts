import type { Comp } from "../../types";

export default {
  slug: "set19-pentakill-karthus",
  name: "Pentakill Karthus",
  set: 19,
  tier: "C",
  playstyle: "Reroll",
  difficulty: "Easy",
  summary:
    "A 2-cost reroll comp built around three-star Karthus. Karthus (Spear of Shojin, Striker's Flail and Jeweled Gauntlet) carries alongside Seraphine (Void Staff, Spear of Shojin and Morellonomicon). The board runs 6 Juggernaut, 3 Pentakill and 2 Arcanist.",
  board: [
    { apiName: "DA_Olaf19", hex: 0 },
    { apiName: "DA_Braum19", hex: 1 },
    { apiName: "DA_Zac19", hex: 2 },
    { apiName: "DA_Yorick19", hex: 3 },
    { apiName: "DA_Taric19", hex: 4, star: 3 },
    {
      apiName: "DA_Annie19",
      hex: 5,
      star: 3,
      items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_FrozenHeart"],
    },
    {
      apiName: "DA_Seraphine19_Indie",
      hex: 26,
      star: 3,
      carry: true,
      items: ["TFT_Item_StatikkShiv", "TFT_Item_SpearOfShojin", "TFT_Item_Morellonomicon"],
    },
    {
      apiName: "DA_Karthus19",
      hex: 27,
      star: 3,
      carry: true,
      items: ["TFT_Item_SpearOfShojin", "TFT_Item_PowerGauntlet", "TFT_Item_JeweledGauntlet"],
    },
  ],
  early: [
    { apiName: "DA_Seraphine19_Indie", hex: 22, carry: true },
    { apiName: "DA_Olaf19", hex: 23 },
    { apiName: "DA_Gnar19", hex: 24 },
    { apiName: "DA_Karthus19", hex: 25, carry: true },
  ],
  augments: [
    "DA_Staffsmith",
    "DA_StaffSmith1",
    "DA_PrismaticTicket",
    "DA_ChaliceOfPowerAugment",
    "DA_PandorasBench",
    "DA_InvestmentStrategyI",
    "DA_CyberneticUplink_Gold",
    "DA_GlassCannon_Gold",
  ],
  tips: [
    "On carousels and early slams, look for Jeweled Gauntlet, Tear of the Goddess, Giant's Belt and Chain Vest.",
    "At level 9, add Mel and Vladimir to the board.",
    "Karthus can also hold Luden's Tempest, Manazane and Eternal Pact.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-12-15",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-jugg-karthus",
  },
} satisfies Comp;
