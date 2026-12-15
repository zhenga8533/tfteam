import type { Comp } from "../../types";

export default {
  slug: "set18-blackthorn-warwick",
  name: "Blackthorn Warwick",
  set: 18,
  tier: "B",
  playstyle: "Reroll",
  difficulty: "Medium",
  summary:
    "A 2-cost reroll comp built around three-star Warwick. Warwick (Sterak's Gage, Titan's Resolve and Spear of Shojin) carries alongside Murkwolf (Edge of Night, Quicksilver and Hand Of Justice). The board runs 4 Blackthorn, 4 Ravager and 3 Riftbeast.",
  board: [
    {
      apiName: "DA_Murkwolf18",
      hex: 0,
      star: 3,
      carry: true,
      items: ["TFT_Item_GuardianAngel", "TFT_Item_Quicksilver", "TFT_Item_UnstableConcoction"],
    },
    {
      apiName: "DA_18_Malphite",
      hex: 1,
      items: ["TFT_Item_Crownguard", "TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor"],
    },
    { apiName: "DA_18_RekSai", hex: 6 },
    {
      apiName: "DA_18_Warwick",
      hex: 7,
      star: 3,
      carry: true,
      items: ["TFT_Item_SteraksGage", "TFT_Item_TitansResolve", "TFT_Item_SpearOfShojin"],
    },
    { apiName: "DA_Brambleback18", hex: 14, items: ["TFT_Item_ThiefsGloves"] },
    { apiName: "DA_Krug18", hex: 17, star: 3 },
    { apiName: "DA_18_Azir", hex: 21 },
    { apiName: "DA_18_Akali_AD", hex: 22 },
  ],
  early: [
    {
      apiName: "DA_18_Warwick",
      hex: 1,
      carry: true,
      items: ["TFT_Item_SpearOfShojin", "TFT_Item_TitansResolve", "TFT_Item_SteraksGage"],
    },
    { apiName: "DA_18_RekSai", hex: 2 },
    { apiName: "DA_18_Kobuko", hex: 3 },
    { apiName: "DA_Murkwolf18", hex: 4, carry: true },
  ],
  augments: ["DA_URF", "DA_UrfsGrabBag", "DA_GroupHugI", "DA_SwordOverflow"],
  tips: [
    "On carousels and early slams, look for Spear of Shojin, Titan's Resolve, B.F. Sword and Giant's Belt.",
    "At level 9, add Diana to the board.",
    "Warwick can also hold Mittens, Infinity Force and Dawncore.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-11-30",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-18-warwick-rr",
  },
} satisfies Comp;
