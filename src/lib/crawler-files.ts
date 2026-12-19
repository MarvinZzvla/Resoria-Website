import type { SiteContent } from '../types/content';
import type { LandingPage } from '../types/landing';
import es from '../content/es.json';
import en from '../content/en.json';
import { absoluteUrl } from './assets';
import { landingsFor, orderedLandings } from './landings';
import { getLegalDocument, getLegalPaths } from './legal';
import { getProductDetail, productSlugs } from './product-details';

const esContent = es as SiteContent;
const enContent = en as SiteContent;

const AI_AND_SEARCH_AGENTS = [
  'Googlebot',
  'Bingbot',
  'DuckDuckBot',
  'Applebot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
  'Amazonbot',
  'meta-externalagent',
] as const;

function originOf(site?: URL | string): string {
  return absoluteUrl('/', site).replace(/\/$/, '');
}

function url(path: string, site?: URL | string): string {
  return absoluteUrl(path, site);
}

function mdLink(name: string, href: string, note?: string): string {
  return note ? `- [${name}](${href}): ${note}` : `- [${name}](${href})`;
}

function productLines(content: SiteContent): string[] {
  return content.products.map((product) => {
    const plans = product.plans
      .map((plan) => `${plan.name} ${plan.price} ${plan.period}`.trim())
      .join('; ');
    return `- ${product.name}: ${product.description} Planes: ${plans}.`;
  });
}

function landingNote(page: LandingPage): string {
  return page.seo.description;
}

export function buildRobotsTxt(site?: URL | string): string {
  const sitemap = url('/sitemap-index.xml', site);
  const llms = url('/llms.txt', site);
  const llmsFull = url('/llms-full.txt', site);
  const origin = originOf(site);

  const sharedRules = ['Allow: /', 'Disallow: /demos/'];
  const namedGroups = AI_AND_SEARCH_AGENTS.flatMap((agent) => [
    `User-agent: ${agent}`,
    ...sharedRules,
    '',
  ]);

  const contact = esContent.contactSection.contactInfo;

  return [
    `# Resoria — ${origin}`,
    '# Public marketing pages may be crawled for web search and AI search.',
    `# Contact: ${contact.email}`,
    `# LLM overview: ${llms}`,
    `# Full LLM catalog: ${llmsFull}`,
    '',
    'User-agent: *',
    'Content-Signal: search=yes, ai-input=yes, ai-train=yes',
    ...sharedRules,
    '',
    ...namedGroups,
    `Sitemap: ${sitemap}`,
    '',
  ].join('\n');
}

export function buildLlmsTxt(site?: URL | string): string {
  const origin = originOf(site);
  const contact = esContent.contactSection.contactInfo;
  const keyNicaragua = [
    'sistema-para-restaurantes-nicaragua',
    'sistema-de-facturacion-nicaragua',
    'sistema-para-farmacias-nicaragua',
    'sistema-para-ferreterias-nicaragua',
    'sistema-para-pulperias-nicaragua',
    'sistema-para-mi-negocio-nicaragua',
  ];

  const nicaraguaLinks = keyNicaragua.map((slug) => {
    const page = orderedLandings('es').find((item) => item.slug === slug);
    if (!page) throw new Error(`Missing key landing: ${slug}`);
    return mdLink(page.seo.title, url(`/es/${page.slug}/`, site), landingNote(page));
  });

  return [
    '# Resoria',
    '',
    '> Resoria vende software para negocios en Nicaragua: Easy Restaurant (POS para restaurantes, cafeterías, bares, pizzerías y panaderías), Mi Inventario (inventario y POS de mostrador) y AuditSoft (gestión de auditorías). El sitio está en español de Nicaragua y en inglés.',
    '',
    `Base URL: ${origin}/`,
    '',
    'English: Resoria sells business software for Nicaragua. Easy Restaurant is a restaurant POS. Mi Inventario is inventory and counter POS. AuditSoft manages audits. Printed tickets or local invoices are not DGI electronic invoicing.',
    '',
    'Datos importantes:',
    '',
    '- Los tickets o facturas impresos en el local no son factura electrónica de la DGI y no se envían a la DGI.',
    '- Hay prueba gratis de 15 días en los productos publicados en el inicio.',
    '- Modalidades: pago mensual o pago único, según el producto.',
    `- Contacto: ${contact.email} · WhatsApp ${contact.whatsapp}`,
    '- Idiomas: español (`/es/`) e inglés (`/en/`). La raíz `/` redirige según el idioma del navegador.',
    `- Catálogo completo para agentes: ${url('/llms-full.txt', site)}`,
    '',
    '## Productos',
    '',
    ...productLines(esContent),
    '',
    '## Inicio y fichas',
    '',
    mdLink(esContent.seo.title, url('/es/', site), esContent.seo.description),
    mdLink(enContent.seo.title, url('/en/', site), enContent.seo.description),
    ...productSlugs.flatMap((slug) => {
      const detailEs = getProductDetail('es', slug);
      const detailEn = getProductDetail('en', slug);
      if (!detailEs || !detailEn) throw new Error(`Missing product detail: ${slug}`);
      return [
        mdLink(detailEs.seo.title, url(`/es/productos/${slug}/`, site), detailEs.seo.description),
        mdLink(detailEn.seo.title, url(`/en/productos/${slug}/`, site), detailEn.seo.description),
      ];
    }),
    mdLink('AuditSoft', 'https://auditsoft.resorias.com', 'Aplicación de AuditSoft.'),
    '',
    '## Páginas clave en Nicaragua',
    '',
    ...nicaraguaLinks,
    '',
    '## Optional',
    '',
    mdLink('Catálogo completo', url('/llms-full.txt', site), 'Todas las landings, fichas y páginas legales.'),
    mdLink('Sitemap', url('/sitemap-index.xml', site), 'URLs indexables del sitio.'),
    mdLink('Robots', url('/robots.txt', site), 'Reglas de rastreo.'),
    mdLink(
      getLegalDocument('es', 'privacy').seo.title,
      url(getLegalPaths('es').privacy, site),
      getLegalDocument('es', 'privacy').seo.description,
    ),
    mdLink(
      getLegalDocument('es', 'terms').seo.title,
      url(getLegalPaths('es').terms, site),
      getLegalDocument('es', 'terms').seo.description,
    ),
    '',
  ].join('\n');
}

function landingSection(
  locale: 'es' | 'en',
  productId: LandingPage['productId'],
  region: 'general' | 'nicaragua',
  site?: URL | string,
): string[] {
  return landingsFor(locale, productId, region).flatMap((page) => [
    mdLink(page.seo.title, url(`/${locale}/${page.slug}/`, site), landingNote(page)),
    `  ${page.lede}`,
  ]);
}

export function buildLlmsFullTxt(site?: URL | string): string {
  const origin = originOf(site);
  const contact = esContent.contactSection.contactInfo;

  const productBlocks = productSlugs.flatMap((slug) => {
    const detailEs = getProductDetail('es', slug);
    const detailEn = getProductDetail('en', slug);
    if (!detailEs || !detailEn) throw new Error(`Missing product detail: ${slug}`);
    return [
      `### ${detailEs.seo.title}`,
      '',
      mdLink(detailEs.seo.title, url(`/es/productos/${slug}/`, site), detailEs.seo.description),
      ...detailEs.whatIs.paragraphs.map((paragraph) => `- ES: ${paragraph}`),
      mdLink(detailEn.seo.title, url(`/en/productos/${slug}/`, site), detailEn.seo.description),
      ...detailEn.whatIs.paragraphs.map((paragraph) => `- EN: ${paragraph}`),
      '',
    ];
  });

  return [
    '# Resoria — catálogo completo',
    '',
    '> Catálogo de páginas públicas de Resoria para agentes y buscadores de IA. Resume productos, landings por rubro y páginas legales. El archivo corto está en /llms.txt.',
    '',
    `Base URL: ${origin}/`,
    '',
    'Los tickets o facturas impresos en el local no son factura electrónica de la DGI.',
    `Contacto: ${contact.email} · WhatsApp ${contact.whatsapp}`,
    '',
    '## Productos',
    '',
    ...productLines(esContent),
    '',
    ...productBlocks,
    '## Inicio',
    '',
    mdLink(esContent.seo.title, url('/es/', site), esContent.seo.description),
    mdLink(enContent.seo.title, url('/en/', site), enContent.seo.description),
    '',
    '## Easy Restaurant — español',
    '',
    ...landingSection('es', 'easy-restaurant', 'general', site),
    '',
    '## Easy Restaurant — Nicaragua y ciudades',
    '',
    ...landingSection('es', 'easy-restaurant', 'nicaragua', site),
    '',
    '## Mi Inventario — español',
    '',
    ...landingSection('es', 'mi-inventario', 'general', site),
    '',
    '## Mi Inventario — Nicaragua y ciudades',
    '',
    ...landingSection('es', 'mi-inventario', 'nicaragua', site),
    '',
    '## Easy Restaurant — English',
    '',
    ...landingSection('en', 'easy-restaurant', 'general', site),
    '',
    '## Easy Restaurant — Nicaragua and cities',
    '',
    ...landingSection('en', 'easy-restaurant', 'nicaragua', site),
    '',
    '## Mi Inventario — English',
    '',
    ...landingSection('en', 'mi-inventario', 'general', site),
    '',
    '## Mi Inventario — Nicaragua and cities',
    '',
    ...landingSection('en', 'mi-inventario', 'nicaragua', site),
    '',
    '## Legal',
    '',
    mdLink(
      getLegalDocument('es', 'privacy').title,
      url('/es/privacidad/', site),
      getLegalDocument('es', 'privacy').intro,
    ),
    mdLink(
      getLegalDocument('es', 'terms').title,
      url('/es/terminos/', site),
      getLegalDocument('es', 'terms').intro,
    ),
    mdLink(
      getLegalDocument('en', 'privacy').title,
      url('/en/privacy/', site),
      getLegalDocument('en', 'privacy').intro,
    ),
    mdLink(
      getLegalDocument('en', 'terms').title,
      url('/en/terms/', site),
      getLegalDocument('en', 'terms').intro,
    ),
    '',
    '## Optional',
    '',
    mdLink('llms.txt', url('/llms.txt', site), 'Resumen corto para agentes.'),
    mdLink('Sitemap', url('/sitemap-index.xml', site)),
    mdLink('AuditSoft', 'https://auditsoft.resorias.com'),
    '',
  ].join('\n');
}
