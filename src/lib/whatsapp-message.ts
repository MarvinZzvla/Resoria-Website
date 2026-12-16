import type { LandingPage } from '../types/landing';

export type WhatsAppLang = 'es' | 'en';

const PRODUCT_NAMES = {
  'easy-restaurant': 'Easy Restaurant',
  'mi-inventario': 'Mi Inventario',
  'audit-soft': 'AuditSoft',
} as const;

function normalizeLang(lang: string): WhatsAppLang {
  return lang === 'en' ? 'en' : 'es';
}

export function productDisplayName(productId: string): string {
  return PRODUCT_NAMES[productId as keyof typeof PRODUCT_NAMES] ?? productId;
}

/** Generic interest (home, mi-negocio, legal, etc.). */
export function genericWhatsAppMessage(lang: string): string {
  return normalizeLang(lang) === 'es'
    ? 'Hola, estoy interesado en un sistema para mi negocio'
    : "Hi, I'm interested in a system for my business";
}

/** Product page without a specific rubro. */
export function productWhatsAppMessage(lang: string, productId: string): string {
  const name = productDisplayName(productId);
  return normalizeLang(lang) === 'es'
    ? `Hola, estoy interesado en su sistema de ${name}`
    : `Hi, I'm interested in your ${name} system`;
}

/** Rubro landing: product + business type. */
export function rubroWhatsAppMessage(lang: string, productId: string, rubro: string): string {
  const name = productDisplayName(productId);
  const clean = rubro.trim();
  return normalizeLang(lang) === 'es'
    ? `Hola, estoy interesado en su sistema de ${name} para mi ${clean}`
    : `Hi, I'm interested in your ${name} system for my ${clean}`;
}

/** Pull "cafetería en Nicaragua" from existing "…para mi cafetería en Nicaragua" copy. */
export function rubroFromWhatsappText(whatsappText: string, lang: string): string | undefined {
  const pattern =
    normalizeLang(lang) === 'es'
      ? /(?:para mi|para mis)\s+(.+?)(?:[.?!,]|$)/i
      : /(?:for my)\s+(.+?)(?:[.?!,]|$)/i;
  const match = whatsappText.match(pattern);
  const rubro = match?.[1]?.trim();
  return rubro || undefined;
}

/** Landings that offer both products (or are intentionally generic). */
export function isGenericLanding(landing: LandingPage): boolean {
  if (landing.choices && landing.choices.length > 0) return true;
  return /mi-negocio|my-business/.test(landing.slug);
}

export function landingWhatsAppMessage(lang: string, landing: LandingPage): string {
  if (isGenericLanding(landing)) {
    return genericWhatsAppMessage(lang);
  }

  const rubro = rubroFromWhatsappText(landing.whatsappText, lang);
  if (rubro) {
    return rubroWhatsAppMessage(lang, landing.productId, rubro);
  }

  return productWhatsAppMessage(lang, landing.productId);
}
