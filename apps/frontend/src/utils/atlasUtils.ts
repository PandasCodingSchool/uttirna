import type { AtlasCategoryId, AtlasFeatureItem, AtlasLang } from '../types/atlas';

export interface AtlasCategorySeoMeta {
  id: AtlasCategoryId;
  slug: string;
  enTitle: string;
  hiTitle: string;
  indexEn: boolean;
  hasHindiPage: boolean;
  indexHi: boolean;
}

export const ATLAS_SEO_CATEGORIES: AtlasCategorySeoMeta[] = [
  { id: 'rivers', slug: 'rivers', enTitle: 'Rivers of India', hiTitle: 'भारत की नदियाँ', indexEn: true, hasHindiPage: true, indexHi: true },
  { id: 'lakes', slug: 'lakes', enTitle: 'Lakes of India', hiTitle: 'भारत की झीलें', indexEn: true, hasHindiPage: true, indexHi: true },
  { id: 'parks', slug: 'national-parks', enTitle: 'National Parks in India', hiTitle: 'भारत के राष्ट्रीय उद्यान', indexEn: true, hasHindiPage: false, indexHi: false },
  { id: 'sanct', slug: 'wildlife-sanctuaries', enTitle: 'Wildlife Sanctuaries in India', hiTitle: 'भारत के वन्यजीव अभयारण्य', indexEn: true, hasHindiPage: false, indexHi: false },
  { id: 'passes', slug: 'mountain-passes', enTitle: 'Mountain Passes of India', hiTitle: 'भारत के पर्वतीय दर्रे', indexEn: true, hasHindiPage: true, indexHi: true },
  { id: 'peaks', slug: 'peaks', enTitle: 'Mountain Peaks of India', hiTitle: 'भारत के पर्वत शिखर', indexEn: false, hasHindiPage: true, indexHi: false },
  { id: 'dams', slug: 'dams', enTitle: 'Major Dams in India', hiTitle: 'भारत के प्रमुख बाँध', indexEn: false, hasHindiPage: true, indexHi: false },
  { id: 'ramsar', slug: 'ramsar-sites', enTitle: 'Ramsar Wetland Sites in India', hiTitle: 'भारत के रामसर आर्द्रभूमि स्थल', indexEn: true, hasHindiPage: false, indexHi: false },
  { id: 'bio', slug: 'biosphere-reserves', enTitle: 'Biosphere Reserves in India', hiTitle: 'भारत के जैवमंडल आरक्षित क्षेत्र', indexEn: false, hasHindiPage: true, indexHi: false },
  { id: 'tiger', slug: 'tiger-reserves', enTitle: 'Tiger Reserves in India', hiTitle: 'भारत के बाघ अभयारण्य', indexEn: true, hasHindiPage: false, indexHi: false },
];

export const ATLAS_SEO_BY_ID: Record<AtlasCategoryId, AtlasCategorySeoMeta> = Object.fromEntries(
  ATLAS_SEO_CATEGORIES.map((c) => [c.id, c]),
) as Record<AtlasCategoryId, AtlasCategorySeoMeta>;

export const ATLAS_SEO_BY_SLUG: Record<string, AtlasCategorySeoMeta> = Object.fromEntries(
  ATLAS_SEO_CATEGORIES.flatMap((c) => [
    [c.slug, c],
    [c.id, c],
  ]),
);

export function slugifyAtlasText(text: string): string {
  return (
    text
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'item'
  );
}

/**
 * Generates collision-free deterministic slugs for every item in a category
 * (e.g. disambiguating multi-state sanctuaries like National Chambal by state).
 */
export function computeItemSlugs(items: AtlasFeatureItem[]): string[] {
  const baseSlugs = items.map((it) => slugifyAtlasText(it.name));
  const counts = new Map<string, number>();
  for (const s of baseSlugs) {
    counts.set(s, (counts.get(s) ?? 0) + 1);
  }
  const used = new Set<string>();
  return items.map((it, idx) => {
    const base = baseSlugs[idx];
    let candidate =
      (counts.get(base) ?? 0) > 1 && it.st ? `${base}-${slugifyAtlasText(it.st)}` : base;
    if (used.has(candidate)) {
      candidate = `${candidate}-${idx + 1}`;
    }
    used.add(candidate);
    return candidate;
  });
}

export function findItemIndexBySlug(items: AtlasFeatureItem[], targetSlug: string): number {
  const clean = targetSlug.trim().toLowerCase();
  const slugs = computeItemSlugs(items);
  const exactIdx = slugs.indexOf(clean);
  if (exactIdx !== -1) return exactIdx;
  return items.findIndex((it) => slugifyAtlasText(it.name) === clean);
}

export function buildAtlasPath(
  lang: AtlasLang,
  categoryId?: AtlasCategoryId,
  itemSlug?: string | null,
): string {
  if (!categoryId) {
    return lang === 'hi' ? '/hi/maps' : '/maps';
  }
  const meta = ATLAS_SEO_BY_ID[categoryId];
  const effectiveLang: AtlasLang = lang === 'hi' && meta.hasHindiPage ? 'hi' : 'en';
  const prefix = effectiveLang === 'hi' ? '/hi/maps' : '/maps';
  return itemSlug ? `${prefix}/${meta.slug}/${itemSlug}` : `${prefix}/${meta.slug}`;
}

/**
 * Strips UI/map-instruction and pure state+type boilerplate from item facts
 * so template text is never counted or displayed as page content.
 */
export function cleanVerifiedFact(item: AtlasFeatureItem, lang: AtlasLang): string {
  if (lang === 'hi') {
    let f = (item.hf || '').trim();
    f = f.replace(/मानचित्र पर राज्य दिखाया गया है।?/g, '').trim();
    f = f.replace(/^[^।]+ का वन्यजीव अभयारण्य।?$/u, '').trim();
    f = f.replace(/^[^।]+।\s*बाघ अभयारण्य(?:\s*\(टाइगर रिज़र्व\))?।?$/u, '').trim();
    return f;
  }

  let f = (item.fact || '').trim();
  f = f.replace(/The state is highlighted on the map\.?/gi, '').trim();
  f = f.replace(/^Wildlife sanctuary in [^.]+\.?$/i, '').trim();
  f = f.replace(/^[^.]+\.\s*Tiger reserve\.?$/i, '').trim();
  if (item.st) {
    const escapedSt = item.st.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const strippedStatePrefix = f.replace(new RegExp(`^${escapedSt}\\.\\s*`, 'i'), '').trim();
    if (strippedStatePrefix) {
      f = strippedStatePrefix;
    } else if (f.toLowerCase() === `${item.st.toLowerCase()}.`) {
      f = '';
    }
  }
  return f;
}
