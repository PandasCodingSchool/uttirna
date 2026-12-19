import type {
  AtlasBordersData,
  AtlasCategoryId,
  AtlasFeatureItem,
  AtlasMetaData,
  AtlasTerrainData,
} from '../types/atlas';

/**
 * Single data-access module for the India 3D Atlas.
 * Currently fetches static JSON files from `/data/atlas/*.json` with in-memory caching.
 * To move to a backend API later, change `ATLAS_DATA_BASE` or these fetch helpers in one place.
 */
const ATLAS_DATA_BASE = '/data/atlas';

let terrainPromise: Promise<AtlasTerrainData> | null = null;
let bordersPromise: Promise<AtlasBordersData> | null = null;
let metaPromise: Promise<AtlasMetaData> | null = null;
const categoryCache = new Map<AtlasCategoryId, Promise<AtlasFeatureItem[]>>();

async function fetchJson<T>(file: string): Promise<T> {
  const res = await fetch(`${ATLAS_DATA_BASE}/${file}`);
  if (!res.ok) {
    throw new Error(`Failed to load atlas data (${file}: HTTP ${res.status})`);
  }
  return res.json() as Promise<T>;
}

export function loadAtlasMeta(): Promise<AtlasMetaData> {
  if (!metaPromise) {
    metaPromise = fetchJson<AtlasMetaData>('meta.json').catch((err) => {
      metaPromise = null;
      throw err;
    });
  }
  return metaPromise;
}

export function loadAtlasTerrain(): Promise<AtlasTerrainData> {
  if (!terrainPromise) {
    terrainPromise = fetchJson<AtlasTerrainData>('terrain.json').catch((err) => {
      terrainPromise = null;
      throw err;
    });
  }
  return terrainPromise;
}

export function loadAtlasBorders(): Promise<AtlasBordersData> {
  if (!bordersPromise) {
    bordersPromise = fetchJson<AtlasBordersData>('borders.json').catch((err) => {
      bordersPromise = null;
      throw err;
    });
  }
  return bordersPromise;
}

export function loadAtlasBaseGeometry(): Promise<[AtlasTerrainData, AtlasBordersData]> {
  return Promise.all([loadAtlasTerrain(), loadAtlasBorders()]);
}

export function loadAtlasCategory(category: AtlasCategoryId): Promise<AtlasFeatureItem[]> {
  let cached = categoryCache.get(category);
  if (!cached) {
    cached = fetchJson<AtlasFeatureItem[]>(`${category}.json`).catch((err) => {
      categoryCache.delete(category);
      throw err;
    });
    categoryCache.set(category, cached);
  }
  return cached;
}
