import type { LandingPage } from '../types/landing';

export interface SharedBlock {
  title: string;
  text: string;
}

export interface LandingShared {
  benefitsTitle: string;
  benefits: [SharedBlock, SharedBlock, SharedBlock];
  stepsTitle: string;
  steps: [SharedBlock, SharedBlock, SharedBlock];
}

const shared: Record<'es' | 'en', Record<LandingPage['productId'], LandingShared>> = {
  es: {
    'easy-restaurant': {
      benefitsTitle: 'Qué incluye',
      benefits: [
        {
          title: 'Menos errores en pedidos',
          text: 'La comanda llega clara a cocina. Se evitan platos mal tomados y quejas en la mesa.',
        },
        {
          title: 'Servicio más rápido',
          text: 'El mesero anota la orden y cocina la ve al momento, sin papel de por medio.',
        },
        {
          title: 'Caja del día',
          text: 'Cobras, divides la cuenta y cierras el turno sin sumar en un cuaderno.',
        },
      ],
      stepsTitle: 'Cómo funciona',
      steps: [
        {
          title: 'Tomas el pedido',
          text: 'Desde la tablet o la computadora. Queda guardado con la mesa.',
        },
        {
          title: 'Cocina lo ve',
          text: 'La pantalla muestra qué sigue. Menos gritos y menos papel.',
        },
        {
          title: 'Cobras y cierras',
          text: 'La cuenta sale en caja. Al final del día ves las ventas.',
        },
      ],
    },
    'mi-inventario': {
      benefitsTitle: 'Qué incluye',
      benefits: [
        {
          title: 'Stock al día',
          text: 'Cada venta baja la existencia. Ves lo que queda sin contar a mano.',
        },
        {
          title: 'Lotes y vencimientos',
          text: 'Registras el lote y la fecha. Ves qué se vence pronto para venderlo o devolverlo a tiempo.',
        },
        {
          title: 'Precio de mostrador y mayoreo',
          text: 'El mismo producto puede llevar precio de mostrador y precio de mayorista. Cobras con el lector o por nombre.',
        },
      ],
      stepsTitle: 'Cómo funciona',
      steps: [
        {
          title: 'Registras el producto',
          text: 'Nombre, precios, cantidad, lote y vencimiento. Puedes usar el código de barras.',
        },
        {
          title: 'Vendes y el stock baja',
          text: 'La venta queda en caja y la existencia se descuenta en el momento.',
        },
        {
          title: 'Ves qué reponer',
          text: 'Miras lo que está bajo o por vencer y compras eso, no todo el estante.',
        },
      ],
    },
  },
  en: {
    'easy-restaurant': {
      benefitsTitle: 'What you get',
      benefits: [
        {
          title: 'Fewer order mistakes',
          text: 'The ticket reaches the kitchen clearly. Fewer wrong dishes and fewer complaints.',
        },
        {
          title: 'Faster service',
          text: 'Staff take the order and the kitchen sees it right away, without paper tickets.',
        },
        {
          title: 'Cash at the end of the day',
          text: 'Charge, split the bill and close the shift without adding numbers by hand.',
        },
      ],
      stepsTitle: 'How it works',
      steps: [
        {
          title: 'Take the order',
          text: 'From a tablet or a computer. It stays tied to the table.',
        },
        {
          title: 'The kitchen sees it',
          text: 'The screen shows what is next. Less shouting and less paper.',
        },
        {
          title: 'Charge and close',
          text: 'The bill is ready at the register. At the end of the day you see the sales.',
        },
      ],
    },
    'mi-inventario': {
      benefitsTitle: 'What you get',
      benefits: [
        {
          title: 'Stock stays current',
          text: 'Each sale lowers the quantity. You see what is left without a hand count.',
        },
        {
          title: 'Lots and expiration dates',
          text: 'You record the lot and the date. You see what is about to expire so you can sell or return it in time.',
        },
        {
          title: 'Retail and wholesale price',
          text: 'The same product can have a retail price and a wholesale price. Charge with a scanner or by name.',
        },
      ],
      stepsTitle: 'How it works',
      steps: [
        {
          title: 'Add the product',
          text: 'Name, prices, quantity, lot and expiration. You can use a barcode.',
        },
        {
          title: 'Sell and stock goes down',
          text: 'The sale is recorded and the quantity drops at that moment.',
        },
        {
          title: 'See what to restock',
          text: 'Look at what is low or about to expire and buy that, not the whole shelf.',
        },
      ],
    },
  },
};

export function landingShared(locale: 'es' | 'en', productId: LandingPage['productId']): LandingShared {
  return shared[locale][productId];
}

export const landingUi = {
  es: {
    painsTitle: '¿Te pasa esto?',
    pricesTitle: 'Precios',
    popular: 'Más elegido',
    faqTitle: 'Preguntas',
    relatedTitle: 'También en tu zona',
    choicesTitle: 'Las dos opciones',
    productCta: 'Ver la ficha completa',
    whatsapp: 'Escríbenos por WhatsApp',
    langLink: 'Read in English',
  },
  en: {
    painsTitle: 'Does this happen to you?',
    pricesTitle: 'Prices',
    popular: 'Most chosen',
    faqTitle: 'Questions',
    relatedTitle: 'Related',
    choicesTitle: 'Both options',
    productCta: 'See the full product page',
    whatsapp: 'Message us on WhatsApp',
    langLink: 'Leer en español',
  },
} as const;
