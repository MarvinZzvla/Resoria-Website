import type { LandingPage } from '../types/landing';

export interface ReceiptMenuItem {
  name: string;
  price: number;
}

export interface ReceiptCopy {
  heading: string;
  intro: string;
  print: string;
  printAgain: string;
  printing: string;
  printed: string;
  idle: string;
  logoAlt: string;
  table: string;
  area: string;
  waiter: string;
  register: string;
  cashier: string;
  servedBy: string;
  date: string;
  time: string;
  order: string;
  product: string;
  price: string;
  qty: string;
  lineTotal: string;
  subtotal: string;
  service: string;
  iva: string;
  total: string;
  thanks: string;
  soon: string;
}

export interface ReceiptProfile {
  productId: LandingPage['productId'];
  shopName: string;
  address: string;
  city: string;
  brand: string;
  chargeService: boolean;
  ticketKind: 'table' | 'counter' | 'service';
  qtyMode: 'food' | 'retail' | 'wholesale';
  menu: ReceiptMenuItem[];
  waiters: string[];
  areas: string[];
  copy: ReceiptCopy;
}

type Rubro =
  | 'restaurant'
  | 'cafe'
  | 'bar'
  | 'pizzeria'
  | 'bakery'
  | 'pharmacy'
  | 'hardware'
  | 'convenience'
  | 'grocery'
  | 'variety'
  | 'supermarket'
  | 'warehouse'
  | 'autoParts'
  | 'distributor'
  | 'barbershop'
  | 'clothing'
  | 'makeup'
  | 'beauty'
  | 'store';

type Locale = 'es' | 'en';

interface CatalogItem {
  es: string;
  en: string;
  price: number;
}

const COPY: Record<Locale, ReceiptCopy> = {
  es: {
    heading: 'Así sale el recibo',
    intro: '',
    print: 'Imprimir recibo',
    printAgain: 'Imprimir otro recibo',
    printing: 'Imprimiendo recibo…',
    printed: 'Recibo impreso',
    idle: '',
    logoAlt: 'Logo de ejemplo para el recibo',
    table: 'Mesa',
    area: 'Área',
    waiter: 'Mesero',
    register: 'Caja',
    cashier: 'Cajero',
    servedBy: 'Atendió',
    date: 'Fecha',
    time: 'Hora',
    order: 'Orden',
    product: 'Producto',
    price: 'Precio',
    qty: 'Cant',
    lineTotal: 'Total',
    subtotal: 'Subtotal',
    service: 'Servicio (10%)',
    iva: 'IVA (15%)',
    total: 'TOTAL',
    thanks: 'Gracias por su visita!',
    soon: 'Le esperamos pronto',
  },
  en: {
    heading: 'This is how the receipt prints',
    intro: '',
    print: 'Print receipt',
    printAgain: 'Print another receipt',
    printing: 'Printing receipt…',
    printed: 'Receipt printed',
    idle: '',
    logoAlt: 'Sample logo for the receipt',
    table: 'Table',
    area: 'Area',
    waiter: 'Waiter',
    register: 'Register',
    cashier: 'Cashier',
    servedBy: 'Served by',
    date: 'Date',
    time: 'Time',
    order: 'Order',
    product: 'Item',
    price: 'Price',
    qty: 'Qty',
    lineTotal: 'Total',
    subtotal: 'Subtotal',
    service: 'Service (10%)',
    iva: 'VAT (15%)',
    total: 'TOTAL',
    thanks: 'Thank you for your visit!',
    soon: 'See you soon',
  },
};

const SHOPS: Record<Rubro, Record<Locale, string>> = {
  restaurant: { es: 'RESTAURANTE DEMO', en: 'DEMO RESTAURANT' },
  cafe: { es: 'CAFETERÍA DEMO', en: 'DEMO CAFE' },
  bar: { es: 'BAR DEMO', en: 'DEMO BAR' },
  pizzeria: { es: 'PIZZERÍA DEMO', en: 'DEMO PIZZERIA' },
  bakery: { es: 'PANADERÍA DEMO', en: 'DEMO BAKERY' },
  pharmacy: { es: 'FARMACIA DEMO', en: 'DEMO PHARMACY' },
  hardware: { es: 'FERRETERÍA DEMO', en: 'DEMO HARDWARE STORE' },
  convenience: { es: 'PULPERÍA DEMO', en: 'DEMO CONVENIENCE STORE' },
  grocery: { es: 'ABARROTERÍA DEMO', en: 'DEMO GROCERY STORE' },
  variety: { es: 'MISCELÁNEA DEMO', en: 'DEMO VARIETY STORE' },
  supermarket: { es: 'SUPERMERCADO DEMO', en: 'DEMO SUPERMARKET' },
  warehouse: { es: 'BODEGA DEMO', en: 'DEMO WAREHOUSE' },
  autoParts: { es: 'REPUESTOS DEMO', en: 'DEMO AUTO PARTS' },
  distributor: { es: 'DISTRIBUIDORA DEMO', en: 'DEMO DISTRIBUTOR' },
  barbershop: { es: 'BARBERÍA DEMO', en: 'DEMO BARBERSHOP' },
  clothing: { es: 'TIENDA DE ROPA DEMO', en: 'DEMO CLOTHING STORE' },
  makeup: { es: 'MAQUILLAJE DEMO', en: 'DEMO MAKEUP STORE' },
  beauty: { es: 'SALÓN DE BELLEZA DEMO', en: 'DEMO BEAUTY SALON' },
  store: { es: 'NEGOCIO DEMO', en: 'DEMO STORE' },
};

const CATALOGS: Record<Rubro, CatalogItem[]> = {
  restaurant: [
    { es: 'Nachos', en: 'Nachos', price: 180 },
    { es: 'Sopa del día', en: 'Soup of the day', price: 120 },
    { es: 'Pollo a la plancha', en: 'Grilled chicken', price: 280 },
    { es: 'Carne asada', en: 'Grilled steak', price: 340 },
    { es: 'Pescado frito', en: 'Fried fish', price: 320 },
    { es: 'Gallopinto', en: 'Gallopinto plate', price: 220 },
    { es: 'Refresco', en: 'Soft drink', price: 40 },
    { es: 'Agua', en: 'Water', price: 25 },
    { es: 'Cerveza', en: 'Beer', price: 60 },
    { es: 'Tres leches', en: 'Tres leches', price: 90 },
    { es: 'Flan', en: 'Flan', price: 80 },
    { es: 'Café', en: 'Coffee', price: 35 },
  ],
  cafe: [
    { es: 'Café americano', en: 'Americano', price: 45 },
    { es: 'Capuchino', en: 'Cappuccino', price: 65 },
    { es: 'Latte', en: 'Latte', price: 70 },
    { es: 'Espresso', en: 'Espresso', price: 40 },
    { es: 'Desayuno típico', en: 'Typical breakfast', price: 120 },
    { es: 'Tostadas con huevo', en: 'Toast with eggs', price: 85 },
    { es: 'Omelette', en: 'Omelette', price: 95 },
    { es: 'Croissant', en: 'Croissant', price: 55 },
    { es: 'Brownie', en: 'Brownie', price: 60 },
    { es: 'Cheesecake', en: 'Cheesecake', price: 90 },
    { es: 'Jugo natural', en: 'Fresh juice', price: 50 },
    { es: 'Té chai', en: 'Chai tea', price: 48 },
  ],
  bar: [
    { es: 'Nachos', en: 'Nachos', price: 180 },
    { es: 'Alitas BBQ', en: 'BBQ wings', price: 160 },
    { es: 'Mojito', en: 'Mojito', price: 120 },
    { es: 'Cuba libre', en: 'Cuba libre', price: 110 },
    { es: 'Piña colada', en: 'Piña colada', price: 130 },
    { es: 'Gin tonic', en: 'Gin and tonic', price: 140 },
    { es: 'Cerveza nacional', en: 'Local beer', price: 60 },
    { es: 'Cerveza importada', en: 'Import beer', price: 90 },
    { es: 'Michelada', en: 'Michelada', price: 75 },
    { es: 'Tequeños', en: 'Cheese sticks', price: 100 },
    { es: 'Papas fritas', en: 'French fries', price: 70 },
    { es: 'Agua', en: 'Water', price: 25 },
  ],
  pizzeria: [
    { es: 'Pizza margarita', en: 'Margherita pizza', price: 220 },
    { es: 'Pizza pepperoni', en: 'Pepperoni pizza', price: 260 },
    { es: 'Pizza hawaiana', en: 'Hawaiian pizza', price: 250 },
    { es: 'Pizza suprema', en: 'Supreme pizza', price: 290 },
    { es: 'Pizza personal', en: 'Personal pizza', price: 150 },
    { es: 'Pizza vegetariana', en: 'Veggie pizza', price: 240 },
    { es: 'Extra queso', en: 'Extra cheese', price: 40 },
    { es: 'Refresco', en: 'Soft drink', price: 40 },
    { es: 'Agua', en: 'Water', price: 25 },
    { es: 'Cerveza', en: 'Beer', price: 60 },
    { es: 'Brownie', en: 'Brownie', price: 70 },
  ],
  bakery: [
    { es: 'Baguette', en: 'Baguette', price: 35 },
    { es: 'Pan dulce', en: 'Sweet bread', price: 15 },
    { es: 'Concha', en: 'Concha bun', price: 20 },
    { es: 'Rosquilla', en: 'Rosquilla', price: 25 },
    { es: 'Queque', en: 'Cake', price: 180 },
    { es: 'Tres leches', en: 'Tres leches', price: 90 },
    { es: 'Galletas (bolsa)', en: 'Cookies (bag)', price: 40 },
    { es: 'Pastel de chocolate', en: 'Chocolate cake', price: 200 },
    { es: 'Café', en: 'Coffee', price: 35 },
    { es: 'Chocolate caliente', en: 'Hot chocolate', price: 40 },
    { es: 'Docena de conchas', en: 'Dozen conchas', price: 180 },
  ],
  pharmacy: [
    { es: 'Acetaminofén 500 mg', en: 'Acetaminophen 500 mg', price: 8 },
    { es: 'Ibuprofeno 400 mg', en: 'Ibuprofen 400 mg', price: 12 },
    { es: 'Amoxicilina 500 mg', en: 'Amoxicillin 500 mg', price: 120 },
    { es: 'Suero oral', en: 'Oral rehydration', price: 28 },
    { es: 'Alcohol 250 ml', en: 'Alcohol 250 ml', price: 35 },
    { es: 'Jarabe para la tos', en: 'Cough syrup', price: 75 },
    { es: 'Omeprazol 20 mg', en: 'Omeprazole 20 mg', price: 15 },
    { es: 'Losartán 50 mg', en: 'Losartan 50 mg', price: 18 },
    { es: 'Venda elástica', en: 'Elastic bandage', price: 28 },
    { es: 'Curitas', en: 'Bandages', price: 22 },
    { es: 'Vitamina C', en: 'Vitamin C', price: 40 },
    { es: 'Crema antibiótica', en: 'Antibiotic cream', price: 60 },
  ],
  hardware: [
    { es: 'Tornillo 1 pulgada', en: '1-inch screw', price: 1 },
    { es: 'Tornillo 2 pulgadas', en: '2-inch screw', price: 1.5 },
    { es: 'Tuerca hexagonal', en: 'Hex nut', price: 0.8 },
    { es: 'Tubo PVC 1/2', en: 'PVC pipe 1/2', price: 28 },
    { es: 'Codo PVC 1/2', en: 'PVC elbow 1/2', price: 8 },
    { es: 'Pegamento PVC', en: 'PVC glue', price: 70 },
    { es: 'Cemento gris 42.5 kg', en: 'Gray cement 42.5 kg', price: 340 },
    { es: 'Pintura blanca galón', en: 'White paint, gallon', price: 520 },
    { es: 'Brocha 2 pulgadas', en: '2-inch brush', price: 55 },
    { es: 'Candado 40 mm', en: '40 mm padlock', price: 140 },
    { es: 'Martillo de uña', en: 'Claw hammer', price: 260 },
    { es: 'Cinta métrica 5 m', en: '5 m tape measure', price: 110 },
  ],
  convenience: [
    { es: 'Gaseosa 500 ml', en: 'Soda 500 ml', price: 25 },
    { es: 'Agua 600 ml', en: 'Water 600 ml', price: 15 },
    { es: 'Leche 1 L', en: 'Milk 1 L', price: 38 },
    { es: 'Pan simple', en: 'Plain bread', price: 15 },
    { es: 'Huevos 12', en: 'Eggs, 12', price: 70 },
    { es: 'Arroz 1 lb', en: 'Rice 1 lb', price: 22 },
    { es: 'Frijol 1 lb', en: 'Beans 1 lb', price: 30 },
    { es: 'Aceite 500 ml', en: 'Oil 500 ml', price: 55 },
    { es: 'Jabón de baño', en: 'Bar soap', price: 20 },
    { es: 'Galleta surtida', en: 'Assorted cookies', price: 15 },
    { es: 'Detergente 250 g', en: 'Detergent 250 g', price: 28 },
  ],
  grocery: [
    { es: 'Arroz 1 lb', en: 'Rice 1 lb', price: 22 },
    { es: 'Frijol rojo 1 lb', en: 'Red beans 1 lb', price: 32 },
    { es: 'Azúcar 1 lb', en: 'Sugar 1 lb', price: 20 },
    { es: 'Aceite 1 L', en: 'Oil 1 L', price: 72 },
    { es: 'Harina 1 lb', en: 'Flour 1 lb', price: 18 },
    { es: 'Pasta 400 g', en: 'Pasta 400 g', price: 26 },
    { es: 'Café molido', en: 'Ground coffee', price: 65 },
    { es: 'Jabón en barra', en: 'Bar soap', price: 16 },
    { es: 'Detergente 500 g', en: 'Detergent 500 g', price: 40 },
    { es: 'Leche en polvo 360 g', en: 'Powdered milk 360 g', price: 110 },
    { es: 'Salsa de tomate', en: 'Tomato sauce', price: 28 },
  ],
  variety: [
    { es: 'Cuaderno 100 hojas', en: '100-sheet notebook', price: 30 },
    { es: 'Lápiz', en: 'Pencil', price: 6 },
    { es: 'Borrador', en: 'Eraser', price: 8 },
    { es: 'Marcador', en: 'Marker', price: 15 },
    { es: 'Pilas AA par', en: 'AA batteries, pair', price: 35 },
    { es: 'Jabón de baño', en: 'Bar soap', price: 20 },
    { es: 'Pasta dental', en: 'Toothpaste', price: 40 },
    { es: 'Encendedor', en: 'Lighter', price: 15 },
    { es: 'Cinta adhesiva', en: 'Adhesive tape', price: 22 },
    { es: 'Pegamento escolar', en: 'School glue', price: 18 },
    { es: 'Candela', en: 'Candle', price: 10 },
  ],
  supermarket: [
    { es: 'Leche entera 1 L', en: 'Whole milk 1 L', price: 42 },
    { es: 'Pan molde', en: 'Sliced bread', price: 48 },
    { es: 'Arroz premium 2 lb', en: 'Premium rice 2 lb', price: 45 },
    { es: 'Pollo 1 lb', en: 'Chicken 1 lb', price: 58 },
    { es: 'Queso 1 lb', en: 'Cheese 1 lb', price: 95 },
    { es: 'Huevos 30', en: 'Eggs, 30', price: 160 },
    { es: 'Aceite 1 L', en: 'Oil 1 L', price: 72 },
    { es: 'Detergente 1 kg', en: 'Detergent 1 kg', price: 65 },
    { es: 'Papel higiénico 4', en: 'Toilet paper, 4', price: 58 },
    { es: 'Jugo 1 L', en: 'Juice 1 L', price: 40 },
    { es: 'Atún lata', en: 'Canned tuna', price: 40 },
    { es: 'Yogurt 1 L', en: 'Yogurt 1 L', price: 68 },
  ],
  warehouse: [
    { es: 'Arroz saco 100 lb', en: 'Rice sack 100 lb', price: 1450 },
    { es: 'Frijol saco', en: 'Bean sack', price: 1750 },
    { es: 'Azúcar saco', en: 'Sugar sack', price: 1150 },
    { es: 'Aceite caja 12', en: 'Oil case of 12', price: 780 },
    { es: 'Harina saco', en: 'Flour sack', price: 880 },
    { es: 'Jabón bulto', en: 'Soap bundle', price: 620 },
    { es: 'Detergente caja', en: 'Detergent case', price: 680 },
    { es: 'Pasta caja', en: 'Pasta case', price: 460 },
    { es: 'Café saco', en: 'Coffee sack', price: 2300 },
    { es: 'Leche caja 24', en: 'Milk case of 24', price: 1150 },
    { es: 'Galleta caja', en: 'Cookie case', price: 420 },
  ],
  autoParts: [
    { es: 'Filtro de aceite', en: 'Oil filter', price: 160 },
    { es: 'Filtro de aire', en: 'Air filter', price: 140 },
    { es: 'Bujía', en: 'Spark plug', price: 70 },
    { es: 'Aceite 20W50', en: 'Oil 20W50', price: 220 },
    { es: 'Pastilla de freno', en: 'Brake pad', price: 280 },
    { es: 'Correa', en: 'Belt', price: 160 },
    { es: 'Amortiguador', en: 'Shock absorber', price: 720 },
    { es: 'Foco 12V', en: '12V bulb', price: 50 },
    { es: 'Balinera', en: 'Bearing', price: 130 },
    { es: 'Terminal de dirección', en: 'Tie rod end', price: 260 },
    { es: 'Refrigerante', en: 'Coolant', price: 140 },
    { es: 'Limpiaparabrisas', en: 'Wiper blade', price: 110 },
  ],
  distributor: [
    { es: 'Arroz saco 100 lb', en: 'Rice sack 100 lb', price: 1400 },
    { es: 'Aceite caja 12', en: 'Oil case of 12', price: 760 },
    { es: 'Gaseosa caja 24', en: 'Soda case of 24', price: 380 },
    { es: 'Agua caja 12', en: 'Water case of 12', price: 190 },
    { es: 'Jabón bulto', en: 'Soap bundle', price: 600 },
    { es: 'Leche caja 24', en: 'Milk case of 24', price: 1100 },
    { es: 'Galleta caja', en: 'Cookie case', price: 400 },
    { es: 'Detergente caja', en: 'Detergent case', price: 650 },
    { es: 'Azúcar saco', en: 'Sugar sack', price: 1120 },
    { es: 'Atún caja 48', en: 'Tuna case of 48', price: 1400 },
    { es: 'Frijol saco', en: 'Bean sack', price: 1680 },
  ],
  barbershop: [
    { es: 'Corte clásico', en: 'Classic cut', price: 150 },
    { es: 'Corte niño', en: 'Kids cut', price: 100 },
    { es: 'Fade', en: 'Fade', price: 180 },
    { es: 'Barba', en: 'Beard', price: 80 },
    { es: 'Corte y barba', en: 'Cut and beard', price: 220 },
    { es: 'Afeitado', en: 'Shave', price: 70 },
    { es: 'Cejas', en: 'Eyebrows', price: 50 },
    { es: 'Tinte', en: 'Color', price: 350 },
    { es: 'Diseño', en: 'Design', price: 60 },
    { es: 'Mascarilla', en: 'Hair mask', price: 120 },
    { es: 'Ritual completo', en: 'Full ritual', price: 400 },
  ],
  clothing: [
    { es: 'Camiseta básica', en: 'Basic t-shirt', price: 250 },
    { es: 'Pantalón jean', en: 'Jeans', price: 650 },
    { es: 'Camisa', en: 'Shirt', price: 420 },
    { es: 'Short', en: 'Shorts', price: 280 },
    { es: 'Vestido', en: 'Dress', price: 520 },
    { es: 'Blusa', en: 'Blouse', price: 320 },
    { es: 'Falda', en: 'Skirt', price: 340 },
    { es: 'Chaqueta', en: 'Jacket', price: 750 },
    { es: 'Zapatilla', en: 'Sneakers', price: 850 },
    { es: 'Gorra', en: 'Cap', price: 160 },
    { es: 'Pijama', en: 'Pajamas', price: 340 },
  ],
  makeup: [
    { es: 'Base líquida', en: 'Liquid foundation', price: 320 },
    { es: 'Corrector', en: 'Concealer', price: 160 },
    { es: 'Polvo compacto', en: 'Compact powder', price: 250 },
    { es: 'Rubor', en: 'Blush', price: 200 },
    { es: 'Iluminador', en: 'Highlighter', price: 280 },
    { es: 'Paleta de sombras', en: 'Eyeshadow palette', price: 420 },
    { es: 'Delineador', en: 'Eyeliner', price: 120 },
    { es: 'Máscara de pestañas', en: 'Mascara', price: 160 },
    { es: 'Labial', en: 'Lipstick', price: 140 },
    { es: 'Brillo labial', en: 'Lip gloss', price: 110 },
    { es: 'Set de brochas', en: 'Brush set', price: 350 },
  ],
  beauty: [
    { es: 'Corte dama', en: "Women's cut", price: 200 },
    { es: 'Cepillado', en: 'Blow dry', price: 150 },
    { es: 'Tinte', en: 'Color', price: 450 },
    { es: 'Mechas', en: 'Highlights', price: 700 },
    { es: 'Keratina', en: 'Keratin', price: 1200 },
    { es: 'Tratamiento capilar', en: 'Hair treatment', price: 350 },
    { es: 'Manicure', en: 'Manicure', price: 150 },
    { es: 'Pedicure', en: 'Pedicure', price: 180 },
    { es: 'Uñas acrílicas', en: 'Acrylic nails', price: 500 },
    { es: 'Maquillaje', en: 'Makeup', price: 400 },
    { es: 'Limpieza facial', en: 'Facial cleansing', price: 350 },
  ],
  store: [
    { es: 'Arroz 1 lb', en: 'Rice 1 lb', price: 22 },
    { es: 'Aceite 1 L', en: 'Oil 1 L', price: 72 },
    { es: 'Jabón', en: 'Soap', price: 20 },
    { es: 'Galleta', en: 'Cookie', price: 15 },
    { es: 'Agua 600 ml', en: 'Water 600 ml', price: 15 },
    { es: 'Cuaderno', en: 'Notebook', price: 30 },
    { es: 'Leche 1 L', en: 'Milk 1 L', price: 38 },
    { es: 'Detergente', en: 'Detergent', price: 40 },
    { es: 'Huevos 12', en: 'Eggs, 12', price: 70 },
    { es: 'Café', en: 'Coffee', price: 65 },
    { es: 'Pasta dental', en: 'Toothpaste', price: 40 },
    { es: 'Gaseosa 500 ml', en: 'Soda 500 ml', price: 25 },
  ],
};

function rubroFromSlug(slug: string): Rubro {
  const value = slug.toLowerCase();
  if (value.includes('restaurante') || value.includes('restaurant')) return 'restaurant';
  if (value.includes('cafeteria') || value.includes('cafe')) return 'cafe';
  if (value.includes('pizzer')) return 'pizzeria';
  if (value.includes('panader') || value.includes('baker')) return 'bakery';
  if (value.includes('barber')) return 'barbershop';
  if (value.includes('sistema-para-bar') || value.includes('software-for-bar') || value.includes('bares')) {
    return 'bar';
  }
  if (value.includes('farmac') || value.includes('pharmac')) return 'pharmacy';
  if (value.includes('ferreter') || value.includes('hardware')) return 'hardware';
  if (value.includes('pulper') || value.includes('convenience')) return 'convenience';
  if (value.includes('abarrot') || value.includes('grocery')) return 'grocery';
  if (value.includes('miscelan') || value.includes('variety')) return 'variety';
  if (value.includes('supermerc') || value.includes('supermarket')) return 'supermarket';
  if (value.includes('bodega') || value.includes('warehouse')) return 'warehouse';
  if (value.includes('repuesto') || value.includes('auto-parts')) return 'autoParts';
  if (value.includes('distribuid') || value.includes('distributor')) return 'distributor';
  if (value.includes('ropa') || value.includes('clothing')) return 'clothing';
  if (value.includes('maquillaje') || value.includes('makeup')) return 'makeup';
  if (value.includes('belleza') || value.includes('beauty')) return 'beauty';
  return 'store';
}

function locationFromSlug(slug: string, locale: Locale): { address: string; city: string } {
  const address =
    locale === 'es' ? 'Costado norte del parque central' : 'North side of the central park';
  if (slug.includes('juigalpa')) return { address, city: 'Juigalpa, Chontales, Nicaragua' };
  if (slug.includes('la-concepcion')) return { address, city: 'La Concepción, Masaya, Nicaragua' };
  if (slug.includes('san-juan-del-sur')) {
    return {
      address: locale === 'es' ? 'Playa Majagual' : 'Playa Majagual',
      city: 'San Juan del Sur, Rivas, Nicaragua',
    };
  }
  if (slug.includes('managua')) return { address, city: 'Managua, Nicaragua' };
  if (slug.includes('masaya')) return { address, city: 'Masaya, Nicaragua' };
  if (slug.includes('boaco')) return { address, city: 'Boaco, Nicaragua' };
  return { address, city: 'Masatepe, Masaya, Nicaragua' };
}

function introFor(productId: LandingPage['productId'], locale: Locale): string {
  if (locale === 'es') {
    return productId === 'easy-restaurant'
      ? 'Easy Restaurant imprime el ticket de la mesa con el logo del local, los productos, el servicio, el IVA y el total. Pulsa imprimir y mira cómo sale el papel de la impresora. El ejemplo muestra el ticket local que se imprime en caja.'
      : 'Mi Inventario imprime el ticket de la venta con el logo del local, los productos, el IVA y el total. Pulsa imprimir y mira cómo sale el papel de la impresora. El ejemplo muestra el ticket local que se imprime en caja.';
  }
  return productId === 'easy-restaurant'
    ? 'Easy Restaurant prints the table ticket with the shop logo, the items, the service charge, VAT, and the total. Press print and watch the paper come out of the printer. This example shows the local ticket printed at the register.'
    : 'Mi Inventario prints the sale ticket with the shop logo, the items, VAT, and the total. Press print and watch the paper come out of the printer. This example shows the local ticket printed at the register.';
}

function idleFor(kind: ReceiptProfile['ticketKind'], locale: Locale): string {
  if (locale === 'es') {
    return kind === 'table'
      ? 'El ticket cambia en cada impresión: mesa, hora, productos y total.'
      : 'El ticket cambia en cada impresión: hora, productos y total.';
  }
  return kind === 'table'
    ? 'The ticket changes on every print: table, time, items, and total.'
    : 'The ticket changes on every print: time, items, and total.';
}

export function getReceiptProfile(
  source: Pick<LandingPage, 'slug' | 'productId'>,
  locale: Locale,
): ReceiptProfile {
  const rubro = rubroFromSlug(source.slug);
  const location = locationFromSlug(source.slug, locale);
  const chargeService = source.productId === 'easy-restaurant';
  const ticketKind: ReceiptProfile['ticketKind'] = chargeService
    ? 'table'
    : rubro === 'barbershop' || rubro === 'beauty'
      ? 'service'
      : 'counter';
  const qtyMode: ReceiptProfile['qtyMode'] =
    ticketKind === 'table' || ticketKind === 'service'
      ? 'food'
      : rubro === 'warehouse' || rubro === 'distributor'
        ? 'wholesale'
        : 'retail';

  return {
    productId: source.productId,
    shopName: SHOPS[rubro][locale],
    address: location.address,
    city: location.city,
    brand: source.productId === 'easy-restaurant' ? 'Easy Restaurant' : 'Mi Inventario',
    chargeService,
    ticketKind,
    qtyMode,
    menu: CATALOGS[rubro].map((item) => ({
      name: locale === 'es' ? item.es : item.en,
      price: item.price,
    })),
    waiters:
      rubro === 'barbershop'
        ? ['Carlos', 'Luis', 'Andrés']
        : rubro === 'beauty'
          ? ['María', 'Sofía', 'Daniela']
          : locale === 'es'
            ? ['Administrador', 'Ana', 'Luis', 'María']
            : ['Administrator', 'Ana', 'Luis', 'María'],
    areas: locale === 'es' ? ['General', 'Salón', 'Terraza'] : ['General', 'Dining room', 'Terrace'],
    copy: {
      ...COPY[locale],
      intro: introFor(source.productId, locale),
      idle: idleFor(ticketKind, locale),
    },
  };
}
