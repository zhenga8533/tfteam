import type { Comp } from "../../types";

export default {
  slug: "set19-renegade-aurora",
  name: "Renegade Aurora",
  set: 19,
  tier: "A",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary:
    "A level 8 comp that rolls for Aurora. Aurora (Jeweled Gauntlet, Striker's Flail and Spear of Shojin) carries. The board runs 3 Rock, 2 Arcanist and 2 Frontman.",
  board: [
    { apiName: "DA_Alistar19", hex: 1, items: ["TFT_Item_FrozenHeart", "TFT_Item_FrozenHeart", "TFT_Item_Redemption"] },
    { apiName: "DA_Locke19", hex: 2, items: ["TFT_Item_ThiefsGloves"] },
    { apiName: "DA_Galio19", hex: 3 },
    { apiName: "DA_Swain19", hex: 4 },
    { apiName: "DA_Bard19", hex: 21, items: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon"] },
    { apiName: "DA_Mel19", hex: 25 },
    {
      apiName: "DA_Aurora19",
      hex: 26,
      carry: true,
      items: ["TFT_Item_JeweledGauntlet", "TFT_Item_PowerGauntlet", "TFT_Item_SpearOfShojin"],
    },
    { apiName: "DA_Pyke19", hex: 27, items: ["TFT_Item_GuardianAngel"] },
  ],
  early: [
    { apiName: "DA_Renekton19", hex: 22 },
    {
      apiName: "DA_Zoe19",
      hex: 23,
      items: ["TFT_Item_JeweledGauntlet", "TFT_Item_SpearOfShojin", "TFT_Item_StatikkShiv"],
    },
    { apiName: "DA_Taric19", hex: 24, items: ["TFT_Item_FrozenHeart"] },
    { apiName: "DA_Annie19", hex: 25 },
  ],
  augments: [
    "DA_PromisedProtection",
    "DA_CyberneticUplink_Gold",
    "DA_GlassCannon_Silver",
    "DA_GlassCannon_Gold",
    "DA_BuriedTreasuresIII",
    "DA_CommerceCore",
    "DA_WandOverflow",
    "DA_PandorasItemsIIPlus",
  ],
  tips: [
    "On carousels and early slams, look for Jeweled Gauntlet, Spear of Shojin, Protector's Vow and Void Staff.",
    "At level 9, add Elise, Aurora and Shyvana to the board.",
    "Alistar can also hold Horizon Focus.",
    "Aurora can also hold Manazane.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-12-15",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-backstage-access",
  },
} satisfies Comp;
