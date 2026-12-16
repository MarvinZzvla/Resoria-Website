const cfg = Object.assign({
  key: "mi-demo:ferreteria",
  kind: "producto",
  brand: "Ferretería",
  letter: "F",
  data: "data/ferreteria.json",
  exit: "/es/sistema-para-ferreteria/",
}, window.DEMO || {});
const services = cfg.kind === "servicio";
const params = new URLSearchParams(location.search);
const preview = params.get("preview") === "1";
function detectLang() {
  const q = params.get("lang");
  if (q === "en" || q === "es") return q;
  try {
    const ref = document.referrer;
    if (ref) {
      const path = new URL(ref).pathname;
      if (/\/en(\/|$)/.test(path)) return "en";
      if (/\/es(\/|$)/.test(path)) return "es";
    }
  } catch { /* sin referrer, la demo queda en español */ }
  return "es";
}
const lang = detectLang();
const en = lang === "en";
const brandEn = {
  "mi-demo:ferreteria": "Hardware",
  "mi-demo:farmacia": "Pharmacy",
  "mi-demo:pulperia": "Convenience",
  "mi-demo:abarroteria": "Grocery",
  "mi-demo:miscelanea": "Variety",
  "mi-demo:supermercado": "Supermarket",
  "mi-demo:bodega": "Warehouse",
  "mi-demo:repuestos": "Auto parts",
  "mi-demo:distribuidora": "Distributor",
  "mi-demo:barberia": "Barbershop",
  "mi-demo:ropa": "Clothing",
  "mi-demo:belleza": "Beauty",
  "mi-demo:negocio": "My business",
  "mi-demo:maquillaje": "Makeup",
};
const exitEn = {
  "mi-demo:ferreteria": "/en/software-for-hardware-store/",
  "mi-demo:farmacia": "/en/software-for-pharmacy/",
  "mi-demo:pulperia": "/en/software-for-convenience-store/",
  "mi-demo:abarroteria": "/en/software-for-grocery-store/",
  "mi-demo:miscelanea": "/en/software-for-variety-store/",
  "mi-demo:supermercado": "/en/software-for-supermarket/",
  "mi-demo:bodega": "/en/software-for-warehouse/",
  "mi-demo:repuestos": "/en/software-for-auto-parts/",
  "mi-demo:distribuidora": "/en/software-for-distributor/",
  "mi-demo:barberia": "/en/software-for-barbershop/",
  "mi-demo:ropa": "/en/software-for-clothing-store/",
  "mi-demo:belleza": "/en/software-for-beauty-salon/",
  "mi-demo:negocio": "/en/software-for-my-business/",
  "mi-demo:maquillaje": "/en/software-for-makeup-store/",
};
if (en) {
  if (brandEn[cfg.key]) cfg.brand = brandEn[cfg.key];
  if (exitEn[cfg.key]) cfg.exit = exitEn[cfg.key];
}
const copy = {
  es: {
    admin: "Administración", expand: "Expandir menú", collapse: "Contraer menú",
    sales: "Ventas", products: "Productos", services: "Servicios", inventory: "Inventario", reports: "Reportes",
    how: "¿Cómo funciona?", reset: "Reiniciar demo", finish: "Finalizar Demo",
    openMenu: "Abrir menú", closeMenu: "Cerrar menú", navLabel: "Menú de navegación",
    tactile: "Ventas táctiles", deviceNote: "Demo — los datos se guardan solo en este dispositivo", help: "Ayuda",
    sale1: "Venta 1", openCart: "Abrir carrito", closeCart: "Cerrar carrito", close: "Cerrar", remove: "Quitar",
    product: "Producto", service: "Servicio", qty: "Cantidad", price: "Precio", total: "Total",
    emptyCart: "El carrito está vacío", tapProduct: "Toca un producto de la cuadrícula", tapService: "Toca un servicio de la cuadrícula",
    process: "Procesar Venta", all: "Todas", allTitle: "Todos",
    searchCatalog: "Buscar por nombre o código...", searchProducts: "Buscar productos", searchServices: "Buscar servicios",
    searchProductsPh: "Buscar productos...", searchServicesPh: "Buscar servicios...", results: "resultados",
    noneProducts: "No se encontraron productos", noneServices: "No se encontraron servicios", available: "Disponible",
    invOptions: "Opciones de Inventario", invBusiness: "Inventario del Negocio", suppliers: "Proveedores", purchases: "Compras",
    expiring: "Productos próximos a vencer", backInv: "← Opciones de inventario",
    noSuppliers: "Aún no hay proveedores.", noPurchases: "Aún no hay compras.", noExpiring: "No hay productos próximos a vencer.",
    category: "Categoría", salesReport: "Reporte de Ventas", exportPdf: "Exportar PDF",
    invoiceSearch: "Buscar por ID Factura", invoicePh: "Ingrese ID de factura...", dateFrom: "Fecha Inicio", dateTo: "Fecha Fin", status: "Estado",
    allStatus: "Todos", completed: "Completado", returned: "Devolución", lost: "Pérdida",
    invoiceId: "ID Factura", description: "Descripción", gains: "Ganancias", date: "Fecha", noSales: "Aún no hay ventas",
    completedSales: "Ventas Completadas", returns: "Devoluciones", losses: "Pérdidas", net: "Ganancias Netas", gainShort: "Gan.",
    barcode: "Código de barras", buyPrice: "Precio de compra", sellPrice: "Precio de venta", gain: "Ganancia", qtyAvailable: "Cantidad disponible",
    of: "de", productsWord: "productos", servicesWord: "servicios", noProducts: "No hay productos para mostrar", noServices: "No hay servicios para mostrar",
    addProduct: "Agregar producto", addService: "Agregar servicio", editProduct: "Editar producto", editService: "Editar servicio",
    name: "Nombre", code: "Código", save: "Guardar", gotIt: "Entendido",
    limitProducts: "Esta demo guarda hasta 20 productos.", limitServices: "Esta demo guarda hasta 20 servicios.",
    servicePrice: "Precio del servicio", commissionType: "Tipo de comisión (empleado)", percent: "Porcentaje (%)", fixedAmount: "Monto fijo (C$)",
    commission: "Comisión", fixed: "fijo", toEmployee: "al empleado", general: "General",
    addToCart: "Agregar al Carrito", add: "Agregar", doneBy: "Realizado por", counter: "Mostrador",
    confirmSale: "Confirmar Venta", confirm: "Confirmar", processAsk: "¿Desea procesar esta venta?", payMethod: "Método de pago",
    cash: "Efectivo", card: "Tarjeta", transfer: "Transferencia", credit: "Crédito", payUsd: "Pagan en dólares",
    rate: "Tasa de cambio (USD → C$)", received: "Recibido", receivedUsd: "Recibido (USD)",
    equiv: "Equivale a", needRate: "Escribe la tasa de cambio.", short: "Falta dinero.", change: "Cambio",
    customer: "Cliente", required: "obligatorio", customerPh: "Nombre del cliente", due: "Fecha de vencimiento",
    onCredit: "Queda a crédito.", onCreditStock: "Queda a crédito y el stock baja igual.",
    chargeCard: "Se cobra el total con tarjeta.", chargeTransfer: "Se cobra el total con transferencia.", inCart: "en el carrito",
    cancel: "Cancelar", accept: "Aceptar", skip: "Saltar tutorial",
    exportTitle: "Exportar PDF", exportBody: "En el sistema esto descarga el PDF. En la demo las ventas se quedan en este dispositivo.",
    codeMissing: "S/C", dueWord: "vence", oneProduct: "producto", manyProducts: "productos", oneService: "servicio", manyServices: "servicios",
    priceLabel: "Precio",
  },
  en: {
    admin: "Administration", expand: "Expand menu", collapse: "Collapse menu",
    sales: "Sales", products: "Products", services: "Services", inventory: "Inventory", reports: "Reports",
    how: "How it works", reset: "Reset demo", finish: "Finish demo",
    openMenu: "Open menu", closeMenu: "Close menu", navLabel: "Navigation menu",
    tactile: "Touch sales", deviceNote: "Demo — data stays on this device only", help: "Help",
    sale1: "Sale 1", openCart: "Open cart", closeCart: "Close cart", close: "Close", remove: "Remove",
    product: "Product", service: "Service", qty: "Quantity", price: "Price", total: "Total",
    emptyCart: "The cart is empty", tapProduct: "Tap a product in the grid", tapService: "Tap a service in the grid",
    process: "Process sale", all: "All", allTitle: "All",
    searchCatalog: "Search by name or code...", searchProducts: "Search products", searchServices: "Search services",
    searchProductsPh: "Search products...", searchServicesPh: "Search services...", results: "results",
    noneProducts: "No products found", noneServices: "No services found", available: "In stock",
    invOptions: "Inventory options", invBusiness: "Business inventory", suppliers: "Suppliers", purchases: "Purchases",
    expiring: "Products expiring soon", backInv: "← Inventory options",
    noSuppliers: "No suppliers yet.", noPurchases: "No purchases yet.", noExpiring: "No products are expiring soon.",
    category: "Category", salesReport: "Sales report", exportPdf: "Export PDF",
    invoiceSearch: "Search by invoice ID", invoicePh: "Enter invoice ID...", dateFrom: "Start date", dateTo: "End date", status: "Status",
    allStatus: "All", completed: "Completed", returned: "Return", lost: "Loss",
    invoiceId: "Invoice ID", description: "Description", gains: "Profit", date: "Date", noSales: "No sales yet",
    completedSales: "Completed sales", returns: "Returns", losses: "Losses", net: "Net profit", gainShort: "Profit",
    barcode: "Barcode", buyPrice: "Cost", sellPrice: "Sale price", gain: "Profit", qtyAvailable: "Quantity on hand",
    of: "of", productsWord: "products", servicesWord: "services", noProducts: "No products to show", noServices: "No services to show",
    addProduct: "Add product", addService: "Add service", editProduct: "Edit product", editService: "Edit service",
    name: "Name", code: "Code", save: "Save", gotIt: "Got it",
    limitProducts: "This demo stores up to 20 products.", limitServices: "This demo stores up to 20 services.",
    servicePrice: "Service price", commissionType: "Commission type (employee)", percent: "Percentage (%)", fixedAmount: "Fixed amount (C$)",
    commission: "Commission", fixed: "fixed", toEmployee: "to the employee", general: "General",
    addToCart: "Add to cart", add: "Add", doneBy: "Done by", counter: "Front desk",
    confirmSale: "Confirm sale", confirm: "Confirm", processAsk: "Process this sale?", payMethod: "Payment method",
    cash: "Cash", card: "Card", transfer: "Transfer", credit: "Credit", payUsd: "Paying in dollars",
    rate: "Exchange rate (USD → C$)", received: "Received", receivedUsd: "Received (USD)",
    equiv: "Equals", needRate: "Enter the exchange rate.", short: "Not enough money.", change: "Change",
    customer: "Customer", required: "required", customerPh: "Customer name", due: "Due date",
    onCredit: "This stays on credit.", onCreditStock: "This stays on credit and stock still goes down.",
    chargeCard: "The total is charged to the card.", chargeTransfer: "The total is charged by transfer.", inCart: "in the cart",
    cancel: "Cancel", accept: "OK", skip: "Skip tutorial",
    exportTitle: "Export PDF", exportBody: "The full system downloads the PDF. In this demo, sales stay on this device.",
    codeMissing: "N/A", dueWord: "due", oneProduct: "product", manyProducts: "products", oneService: "service", manyServices: "services",
    priceLabel: "Price",
  },
};
const t = copy[lang];
const KEY = cfg.key + (en ? ":en" : "");
function localizeItem(item) {
  const base = normalizeItem(item);
  if (!en) return base;
  return { ...base, nombre: item.nombreEn || base.nombre, categoria: item.categoriaEn || base.categoria };
}
function statusLabel(code) {
  return { TODOS: t.allStatus, COMPLETADO: t.completed, DEVOLUCION: t.returned, PERDIDA: t.lost }[code] || code;
}
function cartPhrase(n) {
  const word = services ? (n === 1 ? t.oneService : t.manyServices) : (n === 1 ? t.oneProduct : t.manyProducts);
  return `${n} ${word} ${t.inCart}`;
}
const money = (n) => `C$ ${Number(n).toFixed(2)}`;
const mobile = () => window.matchMedia("(max-width: 768px)").matches;

const icons = {
  tornillo: '<path d="M12 2v8M9 6h6M10 10l-2 12h8l-2-12" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  tuerca: '<path d="M12 3l7 4v6l-7 4-7-4V7z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="10" r="2.2" fill="none" stroke="currentColor"/>',
  arandela: '<circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="2.5" fill="none" stroke="currentColor"/>',
  tubo: '<path d="M4 9h16v6H4zM8 9V6h8v3" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  codo: '<path d="M7 18V10a5 5 0 015-5h5" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  pegamento: '<path d="M9 10h6v10H9zM10 10V6h4v4" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  saco: '<path d="M8 8h8l2 12H6L8 8zM9 8V5h6v3" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  pintura: '<path d="M8 4h8v4H8zM9 8h6v12H9z" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  brocha: '<path d="M9 14h6l1 6H8zM10 14V4h4v10" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  candado: '<rect x="7" y="11" width="10" height="8" rx="1" fill="none" stroke="currentColor"/><path d="M9 11V8a3 3 0 016 0v3" fill="none" stroke="currentColor"/>',
  cable: '<path d="M4 12c3-6 5 6 8 0s5 6 8 0" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  interruptor: '<rect x="7" y="4" width="10" height="16" rx="2" fill="none" stroke="currentColor"/><path d="M12 8v5" stroke="currentColor"/>',
  disco: '<circle cx="12" cy="12" r="7" fill="none" stroke="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/>',
  martillo: '<path d="M4 8h10l2 3H8L4 8zM10 11v9" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  cinta: '<rect x="6" y="6" width="12" height="12" rx="2" fill="none" stroke="currentColor"/><path d="M12 6v6h6" stroke="currentColor"/>',
  corte: '<path d="M6 7l4 5-4 5M18 7l-4 5 4 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  barba: '<path d="M7 8c0 6 2 9 5 9s5-3 5-9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M9 8V6M15 8V6" stroke="currentColor" stroke-linecap="round"/>',
  color: '<path d="M8 4h8v5H8zM9 9c0 6 1.4 9 3 9s3-3 3-9" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  cejas: '<path d="M4 14c3-4 5-4 8 0M12 14c3-4 5-4 8 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  caja: '<path d="M3 8l9-4 9 4-9 4-9-4zM3 8v8l9 4 9-4V8M12 12v8" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  botella: '<path d="M10 3h4v3l2 3v11H8V9l2-3z" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  pastilla: '<rect x="4" y="8" width="16" height="8" rx="4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 8v8" stroke="currentColor"/>',
  grano: '<path d="M12 4c3 4 5 7 5 10a5 5 0 11-10 0c0-3 2-6 5-10z" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  lata: '<path d="M7 6h10v13H7zM7 9h10M8 4h8" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  jabon: '<rect x="5" y="7" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  ropa: '<path d="M8 6l4-2 4 2 4 3-3 2v9H7V11L4 9z" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  pieza: '<circle cx="12" cy="12" r="3" fill="none" stroke="currentColor"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2 2M16.4 16.4l2 2M18.4 5.6l-2 2M7.6 16.4l-2 2" stroke="currentColor"/>',
  filtro: '<path d="M5 5h14l-2 6v8H7v-8z" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  bolsa: '<path d="M7 8h10l-1 12H8zM9 8V6a3 3 0 016 0v2" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  dulce: '<path d="M8 10h8l2 2-2 2H8l-2-2zM4 12h2M18 12h2" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  crema: '<path d="M9 8h6v12H9zM10 8V5h4v3M8 12h8" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  unas: '<path d="M8 16c0-4 1.2-8 2-10M12 16c0-4 1-8 1.4-10M16 16c0-4 .6-8 .8-10M6 16h12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
};
const svg = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.caja}</svg>`;
const ico = {
  ventas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2v20M17 6H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>',
  inventario: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 9l9-6 9 6v10a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><path d="M9 21V12h6v9"/></svg>',
  productos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 16V8a2 2 0 00-1-1.7l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.7l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><path d="M3.3 7L12 12l8.7-5M12 22V12"/></svg>',
  servicios: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 12h18"/></svg>',
  reporte: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>',
  edificio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 21V5a2 2 0 012-2h7a2 2 0 012 2v16M15 9h3a2 2 0 012 2v10M4 21h16M8 7h2M8 11h2M8 15h2M16 13h2M16 17h2"/></svg>',
  camion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h11v8H3zM14 10h4l3 3v2h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
  calendario: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/></svg>',
  out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 6H5a2 2 0 00-2 2v8a2 2 0 002 2h4M16 16l4-4-4-4M9 12h11"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.3 2.3c-.6.6-.2 1.7.7 1.7H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M9 7V5h6v2M8 7l1 13h6l1-13"/></svg>',
};

const state = {
  products: [],
  sales: [],
  cart: [],
  tab: "ventas",
  cat: "Todas",
  query: "",
  prodQuery: "",
  cartOpen: false,
  navOpen: false,
  slim: false,
  inv: "hub",
  openSale: null,
  rep: { id: "", from: "", to: "", estado: "TODOS" },
  staff: [],
};

function comisionDe(item) {
  const price = Number(item.precioVenta ?? item.precio) || 0;
  const gain = Number(item.ganancia) || 0;
  return item.tipoGanancia === "fijo" ? Math.min(price, gain) : price * gain / 100;
}
function normalizeItem(item) {
  if (!services) return item;
  const precioVenta = Number(item.precioVenta ?? item.precio) || 0;
  const tipoGanancia = item.tipoGanancia === "fijo" ? "fijo" : "porcentaje";
  const ganancia = Number(item.ganancia) || 0;
  return { ...item, precioVenta, tipoGanancia, ganancia, precioCompra: comisionDe({ precioVenta, tipoGanancia, ganancia }) };
}
function comisionTexto(item) {
  const kind = item.tipoGanancia === "fijo" ? `${money(item.ganancia)} ${t.fixed}` : `${Number(item.ganancia)}%`;
  return `${t.commission}: ${kind} → ${money(comisionDe(item))} ${t.toEmployee}`;
}

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function load() {
  try { return JSON.parse(localStorage.getItem(KEY) || ""); } catch { return null; }
}
function save() {
  localStorage.setItem(KEY, JSON.stringify({ products: state.products, sales: state.sales }));
}

function rememberOrigin() {
  try {
    const ref = document.referrer;
    if (!ref) return;
    const url = new URL(ref);
    if (url.origin !== location.origin || url.pathname.includes("/demos/")) return;
    sessionStorage.setItem(KEY + ":from", url.href);
  } catch { /* la demo igual puede cerrarse con la página de ferretería */ }
}
function exitDemo() {
  const from = sessionStorage.getItem(KEY + ":from");
  if (from) { location.href = from; return; }
  if (history.length > 1) { history.back(); return; }
  const root = location.pathname.includes("/demos/")
    ? location.pathname.slice(0, location.pathname.indexOf("/demos/"))
    : "";
  location.href = root + cfg.exit;
}

async function boot() {
  if (!preview) rememberOrigin();
  const saved = preview ? null : load();
  const data = await fetch(cfg.data).then((r) => r.json());
  state.staff = data.personal || [];
  if (saved?.products) {
    state.products = saved.products;
    state.sales = saved.sales || [];
  } else {
    const list = data.servicios || data.productos || [];
    state.products = list.slice(0, 20).map(localizeItem);
    if (!preview) save();
  }
  document.documentElement.lang = lang;
  document.title = `Demo Mi Inventario — ${cfg.brand}`;
  $("menu-open").setAttribute("aria-label", t.openMenu);
  $("scrim").setAttribute("aria-label", t.closeMenu);
  $("nav").setAttribute("aria-label", t.navLabel);
  $("sheet-cancel").textContent = t.cancel;
  $("tour-skip").textContent = t.skip;
  $("menu-open").addEventListener("click", () => { state.navOpen = true; paintNav(); });
  $("scrim").addEventListener("click", () => { state.navOpen = false; paintNav(); });
  $("nav").addEventListener("click", onNav);
  $("stage").addEventListener("click", onStage);
  $("stage").addEventListener("input", onSearch);
  $("stage").addEventListener("change", onSearch);
  $("stage").addEventListener("scroll", () => { if (!$("tour").hidden) placeCoach(); }, { passive: true });
  $("sheet-cancel").addEventListener("click", () => { closeSheet(); if (tourPaused) resumeTour(); });
  $("tour-skip").addEventListener("click", closeTour);
  window.addEventListener("resize", () => {
    if (!$("tour").hidden) placeCoach();
    else if (state.tab === "inventario" || state.tab === "reporte") render();
  });
  render();
  if (!preview && !localStorage.getItem(KEY + ":tour2")) openTour(0);
}

function onNav(e) {
  const btn = e.target.closest("[data-act]");
  if (!btn) return;
  const act = btn.dataset.act;
  if (act === "tab") { state.tab = btn.dataset.tab; state.navOpen = false; state.cartOpen = false; }
  if (act === "slim") state.slim = !state.slim;
  if (act === "close") state.navOpen = false;
  if (act === "help") return openTour(0);
  if (act === "reset") return resetDemo();
  if (act === "exit") return exitDemo();
  const node = btn;
  render();
  noteTour(node);
}

function onStage(e) {
  const btn = e.target.closest("[data-act]");
  if (!btn) return;
  const act = btn.dataset.act;
  if (act === "menu") { state.navOpen = true; paintNav(); }
  if (act === "cart") state.cartOpen = btn.dataset.open !== "0";
  if (act === "cat") state.cat = btn.dataset.cat;
  if (act === "add") { askQty(btn.dataset.id); noteTour(btn); return; }
  if (act === "drop") state.cart = state.cart.filter((l) => l.id !== btn.dataset.id);
  if (act === "pay") return askPay();
  if (act === "help") return openTour(0);
  if (act === "step") return adjust(btn.dataset.id, Number(btn.dataset.step));
  if (act === "sale") { state.openSale = state.openSale === btn.dataset.id ? null : btn.dataset.id; render(); return; }
  if (act === "inv") state.inv = btn.dataset.inv;
  if (act === "edit") return editProduct(btn.dataset.id);
  if (act === "new-product") return editProduct(null);
  if (act === "del-product") return removeProduct(btn.dataset.id);
  if (act === "export") return openSheet(t.exportTitle, `<p>${t.exportBody}</p>`, closeSheet, t.gotIt);
  if (act === "stop") return;
  const node = btn;
  render();
  noteTour(node);
}

function onSearch(e) {
  const id = e.target.id;
  const map = { q: "query", pq: "prodQuery" };
  if (map[id]) state[map[id]] = e.target.value;
  else if (id === "rep-id") state.rep.id = e.target.value;
  else if (id === "rep-from") state.rep.from = e.target.value;
  else if (id === "rep-to") state.rep.to = e.target.value;
  else if (id === "rep-estado") state.rep.estado = e.target.value;
  else return;
  const start = e.target.selectionStart;
  render();
  const field = $(id);
  if (field) { field.focus(); if (start != null && field.setSelectionRange) field.setSelectionRange(start, start); }
}

function categories() {
  return ["Todas", ...new Set(state.products.map((p) => p.categoria))];
}
function filtered() {
  const q = state.query.trim().toLowerCase();
  return state.products.filter((p) =>
    (state.cat === "Todas" || p.categoria === state.cat) &&
    (!q || p.nombre.toLowerCase().includes(q) || p.codigo.toLowerCase().includes(q))
  );
}
function cartTotal() {
  return state.cart.reduce((sum, line) => sum + line.precioVenta * line.qty, 0);
}

function render() {
  paintNav();
  const page = { ventas: ventasHtml, productos: productosHtml, inventario: inventarioHtml, reporte: reporteHtml }[state.tab] || ventasHtml;
  $("stage").innerHTML = page();
  if (!$("tour").hidden) requestAnimationFrame(placeCoach);
}
function paintNav() {
  const nav = $("nav");
  nav.classList.toggle("slim", state.slim && !mobile());
  nav.classList.toggle("open", state.navOpen);
  $("scrim").hidden = !(state.navOpen && mobile());
  const item = (id, label, icon, tourId = id) =>
    `<li><button type="button" data-tour="nav-${tourId}" data-act="tab" data-tab="${id}" class="${state.tab === id ? "on" : ""}">${icon}<span class="label">${label}</span></button></li>`;
  nav.innerHTML = `
    <div class="nav-head">
      <div class="brand">
        <div class="mark">${esc(cfg.letter)}</div>
        <p class="name">${esc(cfg.brand)}</p>
        <p class="role">${t.admin}</p>
      </div>
      <button type="button" class="icon-btn" data-act="${mobile() ? "close" : "slim"}" aria-label="${state.slim ? t.expand : t.collapse}">
        <svg viewBox="0 0 24 24" width="22" height="22"><path d="${state.slim && !mobile() ? "M9 6l6 6-6 6" : "M15 6l-6 6 6 6"}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
    </div>
    <ul class="nav-list">
      ${item("ventas", t.sales, ico.ventas)}
      ${services ? item("productos", t.services, ico.servicios, "servicios") : item("productos", t.products, ico.productos)}
      ${services ? "" : item("inventario", t.inventory, ico.inventario)}
      ${item("reporte", t.reports, ico.reporte, "reportes")}
    </ul>
    <button type="button" class="logout" data-act="help">${ico.reporte}<span class="label">${t.how}</span></button>
    <button type="button" class="logout" data-act="reset">${ico.out}<span class="label">${t.reset}</span></button>
    <button type="button" class="logout exit" data-act="exit">${ico.out}<span class="label">${t.finish}</span></button>`;
}

function head(title) {
  return `<header class="mhead">
    <button type="button" class="icon-btn" data-act="menu" aria-label="${t.openMenu}" style="color:#374151">
      <svg viewBox="0 0 24 24" width="22" height="22"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
    </button>
    <h1>${title}</h1>
    <span class="pill">Demo</span>
  </header>`;
}

function ventasHtml() {
  return `<div class="page has-head">
    ${head(t.tactile)}
    <div class="pad">
      <div class="status">
        <span class="pill wide">${t.deviceNote}</span>
        <button type="button" class="help" data-act="help">${t.help}</button>
      </div>
      <div class="sale-tabs">
        <button type="button" class="sale-tab">${t.sale1}${state.cart.length ? `<span class="count">${state.cart.length}</span>` : ""}</button>
        <button type="button" class="cart-btn" data-tour="cart" data-act="cart" data-open="1" aria-label="${t.openCart}">${ico.cart}${state.cart.length ? `<span class="count">${state.cart.length}</span>` : ""}</button>
      </div>
      ${catalogHtml()}
      ${state.cartOpen ? cartModal() : ""}
    </div>
  </div>`;
}

function cartModal() {
  return `<div class="modal"><button type="button" class="modal-back" data-act="cart" data-open="0" aria-label="${t.closeCart}"></button>
    <div class="modal-card" style="position:relative;z-index:1;max-width:56rem">
      <div class="cart-head"><h2>${t.sale1}</h2><button type="button" class="icon-btn" data-act="cart" data-open="0" aria-label="${t.close}">✕</button></div>
      ${cartBody()}
    </div>
  </div>`;
}
function cartBody() {
  const lines = state.cart.length ? state.cart.map((line) => `
    <div class="line">
      <div><strong>${esc(line.nombre)}</strong><small>${line.quien ? esc(line.quien) + " · " : ""}${Number(line.qty).toFixed(2)} × ${money(line.precioVenta)}</small></div>
      <div>
        <strong>${money(line.precioVenta * line.qty)}</strong>
        <button type="button" class="trash" data-act="drop" data-id="${line.id}" aria-label="${t.remove} ${esc(line.nombre)}">${ico.trash}</button>
      </div>
    </div>`).join("") : "";
  const table = state.cart.map((line) => `<tr>
    <td>${esc(line.nombre)}${line.quien ? `<br><small style="color:#6b7280">${esc(line.quien)}</small>` : ""}</td>
    <td class="mid">${Number(line.qty).toFixed(2)}</td>
    <td class="num">${money(line.precioVenta)}</td>
    <td class="num">${money(line.precioVenta * line.qty)}</td>
    <td class="num"><button type="button" class="trash" data-act="drop" data-id="${line.id}" aria-label="${t.remove}">${ico.trash}</button></td>
  </tr>`).join("");
  const body = state.cart.length ? `
    <div class="lines mob">${lines}</div>
    <div class="lines desk"><table><thead><tr><th>${services ? t.service : t.product}</th><th class="mid">${t.qty}</th><th class="num">${t.price}</th><th class="num">${t.total}</th><th></th></tr></thead><tbody>${table}</tbody></table></div>` : `
    <div class="empty">${ico.cart}<p>${t.emptyCart}</p>
      <p>${services ? t.tapService : t.tapProduct}</p>
    </div>`;
  return `${body}
    <div class="cart-foot">
      <div class="total"><span>${t.total}:</span><span>${money(cartTotal())}</span></div>
      ${state.cart.length ? `<button type="button" class="pay" data-tour="pay" data-act="pay">${t.process}</button>` : ""}
    </div>`;
}

function catalogHtml() {
  const list = filtered();
  const pills = categories().map((c) =>
    `<button type="button" data-act="cat" data-cat="${esc(c)}" class="${c === state.cat ? "on" : ""}">${esc(c === "Todas" ? t.all : c)}</button>`
  ).join("");
  const tiles = list.map((p, i) => `<button type="button" class="tile" data-act="add" data-id="${p.id}" ${i === 0 ? 'data-tour="product"' : ""}>
    <span class="ph">${svg(p.icon)}</span>
    <span class="meta"><strong>${esc(p.nombre)}</strong>${services ? `<small class="svc">${t.service}</small>` : `<small>${t.available}: ${p.cantidad}</small>`}<span class="price">${money(p.precioVenta)}</span></span>
  </button>`).join("");
  return `<section class="panel">
    <div class="panel-body">
      <h2 style="margin:0 0 .75rem">${esc(state.cat === "Todas" ? t.allTitle : state.cat)}</h2>
      <div class="pills">${pills}</div>
      <input class="search" id="q" placeholder="${t.searchCatalog}" value="${esc(state.query)}" aria-label="${services ? t.searchServices : t.searchProducts}" />
      <p class="hint">${list.length} ${t.results}</p>
      <div class="grid">${tiles || `<p>${services ? t.noneServices : t.noneProducts}</p>`}</div>
    </div>
  </section>`;
}

function inventarioHtml() {
  if (state.inv === "hub") {
    const card = (id, title, icon, tour) => `<button type="button" class="opt" data-act="inv" data-inv="${id}" ${tour ? `data-tour="${tour}"` : ""}>${icon}<h2>${title}</h2></button>`;
    return `<div class="page"><div class="pad">
      <h1 class="screen-title">${t.invOptions}</h1>
      <div class="opt-grid">
        ${card("negocio", t.invBusiness, ico.edificio, "inv-negocio")}
        ${card("proveedores", t.suppliers, ico.camion)}
        ${card("compras", t.purchases, ico.cart)}
        ${card("vencer", t.expiring, ico.calendario)}
      </div>
    </div></div>`;
  }
  if (state.inv !== "negocio") {
    const titles = { proveedores: t.suppliers, compras: t.purchases, vencer: t.expiring };
    const empty = { proveedores: t.noSuppliers, compras: t.noPurchases, vencer: t.noExpiring };
    return `<div class="page"><div class="pad">
      <button type="button" class="back" data-act="inv" data-inv="hub">${t.backInv}</button>
      <h1 class="screen-title" style="text-align:left">${titles[state.inv]}</h1>
      <section class="panel"><div class="panel-body"><p class="empty">${empty[state.inv]}</p></div></section>
    </div></div>`;
  }
  const wide = !mobile();
  const rows = state.products.map((p) => wide
    ? `<tr><td>${esc(p.nombre)}<br><small style="color:#6b7280">${esc(p.codigo)}</small></td><td>${esc(p.categoria)}</td><td class="mid">${stepper(p)}</td><td class="num">${money(p.precioVenta)}</td></tr>`
    : `<div class="line"><div><strong>${esc(p.nombre)}</strong><small>${esc(p.codigo)} · ${money(p.precioVenta)}</small></div>${stepper(p)}</div>`
  ).join("");
  const body = wide
    ? `<div class="table-wrap"><table><thead><tr><th>${t.product}</th><th>${t.category}</th><th class="mid">${t.qty}</th><th class="num">${t.price}</th></tr></thead><tbody>${rows}</tbody></table></div>`
    : rows;
  return `<div class="page"><div class="pad">
    <button type="button" class="back" data-act="inv" data-inv="hub">${t.backInv}</button>
    <h1 class="screen-title" style="text-align:left">${t.inventory}</h1>
    <section class="panel"><div class="panel-body">${body}</div></section>
  </div></div>`;
}
function stepper(p) {
  return `<span class="stepper"><button type="button" data-act="step" data-step="-1" data-id="${p.id}">−</button><strong>${p.cantidad}</strong><button type="button" data-act="step" data-step="1" data-id="${p.id}">+</button></span>`;
}
function adjust(id, delta) {
  const product = state.products.find((p) => p.id === id);
  if (!product) return;
  product.cantidad = Math.max(0, product.cantidad + delta);
  save();
  render();
}

function saleProfit(sale) {
  if (sale.ganancias != null) return sale.ganancias;
  return (sale.items || []).reduce((sum, line) => {
    const product = state.products.find((p) => p.id === line.id);
    const buy = line.precioCompra != null ? line.precioCompra : (product ? product.precioCompra : 0);
    return sum + (line.precioVenta - buy) * line.qty;
  }, 0);
}
function saleLabel(sale) {
  return sale.n ? "#" + sale.n : "#" + String(sale.id).slice(-4);
}
function visibleSales() {
  return state.sales.filter((sale) => {
    const estado = sale.estado || "COMPLETADO";
    if (state.rep.estado !== "TODOS" && estado !== state.rep.estado) return false;
    if (state.rep.id && !saleLabel(sale).includes(state.rep.id) && !String(sale.n || sale.id).includes(state.rep.id)) return false;
    const day = sale.at.slice(0, 10);
    if (state.rep.from && day < state.rep.from) return false;
    if (state.rep.to && day > state.rep.to) return false;
    return true;
  });
}
function reporteHtml() {
  const sales = visibleSales();
  const detail = (sale) => state.openSale === String(sale.id)
    ? `<div class="hint">${sale.items.map((i) => `${esc(i.nombre)} × ${i.qty}`).join("<br>")}<br>${esc(sale.metodo || t.cash)}${sale.pay === "efectivo" || (sale.metodo || "").indexOf("Efectivo") === 0 || (sale.metodo || "").indexOf("Cash") === 0 ? ` · ${t.change} ${money(sale.change || 0)}` : ""}</div>` : "";
  const cards = sales.map((sale) => `<button type="button" class="sale-row" data-act="sale" data-id="${sale.id}">
      <span><strong>${saleLabel(sale)}</strong> <span class="badge">${statusLabel(sale.estado || "COMPLETADO")}</span><br><small style="color:#6b7280">${esc(sale.desc || sale.items.map((i) => i.nombre).join(", "))}</small><br>${money(sale.total)} · ${t.gainShort} ${money(saleProfit(sale))}<br><small>${new Date(sale.at).toLocaleString(en ? "en-US" : "es-NI")}</small></span>
    </button>${detail(sale)}`).join("");
  const rows = sales.map((sale) => `<tr class="rowlink" data-act="sale" data-id="${sale.id}">
      <td>${saleLabel(sale)}</td>
      <td>${esc(sale.desc || sale.items.map((i) => `${i.nombre} × ${i.qty}`).join(", "))}</td>
      <td>${money(sale.total)}</td>
      <td>${money(saleProfit(sale))}</td>
      <td><span class="badge">${statusLabel(sale.estado || "COMPLETADO")}</span></td>
      <td>${new Date(sale.at).toLocaleString(en ? "en-US" : "es-NI")}</td>
    </tr>${state.openSale === String(sale.id) ? `<tr><td colspan="6">${detail(sale)}</td></tr>` : ""}`).join("");
  const sum = (estado) => sales.filter((s) => (s.estado || "COMPLETADO") === estado).reduce((n, s) => n + s.total, 0);
  const net = sales.reduce((n, s) => n + saleProfit(s), 0);
  return `<div class="page"><div class="pad">
    <div class="cart-head" style="padding:0 0 1rem;border:0">
      <h1 class="screen-title" style="text-align:left;margin:0">${t.salesReport}</h1>
      <button type="button" class="export" data-act="export" ${sales.length ? "" : "disabled"}>${t.exportPdf}</button>
    </div>
    <section class="panel"><div class="panel-body">
      <div class="filters">
        <label>${t.invoiceSearch}<input id="rep-id" placeholder="${t.invoicePh}" value="${esc(state.rep.id)}" /></label>
        <label>${t.dateFrom}<input id="rep-from" type="date" value="${esc(state.rep.from)}" /></label>
        <label>${t.dateTo}<input id="rep-to" type="date" value="${esc(state.rep.to)}" /></label>
        <label>${t.status}<select id="rep-estado">
          ${["TODOS", "COMPLETADO", "DEVOLUCION", "PERDIDA"].map((v) => `<option value="${v}" ${state.rep.estado === v ? "selected" : ""}>${statusLabel(v)}</option>`).join("")}
        </select></label>
      </div>
      ${sales.length ? `<div class="mob">${cards}</div><div class="table-wrap desk"><table>
        <thead><tr><th>${t.invoiceId}</th><th>${t.description}</th><th>${t.total}</th><th>${t.gains}</th><th>${t.status}</th><th>${t.date}</th></tr></thead>
        <tbody>${rows}</tbody></table></div>` : `<p class="empty">${t.noSales}</p>`}
    </div></section>
    <div class="stats">
      <div class="stat"><h2>${t.completedSales}</h2><b class="ok">${money(sum("COMPLETADO"))}</b></div>
      <div class="stat"><h2>${t.returns}</h2><b class="warn">${money(sum("DEVOLUCION"))}</b></div>
      <div class="stat"><h2>${t.losses}</h2><b class="bad">${money(sum("PERDIDA"))}</b></div>
      <div class="stat"><h2>${t.net}</h2><b class="${net >= 0 ? "ok" : "bad"}">${money(net)}</b></div>
    </div>
  </div></div>`;
}

function stockClass(n) {
  if (n <= 5) return "bad";
  if (n <= 10) return "warn";
  return "ok";
}
function productosHtml() {
  if (services) return serviciosHtml();
  const q = state.prodQuery.trim().toLowerCase();
  const list = state.products.filter((p) => !q || p.nombre.toLowerCase().includes(q) || String(p.codigo).toLowerCase().includes(q));
  const cards = list.map((p) => `<article class="pcard">
    <button type="button" class="trash" style="position:absolute;top:.6rem;right:.4rem" data-act="del-product" data-id="${p.id}" aria-label="${t.remove} ${esc(p.nombre)}">${ico.trash}</button>
    <button type="button" data-act="edit" data-id="${p.id}" style="border:0;background:transparent;text-align:left;padding:0;width:100%">
      <h2>${esc(p.nombre)}</h2>
      <p>${t.barcode}: ${esc(p.codigo)}</p>
      <p>${t.buyPrice}: ${money(p.precioCompra)}</p>
      <p>${t.sellPrice}: ${money(p.precioVenta)}</p>
      <p class="ok">${t.gain}: ${money(p.precioVenta - p.precioCompra)}</p>
      <p class="${stockClass(p.cantidad)}">${t.qtyAvailable}: ${p.cantidad}</p>
      <p style="text-align:right"><span class="tag">${esc(p.categoria)}</span></p>
    </button>
  </article>`).join("");
  return `<div class="page"><div class="pad">
    <h1 class="screen-title" style="text-align:left">${t.products}</h1>
    <p class="hint">${list.length} ${t.of} ${state.products.length} ${t.productsWord}</p>
    <input class="search" id="pq" placeholder="${t.searchProductsPh}" value="${esc(state.prodQuery)}" aria-label="${t.searchProducts}" />
    <div class="pcards">${cards || `<p>${t.noProducts}</p>`}</div>
    <button type="button" class="fab" data-act="new-product" aria-label="${t.addProduct}">+</button>
  </div></div>`;
}
function serviciosHtml() {
  const q = state.prodQuery.trim().toLowerCase();
  const list = state.products.filter((p) => !q || p.nombre.toLowerCase().includes(q) || String(p.codigo).toLowerCase().includes(q) || p.categoria.toLowerCase().includes(q));
  const cards = list.map((p) => `<article class="pcard">
    <button type="button" class="trash" style="position:absolute;top:.6rem;right:.4rem" data-act="del-product" data-id="${p.id}" aria-label="${t.remove} ${esc(p.nombre)}">${ico.trash}</button>
    <button type="button" data-act="edit" data-id="${p.id}" style="border:0;background:transparent;text-align:left;padding:0;width:100%">
      <h2>${esc(p.nombre)}</h2>
      <p>${t.priceLabel}: ${money(p.precioVenta)}</p>
      <p>${comisionTexto(p)}</p>
      ${p.codigo ? `<p>${t.code}: ${esc(p.codigo)}</p>` : ""}
      <p style="text-align:right"><span class="tag">${esc(p.categoria)}</span></p>
    </button>
  </article>`).join("");
  return `<div class="page"><div class="pad">
    <h1 class="screen-title" style="text-align:left">${t.services}</h1>
    <p class="hint">${list.length} ${t.of} ${state.products.length} ${t.servicesWord}</p>
    <input class="search" id="pq" placeholder="${t.searchServicesPh}" value="${esc(state.prodQuery)}" aria-label="${t.searchServices}" />
    <div class="pcards">${cards || `<p>${t.noServices}</p>`}</div>
    <button type="button" class="fab" data-act="new-product" aria-label="${t.addService}">+</button>
  </div></div>`;
}
function editProduct(id) {
  if (services) return editService(id);
  const product = id ? state.products.find((p) => p.id === id) : null;
  if (!product && state.products.length >= 20) {
    return openSheet(t.addProduct, `<p>${t.limitProducts}</p>`, closeSheet, t.gotIt);
  }
  const v = product || { nombre: "", codigo: "", categoria: t.general, cantidad: 1, precioCompra: 0, precioVenta: 0 };
  openSheet(product ? t.editProduct : t.addProduct, `
    <label class="field">${t.name}<input class="qty" id="pn" value="${esc(v.nombre)}" style="background:#fff" /></label>
    <label class="field">${t.code}<input class="qty" id="pc" value="${esc(v.codigo)}" style="background:#fff" /></label>
    <label class="field">${t.category}<input class="qty" id="pg" value="${esc(v.categoria)}" style="background:#fff" /></label>
    <label class="field">${t.qty}<input class="qty" id="pa" type="number" min="0" value="${v.cantidad}" style="background:#fff" /></label>
    <label class="field">${t.buyPrice}<input class="qty" id="pb" type="number" min="0" step="0.01" value="${v.precioCompra}" style="background:#fff" /></label>
    <label class="field">${t.sellPrice}<input class="qty" id="ps" type="number" min="0" step="0.01" value="${v.precioVenta}" style="background:#fff" /></label>
  `, () => {
    const nombre = $("pn").value.trim();
    if (!nombre) return;
    const next = {
      nombre, codigo: $("pc").value.trim() || t.codeMissing, categoria: $("pg").value.trim() || t.general,
      cantidad: Math.max(0, Number($("pa").value) || 0),
      precioCompra: Math.max(0, Number($("pb").value) || 0),
      precioVenta: Math.max(0, Number($("ps").value) || 0),
    };
    if (product) Object.assign(product, next);
    else state.products.unshift({ id: "p" + Date.now(), icon: "tornillo", ...next });
    save();
    closeSheet();
    render();
  }, t.save);
}
function editService(id) {
  const product = id ? state.products.find((p) => p.id === id) : null;
  if (!product && state.products.length >= 20) {
    return openSheet(t.addService, `<p>${t.limitServices}</p>`, closeSheet, t.gotIt);
  }
  const v = product || { nombre: "", codigo: "", categoria: t.general, precioVenta: 0, tipoGanancia: "porcentaje", ganancia: 40 };
  openSheet(product ? t.editService : t.addService, `
    <label class="field">${t.name}<input class="qty" id="pn" value="${esc(v.nombre)}" style="background:#fff" /></label>
    <label class="field">${t.servicePrice}<input class="qty" id="ps" type="number" min="0" step="0.01" value="${v.precioVenta}" style="background:#fff" /></label>
    <label class="field">${t.commissionType}
      <select class="qty" id="pt" style="background:#fff">
        <option value="porcentaje" ${v.tipoGanancia !== "fijo" ? "selected" : ""}>${t.percent}</option>
        <option value="fijo" ${v.tipoGanancia === "fijo" ? "selected" : ""}>${t.fixedAmount}</option>
      </select>
    </label>
    <label class="field">${t.commission}<input class="qty" id="pgain" type="number" min="0" step="0.01" value="${v.ganancia}" style="background:#fff" /></label>
    <label class="field">${t.barcode}<input class="qty" id="pc" value="${esc(v.codigo || "")}" style="background:#fff" /></label>
    <label class="field">${t.category}<input class="qty" id="pcat" value="${esc(v.categoria)}" style="background:#fff" /></label>
  `, () => {
    const nombre = $("pn").value.trim();
    if (!nombre) return;
    const next = normalizeItem({
      nombre,
      codigo: $("pc").value.trim(),
      categoria: $("pcat").value.trim() || t.general,
      precioVenta: Math.max(0, Number($("ps").value) || 0),
      tipoGanancia: $("pt").value === "fijo" ? "fijo" : "porcentaje",
      ganancia: Math.max(0, Number($("pgain").value) || 0),
      icon: product?.icon || "corte",
    });
    if (product) Object.assign(product, next);
    else state.products.unshift({ id: "s" + Date.now(), ...next });
    save();
    closeSheet();
    render();
  }, t.save);
}
function removeProduct(id) {
  state.products = state.products.filter((p) => p.id !== id);
  state.cart = state.cart.filter((l) => l.id !== id);
  save();
  render();
}

function askQty(id) {
  const product = state.products.find((p) => p.id === id);
  if (!product || (!services && product.cantidad < 1)) return;
  if (services) {
    const people = state.staff.length ? state.staff : [t.counter];
    openSheet(t.addService, `
      <label class="field">${t.service}<input class="qty" value="${esc(product.nombre)}" disabled /></label>
      <span class="svc">${t.service}</span>
      <label class="field">${t.price}<input class="qty" value="${money(product.precioVenta)}" disabled /></label>
      <label class="field">${t.doneBy}
        <select class="qty" id="who" style="background:#fff">${people.map((name) => `<option value="${esc(name)}">${esc(name)}</option>`).join("")}</select>
      </label>
    `, () => {
      const quien = $("who").value;
      state.cart.push({
        id: product.id + ":" + Date.now(),
        nombre: product.nombre,
        quien,
        precioVenta: product.precioVenta,
        precioCompra: comisionDe(product),
        qty: 1,
      });
      closeSheet();
      render();
    }, t.add);
    return;
  }
  openSheet(t.addToCart, `
    <label class="field">${t.product}<input class="qty" value="${esc(product.nombre)}" disabled /></label>
    <label class="field">${t.price}<input class="qty" value="${money(product.precioVenta)}" disabled /></label>
    <label class="field">${t.qty}<input class="qty" id="qty" type="number" min="1" max="${product.cantidad}" value="1" style="background:#fff" /></label>
    <p class="hint">${t.available}: ${product.cantidad}</p>
  `, () => {
    const qty = Math.min(product.cantidad, Math.max(1, Number($("qty").value) || 1));
    const line = state.cart.find((l) => l.id === id);
    if ((line ? line.qty : 0) + qty > product.cantidad) return;
    if (line) line.qty += qty;
    else state.cart.push({ id, nombre: product.nombre, precioVenta: product.precioVenta, precioCompra: product.precioCompra, qty });
    closeSheet();
    render();
  }, t.add);
}

function payHtml(method) {
  const total = cartTotal();
  const options = [["efectivo", t.cash], ["tarjeta", t.card], ["transferencia", t.transfer], ["credito", t.credit]];
  const buttons = options.map(([id, label]) =>
    `<button type="button" class="pay-opt ${id === method ? "on" : ""}" data-pay="${id}">${label}</button>`
  ).join("");
  let extra = "";
  if (method === "efectivo") {
    extra = `
      <label class="dollars"><input type="checkbox" id="usd" /> ${t.payUsd}</label>
      <div id="rate-box" hidden>
        <label class="field">${t.rate}<input class="qty" id="rate" type="number" min="0.01" step="0.01" value="36.50" style="background:#fff" /></label>
      </div>
      <label class="field" id="recv-label">${t.received}<input class="qty" id="cash" type="number" min="0" step="0.01" value="${total.toFixed(2)}" style="background:#fff" /></label>
      <p id="equiv" class="hint" hidden></p>
      <p id="change" class="hint"></p>`;
  } else if (method === "credito") {
    extra = `
      <label class="field">${t.customer} <span class="bad">${t.required}</span><input class="qty" id="cliente" style="background:#fff" placeholder="${t.customerPh}" /></label>
      <label class="field">${t.due}<input class="qty" id="vence" type="date" style="background:#fff" /></label>
      <p class="hint">${services ? t.onCredit : t.onCreditStock}</p>`;
  } else {
    extra = `<p class="hint">${method === "tarjeta" ? t.chargeCard : t.chargeTransfer}</p>`;
  }
  return `
    <p>${t.processAsk}</p>
    <div class="total"><span>${t.total}:</span><span>${money(total)}</span></div>
    <p class="hint">${cartPhrase(state.cart.length)}</p>
    <p class="field" style="margin-top:0">${t.payMethod}</p>
    <div class="pay-grid">${buttons}</div>
    ${extra}`;
}
function payMethod() {
  return $("sheet-body").querySelector(".pay-opt.on")?.dataset.pay || "efectivo";
}
function syncCash() {
  if (payMethod() !== "efectivo" || !$("cash")) return;
  const total = cartTotal();
  const usd = $("usd").checked;
  $("rate-box").hidden = !usd;
  $("equiv").hidden = !usd;
  $("recv-label").childNodes[0].textContent = usd ? t.receivedUsd : t.received;
  const rate = Number($("rate").value) || 0;
  const recibido = Number($("cash").value) || 0;
  const local = usd ? recibido * rate : recibido;
  if (usd) $("equiv").textContent = rate > 0 ? `${t.equiv}: ${money(local)}` : t.needRate;
  $("change").textContent = local + 0.001 < total ? t.short : `${t.change}: ${money(Math.max(0, local - total))}`;
}
function bindPay() {
  $("sheet-body").querySelectorAll("[data-pay]").forEach((btn) => {
    btn.addEventListener("click", () => {
      $("sheet-body").innerHTML = payHtml(btn.dataset.pay);
      bindPay();
    });
  });
  $("usd")?.addEventListener("change", () => {
    const total = cartTotal();
    const rate = Number($("rate").value) || 36.5;
    $("cash").value = $("usd").checked ? (total / rate).toFixed(2) : total.toFixed(2);
    syncCash();
  });
  $("cash")?.addEventListener("input", syncCash);
  $("rate")?.addEventListener("input", syncCash);
  syncCash();
}
function askPay() {
  if (!state.cart.length) return;
  const guided = !$("tour").hidden && steps()[tourIndex].sel === '[data-tour="pay"]';
  if (guided) { tourPaused = true; $("tour").hidden = true; }
  openSheet(t.confirmSale, payHtml("efectivo"), () => {
    const method = payMethod();
    const total = cartTotal();
    let cash = total;
    let change = 0;
    let metodo = t.cash;
    if (method === "efectivo") {
      const usd = $("usd").checked;
      const rate = Number($("rate").value) || 0;
      const recibido = Number($("cash").value) || 0;
      const local = usd ? recibido * rate : recibido;
      if (usd && rate <= 0) return false;
      if (local + 0.001 < total) return false;
      cash = local;
      change = local - total;
      metodo = usd ? `${t.cash} USD ${recibido.toFixed(2)} × ${rate}` : t.cash;
    } else if (method === "credito") {
      const cliente = $("cliente").value.trim();
      if (!cliente) { $("cliente").focus(); return false; }
      const vence = $("vence").value;
      cash = 0;
      metodo = `${t.credit} · ${cliente}${vence ? ` · ${t.dueWord} ${vence}` : ""}`;
    } else if (method === "tarjeta") metodo = t.card;
    else metodo = t.transfer;
    if (!services) {
      for (const line of state.cart) {
        const product = state.products.find((p) => p.id === line.id);
        if (product) product.cantidad -= line.qty;
      }
    }
    const ganancias = state.cart.reduce((sum, line) => sum + ((line.precioVenta - (line.precioCompra || 0)) * line.qty), 0);
    const n = state.sales.reduce((max, sale) => Math.max(max, sale.n || 0), 0) + 1;
    state.sales.unshift({
      id: Date.now(), n, at: new Date().toISOString(), total, cash, change,
      estado: "COMPLETADO", ganancias, metodo, pay: method,
      desc: state.cart.map((l) => `${l.nombre}${l.quien ? ` (${l.quien})` : ""} × ${l.qty}`).join(", "),
      items: state.cart.map((l) => ({ ...l })),
    });
    state.cart = [];
    state.cartOpen = false;
    save();
    closeSheet();
    render();
    if (guided) openTour(tourIndex + 1);
  }, t.confirm);
  bindPay();
}

async function resetDemo() {
  localStorage.removeItem(KEY);
  const data = await fetch(cfg.data).then((r) => r.json());
  state.staff = data.personal || [];
  state.products = (data.servicios || data.productos || []).slice(0, 20).map(localizeItem);
  state.sales = [];
  state.cart = [];
  state.cartOpen = false;
  state.inv = "hub";
  save();
  render();
}

let sheetOk = () => {};
function openSheet(title, html, onOk, okLabel) {
  $("sheet-title").textContent = title;
  $("sheet-body").innerHTML = html;
  $("sheet-ok").textContent = okLabel || t.accept;
  sheetOk = onOk;
  $("sheet").hidden = false;
  $("sheet-ok").onclick = () => {
    const watching = !$("tour").hidden && steps()[tourIndex] && steps()[tourIndex].sel === "#sheet-ok";
    if (sheetOk() === false) return;
    if (watching) openTour(tourIndex + 1);
  };
}
function closeSheet() { $("sheet").hidden = true; }

function steps() {
  return services ? [
    { sel: '[data-tour="product"]', title: en ? "Tap a service" : "Toca un servicio", text: en ? "Touch view opens with the services. Tap the marked one." : "La vista táctil abre con los servicios. Toca el marcado.", prep() { goSales(); } },
    { sel: "#sheet-ok", title: en ? "Add it to the cart" : "Agrégalo al carrito", text: en ? "Choose who did it and press Add." : "Elige quién lo realizó y pulsa Agregar." },
    { sel: '[data-tour="cart"]', title: en ? "Open the cart" : "Abre el carrito", text: en ? "The cart is the icon at the top." : "El carrito está en el ícono de arriba.", prep() { goSales(); } },
    { sel: '[data-tour="pay"]', title: en ? "Charge the sale" : "Cobra la venta", text: en ? "Press Process sale. The invoice stays in the report." : "Pulsa Procesar Venta. La factura queda en el reporte.", prep() { goSales(); state.cartOpen = true; } },
    { sel: '[data-tour="nav-servicios"]', title: en ? "Services" : "Servicios", text: en ? "Open Services to see the price, the commission, and the category." : "Abre Servicios para ver el precio, la comisión y la categoría.", prep() { state.navOpen = true; state.cartOpen = false; } },
    { sel: '[data-tour="nav-reportes"]', title: en ? "Sales report" : "Reporte de ventas", text: en ? "Here you see each invoice, the total, and what stays with the business." : "Aquí ves cada factura, el total y lo que queda para el negocio.", prep() { state.navOpen = true; } },
  ] : [
    { sel: '[data-tour="product"]', title: en ? "Tap a product" : "Toca un producto", text: en ? "Touch view opens with this grid. Tap the marked product." : "La vista táctil abre con esta cuadrícula. Toca el producto marcado.", prep() { goSales(); } },
    { sel: "#sheet-ok", title: en ? "Add it to the cart" : "Agrégalo al carrito", text: en ? "Quantity stays at 1. Press Add." : "La cantidad queda en 1. Pulsa Agregar." },
    { sel: '[data-tour="cart"]', title: en ? "Open the cart" : "Abre el carrito", text: en ? "The cart is the icon at the top." : "El carrito está en el ícono de arriba.", prep() { goSales(); } },
    { sel: '[data-tour="pay"]', title: en ? "Charge the sale" : "Cobra la venta", text: en ? "Press Process sale. Stock goes down and the invoice stays in the report." : "Pulsa Procesar Venta. El stock baja y la factura queda en el reporte.", prep() { goSales(); state.cartOpen = true; } },
    { sel: '[data-tour="nav-productos"]', title: en ? "Products" : "Productos", text: en ? "Open Products to see the catalog: code, prices, and quantity." : "Abre Productos para ver el catálogo: código, precios y cantidad.", prep() { state.navOpen = true; state.cartOpen = false; } },
    { sel: '[data-tour="nav-inventario"]', title: en ? "Inventory" : "Inventario", text: en ? "Inventory opens the same options as the system." : "Inventario abre las mismas opciones que el sistema.", prep() { state.navOpen = true; } },
    { sel: '[data-tour="inv-negocio"]', title: en ? "Business inventory" : "Inventario del negocio", text: en ? "Open this to see stock and adjust it." : "Entra aquí para ver el stock y ajustarlo.", prep() { state.tab = "inventario"; state.inv = "hub"; state.navOpen = false; } },
    { sel: '[data-tour="nav-reportes"]', title: en ? "Sales report" : "Reporte de ventas", text: en ? "Here you see each invoice, the total, and the profit." : "Aquí ves cada factura, el total y la ganancia.", prep() { state.navOpen = true; } },
  ];
}
let tourIndex = 0;
let tourPaused = false;
function goSales() {
  state.tab = "ventas";
  state.cartOpen = false;
  state.navOpen = false;
  state.query = "";
  state.cat = "Todas";
  closeSheet();
}
function openTour(index) {
  if (index >= steps().length) return closeTour();
  tourPaused = false;
  const step = steps()[index];
  tourIndex = index;
  if (step.prep) step.prep();
  render();
  if (!document.querySelector(step.sel)) return openTour(index + 1);
  $("tour-step").textContent = `${index + 1} / ${steps().length}`;
  $("tour-title").textContent = step.title;
  $("tour-text").textContent = step.text;
  $("tour").hidden = false;
  requestAnimationFrame(placeCoach);
}
function placeCoach() {
  const step = steps()[tourIndex];
  const el = step && document.querySelector(step.sel);
  if (!el || $("tour").hidden) return;
  const r = el.getBoundingClientRect();
  const pad = 6;
  const x = Math.max(0, r.left - pad);
  const y = Math.max(0, r.top - pad);
  const w = r.width + pad * 2;
  const h = r.height + pad * 2;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  box("shade-t", 0, 0, vw, y);
  box("shade-l", 0, y, x, h);
  box("shade-r", x + w, y, Math.max(0, vw - x - w), h);
  box("shade-b", 0, y + h, vw, Math.max(0, vh - y - h));
  const ring = $("coach-ring");
  ring.style.left = x + "px";
  ring.style.top = y + "px";
  ring.style.width = w + "px";
  ring.style.height = h + "px";
  const card = document.querySelector(".coach-card");
  const gap = 12;
  const cardH = card.offsetHeight || 150;
  let top = y + h + gap;
  if (top + cardH > vh - 8) top = Math.max(8, y - cardH - gap);
  card.style.top = top + "px";
  card.style.bottom = "auto";
  card.style.left = Math.max(8, Math.min(x, vw - (card.offsetWidth || 320) - 8)) + "px";
}
function box(id, left, top, width, height) {
  const el = $(id);
  el.style.left = left + "px";
  el.style.top = top + "px";
  el.style.width = width + "px";
  el.style.height = height + "px";
}
function noteTour(node) {
  if ($("tour").hidden || tourPaused || !node) return;
  const step = steps()[tourIndex];
  if (step && node.closest(step.sel)) openTour(tourIndex + 1);
}
function resumeTour() {
  tourPaused = false;
  $("tour").hidden = false;
  requestAnimationFrame(placeCoach);
}
function closeTour() {
  $("tour").hidden = true;
  tourPaused = false;
  localStorage.setItem(KEY + ":tour2", "1");
}

boot();
