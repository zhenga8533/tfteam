import type { Comp } from "../../types";

export default {
  slug: "set19-trickshot-draven-viego",
  name: "Trickshot Draven & Viego",
  set: 19,
  tier: "B",
  playstyle: "Reroll",
  difficulty: "Medium",
  summary:
    "A 3-cost reroll comp built around three-star Draven. Draven (Blue Buff, Last Whisper and Infinity Edge) carries alongside Viego (Infinity Edge, Sterak's Gage and Edge of Night). The board runs 4 Trickshot, 3 Pentakill and 2 Illbeats.",
  board: [
    {
      apiName: "DA_Braum19",
      hex: 4,
      star: 3,
      items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Crownguard", "TFT_Item_WarmogsArmor"],
    },
    { apiName: "DA_Yorick19", hex: 15 },
    { apiName: "DA_Yone19", hex: 19 },
    {
      apiName: "DA_Viego19",
      hex: 20,
      star: 3,
      carry: true,
      items: ["TFT_Item_InfinityEdge", "TFT_Item_SteraksGage", "TFT_Item_GuardianAngel"],
    },
    { apiName: "DA_Gnar19", hex: 21 },
    { apiName: "DA_Kaisa19", hex: 22 },
    {
      apiName: "DA_Draven19",
      hex: 26,
      star: 3,
      carry: true,
      items: ["TFT_Item_BlueBuff", "TFT_Item_LastWhisper", "TFT_Item_InfinityEdge"],
    },
    { apiName: "DA_TwistedFate19", hex: 27 },
  ],
  early: [
    { apiName: "DA_Viego19", hex: 22, carry: true, items: ["TFT_Item_InfinityEdge", "TFT_Item_BlueBuff"] },
    { apiName: "DA_Taric19", hex: 23 },
    { apiName: "DA_Gnar19", hex: 24 },
    { apiName: "DA_Olaf19", hex: 25, items: ["TFT_Item_GargoyleStoneplate"] },
  ],
  augments: [
    "DA_SwordSmith1",
    "DA_Swordsmith",
    "DA_SwordOverflow",
    "DA_LegionOfThrees",
    "DA_AllThatShimmers",
    "DA_SoloLeveling",
    "DA_SmallGrabBag",
    "DA_CyberneticImplants_Gold",
  ],
  tips: [
    "On carousels and early slams, look for Gargoyle Stoneplate, Infinity Edge, Last Whisper and Tear of the Goddess.",
    "At level 9, add Ahri and Garen to the board.",
    "Viego can also hold IllBeats Emblem, Fishbones and Gold Collector.",
    "Draven can also hold Silvermere Dawn and Blue Buff.",
    "Favor item, economy and combat augments, in that order.",
  ],
  updatedAt: "2026-12-15",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-draven-viego",
  },
} satisfies Comp;
