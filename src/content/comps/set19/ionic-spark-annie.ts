import type { Comp } from "../../types";

export default {
  slug: "set19-ionic-spark-annie",
  name: "Ionic Spark Annie",
  set: 19,
  tier: "X",
  playstyle: "Reroll",
  difficulty: "Easy",
  summary:
    "A 2-cost reroll comp built around three-star Annie. Annie (Jeweled Gauntlet, Spear of Shojin and Striker's Flail) carries. The board runs 7 Ionic Spark, 3 Frontman and 2 Arcanist.",
  board: [
    {
      apiName: "DA_Shyvana19",
      hex: 5,
      items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_FrozenHeart"],
    },
    { apiName: "DA_Elise19", hex: 6 },
    { apiName: "DA_KSante19", hex: 11 },
    { apiName: "DA_Gwen19", hex: 12, items: ["TFT_Item_Morellonomicon", "TFT_Item_StatikkShiv"] },
    { apiName: "DA_Tibbers19", hex: 13, star: 3 },
    { apiName: "DA_Lux19", hex: 19 },
    { apiName: "DA_Aurora19", hex: 20 },
    { apiName: "DA_Swain19", hex: 26 },
    {
      apiName: "DA_Annie19",
      hex: 27,
      star: 3,
      carry: true,
      items: ["TFT_Item_JeweledGauntlet", "TFT_Item_SpearOfShojin", "TFT_Item_PowerGauntlet"],
    },
  ],
  early: [
    { apiName: "DA_Taric19", hex: 22 },
    { apiName: "DA_Yunara19", hex: 23 },
    { apiName: "DA_Elise19", hex: 24 },
    { apiName: "DA_Annie19", hex: 25, carry: true, items: ["TFT_Item_JeweledGauntlet", "TFT_Item_SpearOfShojin"] },
  ],
  augments: [
    "DA_Annie19_HeroAugment",
    "DA_GroupHugI",
    "DA_GroupHugII",
    "DA_HeroicGrabBagPlus",
    "DA_VerticalityIII",
    "DA_SpiritOfRedemption",
    "DA_IonicSpark19_OurHeartsAligned",
    "DA_ArmedAndGenerous",
  ],
  tips: [
    "On carousels and early slams, look for Jeweled Gauntlet, Spear of Shojin, Giant's Belt and Tear of the Goddess.",
    "At level 9, add Ekko to the board.",
    "Annie can also hold Spear of Shojin, Jeweled Gauntlet and Hextech Gunblade.",
    "Favor item and economy augments, in that order.",
  ],
  updatedAt: "2026-12-17",
  source: {
    name: "TFT Academy",
    url: "https://tftacademy.com/tierlist/comps/set-19-tibbers-i-cant-see-the-stage-annie",
  },
} satisfies Comp;
