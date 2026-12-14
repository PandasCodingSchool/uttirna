import metaJson from '../../public/data/atlas/meta.json';
import riversJson from '../../public/data/atlas/rivers.json';
import lakesJson from '../../public/data/atlas/lakes.json';
import parksJson from '../../public/data/atlas/parks.json';
import sanctJson from '../../public/data/atlas/sanct.json';
import passesJson from '../../public/data/atlas/passes.json';
import peaksJson from '../../public/data/atlas/peaks.json';
import damsJson from '../../public/data/atlas/dams.json';
import ramsarJson from '../../public/data/atlas/ramsar.json';
import bioJson from '../../public/data/atlas/bio.json';
import tigerJson from '../../public/data/atlas/tiger.json';

import {
  ATLAS_CATEGORIES,
  ATLAS_CATEGORY_MAP,
  getItemName,
  type AtlasCategoryConfig,
  type AtlasCategoryId,
  type AtlasFeatureItem,
  type AtlasLang,
} from '@app/types/atlas';
import {
  ATLAS_SEO_BY_ID,
  ATLAS_SEO_BY_SLUG,
  ATLAS_SEO_CATEGORIES,
  buildAtlasPath,
  cleanVerifiedFact,
  computeItemSlugs,
  findItemIndexBySlug,
  type AtlasCategorySeoMeta,
} from '@app/utils/atlasUtils';

const SERVER_CATEGORY_DATA: Record<AtlasCategoryId, AtlasFeatureItem[]> = {
  rivers: riversJson as AtlasFeatureItem[],
  lakes: lakesJson as AtlasFeatureItem[],
  parks: parksJson as AtlasFeatureItem[],
  sanct: sanctJson as AtlasFeatureItem[],
  passes: passesJson as AtlasFeatureItem[],
  peaks: peaksJson as AtlasFeatureItem[],
  dams: damsJson as AtlasFeatureItem[],
  ramsar: ramsarJson as AtlasFeatureItem[],
  bio: bioJson as AtlasFeatureItem[],
  tiger: tigerJson as AtlasFeatureItem[],
};

export function readCategoryItemsSync(categoryId: AtlasCategoryId): AtlasFeatureItem[] {
  return SERVER_CATEGORY_DATA[categoryId] ?? [];
}

export function readAllCategoryCountsSync(): Record<AtlasCategoryId, number> {
  return metaJson.counts as Record<AtlasCategoryId, number>;
}

export interface EnrichedAtlasItem {
  index: number;
  slug: string;
  item: AtlasFeatureItem;
  displayName: string;
  cleanedFact: string;
  href: string;
}

export function getEnrichedCategoryItems(
  categoryId: AtlasCategoryId,
  lang: AtlasLang,
): EnrichedAtlasItem[] {
  const raw = readCategoryItemsSync(categoryId);
  const slugs = computeItemSlugs(raw);
  return raw.map((item, index) => ({
    index,
    slug: slugs[index],
    item,
    displayName: getItemName(item, lang),
    cleanedFact: cleanVerifiedFact(item, lang),
    href: buildAtlasPath(lang, categoryId, slugs[index]),
  }));
}

export function getRelatedItems(
  categoryId: AtlasCategoryId,
  currentIndex: number,
  lang: AtlasLang,
  limit = 8,
): EnrichedAtlasItem[] {
  const all = getEnrichedCategoryItems(categoryId, lang);
  const current = all[currentIndex];
  if (!current) return [];

  const sameState = current.item.st
    ? all.filter((x) => x.index !== currentIndex && x.item.st === current.item.st)
    : [];
  if (sameState.length >= limit) {
    return sameState.slice(0, limit);
  }
  const seen = new Set<number>([currentIndex, ...sameState.map((x) => x.index)]);
  const others = all.filter((x) => !seen.has(x.index));
  return [...sameState, ...others].slice(0, limit);
}

/**
 * Returns bidirectional hreflang alternates ONLY when both EN and HI pages are indexed.
 */
export function getCategoryAlternates(
  seoMeta: AtlasCategorySeoMeta,
): { hreflang: string; href: string }[] | undefined {
  if (!seoMeta.indexEn || !seoMeta.hasHindiPage || !seoMeta.indexHi) {
    return undefined;
  }
  return [
    { hreflang: 'en-IN', href: `/maps/${seoMeta.slug}` },
    { hreflang: 'hi-IN', href: `/hi/maps/${seoMeta.slug}` },
    { hreflang: 'x-default', href: `/maps/${seoMeta.slug}` },
  ];
}

export function getHubAlternates(): { hreflang: string; href: string }[] {
  return [
    { hreflang: 'en-IN', href: '/maps' },
    { hreflang: 'hi-IN', href: '/hi/maps' },
    { hreflang: 'x-default', href: '/maps' },
  ];
}

export {
  ATLAS_CATEGORIES,
  ATLAS_CATEGORY_MAP,
  ATLAS_SEO_BY_ID,
  ATLAS_SEO_BY_SLUG,
  ATLAS_SEO_CATEGORIES,
  buildAtlasPath,
  cleanVerifiedFact,
  computeItemSlugs,
  findItemIndexBySlug,
  type AtlasCategoryConfig,
  type AtlasCategoryId,
  type AtlasCategorySeoMeta,
  type AtlasFeatureItem,
  type AtlasLang,
};
