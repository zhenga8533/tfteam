/**
 * The set an apiName belongs to, when it says: `TFT17_Aatrox`, `DA_17_Aatrox` and `DA_Lux18_Blossom` are their set's.
 * Shared names such as `TFT_Item_InfinityEdge` belong to no set, nor do ones ending in a small number (`DA_BeltSmith2`
 * is an augment's level).
 */
export function setOfApiName(apiName: string): number | undefined {
  const set = apiName.match(/^(?:TFT|DA_)(\d+)_/i)?.[1] ?? apiName.match(/^DA_[a-z]+(\d{2})(?:_|$)/i)?.[1];
  return set ? Number(set) : undefined;
}
