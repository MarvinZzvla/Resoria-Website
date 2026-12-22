import type { LandingPage } from '../types/landing';

const esModules = import.meta.glob('../content/landings/es/*.json', {
  eager: true,
  import: 'default',
});
const enModules = import.meta.glob('../content/landings/en/*.json', {
  eager: true,
  import: 'default',
});

function load(modules: Record<string, unknown>): LandingPage[] {
  return Object.values(modules) as LandingPage[];
}

const catalogs: Record<'es' | 'en', LandingPage[]> = {
  es: load(esModules),
  en: load(enModules),
};

const reserved = new Set(['privacidad', 'terminos', 'privacy', 'terms', 'productos']);

export function landingSlugs(locale: 'es' | 'en'): string[] {
  return catalogs[locale].map((page) => {
    if (reserved.has(page.slug)) {
      throw new Error(`Landing slug conflicts with an existing route: ${page.slug}`);
    }
    return page.slug;
  });
}

export function getLanding(locale: 'es' | 'en', slug: string): LandingPage | undefined {
  return catalogs[locale].find((page) => page.slug === slug);
}

const menuOrder: Record<
  'es' | 'en',
  Record<LandingPage['productId'], { general: string[]; nicaragua: string[] }>
> = {
  es: {
    'easy-restaurant': {
      general: [
        'sistema-para-restaurante',
        'sistema-para-cafeteria',
        'sistema-para-bar',
        'sistema-para-pizzeria',
        'sistema-para-panaderia',
      ],
      nicaragua: [
        'sistema-para-restaurantes-nicaragua',
        'sistema-para-cafeterias-nicaragua',
        'sistema-para-bares-nicaragua',
        'sistema-para-pizzerias-nicaragua',
        'sistema-para-panaderias-nicaragua',
        'sistema-para-restaurantes-masatepe',
        'sistema-para-restaurantes-la-concepcion',
        'sistema-para-restaurantes-juigalpa',
        'sistema-para-restaurantes-san-juan-del-sur',
      ],
    },
    'mi-inventario': {
      general: [
        'sistema-para-farmacia',
        'sistema-para-ferreteria',
        'sistema-para-pulperia',
        'sistema-para-abarroteria',
        'sistema-para-miscelanea',
        'sistema-para-supermercado',
        'sistema-para-bodega',
        'sistema-para-repuestos',
        'sistema-para-distribuidora',
        'sistema-para-barberia',
        'sistema-para-tienda-de-ropa',
        'sistema-para-tienda-de-maquillaje',
        'sistema-para-belleza',
        'sistema-para-mi-negocio',
      ],
      nicaragua: [
        'sistema-de-facturacion-nicaragua',
        'sistema-para-farmacias-nicaragua',
        'sistema-para-ferreterias-nicaragua',
        'sistema-para-pulperias-nicaragua',
        'sistema-para-abarroterias-nicaragua',
        'sistema-para-miscelaneas-nicaragua',
        'sistema-para-supermercados-nicaragua',
        'sistema-para-bodegas-nicaragua',
        'sistema-para-repuestos-nicaragua',
        'sistema-para-distribuidoras-nicaragua',
        'sistema-para-barberias-nicaragua',
        'sistema-para-tiendas-de-ropa-nicaragua',
        'sistema-para-belleza-nicaragua',
        'sistema-para-mi-negocio-nicaragua',
        'sistema-para-barberias-masaya',
        'sistema-para-distribuidoras-managua',
        'sistema-para-distribuidoras-masatepe',
        'sistema-para-tiendas-de-ropa-boaco',
        'sistema-para-belleza-boaco',
      ],
    },
  },
  en: {
    'easy-restaurant': {
      general: [
        'software-for-restaurant',
        'software-for-cafe',
        'software-for-bar',
        'software-for-pizzeria',
        'software-for-bakery',
      ],
      nicaragua: [
        'software-for-restaurants-nicaragua',
        'software-for-cafes-nicaragua',
        'software-for-bars-nicaragua',
        'software-for-pizzerias-nicaragua',
        'software-for-bakeries-nicaragua',
        'software-for-restaurants-masatepe',
        'software-for-restaurants-la-concepcion',
        'software-for-restaurants-juigalpa',
        'software-for-restaurants-san-juan-del-sur',
      ],
    },
    'mi-inventario': {
      general: [
        'software-for-pharmacy',
        'software-for-hardware-store',
        'software-for-convenience-store',
        'software-for-grocery-store',
        'software-for-variety-store',
        'software-for-supermarket',
        'software-for-warehouse',
        'software-for-auto-parts',
        'software-for-distributor',
        'software-for-barbershop',
        'software-for-clothing-store',
        'software-for-makeup-store',
        'software-for-beauty-salon',
        'software-for-my-business',
      ],
      nicaragua: [
        'software-for-invoicing',
        'software-for-pharmacies-nicaragua',
        'software-for-hardware-stores-nicaragua',
        'software-for-convenience-stores-nicaragua',
        'software-for-grocery-stores-nicaragua',
        'software-for-variety-stores-nicaragua',
        'software-for-supermarkets-nicaragua',
        'software-for-warehouses-nicaragua',
        'software-for-auto-parts-nicaragua',
        'software-for-distributors-nicaragua',
        'software-for-barbershops-nicaragua',
        'software-for-clothing-stores-nicaragua',
        'software-for-beauty-salons-nicaragua',
        'software-for-my-business-nicaragua',
        'software-for-barbershops-masaya',
        'software-for-distributors-managua',
        'software-for-distributors-masatepe',
        'software-for-clothing-stores-boaco',
        'software-for-beauty-boaco',
      ],
    },
  },
};

export function orderedLandingSlugs(locale: 'es' | 'en'): string[] {
  return (['easy-restaurant', 'mi-inventario'] as const).flatMap((productId) => [
    ...menuOrder[locale][productId].general,
    ...menuOrder[locale][productId].nicaragua,
  ]);
}

export function orderedLandings(locale: 'es' | 'en'): LandingPage[] {
  return orderedLandingSlugs(locale).map((slug) => {
    const page = getLanding(locale, slug);
    if (!page) throw new Error(`Missing landing: ${locale}/${slug}`);
    return page;
  });
}

export function landingsFor(
  locale: 'es' | 'en',
  productId: LandingPage['productId'],
  region: 'general' | 'nicaragua',
): LandingPage[] {
  return menuOrder[locale][productId][region].map((slug) => {
    const page = getLanding(locale, slug);
    if (!page) throw new Error(`Missing landing: ${locale}/${slug}`);
    return page;
  });
}

export function landingMenu(locale: 'es' | 'en', regionLabels: { general: string; nicaragua: string }) {
  const bySlug = new Map(catalogs[locale].map((page) => [page.slug, page]));
  const linkFor = (slug: string) => {
    const page = bySlug.get(slug);
    if (!page) throw new Error(`Missing landing for menu: ${locale}/${slug}`);
    return { slug, label: page.title };
  };
  return (['easy-restaurant', 'mi-inventario'] as const).map((productId) => ({
    productId,
    name: productId === 'easy-restaurant' ? 'Easy Restaurant' : 'Mi Inventario',
    regions: (['general', 'nicaragua'] as const).map((id) => ({
      id,
      label: regionLabels[id],
      links: menuOrder[locale][productId][id].map(linkFor),
    })),
  }));
}
