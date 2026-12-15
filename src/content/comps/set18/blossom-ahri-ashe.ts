import type { Comp } from "../../types";

export default {
  slug: "set18-blossom-ahri-ashe",
  name: "Blossom Ahri & Ashe",
  set: 18,
  tier: "B",
  playstyle: "Fast 8",
  difficulty: "Easy",
  summary:
    "A level 8 comp that rolls for Ahri. Ahri (Spear of Shojin, Jeweled Gauntlet and Striker's Flail) carries alongside Ashe (Red Buff, Spear of Shojin and Last Whisper). The board runs 5 Blossom, 2 Brawler and 2 Hunter.",
  board: [
    { apiName: "DA_18_Yorick", hex: 1 },
    { apiName: "DA_Vi18", hex: 3 },
    { apiName: "DA_18_Sett", hex: 5, items: ["TFT_Item_BrambleVest", "TFT_Item_DragonsClaw", "TFT_Item_WarmogsArmor"] },
    { apiName: "DA_18_GnarSmall", hex: 10 },
    { apiName: "DA_Karma18", hex: 21 },
    { apiName: "DA_18_Zyra", hex: 23 },
    {
      apiName: "DA_18_Ahri",
      hex: 24,
      carry: true,
      items: ["TFT_Item_SpearOfShojin", "TFT_Item_JeweledGauntlet", "TFT_Item_PowerGauntlet"],
    },
    { apiName: "DA_18_Sivir", hex: 26 },
    {
      apiName: "DA_18_Ashe",
      hex: 27,
      carry: true,
      items: ["TFT_Item_RapidFireCannon", "TFT_Item_SpearOfShojin", "TFT_Item_LastWhisper"],
    },
  ],
  early: [
    { apiName: "DA_18_Yorick", hex: 2 },
    { apiName: "DA_18_Rakan", hex: 3 },
    { apiName: "DA_18_Yunara", hex: 23 },
    { apiName: "DA_Karma18", hex: 24 },
  ],
  augments: [
    "DA_Slammin",
    "DA_JeweledLotus_I",
    "DA_CommerceCore",
    "DA_FeelingLucky",
    "DA_Staffsmith",
    "DA_18_WispRebatePlus",
  ],
  tips: [
    "On carousels and early slams, look for Spear of Shojin, Jeweled Gauntlet, Giant's Belt and Sparring Gloves.",
    "At level 9, add Alune, Ivern and Maokai to the board.",
    "Ahri can also hold Executioner Emblem, Spear of Shojin and Striker's Flail.",
    "Favor economy, item and combat augments, in that order.",
  ],
  updatedAt: "2026-11-30",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-18-spirit-blossom",
  },
} satisfies Comp;
