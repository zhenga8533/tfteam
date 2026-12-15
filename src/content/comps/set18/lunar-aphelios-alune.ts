import type { Comp } from "../../types";

export default {
  slug: "set18-lunar-aphelios-alune",
  name: "Lunar Aphelios & Alune",
  set: 18,
  tier: "X",
  playstyle: "Fast 8",
  difficulty: "Hard",
  summary:
    "A level 8 comp that rolls for Aphelios. Aphelios (Kraken's Fury, Guinsoo's Rageblade and Last Whisper) carries alongside Alune (Blue Buff, Archangel's Staff and Void Staff). The board runs 3 Solar, 4 Lunar and 2 Defender.",
  board: [
    { apiName: "DA_Sentinel18", hex: 3, items: ["DA_18_EmblemLunar"] },
    {
      apiName: "DA_18_Lillia",
      hex: 4,
      items: ["TFT_Item_FrozenHeart", "TFT_Item_AdaptiveHelm", "TFT_Item_WarmogsArmor"],
    },
    { apiName: "DA_Amumu18", hex: 9 },
    { apiName: "DA_18_Diana", hex: 10 },
    { apiName: "DA_18_Sejuani", hex: 17 },
    { apiName: "DA_18_Leona", hex: 18 },
    {
      apiName: "DA_18_Alune",
      hex: 25,
      carry: true,
      items: ["TFT_Item_BlueBuff", "TFT_Item_ArchangelsStaff", "TFT_Item_StatikkShiv"],
    },
    { apiName: "DA_18_Kayle", hex: 26 },
    {
      apiName: "DA_18_Aphelios",
      hex: 27,
      carry: true,
      items: ["TFT_Item_RunaansHurricane", "TFT_Item_GuinsoosRageblade", "TFT_Item_LastWhisper"],
    },
  ],
  early: [
    { apiName: "DA_18_Shen", hex: 1 },
    { apiName: "DA_18_Leona", hex: 2 },
    { apiName: "DA_18_Camille", hex: 3 },
    { apiName: "DA_18_Akali_AD", hex: 4, items: ["TFT_Item_GuinsoosRageblade"] },
  ],
  augments: [
    "DA_18_SolarTraitAugment",
    "DA_PandorasBench",
    "DA_PrismaticTicket",
    "DA_MissedConnections",
    "DA_CraftedCrafting",
  ],
  tips: [
    "On carousels and early slams, look for Guinsoo's Rageblade, Warmog's Armor, Chain Vest and Sparring Gloves.",
    "At level 9, add Rakan and Shen to the board.",
    "Favor economy, item and combat augments, in that order.",
  ],
  updatedAt: "2026-11-30",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-18-solar-eclipse",
  },
} satisfies Comp;
