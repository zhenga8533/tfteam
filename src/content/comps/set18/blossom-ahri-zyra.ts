import type { Comp } from "../../types";

export default {
  slug: "set18-blossom-ahri-zyra",
  name: "Blossom Ahri & Zyra",
  set: 18,
  tier: "B",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary:
    "A level 8 comp that rolls for Ahri. Ahri (Jeweled Gauntlet, Striker's Flail and Spear of Shojin) carries alongside Zyra (Void Staff, Morellonomicon and Spear of Shojin). The board runs 3 Blossom, 2 Brawler and 2 Defender.",
  board: [
    { apiName: "DA_18_Lillia", hex: 0, items: ["TFT_Item_FrozenHeart"] },
    { apiName: "DA_18_Sett", hex: 2, items: ["TFT_Item_WarmogsArmor", "TFT_Item_BrambleVest", "TFT_Item_Redemption"] },
    { apiName: "DA_Fiddlesticks18", hex: 3 },
    { apiName: "DA_Taric18", hex: 4 },
    { apiName: "DA_18_Rakan", hex: 5 },
    { apiName: "DA_18_Yorick", hex: 6 },
    { apiName: "DA_18_GnarSmall", hex: 9, items: ["TFT_Item_ThiefsGloves"] },
    {
      apiName: "DA_18_Zyra",
      hex: 21,
      carry: true,
      items: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon", "TFT_Item_SpearOfShojin"],
    },
    {
      apiName: "DA_18_Ahri",
      hex: 23,
      carry: true,
      items: ["TFT_Item_JeweledGauntlet", "TFT_Item_PowerGauntlet", "TFT_Item_SpearOfShojin"],
    },
  ],
  early: [
    { apiName: "DA_18_Yorick", hex: 2 },
    { apiName: "DA_18_Rakan", hex: 3 },
    { apiName: "DA_18_Yunara", hex: 23 },
    { apiName: "DA_Karma18", hex: 24, items: ["TFT_Item_JeweledGauntlet", "TFT_Item_SpearOfShojin"] },
  ],
  augments: [
    "DA_JeweledLotus_I",
    "DA_JeweledLotus_II",
    "DA_GlassCannon_Silver",
    "DA_Staffsmith",
    "DA_CyberneticUplink_Gold",
    "DA_BronzeForLifeI",
    "DA_BronzeForLifeII",
    "DA_WandOverflow",
  ],
  tips: [
    "On carousels and early slams, look for Spear of Shojin, Jeweled Gauntlet, Giant's Belt and Tear of the Goddess.",
    "At level 9, add Shen and Amumu to the board.",
    "Ahri can also hold Flora Fatalis Emblem and Lunar Emblem.",
    "Zyra can also hold Spellweaver Emblem and Dawncore.",
    "Favor economy, item and combat augments, in that order.",
  ],
  updatedAt: "2026-11-30",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-18-spellweavers",
  },
} satisfies Comp;
