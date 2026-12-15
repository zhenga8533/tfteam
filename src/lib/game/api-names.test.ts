import { describe, expect, it } from "vitest";
import { setOfApiName } from "./api-names";

describe("setOfApiName", () => {
  it("reads the set from set-specific apiNames", () => {
    expect(setOfApiName("TFT17_Aatrox")).toBe(17);
    expect(setOfApiName("DA_18_Veigar")).toBe(18);
    expect(setOfApiName("TFT9_Consumable_GoldenItemRemover")).toBe(9);
    expect(setOfApiName("DA_Lux18_Blossom")).toBe(18);
    expect(setOfApiName("DA_Juggernaut18")).toBe(18);
  });

  it("has no set for shared apiNames", () => {
    expect(setOfApiName("TFT_Item_InfinityEdge")).toBeUndefined();
    expect(setOfApiName("Fishbones")).toBeUndefined();
    expect(setOfApiName("DA_BeltSmith2")).toBeUndefined();
    expect(setOfApiName("DA_BlueBuff")).toBeUndefined();
  });
});
