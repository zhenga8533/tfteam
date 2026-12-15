import type { Comp } from "../../types";

export default {
  slug: "set19-bodyguard-akali-k-da",
  name: "Bodyguard Akali (K/DA)",
  set: 19,
  tier: "C",
  playstyle: "Fast 8",
  difficulty: "Easy",
  summary:
    "A level 8 comp that rolls for Akali (K/DA). Akali (K/DA) (Edge of Night, Red Buff and Infinity Edge) carries alongside Ahri (Spear of Shojin, Jeweled Gauntlet and Void Staff). The board runs 2 Bodyguard and 2 Choreographer.",
  board: [
    {
      apiName: "DA_Leona19",
      hex: 3,
      items: ["TFT_Item_WarmogsArmor", "TFT_Item_FrozenHeart", "TFT_Item_GargoyleStoneplate"],
    },
    { apiName: "DA_Gragas19", hex: 9 },
    { apiName: "DA_Lillia19", hex: 10 },
    { apiName: "DA_Garen19", hex: 11, items: ["DA_KDA19_Emblem"] },
    {
      apiName: "DA_AkaliKDA19",
      hex: 14,
      carry: true,
      items: ["TFT_Item_GuardianAngel", "TFT_Item_RapidFireCannon", "TFT_Item_InfinityEdge"],
    },
    {
      apiName: "DA_19_Ahri",
      hex: 21,
      carry: true,
      items: ["TFT_Item_SpearOfShojin", "TFT_Item_JeweledGauntlet", "TFT_Item_StatikkShiv"],
    },
    { apiName: "DA_Neeko19", hex: 22 },
    { apiName: "DA_Evelynn19", hex: 26, star: 3, items: ["TFT_Item_JeweledGauntlet", "TFT_Item_RabadonsDeathcap"] },
    { apiName: "DA_Kaisa19", hex: 27, star: 3, items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_RunaansHurricane"] },
  ],
  early: [
    { apiName: "DA_Ekko19", hex: 22 },
    { apiName: "DA_Neeko19", hex: 23, items: ["TFT_Item_SpearOfShojin", "TFT_Item_JeweledGauntlet"] },
    { apiName: "DA_Lillia19", hex: 24 },
    { apiName: "DA_Gragas19", hex: 25 },
  ],
  augments: [
    "DA_19_KDACrown",
    "DA_GlassCannon_Gold",
    "DA_Staffsmith",
    "DA_CasterApprentice",
    "DA_VerticalityIII",
    "DA_CyberneticUplink_Gold",
    "DA_TradeSector",
    "DA_CommerceCore",
  ],
  tips: [
    "On carousels and early slams, look for Jeweled Gauntlet, Gargoyle Stoneplate, Tear of the Goddess and Recurve Bow.",
    "Favor economy and item augments, in that order.",
  ],
  updatedAt: "2026-12-15",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-firestarter",
  },
} satisfies Comp;
