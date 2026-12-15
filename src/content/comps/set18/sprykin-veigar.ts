import type { Comp } from "../../types";

export default {
  slug: "set18-sprykin-veigar",
  name: "Sprykin Veigar",
  set: 18,
  tier: "C",
  playstyle: "Reroll",
  difficulty: "Easy",
  summary:
    "A 1-cost reroll comp built around three-star Veigar. Veigar (Jeweled Gauntlet, Blue Buff and Hextech Gunblade) carries. The board runs 5 Sprykin, 4 Brawler and 2 Blackthorn.",
  board: [
    {
      apiName: "DA_18_RekSai",
      hex: 2,
      star: 3,
      items: ["TFT_Item_WarmogsArmor", "TFT_Item_GargoyleStoneplate", "TFT_Item_NightHarvester"],
    },
    { apiName: "DA_18_Rammus", hex: 4 },
    { apiName: "DA_Fiddlesticks18", hex: 5 },
    { apiName: "DA_18_Sett", hex: 6 },
    { apiName: "DA_18_GnarSmall", hex: 9 },
    { apiName: "DA_18_Kobuko", hex: 17, star: 3 },
    {
      apiName: "DA_18_Veigar",
      hex: 21,
      star: 3,
      carry: true,
      items: ["TFT_Item_JeweledGauntlet", "TFT_Item_BlueBuff", "TFT_Item_HextechGunblade"],
    },
    { apiName: "DA_18_Teemo", hex: 22, items: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon"] },
  ],
  early: [
    { apiName: "DA_18_RekSai", hex: 2 },
    { apiName: "DA_18_Kobuko", hex: 3 },
    { apiName: "DA_18_Teemo", hex: 23 },
    { apiName: "DA_18_Veigar", hex: 24, carry: true, items: ["TFT_Item_BlueBuff"] },
  ],
  augments: [
    "DA_LivingForge",
    "DA_ForgedInStrength",
    "DA_LatentForge",
    "DA_18_FloraFatalisAugment",
    "DA_MissedConnections",
    "DA_PandorasBench",
    "DA_DeadlierCaps",
  ],
  tips: [
    "On carousels and early slams, look for Blue Buff, Jeweled Gauntlet, Gargoyle Stoneplate and Giant's Belt.",
    "Veigar can also hold Blue Buff, Jeweled Gauntlet and Dawncore.",
    "Veigar can also hold Jeweled Gauntlet, Luden's Tempest and Flora Fatalis Emblem.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-11-30",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-18-dark-mages",
  },
} satisfies Comp;
