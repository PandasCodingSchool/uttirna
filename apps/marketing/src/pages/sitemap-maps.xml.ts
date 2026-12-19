import type { APIRoute } from 'astro';
import { absoluteUrl } from '../lib/site';
import {
  ATLAS_SEO_CATEGORIES,
  getCategoryAlternates,
  getHubAlternates,
} from '../lib/atlasSeo';
import { MARITIME_CHOKEPOINTS } from '../data/maps/maritime-chokepoints';

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

interface SitemapEntry {
  path: string;
  alternates?: { hreflang: string; href: string }[];
}

export const GET: APIRoute = () => {
  const entries: SitemapEntry[] = [];

  // 1. English hub (/maps)
  entries.push({ path: '/maps', alternates: getHubAlternates() });

  // 2. Qualifying indexed English categories (7 categories >= 100 dataset words)
  for (const cat of ATLAS_SEO_CATEGORIES) {
    if (!cat.indexEn) continue;
    entries.push({
      path: `/maps/${cat.slug}`,
      alternates: getCategoryAlternates(cat),
    });
  }

  // 3. Hindi hub (/hi/maps)
  entries.push({ path: '/hi/maps', alternates: getHubAlternates() });

  // 4. Qualifying indexed Hindi categories (3 genuine-Hindi categories >= 100 dataset words)
  for (const cat of ATLAS_SEO_CATEGORIES) {
    if (!cat.hasHindiPage || !cat.indexHi) continue;
    entries.push({
      path: `/hi/maps/${cat.slug}`,
      alternates: getCategoryAlternates(cat),
    });
  }

  // 5. India 3D Atlas & Maritime Chokepoints hub + quiz + individual chokepoint pages
  entries.push({ path: '/maps/india' });
  entries.push({ path: '/maps/maritime-chokepoints' });
  entries.push({ path: '/maps/maritime-chokepoints/quiz' });
  for (const cp of MARITIME_CHOKEPOINTS) {
    entries.push({ path: `/maps/maritime-chokepoints/${cp.slug}` });
  }

  const urlNodes = entries
    .map((entry) => {
      const loc = escapeXml(absoluteUrl(entry.path));
      const altLinks = (entry.alternates ?? [])
        .map(
          (a) =>
            `\n    <xhtml:link rel="alternate" hreflang="${escapeXml(a.hreflang)}" href="${escapeXml(absoluteUrl(a.href))}" />`,
        )
        .join('');
      return `  <url>\n    <loc>${loc}</loc>${altLinks}\n  </url>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlNodes}
</urlset>`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
