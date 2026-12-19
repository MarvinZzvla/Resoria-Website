import { absoluteUrl } from './assets';
import { landingSlugs } from './landings';
import { getLegalAlternatePaths } from './legal';
import { productSlugs } from './product-details';

function xmlEscape(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export function sitemapPaths(): string[] {
  const paths = [
    '/es/',
    '/en/',
    getLegalAlternatePaths('privacy').es,
    getLegalAlternatePaths('privacy').en,
    getLegalAlternatePaths('terms').es,
    getLegalAlternatePaths('terms').en,
    ...productSlugs.flatMap((slug) => [`/es/productos/${slug}/`, `/en/productos/${slug}/`]),
    ...landingSlugs('es').map((slug) => `/es/${slug}/`),
    ...landingSlugs('en').map((slug) => `/en/${slug}/`),
  ];

  return [...new Set(paths)].sort();
}

export function buildSitemapIndexXml(site?: URL | string): string {
  const sitemapUrl = xmlEscape(absoluteUrl('/sitemap-0.xml', site));
  return `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${sitemapUrl}</loc></sitemap></sitemapindex>`;
}

export function buildSitemapXml(site?: URL | string): string {
  const urls = sitemapPaths()
    .map((path) => `<url><loc>${xmlEscape(absoluteUrl(path, site))}</loc></url>`)
    .join('');

  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
}
