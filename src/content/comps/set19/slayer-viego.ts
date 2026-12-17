import type { Comp } from "../../types";

export default {
  slug: "set19-slayer-viego",
  name: "Slayer Viego",
  set: 19,
  tier: "B",
  playstyle: "Reroll",
  difficulty: "Medium",
  summary:
    "A 3-cost reroll comp built around three-star Viego. Viego (Edge of Night, Infinity Edge and Hand Of Justice) carries alongside Briar (Sterak's Gage, Bloodthirster and Titan's Resolve). The board runs 6 Slayer, 2 Choreographer and 2 Heartsteel.",
  board: [
    {
      apiName: "DA_Amumu19",
      hex: 4,
      star: 3,
      items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Crownguard", "TFT_Item_WarmogsArmor"],
    },
    { apiName: "DA_Garen19", hex: 20, items: ["TFT_Item_SpectralGauntlet", "TFT_Item_RedBuff"] },
    { apiName: "DA_Yone19", hex: 21 },
    { apiName: "DA_Kayn19", hex: 22 },
    { apiName: "DA_Camille19", hex: 23 },
    { apiName: "DA_Yasuo19", hex: 24 },
    {
      apiName: "DA_Briar19",
      hex: 26,
      star: 3,
      carry: true,
      items: ["TFT_Item_SteraksGage", "TFT_Item_Bloodthirster", "TFT_Item_TitansResolve"],
    },
    {
      apiName: "DA_Viego19",
      hex: 27,
      star: 3,
      carry: true,
      items: ["TFT_Item_GuardianAngel", "TFT_Item_InfinityEdge", "TFT_Item_UnstableConcoction"],
    },
  ],
  early: [
    { apiName: "DA_Viego19", hex: 22, carry: true },
    { apiName: "DA_Kayn19", hex: 23 },
    { apiName: "DA_Elise19", hex: 24 },
    { apiName: "DA_Sett19", hex: 25 },
  ],
  augments: [
    "DA_FocusedFire",
    "DA_HeroicGrabBag",
    "DA_GroupHugII",
    "DA_InfinityProtection",
    "DA_ComebackStory",
    "DA_Swordsmith",
    "DA_SwordOverflow",
    "DA_CyberneticImplants_Gold",
  ],
  tips: [
    "On carousels and early slams, look for Infinity Edge, Gargoyle Stoneplate, B.F. Sword and Sparring Gloves.",
    "At level 9, add Nidalee, Olaf and Yorick to the board.",
    "Viego can also hold Fishbones, Gold Collector and Dawncore.",
    "Viego can also hold Rapid Firecannon, Zhonya's Paradox and Mittens.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-12-17",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-slayer-viego",
  },
} satisfies Comp;
