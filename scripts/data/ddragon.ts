import { CDRAGON_BASE } from "./cdragon.ts";

/**
 * Riot's Data Dragon: official, but thin TFT data (names, costs, icons, augment text) for the current live set only.
 * Used to fill in a set CommunityDragon doesn't export yet; see `partial-set.ts`.
 */
export const DDRAGON_BASE = "https://ddragon.leagueoflegends.com";

interface DataDragonImage {
  full: string;
  icon?: string;
  group: string;
}

export interface DataDragonChampion {
  id: string;
  name: string;
  /** The shop tier, 1–5; `cost` can be higher (7-cost champions sit in the 5-cost tier). */
  tier: number;
  cost: number;
  /** `full` is the splash art, `icon` the square portrait. */
  image: DataDragonImage;
}

export interface DataDragonEntry {
  id: string;
  name: string;
  image: DataDragonImage;
}

export interface DataDragonAugment extends DataDragonEntry {
  description: string;
}

export interface DataDragon {
  version: string;
  champions: DataDragonChampion[];
  traits: DataDragonEntry[];
  items: DataDragonEntry[];
  augments: DataDragonAugment[];
}

/** The client's item list (augments included), whose icon paths carry augment tiers. */
export interface ClientItem {
  nameId: string;
  squareIconPath: string;
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`GET ${url} failed: ${response.status} ${response.statusText}`);
  return (await response.json()) as T;
}

// A "+" augment names its own image (e.g. "DA_AllThatShimmers+.png") but Data Dragon only has the base augment's,
// which is the icon the game shows for both.
export const dataDragonImage = (version: string, image: DataDragonImage, file = image.full) =>
  `${DDRAGON_BASE}/cdn/${version}/img/${image.group}/${file.replace(/\+/g, "")}`;

export async function fetchDataDragon(): Promise<DataDragon> {
  const [version] = await fetchJson<string[]>(`${DDRAGON_BASE}/api/versions.json`);
  if (!version) throw new Error("Data Dragon lists no versions");
  const file = <T>(name: string) =>
    fetchJson<{ data: Record<string, T> }>(`${DDRAGON_BASE}/cdn/${version}/data/en_US/${name}.json`).then(({ data }) =>
      Object.values(data),
    );
  const [champions, traits, items, augments] = await Promise.all([
    file<DataDragonChampion>("tft-champion"),
    file<DataDragonEntry>("tft-trait"),
    file<DataDragonEntry>("tft-item"),
    file<DataDragonAugment>("tft-augments"),
  ]);
  return { version, champions, traits, items, augments };
}

export const fetchClientItems = () =>
  fetchJson<ClientItem[]>(`${CDRAGON_BASE}/latest/plugins/rcp-be-lol-game-data/global/default/v1/tftitems.json`);
