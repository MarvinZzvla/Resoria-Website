import {
  DragDropManager,
  Draggable,
  Droppable,
  KeyboardSensor,
  PointerActivationConstraints,
  PointerSensor,
} from "@dnd-kit/dom";

const params = new URLSearchParams(location.search);
const preview = params.get("preview") === "1";
const DEMO = Object.assign({
  key: "er-demo:restaurante",
  brand: "Easy Restaurant",
  letter: "ER",
  data: "data/restaurante.json",
  exit: "/es/sistema-para-restaurante/",
}, window.DEMO || {});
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
const exitEn = {
  "er-demo:restaurante": "/en/software-for-restaurant/",
  "er-demo:cafeteria": "/en/software-for-cafe/",
  "er-demo:bar": "/en/software-for-bar/",
  "er-demo:pizzeria": "/en/software-for-pizzeria/",
  "er-demo:panaderia": "/en/software-for-bakery/",
};
if (en && exitEn[DEMO.key]) DEMO.exit = exitEn[DEMO.key];
const KEY = (DEMO.key || "er-demo:restaurante") + (en ? ":en" : "");
const EXIT = DEMO.exit;
const DATA_URL = DEMO.data || "data/restaurante.json";
const BRAND = DEMO.brand || "Easy Restaurant";
const BRAND_LETTER = DEMO.letter || "ER";
const copy = {
  es: {
    tables: "Mesas", orders: "Ordenes", admin: "Administracion", adminShort: "Admin",
    tutorials: "Tutoriales", reset: "Reiniciar demo", finish: "Terminar demo",
    demo: "Demo", role: "Administrador", navLabel: "Navegación principal",
    all: "Todas", free: "Libres", noOrder: "Sin orden", withOrder: "Con orden",
    delivered: "Entregadas", toPay: "Por pagar", client: "Cliente",
    searchMesa: "Buscar mesa o cliente...", searchProduct: "Buscar productos...",
    status: "Estado", capacity: "Capacidad", people: "personas",
    waitTime: "Tiempo desde primera orden", details: "Ver detalles", occupy: "Ocupar",
    dragHint: "Arrastra una mesa sobre otra para juntarlas. En el teléfono, mantén pulsada la mesa.",
    freeStatus: "Libre", occupiedStatus: "Ocupada (Sin ordenar)", orderedStatus: "Ocupada (Con orden)",
    deliveredStatus: "Entregada", payStatus: "Pendiente de pago",
    table: "Mesa", clientFallback: "Cliente", generic: "Generico",
    noPhone: "Sin número", noAddress: "Sin dirección", phone: "Teléfono", address: "Dirección",
    joined: "Mesas juntadas", separate: "Separar", askPay: "Solicitar Pago", confirmPay: "Confirmar Pago",
    release: "Liberar", addOrder: "Añadir Orden", deliverAll: "Marcar Todo Entregado",
    printReceipt: "Imprimir Recibo", tableDiscount: "Descuento de mesa",
    orderCount: "Total de órdenes", subtotal: "Subtotal", dueTotal: "Total a pagar",
    ordersTitle: "Órdenes", noOrdersMesa: "No hay órdenes para esta mesa.",
    dropNew: "Soltar aquí para una orden nueva", share: "Compartir",
    pending: "Pendiente", deliveredTag: "Entregada", improve: "Mejorar", remove: "Eliminar",
    markDelivered: "Marcar como entregada", deleteOrder: "Eliminar orden", print: "Imprimir",
    editClient: "Editar cliente", takeaway: "Para Llevar", takeawayOn: "Para Llevar ACTIVO",
    normal: "Normal", type: "Tipo", deliveredItem: "Entregado",
    schedule: "Programar", orderSummary: "Resumen de Orden",
    noDraft: "No hay productos añadidos", clickProduct: "Haga clic en un producto para añadirlo",
    cancel: "Cancelar", confirm: "Confirmar", available: "Disponible", imageMissing: "Imagen no disponible",
    addNote: "Agregar nota", editNote: "Editar nota", hideNote: "Ocultar nota",
    noProducts: "No hay platos con esa búsqueda.", noPendingOrders: "No hay órdenes pendientes en este momento.",
    adminTitle: "Administración del Sistema",
    finance: "Finanzas", financeText: "Apertura y cierre de caja, gastos y totales",
    products: "Productos", productsText: "Carta, precios y categorías",
    inventory: "Inventario", inventoryText: "Stock por producto y alertas",
    employees: "Empleados", employeesText: "Asistencia, adelantos y salarios",
    reports: "Reportes", reportsText: "Ventas y productos más vendidos",
    coupons: "Cupones", couponsText: "Descuentos para la cuenta",
    backAdmin: "← Administración", cashTitle: "Gestión de Caja", date: "Fecha",
    cashToday: "Caja de Hoy", daySummary: "Resumen del Día",
    salesTotal: "Total General de Ventas", cashNio: "Efectivo en Córdobas", cashUsd: "Efectivo en Dólares",
    transfers: "Transferencias", cards: "Tarjetas", dayTotal: "Total del Día",
    cashNote: "Efectivo por moneda = lo que quedó en caja", salesCount: "ventas registradas",
    physicalCash: "Efectivo en Caja Física", opening: "Dinero Apertura",
    expectNio: "Efectivo esperado en Córdobas", expectUsd: "Efectivo esperado en Dólares",
    closeCash: "Cerrar caja", cashClosed: "Caja cerrada",
    cashClosedText: "Abre la caja para registrar las ventas de este turno.", openCash: "Abrir caja",
    categories: "Categorías", addCategory: "Agregar categoría", removeCat: "Quitar",
    addProduct: "Agregar producto", edit: "Editar",
    fullProgram: "Programa completo", inFull: "Eso se hace en el programa descargado.",
    gotIt: "Entendido", skipTour: "Saltar tutorial", continue: "Continuar", endTour: "Terminar",
    cash: "Efectivo", card: "Tarjeta", transfer: "Transferencia", options: "Opciones",
    discountCoupon: "Descuento o cupón", splitBill: "Dividir cuenta", payDollars: "Pagar en dólares",
    couponCode: "Cupón", couponPh: "MESA10", discountType: "Tipo", percent: "Porcentaje",
    amountNio: "Monto C$", value: "Valor", rate: "Tasa", usdAmount: "Dólares",
    payError: "Los pagos tienen que sumar el total a cobrar.",
    cashClosedPay: "Abre la caja de hoy antes de cobrar.",
    newClient: "+ Cliente", clientNote: "Se crea una mesa temporal con el nombre del cliente. Al cobrar, la mesa se desocupa y desaparece.",
    alias: "Alias / nombre (opcional)", aliasPh: "Ej. Juan, Casa López…",
    phoneOpt: "Teléfono (opcional)", phonePh: "Número de contacto",
    addressOpt: "Dirección (opcional)", addressPh: "Dirección de entrega",
    continueBtn: "Continuar", accept: "Aceptar",
    allCats: "Todas",
    tourMesaTitle: "Abre una mesa", tourMesaText: "Toca la mesa marcada para ver sus órdenes y cobrar.",
    tourAddTitle: "Añade una orden", tourAddText: "Pulsa Añadir Orden para elegir platos de la carta.",
    tourProductTitle: "Elige un plato", tourProductText: "Toca el producto marcado. Verás cuántos quedan disponibles.",
    tourSendTitle: "Confirma la orden", tourSendText: "Cuando el resumen esté listo, pulsa Confirmar para enviarla a la mesa.",
    tourPayTitle: "Cobra la cuenta", tourPayText: "Pulsa Solicitar Pago. Puedes pagar en efectivo, tarjeta, transferencia o usar el cupón MESA10.",
    tourAdminTitle: "Ve a Administración",
    tourAdminTextMobile: "Abajo, toca Admin para entrar a los módulos del sistema.",
    tourAdminTextDesktop: "Arriba, abre Administración para ver finanzas y el resto de módulos.",
    tourCajaTitle: "Abre Finanzas", tourCajaText: "Entra a Finanzas para ver la caja de hoy y el Resumen del Día.",
    tourCashTitle: "Resumen del Día", tourCashText: "Aquí se concentra lo cobrado en este turno: ventas por método y lo que debería haber en caja.",
    tourSalesTitle: "Total de ventas", tourSalesText: "Este bloque separa el dinero según cómo pagaron los clientes.",
    tourNioTitle: "Efectivo en córdobas", tourNioText: "Suma de los cobros en efectivo en córdobas de hoy.",
    tourUsdTitle: "Efectivo en dólares", tourUsdText: "Si cobraste en dólares, el monto aparece aquí aparte.",
    tourTransferTitle: "Transferencias", tourTransferText: "Los pagos por transferencia quedan registrados en esta fila.",
    tourCardTitle: "Tarjetas", tourCardText: "Aquí ves el total cobrado con tarjeta en el día.",
    tourTotalTitle: "Total del día", tourTotalText: "Es la suma de todas las ventas de hoy, sin importar el método de pago.",
    tourFloorTitle: "Caja física", tourFloorText: "Este lado calcula el efectivo que debería haber en la caja del local.",
    tourOpenTitle: "Dinero de apertura", tourOpenText: "Es el fondo con el que abriste la caja al iniciar el turno.",
    tourExpectNioTitle: "Efectivo esperado", tourExpectNioText: "Apertura más efectivo en córdobas: lo que deberías contar al cerrar.",
    tourExpectUsdTitle: "Dólares esperados", tourExpectUsdText: "Lo mismo para dólares: solo el efectivo USD recibido en el turno.",
    tourDoneTitle: "Listo", tourDoneText: "Ya viste el flujo de mesa, cobro y finanzas. Explora libremente o reinicia la demo cuando quieras.",
    closeAria: "Cerrar", priceLbl: "Precio", qtyLbl: "Cant.", product: "Producto", actions: "Acciones", delivery: "Delivery",
    orderWord: "Orden", servedBy: "Atiende", noDishes: "Sin platos", timeLbl: "Tiempo", totalLbl: "Total", removeItem: "Quitar",
    addOrderDash: "Añadir Orden - Mesa", noteKitchen: "Nota para cocina...", less: "Menos", more: "Más",
    noTablesFilter: "No hay mesas con ese filtro.", tableSingular: "mesa", tablesPlural: "mesas",
    amountToCollect: "A cobrar", addPayment: "+ Agregar pago",
    couponInactive: "Ese cupón no está activo. Puedes usar un descuento manual.",
    discountMinus: "Descuento −", couponApplied: "Cupón", equivalent: "Equivalente", remainingWith: "Restante",
    coversInCash: "Cubre la cuenta en efectivo.", rateUsd: "Tasa C$ por US$", applyDiscountLabel: "Aplicar descuento o cupón",
    dollars: "Dólares", save: "Guardar", openCashTitle: "Abrir caja", openingFloat: "Fondo inicial", open: "Abrir",
    stockOf: "Stock de", name: "Nombre", category: "Categoría", minimum: "Mínimo", addEmployee: "Agregar empleado",
    roleLbl: "Rol", salary: "Salario", salaryType: "Tipo", monthly: "Mensual", perDay: "Por día",
    createCoupon: "Crear cupón", fixedAmount: "Monto fijo", create: "Crear", exportTitle: "Exportar",
    withMethod: "con", improveOrderTitle: "Mejorar pedido",
    couponApplyNote: "El cupón se aplica en Opciones al cobrar la mesa.", couponUsed: "Usado", couponActive: "Activo",
    empSystemTitle: "Sistema de Empleados", empMgmt: "Gestión de Empleados", empAttendance: "Registro de Asistencias",
    empExpensesTab: "Gastos y Adelantos", empPayrollTab: "Cálculo de Salarios", addEmployeeBtn: "Añadir Empleado",
    employeeCol: "Empleado", payFortnight: "Pago quincena", notCalculated: "Sin calcular", active: "Activo", inactive: "Inactivo",
    deactivate: "Desactivar", activate: "Activar", dayOff: "Día libre", holiday: "Feriado", attended: "Asistió",
    clockIn: "Entrada", clockOut: "Salida", hoursWorked: "H. Trabajadas", extraHours: "H. Extras",
    attSimNote: "Simulación de la quincena actual, del", attReadOnly: "Estos registros no se editan.",
    attRecords: "Registros de la quincena", noAttRecords: "No hay registros en esta quincena.",
    expensesMgmt: "Gestión de Gastos y Adelantos", addExpense: "+ Agregar Gasto", queryFilters: "Filtros de Consulta",
    allEmployees: "Todos los empleados", expensesRegistered: "Gastos registrados", expensesAdvances: "Gastos y adelantos",
    description: "Descripción", amount: "Monto", noExpensesEmp: "No hay gastos para este empleado.",
    expensesPayNote: "Estos adelantos se restan al calcular el salario. Crear, editar o eliminar un gasto está en el programa completo.",
    payrollCalc: "Cálculos de Salarios", genReport: "Generar Reporte", currentFortnight: "Quincena actual",
    payrollSim: "Es una simulación: el pago total queda fijo.", calcPayrollBtn: "Calcular Salarios",
    payrollDetail: "Detalle de Cálculos", baseSalary: "Salario Base", regHours: "H. Regulares", discHours: "H. Descuento",
    holidayDays: "Días Feriados", freeDays: "Días Libres", otherExpenses: "Otros Gastos", totalPay: "Pago Total",
    grandTotal: "Total general", hide: "Ocultar", viewDetail: "Ver Detalle", perHour: "/hora", payDue: "Total a pagar",
    noExpensesAdv: "Sin gastos ni adelantos", expenseCount: "gastos", noExpensesShort: "Sin gastos", daysUnit: "días",
    regularPay: "Regular", extrasPay: "Extras", holidaysPay: "Feriados", freeDaysPay: "Días libres",
    salaryReport: "Reporte de salarios", period: "Período", printReceiptFull: "Imprimir el recibo está en el programa completo.",
    exportPdf: "Exportar PDF", exportExcel: "Exportar Excel", exportBody: "Exportar a PDF y a Excel está en el programa completo.",
    fullEmpDemo: "En la demo se puede consultar la asistencia, los adelantos y el cálculo de la quincena.",
    fullActionInProgram: "está en el programa completo.", editExpense: "Editar gasto", addExpenseAction: "Agregar gasto",
    repSales: "Reporte de Ventas", repTopProducts: "Productos más Vendidos", repOrders: "Reporte de Órdenes",
    repCategories: "Reporte por Categoría", repTime: "Reporte de Tiempo", repPayment: "Reporte por Método de Pago",
    reportsStats: "Reportes y Estadísticas", pickReport: "Selecciona un reporte", fromDate: "Desde", toDate: "Hasta",
    applyFilter: "Aplicar Filtro", today: "Hoy", rangeData: "Mostrando datos para el rango", rangeTo: "al",
    reportLocked: "Este reporte está disponible en el programa completo.", salesReport: "Informe de Ventas",
    salesReportLead: "Visualiza estadísticas de ventas y analiza el rendimiento de tu negocio en diferentes períodos de tiempo.",
    noSalesPeriod: "No se encontraron ventas en el período seleccionado.", groupBy: "Agrupar por", daily: "Diario",
    monthly: "Mensual", totalSales: "Ventas Totales", completedSales: "Ventas Completadas",
    subtotalNoSvc: "Subtotal (sin servicio)", service: "Servicio", salesBy: "Ventas por", month: "Mes", day: "Día",
    salesCol: "Ventas", serviceCol: "Servicio", salesNoSvc: "Ventas sin servicio", saleCount: "N° ventas",
    noSalesData: "No hay datos de ventas para el período seleccionado.",
    noSalesChart: "No hay datos de ventas para mostrar en el rango de fechas seleccionado.",
    recentSales: "Ventas Recientes", invoiceNum: "Factura #", paymentMethod: "Método de Pago", view: "Ver", noDetail: "Sin detalle",
    noRecentSales: "No hay ventas recientes.", detailedView: "Vista Detallada", condensedView: "Vista Condensada",
    topProductsLead: "Analiza cuáles son los productos con mayor demanda y genera más ingresos para tu negocio.",
    condensedNote: "Vista condensada: los productos se agrupan por su primera palabra.",
    noProductsSold: "No se encontraron productos vendidos en el período seleccionado.", productRanking: "Ranking de Productos",
    quantity: "Cantidad", totalSold: "Total Vendido", topGroup: "Grupo Más Vendido", topProduct: "Producto Más Vendido",
    units: "unidades", topRevenue: "Mayor Ingreso", totalGroups: "Total Grupos", totalProductsCount: "Total Productos",
    groupsRanking: "Grupos en ranking", productsRanking: "Productos en ranking", varieties: "variedades",
    invDash: "Dashboard", invRecipes: "Recetas", invMoves: "Movimientos", invHistory: "Historial", invCompare: "Comparar",
    invByProduct: "Inventario por Productos", invLead: "El stock es de cada producto. Al confirmar una orden, baja lo disponible.",
    salesConnected: "Ventas conectadas", invSectionLocked: "Este apartado está disponible en el programa completo. En la demo el inventario es por producto.",
    cost: "Costo", soldOut: "Agotado", lowStock: "Stock bajo", adjust: "Ajustar", invValue: "Valor en inventario",
    stockCost: "Stock × costo", estPurchase: "Compras estimadas", reachMin: "Para llegar al mínimo",
    stockAlerts: "Alertas de stock", noStock: "sin stock", belowMin: "bajo el mínimo", lowStockList: "Productos con stock bajo",
    missing: "Faltante", suggestedBuy: "Compra sugerida", allAboveMin: "Todo el stock está por encima del mínimo.",
    editProduct: "Editar producto", priceField: "Precio", defaultCategory: "Plato", defaultRole: "Mesero",
    fromTo: "Del", toWord: "al", discountsCol: "Descuentos", stockCol: "Stock",
  },
  en: {
    tables: "Tables", orders: "Orders", admin: "Administration", adminShort: "Admin",
    tutorials: "Tutorials", reset: "Reset demo", finish: "End demo",
    demo: "Demo", role: "Administrator", navLabel: "Main navigation",
    all: "All", free: "Free", noOrder: "No order", withOrder: "With order",
    delivered: "Delivered", toPay: "To pay", client: "Customer",
    searchMesa: "Search table or customer...", searchProduct: "Search products...",
    status: "Status", capacity: "Capacity", people: "people",
    waitTime: "Time since first order", details: "View details", occupy: "Seat",
    dragHint: "Drag one table onto another to join them. On a phone, press and hold the table.",
    freeStatus: "Free", occupiedStatus: "Occupied (no order)", orderedStatus: "Occupied (with order)",
    deliveredStatus: "Delivered", payStatus: "Pending payment",
    table: "Table", clientFallback: "Customer", generic: "Walk-in",
    noPhone: "No number", noAddress: "No address", phone: "Phone", address: "Address",
    joined: "Joined tables", separate: "Split", askPay: "Request payment", confirmPay: "Confirm payment",
    release: "Clear", addOrder: "Add order", deliverAll: "Mark all delivered",
    printReceipt: "Print receipt", tableDiscount: "Table discount",
    orderCount: "Order count", subtotal: "Subtotal", dueTotal: "Amount due",
    ordersTitle: "Orders", noOrdersMesa: "There are no orders for this table.",
    dropNew: "Drop here for a new order", share: "Share",
    pending: "Pending", deliveredTag: "Delivered", improve: "Upgrade", remove: "Remove",
    markDelivered: "Mark delivered", deleteOrder: "Delete order", print: "Print",
    editClient: "Edit customer", takeaway: "Takeout", takeawayOn: "Takeout ON",
    normal: "Dine-in", type: "Type", deliveredItem: "Delivered",
    schedule: "Schedule", orderSummary: "Order summary",
    noDraft: "No products added", clickProduct: "Tap a product to add it",
    cancel: "Cancel", confirm: "Confirm", available: "Available", imageMissing: "Image unavailable",
    addNote: "Add note", editNote: "Edit note", hideNote: "Hide note",
    noProducts: "No dishes match that search.", noPendingOrders: "There are no pending orders right now.",
    adminTitle: "System administration",
    finance: "Finance", financeText: "Open and close the till, expenses, and totals",
    products: "Products", productsText: "Menu, prices, and categories",
    inventory: "Inventory", inventoryText: "Stock by product and alerts",
    employees: "Employees", employeesText: "Attendance, advances, and payroll",
    reports: "Reports", reportsText: "Sales and best sellers",
    coupons: "Coupons", couponsText: "Discounts for the check",
    backAdmin: "← Administration", cashTitle: "Cash management", date: "Date",
    cashToday: "Today's till", daySummary: "Day summary",
    salesTotal: "Total sales", cashNio: "Cash in córdobas", cashUsd: "Cash in dollars",
    transfers: "Transfers", cards: "Cards", dayTotal: "Day total",
    cashNote: "Cash by currency = what stayed in the till", salesCount: "sales recorded",
    physicalCash: "Cash in the drawer", opening: "Opening float",
    expectNio: "Expected cash in córdobas", expectUsd: "Expected cash in dollars",
    closeCash: "Close till", cashClosed: "Till closed",
    cashClosedText: "Open the till to record sales for this shift.", openCash: "Open till",
    categories: "Categories", addCategory: "Add category", removeCat: "Remove",
    addProduct: "Add product", edit: "Edit",
    fullProgram: "Full program", inFull: "That is available in the downloaded program.",
    gotIt: "Got it", skipTour: "Skip tutorial", continue: "Continue", endTour: "Finish",
    cash: "Cash", card: "Card", transfer: "Transfer", options: "Options",
    discountCoupon: "Discount or coupon", splitBill: "Split bill", payDollars: "Pay in dollars",
    couponCode: "Coupon", couponPh: "MESA10", discountType: "Type", percent: "Percentage",
    amountNio: "Amount C$", value: "Value", rate: "Rate", usdAmount: "Dollars",
    payError: "Payments must add up to the amount due.",
    cashClosedPay: "Open today's till before charging.",
    newClient: "+ Customer", clientNote: "Creates a temporary table with the customer name. After payment, it clears and disappears.",
    alias: "Alias / name (optional)", aliasPh: "e.g. Juan, López house…",
    phoneOpt: "Phone (optional)", phonePh: "Contact number",
    addressOpt: "Address (optional)", addressPh: "Delivery address",
    continueBtn: "Continue", accept: "OK",
    allCats: "All",
    tourMesaTitle: "Open a table", tourMesaText: "Tap the highlighted table to see its orders and charge.",
    tourAddTitle: "Add an order", tourAddText: "Press Add order to pick dishes from the menu.",
    tourProductTitle: "Pick a dish", tourProductText: "Tap the highlighted product. You will see how many are left.",
    tourSendTitle: "Confirm the order", tourSendText: "When the summary looks right, press Confirm to send it to the table.",
    tourPayTitle: "Charge the check", tourPayText: "Press Request payment. You can pay with cash, card, transfer, or coupon MESA10.",
    tourAdminTitle: "Go to Administration",
    tourAdminTextMobile: "At the bottom, tap Admin to open the system modules.",
    tourAdminTextDesktop: "At the top, open Administration to see finance and the other modules.",
    tourCajaTitle: "Open Finance", tourCajaText: "Enter Finance to see today's till and the Day summary.",
    tourCashTitle: "Day summary", tourCashText: "This is what you collected this shift: sales by method and what should be in the till.",
    tourSalesTitle: "Total sales", tourSalesText: "This block splits the money by how customers paid.",
    tourNioTitle: "Cash in córdobas", tourNioText: "Sum of today's cash payments in córdobas.",
    tourUsdTitle: "Cash in dollars", tourUsdText: "If you charged in dollars, that amount shows here separately.",
    tourTransferTitle: "Transfers", tourTransferText: "Transfer payments are recorded on this row.",
    tourCardTitle: "Cards", tourCardText: "Here you see the total charged to cards today.",
    tourTotalTitle: "Day total", tourTotalText: "It is the sum of all sales today, no matter the payment method.",
    tourFloorTitle: "Physical till", tourFloorText: "This side calculates the cash that should be in the drawer.",
    tourOpenTitle: "Opening float", tourOpenText: "The float you started the shift with.",
    tourExpectNioTitle: "Expected cash", tourExpectNioText: "Opening float plus cash in córdobas: what you should count at close.",
    tourExpectUsdTitle: "Expected dollars", tourExpectUsdText: "Same for dollars: only the USD cash received this shift.",
    tourDoneTitle: "Done", tourDoneText: "You saw tables, charging, and finance. Keep exploring or reset the demo anytime.",
    closeAria: "Close", priceLbl: "Price", qtyLbl: "Qty", product: "Product", actions: "Actions", delivery: "Delivery",
    orderWord: "Order", servedBy: "Served by", noDishes: "No dishes", timeLbl: "Time", totalLbl: "Total", removeItem: "Remove",
    addOrderDash: "Add order - Table", noteKitchen: "Kitchen note...", less: "Less", more: "More",
    noTablesFilter: "No tables match that filter.", tableSingular: "table", tablesPlural: "tables",
    amountToCollect: "Amount due", addPayment: "+ Add payment",
    couponInactive: "That coupon is not active. You can apply a manual discount.",
    discountMinus: "Discount −", couponApplied: "Coupon", equivalent: "Equivalent", remainingWith: "Remaining",
    coversInCash: "Covers the bill in cash.", rateUsd: "Rate C$ per US$", applyDiscountLabel: "Apply discount or coupon",
    dollars: "Dollars", save: "Save", openCashTitle: "Open till", openingFloat: "Opening float", open: "Open",
    stockOf: "Stock for", name: "Name", category: "Category", minimum: "Minimum", addEmployee: "Add employee",
    roleLbl: "Role", salary: "Salary", salaryType: "Type", monthly: "Monthly", perDay: "Per day",
    createCoupon: "Create coupon", fixedAmount: "Fixed amount", create: "Create", exportTitle: "Export",
    withMethod: "with", improveOrderTitle: "Upgrade order",
    couponApplyNote: "Apply the coupon under Options when charging the table.", couponUsed: "Used", couponActive: "Active",
    empSystemTitle: "Employee system", empMgmt: "Employee management", empAttendance: "Attendance log",
    empExpensesTab: "Expenses and advances", empPayrollTab: "Payroll calculation", addEmployeeBtn: "Add employee",
    employeeCol: "Employee", payFortnight: "Fortnight pay", notCalculated: "Not calculated", active: "Active", inactive: "Inactive",
    deactivate: "Deactivate", activate: "Activate", dayOff: "Day off", holiday: "Holiday", attended: "Attended",
    clockIn: "Clock in", clockOut: "Clock out", hoursWorked: "Hours worked", extraHours: "Overtime",
    attSimNote: "Simulation for the current pay period, from", attReadOnly: "These records cannot be edited.",
    attRecords: "Period records", noAttRecords: "There are no records for this period.",
    expensesMgmt: "Expenses and advances", addExpense: "+ Add expense", queryFilters: "Query filters",
    allEmployees: "All employees", expensesRegistered: "Expenses recorded", expensesAdvances: "Expenses and advances",
    description: "Description", amount: "Amount", noExpensesEmp: "There are no expenses for this employee.",
    expensesPayNote: "These advances are deducted when calculating pay. Creating, editing, or deleting an expense is in the full program.",
    payrollCalc: "Payroll calculations", genReport: "Generate report", currentFortnight: "Current pay period",
    payrollSim: "This is a simulation: the total pay stays fixed.", calcPayrollBtn: "Calculate payroll",
    payrollDetail: "Calculation detail", baseSalary: "Base salary", regHours: "Regular hrs", discHours: "Deduction hrs",
    holidayDays: "Holidays", freeDays: "Days off", otherExpenses: "Other expenses", totalPay: "Total pay",
    grandTotal: "Grand total", hide: "Hide", viewDetail: "View detail", perHour: "/hr", payDue: "Amount due",
    noExpensesAdv: "No expenses or advances", expenseCount: "expenses", noExpensesShort: "No expenses", daysUnit: "days",
    regularPay: "Regular", extrasPay: "Overtime", holidaysPay: "Holidays", freeDaysPay: "Days off",
    salaryReport: "Payroll report", period: "Period", printReceiptFull: "Printing the receipt is in the full program.",
    exportPdf: "Export PDF", exportExcel: "Export Excel", exportBody: "Export to PDF and Excel is in the full program.",
    fullEmpDemo: "In the demo you can view attendance, advances, and the pay-period calculation.",
    fullActionInProgram: "is available in the full program.", editExpense: "Edit expense", addExpenseAction: "Add expense",
    repSales: "Sales report", repTopProducts: "Best-selling products", repOrders: "Orders report",
    repCategories: "Category report", repTime: "Time report", repPayment: "Payment method report",
    reportsStats: "Reports and statistics", pickReport: "Select a report", fromDate: "From", toDate: "To",
    applyFilter: "Apply filter", today: "Today", rangeData: "Showing data for range", rangeTo: "to",
    reportLocked: "This report is available in the full program.", salesReport: "Sales report",
    salesReportLead: "View sales statistics and analyze how your business performs across time periods.",
    noSalesPeriod: "No sales were found in the selected period.", groupBy: "Group by", daily: "Daily",
    monthly: "Monthly", totalSales: "Total sales", completedSales: "Completed sales",
    subtotalNoSvc: "Subtotal (no service)", service: "Service", salesBy: "Sales by", month: "Month", day: "Day",
    salesCol: "Sales", serviceCol: "Service", salesNoSvc: "Sales excl. service", saleCount: "Sale count",
    noSalesData: "No sales data for the selected period.",
    noSalesChart: "No sales data to show for the selected date range.",
    recentSales: "Recent sales", invoiceNum: "Invoice #", paymentMethod: "Payment method", view: "View", noDetail: "No detail",
    noRecentSales: "No recent sales.", detailedView: "Detailed view", condensedView: "Condensed view",
    topProductsLead: "See which products are in highest demand and drive the most revenue.",
    condensedNote: "Condensed view: products are grouped by their first word.",
    noProductsSold: "No products sold in the selected period.", productRanking: "Product ranking",
    quantity: "Quantity", totalSold: "Total sold", topGroup: "Top group", topProduct: "Top product",
    units: "units", topRevenue: "Top revenue", totalGroups: "Total groups", totalProductsCount: "Total products",
    groupsRanking: "Groups ranked", productsRanking: "Products ranked", varieties: "varieties",
    invDash: "Dashboard", invRecipes: "Recipes", invMoves: "Movements", invHistory: "History", invCompare: "Compare",
    invByProduct: "Inventory by product", invLead: "Stock is per product. Confirming an order reduces availability.",
    salesConnected: "Sales linked", invSectionLocked: "This section is in the full program. In the demo, inventory is per product.",
    cost: "Cost", soldOut: "Sold out", lowStock: "Low stock", adjust: "Adjust", invValue: "Inventory value",
    stockCost: "Stock × cost", estPurchase: "Estimated purchases", reachMin: "To reach minimum",
    stockAlerts: "Stock alerts", noStock: "out of stock", belowMin: "below minimum", lowStockList: "Low-stock products",
    missing: "Shortfall", suggestedBuy: "Suggested purchase", allAboveMin: "All stock is above the minimum.",
    editProduct: "Edit product", priceField: "Price", defaultCategory: "Dish", defaultRole: "Server",
    fromTo: "From", toWord: "to", discountsCol: "Discounts", stockCol: "Stock",
  },
};
const t = copy[lang];
const locale = en ? "en-US" : "es-NI";
const money = (n) => `C$ ${Number(n).toFixed(2)}`;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function methodLabel(method) {
  return { Efectivo: t.cash, Tarjeta: t.card, Transferencia: t.transfer }[method] || method;
}
function payChoiceLabel(choice) {
  return choice === "Dólares" ? t.dollars : methodLabel(choice);
}
function localizeName(name, catalog) {
  if (!en || !name) return name;
  const hit = (catalog || state.productos || []).find((item) => item.nombre === name || item.nombreEs === name || item.nombreEn === name);
  return hit?.nombreEn || hit?.nombre || name;
}

const manager = new DragDropManager({
  sensors: [
    PointerSensor.configure({
      activationConstraints(event) {
        if (event.pointerType === "touch") {
          return [new PointerActivationConstraints.Delay({ value: 400, tolerance: 12 })];
        }
        return [new PointerActivationConstraints.Distance({ value: 10 })];
      },
    }),
    KeyboardSensor,
  ],
});

const state = {
  mesas: [],
  joined: {},
  billing: {},
  categorias: [],
  productos: [],
  empleados: [],
  asistencias: [],
  gastosEmpleado: [],
  cupones: [],
  ordenes: [],
  ventas: [],
  caja: { open: true, opening: 800 },
  view: "mesas",
  admin: null,
  prodTab: "products",
  invTab: "dashboard",
  report: "sales",
  reportStart: "",
  reportEnd: "",
  reportGroup: "day",
  reportSort: { key: "qty", dir: "desc" },
  reportCondensed: false,
  reportSale: "",
  empTab: "empleados",
  attDate: "",
  gastoEmp: "",
  payStart: "",
  payEnd: "",
  payEmp: "",
  payroll: null,
  payOpen: "",
  detail: null,
  adding: null,
  addCat: copy[lang].allCats,
  draft: [],
  note: "",
  mesaFilter: "all",
  mesaQuery: "",
  productQuery: "",
  seated: {},
  areasOpen: {},
  lastAdded: null,
};
let addedTimer = 0;

let bindings = [];
let dragged = false;
let sheetOk = () => {};
let tourIndex = 0;
let tourPaused = false;

function uid(prefix) {
  return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}
function hostOf(id) {
  let current = Number(id);
  const seen = new Set();
  while (state.joined[current] && !seen.has(current)) {
    seen.add(current);
    current = Number(state.joined[current]);
  }
  return current;
}
function groupIds(id) {
  const host = hostOf(id);
  return state.mesas.map((m) => m.id).filter((mesaId) => hostOf(mesaId) === host);
}
function mesaById(id) {
  return state.mesas.find((m) => m.id === Number(id));
}
function displayName(mesa) {
  if (!mesa) return t.table;
  if (mesa.temporal) return String(mesa.alias || "").trim() || t.clientFallback;
  return `${t.table} ${mesa.number}`;
}
function areaName(mesa) {
  if (!mesa) return "";
  return en ? (mesa.areaEn || mesa.area || "") : (mesa.area || "");
}
function mesaLabel(id) {
  return displayName(mesaById(id));
}
function ordersFor(id) {
  const ids = new Set(groupIds(id));
  return state.ordenes.filter((order) => ids.has(order.mesaId));
}
function orderTotal(order) {
  return order.items.reduce((sum, item) => sum + item.precio * item.qty, 0);
}
function mesaTotal(id) {
  return ordersFor(id).reduce((sum, order) => sum + orderTotal(order), 0);
}
function mesaStatus(id) {
  const orders = ordersFor(id);
  if (groupIds(id).some((mesaId) => state.billing[mesaId]) && orders.length) return "pending_payment";
  if (!orders.length) return groupIds(id).some((mesaId) => state.seated[mesaId]) ? "occupied" : "free";
  if (orders.every((order) => order.status === "delivered")) return "delivered";
  return "ordered";
}
function statusText(status) {
  return {
    free: t.freeStatus,
    occupied: t.occupiedStatus,
    ordered: t.orderedStatus,
    delivered: t.deliveredStatus,
    pending_payment: t.payStatus,
  }[status] || "";
}
function capacityOf(id) {
  return groupIds(id).reduce((sum, mesaId) => sum + (Number(mesaById(mesaId)?.capacity) || 4), 0);
}
function waitingLabel(id) {
  const stamps = ordersFor(id).map((order) => new Date(order.createdAt || 0).getTime()).filter((time) => time > 0);
  if (!stamps.length || mesaStatus(id) === "free") return "";
  const minutes = Math.max(0, (Date.now() - Math.min(...stamps)) / 60000);
  const whole = Math.floor(minutes);
  return `${whole}:${String(Math.floor((minutes - whole) * 60)).padStart(2, "0")}`;
}
function dayKey(value) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}
function saleParts(sale) {
  if (Array.isArray(sale.partes) && sale.partes.length) return sale.partes;
  return [{ metodo: sale.metodo || "Efectivo", moneda: "NIO", monto: Number(sale.total) || 0 }];
}
function todaySales() {
  const today = dayKey(new Date());
  return state.ventas.filter((sale) => dayKey(sale.at) === today);
}
function collected(method, currency) {
  return todaySales().reduce((sum, sale) => sum + saleParts(sale)
    .filter((part) => part.metodo === method && (part.moneda || "NIO") === currency)
    .reduce((inner, part) => inner + (Number(part.monto) || 0), 0), 0);
}
function visibleMesas() {
  return state.mesas.filter((mesa) => hostOf(mesa.id) === mesa.id);
}
function guestsOf(id) {
  return groupIds(id).filter((mesaId) => mesaId !== hostOf(id));
}

function loadSaved() {
  try { return JSON.parse(localStorage.getItem(KEY) || ""); } catch { return null; }
}
function save() {
  if (preview) return;
  localStorage.setItem(KEY, JSON.stringify({
    mesas: state.mesas,
    joined: state.joined,
    billing: Object.keys(state.billing).filter((id) => state.billing[id]).map(Number),
    categorias: state.categorias,
    productos: state.productos,
    empleados: state.empleados,
    asistencias: state.asistencias,
    gastosEmpleado: state.gastosEmpleado,
    cupones: state.cupones,
    ordenes: state.ordenes,
    ventas: state.ventas,
    caja: state.caja,
    seated: state.seated,
  }));
}
function applyData(data) {
  state.mesas = (data.mesas || []).map((mesa) => ({ capacity: 4, ...mesa }));
  state.joined = { ...(data.joined || {}) };
  state.billing = {};
  const billing = data.billing || [];
  const billingIds = Array.isArray(billing) ? billing : Object.keys(billing).filter((id) => billing[id]);
  billingIds.forEach((id) => { state.billing[id] = true; });
  state.seated = { ...(data.seated || {}) };
  const rawProducts = (data.productos || []).map((product) => ({
    stock: 10,
    minimo: 5,
    costo: Math.round((Number(product.precio) || 0) * 0.4),
    ...product,
    nombreEs: product.nombre,
  }));
  state.productos = rawProducts.map((product) => (en ? {
    ...product,
    nombre: product.nombreEn || product.nombre,
    categoria: product.categoriaEn || product.categoria,
  } : product));
  state.categorias = en
    ? (data.categoriasEn || (data.categorias || []).map((cat) => {
      const hit = rawProducts.find((item) => item.categoria === cat || item.categoriaEn === cat);
      return hit?.categoriaEn || cat;
    }))
    : (data.categorias || []);
  state.empleados = (data.empleados || []).map((person) => ({
    salario: 0,
    tipoSalario: "mensual",
    activo: true,
    ...person,
    rol: en ? (person.rolEn || person.rol) : person.rol,
  }));
  const quincena = currentQuincena();
  const onQuincena = (row, index, prefix) => ({
    ...row,
    id: row.id || `${prefix}${index}`,
    fecha: row.fecha || datePlus(quincena.start, (Number(row.dia) || 1) - 1),
  });
  state.asistencias = (data.asistencias || []).map((row, index) => onQuincena(row, index, "a"));
  state.gastosEmpleado = (data.gastosEmpleado || []).map((row, index) => onQuincena(row, index, "g"));
  state.cupones = data.cupones || [];
  const renameItem = (item) => ({ ...item, nombre: localizeName(item.nombre, rawProducts) });
  state.ordenes = (data.ordenes || []).map((order, index) => ({
    ...order,
    numero: order.numero || index + 1,
    createdAt: order.createdAt || new Date(Date.now() - (index + 3) * 8 * 60000).toISOString(),
    items: (order.items || []).map(renameItem),
  }));
  const today = new Date().toISOString();
  state.ventas = (data.ventas || []).map((sale) => {
    const at = sale.dias != null ? new Date(Date.now() - Number(sale.dias) * 86400000).toISOString() : (sale.at || today);
    return {
      ...sale,
      at,
      items: (sale.items || []).map(renameItem),
      desc: en && sale.items?.length
        ? sale.items.map((item) => localizeName(item.nombre, rawProducts)).join(", ")
        : sale.desc,
    };
  });
  state.caja = data.caja || { open: true, opening: 800 };
}

function rememberOrigin() {
  try {
    const ref = document.referrer;
    if (!ref) return;
    const url = new URL(ref);
    if (url.origin !== location.origin || url.pathname.includes("/demos/")) return;
    sessionStorage.setItem(KEY + ":from", url.href);
  } catch { /* la demo puede cerrarse con la página del restaurante */ }
}
function exitDemo() {
  const from = sessionStorage.getItem(KEY + ":from");
  if (from) { location.href = from; return; }
  if (history.length > 1) { history.back(); return; }
  const root = location.pathname.includes("/demos/")
    ? location.pathname.slice(0, location.pathname.indexOf("/demos/"))
    : "";
  location.href = root + EXIT;
}

function clearBindings() {
  bindings.forEach((item) => { try { item.destroy(); } catch { /* ya destruido */ } });
  bindings = [];
}
function bindDnd() {
  clearBindings();
  document.querySelectorAll("[data-drag]").forEach((element) => {
    if (!element.getClientRects().length) return;
    bindings.push(new Draggable({
      id: element.dataset.drag,
      element,
      type: element.dataset.kind,
      data: { kind: element.dataset.kind, id: element.dataset.id, order: element.dataset.order || "" },
    }, manager));
  });
  document.querySelectorAll("[data-drop]").forEach((element) => {
    bindings.push(new Droppable({
      id: element.dataset.drop,
      element,
      accept: element.dataset.accept,
      data: { kind: element.dataset.kind, id: element.dataset.id, order: element.dataset.order || "" },
    }, manager));
  });
}

function joinMesas(guestId, hostId) {
  if (mesaById(guestId)?.temporal || mesaById(hostId)?.temporal) return;
  const guest = hostOf(guestId);
  const host = hostOf(hostId);
  if (guest === host) return;
  state.joined[guest] = host;
  save();
}
function unjoin(id) {
  const guest = Number(id);
  if (state.joined[guest]) delete state.joined[guest];
  else {
    Object.keys(state.joined).forEach((key) => {
      if (hostOf(Number(key)) === hostOf(guest)) delete state.joined[key];
    });
  }
  save();
}
function moveItem(fromOrderId, itemId, to) {
  const from = state.ordenes.find((order) => order.id === fromOrderId);
  if (!from) return;
  const index = from.items.findIndex((item) => item.id === itemId);
  if (index < 0) return;
  const [item] = from.items.splice(index, 1);
  if (!from.items.length) state.ordenes = state.ordenes.filter((order) => order.id !== from.id);
  if (to.kind === "new") {
    const numero = state.ordenes.reduce((max, order) => Math.max(max, Number(order.numero) || 0), 0) + 1;
    state.ordenes.unshift({ id: uid("o"), numero, mesaId: Number(to.id), status: "pending", createdAt: new Date().toISOString(), items: [item] });
  } else {
    const target = state.ordenes.find((order) => order.id === to.order);
    if (!target || target.id === fromOrderId) {
      from.items.splice(index, 0, item);
      if (!state.ordenes.includes(from)) state.ordenes.unshift(from);
      return;
    }
    target.items.push(item);
  }
  save();
}

manager.monitor.addEventListener("dragstart", () => { dragged = true; });
manager.monitor.addEventListener("dragover", (event) => {
  document.querySelectorAll(".over").forEach((element) => element.classList.remove("over"));
  const element = event.operation?.target?.element;
  if (element) element.classList.add("over");
});
manager.monitor.addEventListener("dragend", (event) => {
  document.querySelectorAll(".over").forEach((element) => element.classList.remove("over"));
  const source = event.operation?.source?.data;
  const target = event.operation?.target?.data;
  if (!event.canceled && source && target) {
    if (source.kind === "mesa" && target.kind === "mesa") joinMesas(source.id, target.id);
    if (source.kind === "item" && (target.kind === "order" || target.kind === "new")) {
      moveItem(source.order, source.id, target);
    }
  }
  render();
  setTimeout(() => { dragged = false; }, 0);
});

function render() {
  const app = $("app");
  app.innerHTML = shell() + page();
  bindDnd();
  if (!$("tour").hidden) requestAnimationFrame(placeCoach);
}
function shell() {
  const link = (id, label) => `<button type="button" class="nav-link ${state.view === id ? "on" : ""}" data-act="view" data-view="${id}" ${id === "admin" ? 'data-tour="admin"' : ""}>${label}</button>`;
  const dock = (id, label, glyph) => `<button type="button" class="${state.view === id ? "on" : ""}" data-act="view" data-view="${id}" ${id === "admin" ? 'data-tour="admin"' : ""}><span class="ico">${glyph}</span>${label}</button>`;
  const table = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M9 10v9"/></svg>`;
  const clip = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 4h6a2 2 0 0 1 2 2v14H7V6a2 2 0 0 1 2-2z"/><path d="M9 4.5h6V7H9zM9 12h6M9 16h4"/></svg>`;
  const cog = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/></svg>`;
  const play = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z"/></svg>`;
  const again = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>`;
  const leave = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`;
  return `<header class="top"><div class="top-row">
    <button type="button" class="brand" data-act="view" data-view="mesas"><span class="logo">${esc(BRAND_LETTER)}</span><span>${esc(BRAND)}</span></button>
    <div class="who"><span>${t.demo}</span><span class="role">${t.role}</span></div>
    <div class="nav-desktop">
      ${link("mesas", t.tables)}
      ${link("ordenes", t.orders)}
      ${link("admin", t.admin)}
      <button type="button" class="nav-link" data-act="tour">${t.tutorials}</button>
      <button type="button" class="nav-link" data-act="reset">${t.reset}</button>
      <button type="button" class="logout" data-act="exit">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
        ${t.finish}
      </button>
    </div>
  </div></header>
  <nav class="dock" aria-label="${t.navLabel}">
    <div class="dock-main">
      ${dock("mesas", t.tables, table)}
      ${dock("ordenes", t.orders, clip)}
      ${dock("admin", t.adminShort, cog)}
    </div>
    <div class="dock-extra">
      <button type="button" data-act="tour"><span class="ico">${play}</span>${t.tutorials}</button>
      <button type="button" data-act="reset"><span class="ico">${again}</span>${t.reset}</button>
      <button type="button" class="logout" data-act="exit"><span class="ico">${leave}</span>${t.finish}</button>
    </div>
  </nav>`;
}
function page() {
  if (state.view === "ordenes") return `<main class="stage">${ordenesHtml()}</main>`;
  if (state.view === "admin") return `<main class="stage">${adminHtml()}</main>`;
  return `<main class="stage">${mesasHtml()}${state.detail ? detailHtml() : ""}${state.adding ? addHtml() : ""}${state.clientOpen ? clientHtml() : ""}</main>`;
}

function searchedMesas() {
  const query = state.mesaQuery.trim().toLowerCase();
  return visibleMesas().filter((mesa) => !query || `${displayName(mesa)} ${areaName(mesa)} ${mesa.telefono || ""} ${mesa.direccion || ""}`.toLowerCase().includes(query));
}
function mesasHtml() {
  const pool = searchedMesas();
  const filters = [
    ["all", t.all, "chip-all"],
    ["free", t.free, "chip-free"],
    ["occupied", t.noOrder, "chip-occupied"],
    ["ordered", t.withOrder, "chip-ordered"],
    ["delivered", t.delivered, "chip-delivered"],
    ["pending_payment", t.toPay, "chip-bill"],
  ];
  const chips = filters.map(([value, label, cls]) => {
    const count = value === "all" ? pool.length : pool.filter((mesa) => mesaStatus(mesa.id) === value).length;
    return `<button type="button" class="chip ${cls} ${state.mesaFilter === value ? "on" : ""}" data-act="filter" data-filter="${value}">${label}<b>${count}</b></button>`;
  }).join("");
  const shown = pool.filter((mesa) => state.mesaFilter === "all" || mesaStatus(mesa.id) === state.mesaFilter);
  const areas = [...new Set(state.mesas.map((mesa) => mesa.area))].sort((a, b) => (b === "Clientes") - (a === "Clientes"));
  const sections = areas.map((area) => {
    const tables = shown.filter((mesa) => mesa.area === area);
    if (!tables.length) return "";
    const open = state.areasOpen[area] !== false;
    const areaLabel = en ? (tables[0]?.areaEn || area) : area;
    const cards = tables.map((mesa) => {
      const status = mesaStatus(mesa.id);
      const wait = waitingLabel(mesa.id);
      const tour = mesa.id === 1 ? 'data-tour="mesa"' : "";
      const drag = mesa.temporal ? "" : `data-drag="mesa-${mesa.id}" data-drop="drop-mesa-${mesa.id}" data-kind="mesa" data-accept="mesa"`;
      const contact = [mesa.telefono, mesa.direccion].filter(Boolean).join(" · ");
      return `<div class="mesa st-${status} ${mesa.temporal ? "temporal" : ""} ${guestsOf(mesa.id).length ? "joined" : ""}" data-act="mesa" data-id="${mesa.id}" ${drag} ${tour}>
        <h3>${mesa.temporal ? `<span class="bag">${icon('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>')}</span>` : ""}${esc(displayName(mesa))}</h3>
        ${contact ? `<p class="contact">${esc(contact)}</p>` : ""}
        <p>${t.status}: <span class="st-label st-${status}">${statusText(status)}</span></p>
        ${mesa.temporal ? "" : `<p>${t.capacity}: ${capacityOf(mesa.id)} ${t.people}</p>`}
        ${wait ? `<p>${t.waitTime}: ${wait}</p>` : ""}
        <div class="mesa-actions">
          <button type="button" class="btn-mini blue" data-act="mesa" data-id="${mesa.id}">${t.details}</button>
          ${status === "free" ? `<button type="button" class="btn-mini green" data-act="occupy" data-id="${mesa.id}">${t.occupy}</button>` : ""}
        </div>
      </div>`;
    }).join("");
    return `<section class="area">
      <button type="button" class="area-h" data-act="area" data-area="${esc(area)}" aria-expanded="${open}">
        <span class="caret">${open ? "▼" : "▶"}</span>
        <span><h2>${esc(areaLabel)}</h2><p>${tables.length} ${tables.length === 1 ? t.tableSingular : t.tablesPlural}</p></span>
      </button>
      ${open ? `<div class="area-body"><div class="grid">${cards}</div></div>` : ""}
    </section>`;
  }).join("");
  return `<div class="toolbar">${chips}</div>
    <div class="finder">
      <button type="button" class="btn client" data-act="open-client">${icon('<path d="M12 5v14M5 12h14"/>')} ${t.client}</button>
      <input id="mesa-q" class="search" value="${esc(state.mesaQuery)}" placeholder="${t.searchMesa}" />
    </div>
    ${sections || `<p class='floor-note'>${t.noTablesFilter}</p>`}
    <p class="floor-note">${t.dragHint}</p>`;
}

function icon(path) {
  return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
}
function detailHtml() {
  const id = state.detail;
  const mesa = mesaById(hostOf(id));
  if (!mesa) return "";
  const orders = ordersFor(id);
  const status = mesaStatus(id);
  const wait = waitingLabel(id) || "0:00";
  const guests = guestsOf(id);
  const itemStatus = (delivered) => (delivered ? t.deliveredItem : t.pending);
  const takeawayLabel = (on) => (on ? t.takeaway : t.normal);
  const cards = (order) => order.items.map((item) => `<div class="mitem" data-drag="item-${item.id}" data-kind="item" data-id="${item.id}" data-order="${order.id}">
      <div class="mitem-name">${esc(item.nombre)}${item.note ? `<small>📝 ${esc(item.note)}</small>` : ""}</div>
      <div class="mitem-meta">${t.priceLbl}: <b>${money(item.precio)}</b> <span>|</span> ${t.qtyLbl}: <b>${item.qty}</b> <span>|</span> ${t.subtotal}: <b>${money(item.precio * item.qty)}</b></div>
      <div class="mitem-pills">
        <label class="pill-state ${item.delivered ? "done" : ""}" data-act="item-done" data-order="${order.id}" data-id="${item.id}"><input type="checkbox" ${item.delivered ? "checked" : ""} /> ${t.status}: <b>${itemStatus(item.delivered)}</b></label>
        <label class="tipo ${item.takeaway ? "on" : ""}" data-act="takeaway" data-order="${order.id}" data-id="${item.id}"><input type="checkbox" ${item.takeaway ? "checked" : ""} /> ${t.type}: <b>${takeawayLabel(item.takeaway)}</b></label>
      </div>
      <div class="mitem-actions">
        <button type="button" class="chip green" data-act="soon">${icon('<path d="m6 15 6-6 6 6"/>')} ${t.improve}</button>
        <button type="button" class="chip red" data-act="drop-item" data-order="${order.id}" data-id="${item.id}">${icon('<path d="M6 18 18 6M6 6l12 12"/>')} ${t.remove}</button>
      </div>
    </div>`).join("");
  const rows = (order) => order.items.map((item) => `<tr data-drag="item-${item.id}" data-kind="item" data-id="${item.id}" data-order="${order.id}">
      <td><div class="prod">${esc(item.nombre)}${item.note ? `<small>📝 ${esc(item.note)}</small>` : ""}</div></td>
      <td>${money(item.precio)}</td>
      <td>${item.qty}</td>
      <td class="strong">${money(item.precio * item.qty)}</td>
      <td><label class="pill-state ${item.delivered ? "done" : ""}" data-act="item-done" data-order="${order.id}" data-id="${item.id}"><input type="checkbox" ${item.delivered ? "checked" : ""} /> ${t.status}: <b>${itemStatus(item.delivered)}</b></label></td>
      <td><label class="take ${item.takeaway ? "on" : ""}" data-act="takeaway" data-order="${order.id}" data-id="${item.id}"><input type="checkbox" ${item.takeaway ? "checked" : ""} /> ${takeawayLabel(item.takeaway)}</label></td>
      <td class="acts">
        <button type="button" class="ico green" data-act="soon" title="${t.improveOrderTitle}">${icon('<path d="m6 15 6-6 6 6"/>')}</button>
        <button type="button" class="ico red" data-act="drop-item" data-order="${order.id}" data-id="${item.id}" title="${t.removeItem}">${icon('<path d="M6 18 18 6M6 6l12 12"/>')}</button>
      </td>
    </tr>`).join("");
  const blocks = orders.map((order) => {
    const when = order.createdAt ? new Date(order.createdAt).toLocaleString(locale, { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }) : "";
    const orderTag = order.status === "delivered" ? t.deliveredTag : t.pending;
    return `<article class="comanda ${order.status === "delivered" ? "done" : ""}" data-drop="order-${order.id}" data-accept="item" data-kind="order" data-order="${order.id}">
      <header>
        <div>
          <div class="comanda-title"><b>${t.orderWord} #${order.numero || ""}</b><span class="tag ${order.status === "delivered" ? "teal" : "yellow"}">${orderTag}</span></div>
          <p>${t.servedBy}: ${t.role}</p>
          <p class="cliente-line">${t.client}: ${mesa.temporal ? esc(displayName(mesa)) : t.generic} <button type="button" class="pencil" data-act="soon" title="${t.editClient}">${icon('<path d="M15.2 5.2 18.8 8.8M16.7 3.7a2.5 2.5 0 0 1 3.6 3.6L6.5 21H3v-3.6L16.7 3.7z"/>')}</button></p>
        </div>
        <div class="comanda-tools">
          ${order.status === "delivered" ? "" : `<button type="button" class="ico teal" data-act="deliver" data-id="${order.id}" title="${t.markDelivered}">${icon('<path d="M5 13l4 4L19 7"/>')}</button>`}
          <button type="button" class="ico red" data-act="drop-order" data-id="${order.id}" title="${t.deleteOrder}">${icon('<path d="M19 7l-.9 12.1A2 2 0 0 1 16.1 21H7.9a2 2 0 0 1-2-1.9L5 7m5 4v6m4-6v6M9 7V4h6v3M4 7h16"/>')}</button>
          <button type="button" class="ico blue" data-act="soon" title="${t.print}">${icon('<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/>')}</button>
        </div>
      </header>
      <div class="mob-items">${cards(order) || `<p class='hint'>${t.noDishes}</p>`}</div>
      <div class="comanda-table"><table>
        <thead><tr><th>${t.product}</th><th>${t.priceLbl}</th><th>${t.qtyLbl}</th><th>${t.subtotal}</th><th>${t.status}</th><th>${t.delivery}</th><th class="right">${t.actions}</th></tr></thead>
        <tbody>${rows(order) || `<tr><td colspan='7'>${t.noDishes}</td></tr>`}</tbody>
      </table></div>
      <footer><span>${when} <b>${t.timeLbl}: ${waitingLabel(order.mesaId) || "0:00"}</b></span><b>${t.totalLbl}: ${money(orderTotal(order))}</b></footer>
    </article>`;
  }).join("");
  const joined = guests.length ? `<div class="joined-box"><p>${t.joined}</p><ul>${guests.map((mesaId) => `<li><span>${t.table} ${mesaById(mesaId)?.number}</span><button type="button" class="sep" data-act="unjoin" data-id="${mesaId}">${t.separate}</button></li>`).join("")}</ul></div>` : "";
  const payLabel = status === "pending_payment" ? t.confirmPay : t.askPay;
  const payClass = status === "pending_payment" ? "btn green" : "btn orange";
  const share = `<button type="button" class="share" data-act="soon" title="${t.share}">${icon('<path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="M16 6l-4-4-4 4M12 2v14"/>')}</button>`;
  const head = mesa.temporal
    ? `<div class="who-client"><h2><span class="client">${esc(displayName(mesa))}</span> ${share}</h2><p>${t.phone}: <span class="client">${esc(mesa.telefono || t.noPhone)}</span></p><p>${t.address}: <span class="client">${esc(mesa.direccion || t.noAddress)}</span></p></div>`
    : `<h2>${t.table} ${mesa.number} <span class="muted">· ${esc(areaName(mesa))}</span> ${share}</h2>`;
  const payButton = orders.length
    ? `<button type="button" class="${payClass}" data-act="pay" data-id="${hostOf(id)}" data-tour="pay">${payLabel}</button>`
    : mesa.temporal
      ? `<button type="button" class="btn gray" data-act="free-client" data-id="${mesa.id}">${t.release}</button>`
      : `<button type="button" class="${payClass}" data-act="pay" data-id="${hostOf(id)}" data-tour="pay" disabled>${payLabel}</button>`;
  return `<div class="modal"><div class="modal-card wide">
    <div class="modal-h">
      ${head}
      <button type="button" class="icon" data-act="close-detail" aria-label="${t.closeAria}">✕</button>
    </div>
    <div class="info-grid">
      <div class="info">
        <p><b>${t.status}:</b> ${statusText(status)}</p>
        ${mesa.temporal ? "" : `<p><b>${t.capacity}:</b> ${capacityOf(id)} ${t.people}</p>`}
        <p><b>${t.servedBy}:</b> ${t.role}</p>
        <p><b>${t.client}:</b> <span class="client">${mesa.temporal ? esc(displayName(mesa)) : t.generic}</span></p>
        <p><b>${t.waitTime}:</b> ${wait}</p>
        ${joined}
      </div>
      <div class="info">
        <p><b>${t.orderCount}:</b> ${orders.length}</p>
        <p><b>${t.subtotal}:</b> ${money(mesaTotal(id))}</p>
        <p><b>${t.dueTotal}:</b> <strong>${money(mesaTotal(id))}</strong></p>
        <label class="discount" data-act="discount"><input type="checkbox" ${state.discount ? "checked" : ""} /> ${t.tableDiscount}</label>
      </div>
    </div>
    <h3 class="orders-title">${t.ordersTitle}</h3>
    <div class="orders">${blocks || `<div class='empty'>${t.noOrdersMesa}</div>`}<div class="new-order" data-drop="new-${hostOf(id)}" data-accept="item" data-kind="new" data-id="${hostOf(id)}">${t.dropNew}</div></div>
    <div class="mesa-bar">
      <button type="button" class="btn blue" data-act="add" data-id="${hostOf(id)}" data-tour="add">${icon('<path d="M12 5v14M5 12h14"/>')} ${t.addOrder}</button>
      ${orders.length ? `<button type="button" class="btn teal" data-act="deliver-all" data-id="${hostOf(id)}">${t.deliverAll}</button>` : ""}
      ${payButton}
      <button type="button" class="btn violet" data-act="soon">${icon('<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/>')} ${t.printReceipt}</button>
    </div>
  </div></div>`;
}

function clientHtml() {
  return `<div class="modal"><form class="modal-card client-card">
    <h2>${t.newClient}</h2>
    <p class="floor-note">${t.clientNote}</p>
    <label class="field">${t.alias}<input id="cli-name" placeholder="${t.aliasPh}" /></label>
    <label class="field">${t.phoneOpt}<input id="cli-phone" placeholder="${t.phonePh}" /></label>
    <label class="field">${t.addressOpt}<input id="cli-address" placeholder="${t.addressPh}" /></label>
    <div class="confirm-row">
      <button type="button" class="btn ghost" data-act="close-client">${t.cancel}</button>
      <button type="button" class="btn client" data-act="create-client">${t.continueBtn}</button>
    </div>
  </form></div>`;
}
function createClient() {
  const alias = $("cli-name")?.value.trim() || "";
  const telefono = $("cli-phone")?.value.trim() || "";
  const direccion = $("cli-address")?.value.trim() || "";
  const id = state.mesas.reduce((max, mesa) => Math.max(max, Number(mesa.id) || 0), 0) + 1;
  state.mesas.push({ id, number: id, area: "Clientes", temporal: true, alias, telefono, direccion, capacity: 1 });
  state.seated[id] = true;
  state.clientOpen = false;
  state.detail = id;
  state.mesaFilter = "all";
  save();
  render();
}
function freeClient(id) {
  const mesaId = Number(id);
  state.mesas = state.mesas.filter((mesa) => mesa.id !== mesaId);
  state.ordenes = state.ordenes.filter((order) => order.mesaId !== mesaId);
  delete state.billing[mesaId];
  delete state.seated[mesaId];
  delete state.joined[mesaId];
  state.detail = null;
  save();
}
function stockLeft(product) {
  const reserved = state.draft.filter((item) => item.nombre === product.nombre).reduce((sum, item) => sum + item.qty, 0);
  return Math.max(0, (Number(product.stock) || 0) - reserved);
}
function moveStock(nombre, delta) {
  const product = state.productos.find((item) => item.nombre === nombre);
  if (!product) return;
  product.stock = Math.max(0, (Number(product.stock) || 0) + delta);
}
function addHtml() {
  const cats = [t.allCats, ...state.categorias];
  const query = state.productQuery.trim().toLowerCase();
  const list = state.productos.filter((product) => (state.addCat === t.allCats || product.categoria === state.addCat) && (!query || product.nombre.toLowerCase().includes(query)));
  const pills = cats.map((cat) => `<button type="button" class="pill ${cat === state.addCat ? "on" : ""}" data-act="cat" data-cat="${esc(cat)}">${esc(cat)}</button>`).join("");
  const check = icon('<path d="M5 13l4 4L19 7"/>');
  const tiles = list.map((product, index) => {
    const picked = state.lastAdded === product.id;
    return `<button type="button" class="dish ${picked ? "on" : ""}" data-act="pick" data-id="${product.id}" ${index === 0 ? 'data-tour="product"' : ""}>
    <div class="photo"><span class="plate">${icon('<path d="M4 10h16M6 10a6 6 0 0 0 12 0"/><path d="M8 16h8"/>')}</span><small>${t.imageMissing}</small>${picked ? `<span class="pick-check">${check}</span>` : ""}</div>
    <div class="dish-body">
      <h3>${esc(product.nombre)}</h3>
      <p class="${stockLeft(product) <= 0 ? "out" : ""}">${t.available}: ${stockLeft(product)}</p>
      <div class="tile-row"><span class="price">${money(product.precio)}</span><span class="plus">${picked ? check : "+"}</span></div>
    </div>
  </button>`;
  }).join("");
  const total = state.draft.reduce((sum, item) => sum + item.precio * item.qty, 0);
  const draft = state.draft.map((item) => `<div class="sum-line ${state.lastAdded && item.nombre === state.productos.find((product) => product.id === state.lastAdded)?.nombre ? "fresh" : ""}">
    <div>
      <strong>${esc(item.nombre)}</strong>
      <p>${money(item.precio)} × ${item.qty}</p>
      <button type="button" class="link" data-act="note-toggle" data-name="${esc(item.nombre)}">${item.noteOpen ? t.hideNote : item.note ? t.editNote : t.addNote}</button>
      ${item.noteOpen ? `<input class="line-note" data-name="${esc(item.nombre)}" value="${esc(item.note || "")}" placeholder="${t.noteKitchen}" />` : item.note ? `<small>📝 ${esc(item.note)}</small>` : ""}
    </div>
    <div class="sum-qty">
      <button type="button" data-act="qty" data-dir="-1" data-name="${esc(item.nombre)}" aria-label="${t.less}">${icon('<path d="M6 12h12"/>')}</button>
      <span>${item.qty}</span>
      <button type="button" data-act="qty" data-dir="1" data-name="${esc(item.nombre)}" aria-label="${t.more}">${icon('<path d="M12 6v12M6 12h12"/>')}</button>
      <button type="button" class="trash" data-act="qty" data-dir="-99" data-name="${esc(item.nombre)}" aria-label="${t.removeItem}">${icon('<path d="M19 7l-.9 12.1A2 2 0 0 1 16.1 21H7.9a2 2 0 0 1-2-1.9L5 7m5 4v6m4-6v6M9 7V4h6v3M4 7h16"/>')}</button>
    </div>
  </div>`).join("");
  return `<div class="modal"><div class="modal-card wide">
    <button type="button" class="icon corner" data-act="close-add" aria-label="${t.closeAria}">✕</button>
    <h2>${t.addOrderDash} ${mesaById(state.adding)?.number || ""}</h2>
    <div class="mode-row">
      <button type="button" class="mode ${state.takeaway ? "on" : ""}" data-act="takeaway-mode">${icon('<path d="M3 7h18l-2 13H5L3 7z"/><path d="M8 7V5a4 4 0 0 1 8 0v2"/>')} ${state.takeaway ? t.takeawayOn : t.takeaway}</button>
      <button type="button" class="mode" data-act="soon">${icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v6l4 2"/>')} ${t.schedule}</button>
    </div>
    <div class="add-layout">
      <div>
        <input id="product-q" class="search" value="${esc(state.productQuery)}" placeholder="${t.searchProduct}" />
        <div class="pills">${pills}</div>
        <div class="tiles">${tiles || `<p class='floor-note'>${t.noProducts}</p>`}</div>
      </div>
      <aside class="summary">
        <h3>${t.orderSummary}</h3>
        <div class="draft">${draft || `<div class='empty slim'>${t.noDraft}<p>${t.clickProduct}</p></div>`}</div>
        ${state.draft.length ? `<div class="sum-total"><div class="row"><span>${t.subtotal}:</span><span>${money(total)}</span></div><div class="row"><b>${t.totalLbl}:</b><b class="price">${money(total)}</b></div></div>` : ""}
        <div class="confirm-row">
          <button type="button" class="btn ghost" data-act="close-add">${t.cancel}</button>
          <button type="button" class="btn green" data-act="send" data-tour="send" ${state.draft.length ? "" : "disabled"}>${t.confirm}</button>
        </div>
      </aside>
    </div>
  </div></div>`;
}

function ordenesHtml() {
  const clock = new Date().toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const pending = state.ordenes.filter((order) => order.status !== "delivered");
  const cards = pending.map((order) => `<article class="ticket">
    <div class="ticket-h"><div><b>${t.orderWord} #${order.numero || ""}</b><small>${mesaLabel(hostOf(order.mesaId))} · ${esc(areaName(mesaById(hostOf(order.mesaId))) || "")}</small></div><span>${waitingLabel(order.mesaId) || "0:00"}</span></div>
    <div class="ticket-body">
      ${order.items.map((item) => `<p>${esc(item.nombre)} × ${item.qty}</p>${item.note ? `<div class="note-pill">${esc(item.note)}</div>` : ""}`).join("")}
      <p class="floor-note">${t.pending} · ${money(orderTotal(order))}</p>
    </div>
    <label class="check" data-act="deliver" data-id="${order.id}"><input type="checkbox" /> ${t.deliveredItem}</label>
  </article>`).join("");
  return `<div class="page-h"><h1 class="screen-title">${t.orders}</h1><div class="date-pill">${clock}</div></div>
    ${cards ? `<div class="order-grid">${cards}</div>` : `<div class="empty">${t.noPendingOrders}</div>`}`;
}

function adminHtml() {
  if (!state.admin) {
    const card = (id, title, text, icon, cls, tour) => `<button type="button" class="opt ${cls}" data-act="admin" data-admin="${id}" ${tour ? `data-tour="${tour}"` : ""}><div class="opt-h"><h2>${title}</h2><span class="emo">${icon}</span></div><p>${text}</p></button>`;
    return `<h1 class="screen-title">${t.adminTitle}</h1><div class="admin-grid">
      ${card("caja", t.finance, t.financeText, "💰", "fin", "caja")}
      ${card("productos", t.products, t.productsText, "🍔", "pro")}
      ${card("inventario", t.inventory, t.inventoryText, "📦", "inv")}
      ${card("empleados", t.employees, t.employeesText, "👥", "emp")}
      ${card("reportes", t.reports, t.reportsText, "📊", "rep")}
      ${card("cupones", t.coupons, t.couponsText, "🎟️", "cup")}
    </div>`;
  }
  const back = `<button type="button" class="back" data-act="admin" data-admin="">${t.backAdmin}</button>`;
  const body = { caja: cajaHtml, productos: productosHtml, inventario: inventarioHtml, empleados: empleadosHtml, reportes: reportesHtml, cupones: cuponesHtml }[state.admin];
  return back + (body ? body() : "");
}
function cajaHtml() {
  const sales = todaySales().reduce((sum, sale) => sum + sale.total, 0);
  const cash = collected("Efectivo", "NIO");
  const dollars = collected("Efectivo", "USD");
  const card = collected("Tarjeta", "NIO");
  const transfer = collected("Transferencia", "NIO");
  const today = new Date().toLocaleDateString(locale);
  const usd = (n) => `$ ${Number(n).toFixed(2)}`;
  const body = state.caja.open ? `<div class="cash-card" data-tour="cash-day"><h3 data-tour="cash-title">📊 ${t.daySummary}</h3><div class="cash-grid" style="margin-top:1rem">
      <div class="sale-box" data-tour="cash-sales">
        <h4>💰 ${t.salesTotal}</h4>
        <div class="row" data-tour="cash-nio"><span>${t.cashNio}:</span><b>${money(cash)}</b></div>
        <div class="row" data-tour="cash-usd"><span>${t.cashUsd}:</span><b>${usd(dollars)}</b></div>
        <div class="row" data-tour="cash-transfer"><span>${t.transfers}:</span><b>${money(transfer)}</b></div>
        <div class="row" data-tour="cash-card-pay"><span>${t.cards}:</span><b>${money(card)}</b></div>
        <div class="row total-row" data-tour="cash-total"><span>${t.dayTotal}:</span><b>${money(sales)}</b></div>
        <p class="floor-note">${t.cashNote} · ${todaySales().length} ${t.salesCount}</p>
      </div>
      <div class="cash-box" data-tour="cash-floor">
        <h4>🏦 ${t.physicalCash}</h4>
        <div class="row" data-tour="cash-open"><span>${t.opening}:</span><b>${money(state.caja.opening)}</b></div>
        <div class="row" data-tour="cash-plus-nio"><span>+ ${t.cashNio}:</span><b>${money(cash)}</b></div>
        <div class="row" data-tour="cash-plus-usd"><span>+ ${t.cashUsd}:</span><b>${usd(dollars)}</b></div>
        <div class="row total-row" data-tour="cash-expect-nio"><span>${t.expectNio}:</span><b>${money(state.caja.opening + cash)}</b></div>
        <div class="row total-row" data-tour="cash-expect-usd"><span>${t.expectUsd}:</span><b>${usd(dollars)}</b></div>
      </div>
    </div>
    <div class="actions" style="margin-top:1rem"><button type="button" class="btn red" data-act="close-cash" data-tour="cash-close">${t.closeCash}</button></div></div>`
    : `<div class="closed-box" data-tour="cash-day"><h3>${t.cashClosed}</h3><p>${t.cashClosedText}</p><button type="button" class="btn green" data-act="open-cash">${t.openCash}</button></div>`;
  return `<div class="page-h" data-tour="cash-head"><h1 class="screen-title">${t.cashTitle}</h1><div class="date-pill">${t.date}: ${today}</div></div>
    <div class="tabs"><div class="tabline"><button type="button" class="on">💰 <span>${t.cashToday}</span></button></div></div>
    ${body}`;
}
function productosHtml() {
  const tabs = `<div class="pills">
    <button type="button" class="pill ${state.prodTab === "products" ? "on" : ""}" data-act="prod-tab" data-tab="products">${t.products}</button>
    <button type="button" class="pill ${state.prodTab === "categories" ? "on" : ""}" data-act="prod-tab" data-tab="categories">${t.categories}</button>
  </div>`;
  if (state.prodTab === "categories") {
    const rows = state.categorias.map((cat) => `<div class="line"><strong>${esc(cat)}</strong><button type="button" class="btn ghost" data-act="del-cat" data-id="${esc(cat)}">${t.removeCat}</button></div>`).join("");
    return `<h1 class="screen-title">${t.categories}</h1>${tabs}<div class="panel" style="padding:0.5rem 1rem">${rows}</div><div class="actions" style="margin-top:.7rem"><button type="button" class="btn blue" data-act="add-cat">${t.addCategory}</button></div>`;
  }
  const cards = state.productos.map((product) => `<article class="pcard"><div class="ph"><svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="M4 16l4.6-4.6a2 2 0 0 1 2.8 0L16 16m-2-2 1.6-1.6a2 2 0 0 1 2.8 0L20 14M6 20h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z"/></svg></div><div class="body"><div class="tile-row"><h2>${esc(product.nombre)}</h2><span class="badge">${esc(product.categoria)}</span></div><p class="price">${money(product.precio)}</p><button type="button" class="btn ghost" data-act="edit-product" data-id="${product.id}">${t.edit}</button></div></article>`).join("");
  return `<h1 class="screen-title">${t.products}</h1>${tabs}<div class="opt-grid">${cards}</div><div class="actions" style="margin-top:.7rem"><button type="button" class="btn blue" data-act="add-product">${t.addProduct}</button></div>`;
}
function currentQuincena() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  if (now.getDate() <= 15) return { start: dayKey(new Date(year, month, 1)), end: dayKey(new Date(year, month, 15)) };
  return { start: dayKey(new Date(year, month, 16)), end: dayKey(new Date(year, month + 1, 0)) };
}
function datePlus(iso, days) {
  const [year, month, day] = String(iso).split("-").map(Number);
  return dayKey(new Date(year, month - 1, day + days));
}
function hoursLabel(value) {
  const abs = Math.abs(Number(value) || 0);
  const hours = Math.floor(abs);
  const minutes = Math.round((abs - hours) * 60);
  return `${hours}h ${String(minutes).padStart(2, "0")}m`;
}
function empById(id) {
  return state.empleados.find((person) => person.id === id);
}
function calcPayroll(start, end, empleadoId) {
  return state.empleados.filter((person) => person.activo !== false && (!empleadoId || person.id === empleadoId)).map((person) => {
    const rows = state.asistencias.filter((row) => row.empleadoId === person.id && row.fecha >= start && row.fecha <= end);
    const gastos = state.gastosEmpleado.filter((row) => row.empleadoId === person.id && row.fecha >= start && row.fecha <= end);
    const tipo = person.tipoSalario === "diario" ? "diario" : "mensual";
    const base = Number(person.salario) || 0;
    const rate = tipo === "diario" ? base / 8 : base / 30 / 8;
    const horasRegulares = rows.reduce((sum, row) => row.libre ? sum : sum + Math.min(Number(row.horas) || 0, 8), 0);
    const horasExtras = rows.reduce((sum, row) => row.libre ? sum : sum + (Number(row.extras) || 0), 0);
    const horasDescuento = rows.reduce((sum, row) => row.libre ? sum : sum + (Number(row.descuento) || 0), 0);
    const diasFeriados = rows.filter((row) => row.feriado && Number(row.horas) > 0 && !row.libre).length;
    const diasLibres = rows.filter((row) => row.libre).length;
    const gastosTotal = gastos.reduce((sum, row) => sum + (Number(row.monto) || 0), 0);
    const pagoRegular = horasRegulares * rate;
    const pagoExtras = horasExtras * rate * 1.5;
    const pagoFeriados = diasFeriados * 8 * rate;
    const pagoDiasLibres = diasLibres * 8 * rate;
    const descuentos = horasDescuento * rate;
    return {
      id: person.id,
      nombre: person.nombre,
      tipo,
      salarioBase: base,
      rate,
      horasRegulares,
      horasExtras,
      horasDescuento,
      diasFeriados,
      diasLibres,
      pagoRegular,
      pagoExtras,
      pagoFeriados,
      pagoDiasLibres,
      descuentos,
      gastosTotal,
      gastos,
      pagoTotal: pagoRegular + pagoExtras + pagoFeriados + pagoDiasLibres - descuentos - gastosTotal,
    };
  });
}
function simulatedPayroll() {
  const quincena = currentQuincena();
  const ids = new Set(state.asistencias.map((row) => row.empleadoId));
  return state.empleados.filter((person) => ids.has(person.id)).map((person) => {
    const wasActive = person.activo;
    person.activo = true;
    const row = calcPayroll(quincena.start, quincena.end, person.id)[0];
    person.activo = wasActive;
    return row;
  }).filter(Boolean);
}
function empleadosHtml() {
  const quincena = currentQuincena();
  state.payStart = quincena.start;
  state.payEnd = quincena.end;
  const tabs = [
    ["empleados", "👥", t.empMgmt],
    ["asistencias", "⏰", t.empAttendance],
    ["gastos", "🧾", t.empExpensesTab],
    ["salarios", "💰", t.empPayrollTab],
  ];
  const nav = `<nav class="emp-nav">${tabs.map(([id, icon, label]) => `<button type="button" class="${state.empTab === id ? "on" : ""}" data-act="emp-tab" data-tab="${id}"><span>${icon}</span>${label}</button>`).join("")}</nav>`;
  const body = { empleados: empleadosListHtml, asistencias: asistenciaHtml, gastos: gastosHtml, salarios: salariosHtml }[state.empTab];
  return `<h1 class="screen-title">${t.empSystemTitle}</h1>${nav}${body ? body() : ""}`;
}
function empleadosListHtml() {
  const rows = state.empleados.map((person) => {
    const pay = (state.payroll || []).find((row) => row.id === person.id);
    return `<tr>
    <td><strong>${esc(person.nombre)}</strong><div class="mini">${esc(person.rol)}</div></td>
    <td>${money(person.salario)}<div class="mini">${person.tipoSalario === "diario" ? t.perDay : t.monthly}</div></td>
    <td>${pay ? `<strong>${money(pay.pagoTotal)}</strong><div class="mini">${t.payFortnight}</div>` : `<span class="mini">${t.notCalculated}</span>`}</td>
    <td><span class="badge ${person.activo ? "" : "off"}">${person.activo ? t.active : t.inactive}</span></td>
    <td><button type="button" class="btn ghost" data-act="toggle-emp" data-id="${person.id}">${person.activo ? t.deactivate : t.activate}</button></td>
  </tr>`;
  }).join("");
  return `<div class="page-h"><h2>${t.empMgmt}</h2><button type="button" class="btn blue" data-act="add-emp">${t.addEmployeeBtn}</button></div>
    <div class="panel"><table class="rep-table"><thead><tr><th>${t.employeeCol}</th><th>${t.salary}</th><th>${t.payFortnight}</th><th>${t.status}</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
function asistenciaHtml() {
  const listed = state.asistencias.filter((row) => row.fecha >= state.payStart && row.fecha <= state.payEnd)
    .sort((a, b) => a.fecha.localeCompare(b.fecha) || String(a.empleadoId).localeCompare(String(b.empleadoId)));
  const rows = listed.map((row) => {
    const person = empById(row.empleadoId);
    const estado = row.libre ? t.dayOff : row.feriado ? t.holiday : t.attended;
    return `<tr>
      <td><strong>${esc(person?.nombre || "")}</strong><div class="mini">${esc(person?.rol || "")}</div></td>
      <td>${esc(row.fecha)}</td>
      <td>${row.libre ? "—" : esc(row.entrada || "—")}</td>
      <td>${row.libre ? "—" : esc(row.salida || "—")}</td>
      <td>${row.libre ? "—" : hoursLabel(row.horas)}</td>
      <td class="good">${row.libre ? "—" : hoursLabel(row.extras)}</td>
      <td class="bad">${row.libre ? "—" : hoursLabel(row.descuento)}</td>
      <td>${estado}</td>
    </tr>`;
  }).join("");
  return `<div class="page-h"><h2>${t.empAttendance}</h2></div>
    <p class="rep-note">${t.attSimNote} ${esc(state.payStart)} ${t.toWord} ${esc(state.payEnd)}. ${t.attReadOnly}</p>
    <div class="panel"><div class="panel-h"><h3>${t.attRecords} — ${listed.length}</h3></div>
      ${rows ? `<table class="rep-table"><thead><tr><th>${t.employeeCol}</th><th>${t.date}</th><th>${t.clockIn}</th><th>${t.clockOut}</th><th>${t.hoursWorked}</th><th>${t.extraHours}</th><th>${t.discountsCol}</th><th>${t.status}</th></tr></thead><tbody>${rows}</tbody></table>` : `<p class="floor-note">${t.noAttRecords}</p>`}
    </div>`;
}
function gastosHtml() {
  const options = state.empleados.map((person) => `<option value="${esc(person.id)}" ${state.gastoEmp === person.id ? "selected" : ""}>${esc(person.nombre)}</option>`).join("");
  const rows = state.gastosEmpleado.filter((row) => !state.gastoEmp || row.empleadoId === state.gastoEmp);
  const total = rows.reduce((sum, row) => sum + (Number(row.monto) || 0), 0);
  const body = rows.map((row) => `<tr>
    <td>${esc(empById(row.empleadoId)?.nombre || "")}</td>
    <td>${esc(row.fecha)}</td>
    <td>${esc(row.descripcion)}</td>
    <td class="bad">${money(row.monto)}</td>
    <td><button type="button" class="rep-link" data-act="full-emp" data-what="${t.editExpense}">${t.edit}</button></td>
  </tr>`).join("");
  return `<div class="page-h"><h2>${t.expensesMgmt}</h2><button type="button" class="btn blue" data-act="full-emp" data-what="${t.addExpenseAction}">${t.addExpense}</button></div>
    <div class="rep-box">
      <h3>${t.queryFilters}</h3>
      <label class="field">${t.employeeCol}<select id="gasto-emp"><option value="">${t.allEmployees}</option>${options}</select></label>
    </div>
    <div class="pay-banner three">
      <div><b>${rows.length}</b><span>${t.expensesRegistered}</span></div>
      <div><b>${money(total)}</b><span>${t.totalLbl}</span></div>
      <div><b>${state.empleados.filter((person) => rows.some((row) => row.empleadoId === person.id)).length}</b><span>${t.employees}</span></div>
    </div>
    <div class="panel"><div class="panel-h"><h3>${t.expensesAdvances}</h3></div>
      ${body ? `<table class="rep-table"><thead><tr><th>${t.employeeCol}</th><th>${t.date}</th><th>${t.description}</th><th>${t.amount}</th><th>${t.actions}</th></tr></thead><tbody>${body}</tbody></table>` : `<p class="floor-note">${t.noExpensesEmp}</p>`}
    </div>
    <p class="rep-note">${t.expensesPayNote}</p>`;
}
function salariosHtml() {
  const rows = state.payroll || [];
  const total = rows.reduce((sum, row) => sum + row.pagoTotal, 0);
  const body = rows.map((row) => {
    const open = state.payOpen === row.id;
    const detail = open ? `<tr><td colspan="10"><div class="sale-detail">
      <p>${t.regularPay} ${hoursLabel(row.horasRegulares)} · ${money(row.pagoRegular)}</p>
      <p>${t.extrasPay} ${hoursLabel(row.horasExtras)} · ${money(row.pagoExtras)}</p>
      <p>${t.holidaysPay} ${row.diasFeriados} ${t.daysUnit} · ${money(row.pagoFeriados)}</p>
      <p>${t.freeDaysPay} ${row.diasLibres} · ${money(row.pagoDiasLibres)}</p>
      <p>${t.discountsCol} − ${money(row.descuentos)}</p>
      ${(row.gastos || []).map((gasto) => `<p>${esc(gasto.fecha)} · ${esc(gasto.descripcion)} − ${money(gasto.monto)}</p>`).join("") || `<p>${t.noExpensesAdv}</p>`}
      <p><strong>${t.payDue} ${money(row.pagoTotal)}</strong></p>
    </div></td></tr>` : "";
    return `<tr>
      <td><strong>${esc(row.nombre)}</strong><div class="mini">${money(row.rate)}${t.perHour}</div></td>
      <td>${money(row.salarioBase)}<div class="mini">${row.tipo === "diario" ? t.perDay : t.monthly}</div></td>
      <td>${hoursLabel(row.horasRegulares)}<div class="mini">${money(row.pagoRegular)}</div></td>
      <td class="good">${hoursLabel(row.horasExtras)}<div class="mini">${money(row.pagoExtras)}</div></td>
      <td class="bad">${hoursLabel(row.horasDescuento)}<div class="mini">− ${money(row.descuentos)}</div></td>
      <td>${row.diasFeriados} ${t.daysUnit}<div class="mini">${money(row.pagoFeriados)}</div></td>
      <td>${row.diasLibres} ${t.daysUnit}<div class="mini">${money(row.pagoDiasLibres)}</div></td>
      <td class="bad">${row.gastos.length ? `${row.gastos.length} ${t.expenseCount}` : t.noExpensesShort}<div class="mini">− ${money(row.gastosTotal)}</div></td>
      <td><strong>${money(row.pagoTotal)}</strong></td>
      <td><button type="button" class="rep-link" data-act="pay-detail" data-id="${esc(row.id)}">${open ? t.hide : t.viewDetail}</button></td>
    </tr>${detail}`;
  }).join("");
  const banner = rows.length ? `<div class="pay-banner">
      <div><b>${rows.length}</b><span>${t.employees}</span></div>
      <div><b>${hoursLabel(rows.reduce((sum, row) => sum + row.horasRegulares, 0))}</b><span>${t.regHours}</span></div>
      <div><b>${hoursLabel(rows.reduce((sum, row) => sum + row.horasExtras, 0))}</b><span>${t.extraHours}</span></div>
      <div><b>${money(rows.reduce((sum, row) => sum + row.gastosTotal, 0))}</b><span>${t.expensesRegistered}</span></div>
      <div><b>${money(total)}</b><span>${t.payDue}</span></div>
    </div>` : "";
  return `<div class="page-h"><h2>${t.payrollCalc}</h2>${rows.length ? `<button type="button" class="btn green" data-act="pay-report">📄 ${t.genReport}</button>` : ""}</div>
    <div class="rep-box">
      <h3>${t.currentFortnight}</h3>
      <p class="floor-note">${t.fromTo} ${esc(state.payStart)} ${t.toWord} ${esc(state.payEnd)}. ${t.payrollSim}</p>
      <div class="actions center"><button type="button" class="btn blue lg" data-act="calc-pay">🧮 ${t.calcPayrollBtn}</button></div>
    </div>
    ${banner}
    ${rows.length ? `<div class="panel"><div class="panel-h"><h3>${t.payrollDetail} — ${esc(state.payStart)} ${t.toWord} ${esc(state.payEnd)}</h3></div>
      <table class="rep-table"><thead><tr><th>${t.employeeCol}</th><th>${t.baseSalary}</th><th>${t.regHours}</th><th>${t.extraHours}</th><th>${t.discHours}</th><th>${t.holidayDays}</th><th>${t.freeDays}</th><th>${t.otherExpenses}</th><th>${t.totalPay}</th><th></th></tr></thead>
      <tbody>${body}<tr class="total-line"><td colspan="8">${t.grandTotal}</td><td colspan="2">${money(total)}</td></tr></tbody></table></div>` : ""}`;
}
function reportsCatalog() {
  return [
    { id: "sales", name: t.repSales, icon: "💰", live: true },
    { id: "products", name: t.repTopProducts, icon: "📦", live: true },
    { id: "orders", name: t.repOrders, icon: "🧾" },
    { id: "categories", name: t.repCategories, icon: "🗂️" },
    { id: "deliveryTime", name: t.repTime, icon: "⏱️" },
    { id: "paymentMethods", name: t.repPayment, icon: "💳" },
  ];
}
function ensureReportRange() {
  if (!state.reportEnd) state.reportEnd = dayKey(new Date());
  if (!state.reportStart) {
    const start = new Date();
    start.setMonth(start.getMonth() - 1);
    state.reportStart = dayKey(start);
  }
}
function salesInRange() {
  ensureReportRange();
  return state.ventas.filter((sale) => {
    const day = dayKey(sale.at);
    return day >= state.reportStart && day <= state.reportEnd;
  });
}
function groupLabel(key) {
  const parts = key.split("-").map(Number);
  if (state.reportGroup === "month") {
    return new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(new Date(parts[0], parts[1] - 1, 1));
  }
  return new Intl.DateTimeFormat(locale, { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(parts[0], parts[1] - 1, parts[2]));
}
function salesGroups(sales) {
  const map = new Map();
  sales.forEach((sale) => {
    const date = new Date(sale.at);
    const key = state.reportGroup === "month"
      ? `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
      : dayKey(sale.at);
    const row = map.get(key) || { key, total: 0, count: 0 };
    row.total += Number(sale.total) || 0;
    row.count += 1;
    map.set(key, row);
  });
  return [...map.values()].sort((a, b) => a.key.localeCompare(b.key));
}
function productRows(sales) {
  const map = new Map();
  sales.forEach((sale) => {
    (sale.items || []).forEach((item) => {
      const word = String(item.nombre || "").split(" ")[0] || t.product;
      const key = state.reportCondensed ? word : item.nombre;
      const row = map.get(key) || { name: key, qty: 0, total: 0, kinds: new Set() };
      row.qty += Number(item.qty) || 0;
      row.total += (Number(item.precio) || 0) * (Number(item.qty) || 0);
      row.kinds.add(item.nombre);
      map.set(key, row);
    });
  });
  const rows = [...map.values()].map((row) => ({
    name: state.reportCondensed ? `${row.name} (${row.kinds.size} ${t.varieties})` : row.name,
    qty: row.qty,
    total: row.total,
  }));
  const sort = state.reportSort || { key: "qty", dir: "desc" };
  rows.sort((a, b) => {
    if (sort.key === "name") return sort.dir === "asc" ? a.name.localeCompare(b.name, "es") : b.name.localeCompare(a.name, "es");
    return sort.dir === "asc" ? a[sort.key] - b[sort.key] : b[sort.key] - a[sort.key];
  });
  return rows;
}
function sortMark(key) {
  const sort = state.reportSort || { key: "qty", dir: "desc" };
  if (sort.key !== key) return "↕️";
  return sort.dir === "asc" ? "⬆️" : "⬇️";
}
function salesReportHtml(sales) {
  const groups = salesGroups(sales);
  const total = groups.reduce((sum, row) => sum + row.total, 0);
  const count = groups.reduce((sum, row) => sum + row.count, 0);
  const max = Math.max(1, ...groups.map((row) => row.total));
  const bars = groups.map((row) => {
    const bits = row.key.split("-");
    const label = state.reportGroup === "month" ? `${bits[1]}/${bits[0].slice(2)}` : `${bits[2]}/${bits[1]}`;
    return `<div class="bar" title="${esc(groupLabel(row.key))} ${money(row.total)}"><span style="height:${Math.max(8, Math.round(row.total / max * 140))}px"></span><small>${label}</small></div>`;
  }).join("");
  const rows = groups.map((row) => `<tr>
    <td>${esc(groupLabel(row.key))}</td><td>${money(row.total)}</td><td>${money(0)}</td><td>${money(row.total)}</td><td>${row.count}</td>
  </tr>`).join("");
  const recent = [...sales].sort((a, b) => new Date(b.at) - new Date(a.at));
  const recentRows = recent.map((sale, index) => {
    const open = state.reportSale === sale.id;
    const items = (sale.items || []).map((item) => `<li>${esc(item.nombre)} × ${item.qty} · ${money(item.precio * item.qty)}</li>`).join("");
    return `<tr>
      <td>#${recent.length - index}</td>
      <td>${new Date(sale.at).toLocaleString(locale, { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" })}</td>
      <td>${money(sale.total)}</td>
      <td>${esc(methodLabel(sale.metodo) || sale.metodo)}</td>
      <td><button type="button" class="rep-link" data-act="sale-detail" data-id="${esc(sale.id)}">${open ? t.hide : t.view}</button></td>
    </tr>${open ? `<tr><td colspan="5"><div class="sale-detail"><strong>${esc(sale.nombre || mesaLabel(sale.mesa))}</strong><ul>${items || `<li>${esc(sale.desc || t.noDetail)}</li>`}</ul></div></td></tr>` : ""}`;
  }).join("");
  return `<div class="rep-panel">
    <h2>${t.salesReport}</h2>
    <p class="rep-lead">${t.salesReportLead}</p>
    ${sales.length ? "" : `<div class="rep-warn">${t.noSalesPeriod}</div>`}
    <div class="group-row"><span>${t.groupBy}:</span>
      <div class="seg">
        <button type="button" class="${state.reportGroup === "day" ? "on" : ""}" data-act="report-group" data-group="day">${t.daily}</button>
        <button type="button" class="${state.reportGroup === "month" ? "on" : ""}" data-act="report-group" data-group="month">${t.monthly}</button>
      </div>
    </div>
    <div class="sum-cards">
      <div class="sum c-blue"><h3>${t.totalSales}</h3><p>${money(total)}</p></div>
      <div class="sum c-green"><h3>${t.completedSales}</h3><p>${count}</p></div>
      <div class="sum c-yellow"><h3>${t.subtotalNoSvc}</h3><p>${money(total)}</p></div>
      <div class="sum c-orange"><h3>${t.service}</h3><p>${money(0)}</p></div>
    </div>
    <h3>${t.salesBy} ${state.reportGroup === "month" ? t.month : t.day}</h3>
    ${rows ? `<div class="panel"><table class="rep-table"><thead><tr><th>${state.reportGroup === "month" ? t.month : t.date}</th><th>${t.salesCol}</th><th>${t.serviceCol}</th><th>${t.salesNoSvc}</th><th>${t.saleCount}</th></tr></thead><tbody>${rows}<tr class="total-line"><td>${t.totalLbl}</td><td>${money(total)}</td><td>${money(0)}</td><td>${money(total)}</td><td>${count}</td></tr></tbody></table></div>` : `<p class="floor-note">${t.noSalesData}</p>`}
    <div class="chart-box"><h3>${t.salesBy} ${t.date}</h3>${bars ? `<div class="bars">${bars}</div>` : `<p class="floor-note">${t.noSalesChart}</p>`}</div>
    <h3>${t.recentSales}</h3>
    ${recentRows ? `<div class="panel"><table class="rep-table"><thead><tr><th>${t.invoiceNum}</th><th>${t.date}</th><th>${t.totalLbl}</th><th>${t.paymentMethod}</th><th>${t.actions}</th></tr></thead><tbody>${recentRows}</tbody></table></div>` : `<p class="floor-note">${t.noRecentSales}</p>`}
  </div>`;
}
function productsReportHtml(sales) {
  const rows = productRows(sales);
  const top = rows[0];
  const richest = rows.reduce((best, row) => (!best || row.total > best.total ? row : best), null);
  const body = rows.map((row) => `<tr><td>${esc(row.name)}</td><td>${row.qty}</td><td>${money(row.total)}</td></tr>`).join("");
  return `<div class="rep-panel">
    <div class="rep-head">
      <h2>${t.repTopProducts}</h2>
      <button type="button" class="btn blue" data-act="report-condense">${state.reportCondensed ? `📊 ${t.detailedView}` : `📦 ${t.condensedView}`}</button>
    </div>
    <p class="rep-lead">${t.topProductsLead}</p>
    ${state.reportCondensed ? `<div class="rep-note">${t.condensedNote}</div>` : ""}
    ${rows.length ? "" : `<div class="rep-warn">${t.noProductsSold}</div>`}
    <h3>${t.productRanking}</h3>
    <div class="panel"><table class="rep-table"><thead><tr>
      <th><button type="button" data-act="report-sort" data-key="name">${t.product} ${sortMark("name")}</button></th>
      <th><button type="button" data-act="report-sort" data-key="qty">${t.quantity} ${sortMark("qty")}</button></th>
      <th><button type="button" data-act="report-sort" data-key="total">${t.totalSold} ${sortMark("total")}</button></th>
    </tr></thead><tbody>${body}</tbody></table></div>
    <div class="sum-cards three">
      <div class="sum c-blue"><h3>${state.reportCondensed ? t.topGroup : t.topProduct}</h3><p>${esc(top?.name || "N/A")}</p><small>${top?.qty || 0} ${t.units}</small></div>
      <div class="sum c-green"><h3>${t.topRevenue}</h3><p>${money(richest?.total || 0)}</p><small>${esc(richest?.name || "N/A")}</small></div>
      <div class="sum c-purple"><h3>${state.reportCondensed ? t.totalGroups : t.totalProductsCount}</h3><p>${rows.length}</p><small>${state.reportCondensed ? t.groupsRanking : t.productsRanking}</small></div>
    </div>
  </div>`;
}
function reportesHtml() {
  ensureReportRange();
  const catalog = reportsCatalog();
  const current = catalog.find((item) => item.id === state.report) || catalog[0];
  const fullTag = `<small>${t.fullProgram}</small>`;
  const tabs = catalog.map((item) => `<button type="button" class="rep-tab ${item.id === state.report ? "on" : ""} ${item.live ? "" : "soon"}" data-act="report" data-report="${item.id}"><span>${item.icon}</span><span>${item.name}${item.live ? "" : fullTag}</span></button>`).join("");
  const sales = salesInRange();
  const body = current.live
    ? (current.id === "products" ? productsReportHtml(sales) : salesReportHtml(sales))
    : `<div class="rep-panel locked-panel"><h2>${current.icon} ${esc(current.name)}</h2><p>${t.reportLocked}</p></div>`;
  return `<div class="page-h"><h1 class="screen-title">${t.reportsStats}</h1>
      <div class="actions">
        <button type="button" class="btn violet" data-act="export">📄 ${t.exportPdf}</button>
        <button type="button" class="btn excel" data-act="export" ${state.report === "sales" ? "" : "disabled"}>📊 ${t.exportExcel}</button>
      </div>
    </div>
    <div class="rep-box"><p class="rep-kicker">${t.pickReport}</p><div class="rep-types">${tabs}</div></div>
    <div class="rep-box">
      <div class="date-row">
        <label>${t.fromDate}: <input id="report-start" type="date" value="${esc(state.reportStart)}" /></label>
        <label>${t.toDate}: <input id="report-end" type="date" value="${esc(state.reportEnd)}" /></label>
        <button type="button" class="btn indigo" data-act="report-apply">${t.applyFilter}</button>
        <button type="button" class="btn ghost" data-act="report-today">${t.today}</button>
      </div>
      <div class="range-note">${t.rangeData}: <b>${esc(state.reportStart)} ${t.rangeTo} ${esc(state.reportEnd)}</b></div>
    </div>
    ${body}`;
}
function inventarioHtml() {
  const fullTag = `<small>${t.fullProgram}</small>`;
  const tabs = [
    ["dashboard", t.invDash, true],
    ["productos", t.products, true],
    ["recetas", t.invRecipes, false],
    ["movimientos", t.invMoves, false],
    ["historial", t.invHistory, false],
    ["comparar", t.invCompare, false],
  ];
  const nav = `<nav class="inv-nav">${tabs.map(([id, label, live]) => `<button type="button" class="${state.invTab === id ? "on" : ""}" data-act="inv-tab" data-tab="${id}">${label}${live ? "" : fullTag}</button>`).join("")}</nav>`;
  const low = state.productos.filter((product) => Number(product.stock) <= Number(product.minimo));
  const value = state.productos.reduce((sum, product) => sum + (Number(product.stock) || 0) * (Number(product.costo) || 0), 0);
  const refill = low.reduce((sum, product) => sum + Math.max(0, Number(product.minimo) - Number(product.stock)) * (Number(product.costo) || 0), 0);
  const out = state.productos.filter((product) => Number(product.stock) <= 0).length;
  const header = `<div class="inv-hero"><div><p class="inv-kicker">${t.inventory}</p><h1 class="screen-title">${t.invByProduct}</h1><p class="rep-lead">${t.invLead}</p></div><span class="inv-pill">${t.salesConnected}</span></div>${nav}`;
  if (!tabs.find((tab) => tab[0] === state.invTab)?.[2]) {
    const current = tabs.find((tab) => tab[0] === state.invTab);
    return `${header}<div class="rep-panel locked-panel"><h2>${esc(current?.[1] || "")}</h2><p>${t.invSectionLocked}</p></div>`;
  }
  if (state.invTab === "productos") {
    const rows = state.productos.map((product) => {
      const short = Number(product.stock) <= Number(product.minimo);
      return `<tr>
        <td><strong>${esc(product.nombre)}</strong><div class="mini">${esc(product.categoria)}</div></td>
        <td class="${short ? "bad" : ""}">${product.stock}</td>
        <td>${product.minimo}</td>
        <td>${money(product.costo)}</td>
        <td>${short ? (Number(product.stock) <= 0 ? t.soldOut : t.lowStock) : t.available}</td>
        <td><button type="button" class="btn ghost" data-act="stock" data-id="${esc(product.id)}">${t.adjust}</button></td>
      </tr>`;
    }).join("");
    return `${header}<div class="panel"><table class="rep-table"><thead><tr><th>${t.product}</th><th>${t.available}</th><th>${t.minimum}</th><th>${t.cost}</th><th>${t.status}</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  const rows = low.map((product) => `<tr>
    <td>${esc(product.nombre)}</td>
    <td class="bad">${product.stock}</td>
    <td>${product.minimo}</td>
    <td>${Math.max(0, Number(product.minimo) - Number(product.stock))}</td>
    <td>${money(Math.max(0, Number(product.minimo) - Number(product.stock)) * (Number(product.costo) || 0))}</td>
  </tr>`).join("");
  return `${header}
    <div class="inv-stats">
      <article><p>${t.invValue}</p><b>${money(value)}</b><small>${t.stockCost}</small></article>
      <article class="warn"><p>${t.estPurchase}</p><b>${money(refill)}</b><small>${t.reachMin}</small></article>
      <article class="alert"><p>${t.stockAlerts}</p><b>${low.length}</b><small>${out} ${t.noStock} · ${Math.max(0, low.length - out)} ${t.belowMin}</small></article>
    </div>
    <div class="panel"><div class="panel-h"><h3>${t.lowStockList}</h3></div>
      ${rows ? `<table class="rep-table"><thead><tr><th>${t.product}</th><th>${t.stockCol}</th><th>${t.minimum}</th><th>${t.missing}</th><th>${t.suggestedBuy}</th></tr></thead><tbody>${rows}</tbody></table>` : `<p class="floor-note">${t.allAboveMin}</p>`}
    </div>`;
}
function cuponesHtml() {
  const rows = state.cupones.map((coupon) => `<tr><td>${esc(coupon.codigo)}</td><td>${coupon.tipo === "fijo" ? money(coupon.valor) : coupon.valor + "%"}</td><td><span class="badge ${coupon.usado ? "off" : ""}">${coupon.usado ? t.couponUsed : t.couponActive}</span></td></tr>`).join("");
  return `<h1 class="screen-title">${t.coupons}</h1>
    <div class="panel"><table><thead><tr><th>${t.couponCode}</th><th>${t.value}</th><th>${t.status}</th></tr></thead><tbody>${rows}</tbody></table></div>
    <div class="actions" style="margin-top:.7rem"><button type="button" class="btn blue" data-act="add-coupon">${t.createCoupon}</button></div>
    <p class="floor-note">${t.couponApplyNote}</p>`;
}

function discountOf(code, total) {
  const coupon = state.cupones.find((item) => item.codigo.toLowerCase() === code.trim().toLowerCase() && !item.usado);
  if (!coupon) return { amount: 0, coupon: null };
  const amount = coupon.tipo === "fijo" ? Math.min(total, coupon.valor) : total * coupon.valor / 100;
  return { amount, coupon };
}
function askPay(mesaId) {
  const total = mesaTotal(mesaId);
  if (!total) return;
  const methods = ["Efectivo", "Tarjeta", "Transferencia"];
  let optionsOpen = false;
  let discountOn = false;
  let split = false;
  let dollars = false;
  let method = "Efectivo";
  let code = "";
  let discountType = "percent";
  let discountValue = "";
  let rate = 36.5;
  let usd = "";
  let parts = [];
  let payError = "";
  const round2 = (n) => Math.round(n * 100) / 100;
  const quote = () => {
    let off = 0;
    let coupon = null;
    if (discountOn) {
      const deal = discountOf(code, total);
      if (deal.coupon) { off = deal.amount; coupon = deal.coupon; }
      else {
        const value = Number(discountValue) || 0;
        off = discountType === "fijo" ? Math.min(total, value) : total * Math.min(100, Math.max(0, value)) / 100;
      }
    }
    return { off: round2(off), due: round2(Math.max(0, total - off)), coupon };
  };
  const readForm = () => {
    const root = $("sheet-body");
    if (!root) return;
    if (root.querySelector("#coupon")) code = root.querySelector("#coupon").value;
    if (root.querySelector("#disc-type")) discountType = root.querySelector("#disc-type").value;
    if (root.querySelector("#disc-value")) discountValue = root.querySelector("#disc-value").value;
    if (root.querySelector("#rate")) rate = Number(root.querySelector("#rate").value) || rate;
    if (root.querySelector("#usd")) usd = root.querySelector("#usd").value;
    root.querySelectorAll("[data-part]").forEach((row) => {
      const index = Number(row.dataset.part);
      if (!parts[index]) return;
      parts[index].metodo = row.querySelector("select").value;
      parts[index].monto = row.querySelector("input").value;
    });
  };
  const methodButtons = (active) => `<div class="pay-grid three">${methods.map((item) => `<button type="button" class="pay-opt ${item === active ? "on" : ""}" data-pay="${item}">${methodLabel(item)}</button>`).join("")}</div>`;
  const body = () => {
    const bill = quote();
    const choices = dollars ? [...methods, "Dólares"] : methods;
    const discount = discountOn ? `<div class="discount-box">
        <label class="field">${t.couponCode}<input id="coupon" value="${esc(code)}" placeholder="${t.couponPh}" /></label>
        <div class="split-row">
          <label class="field">${t.discountType}<select id="disc-type"><option value="percent" ${discountType === "percent" ? "selected" : ""}>${t.percent}</option><option value="fijo" ${discountType === "fijo" ? "selected" : ""}>${t.amountNio}</option></select></label>
          <label class="field">${t.value}<input id="disc-value" type="number" min="0" value="${esc(discountValue)}" /></label>
        </div>
        ${bill.coupon ? `<p class="hint">${t.couponApplied} ${esc(bill.coupon.codigo)} − ${money(bill.off)}</p>` : code.trim() ? `<p class="pay-error">${t.couponInactive}</p>` : bill.off ? `<p class="hint">${t.discountMinus} ${money(bill.off)}</p>` : ""}
      </div>` : "";
    const splitRows = split ? `<div class="splits">${parts.map((part, index) => `<div class="split-row" data-part="${index}">
        <select>${choices.map((item) => `<option value="${item}" ${item === part.metodo ? "selected" : ""}>${payChoiceLabel(item)}</option>`).join("")}</select>
        <input type="number" min="0" step="0.01" value="${esc(part.monto)}" />
        <button type="button" data-drop-part="${index}" ${parts.length < 3 ? "disabled" : ""} aria-label="${t.removeItem}">✕</button>
      </div>`).join("")}
      <button type="button" class="btn ghost" data-add-part>${t.addPayment}</button></div>` : "";
    const usdAmount = Number(usd) || 0;
    const usdValue = round2(usdAmount * (Number(rate) || 0));
    const rest = round2(Math.max(0, bill.due - usdValue));
    const dollarBox = dollars && !split ? `<div class="discount-box">
        <div class="split-row">
          <label class="field">${t.rateUsd}<input id="rate" type="number" min="0" step="0.01" value="${rate}" /></label>
          <label class="field">${t.dollars}<input id="usd" type="number" min="0" step="0.01" value="${esc(usd)}" /></label>
        </div>
        <p class="hint">${t.equivalent} ${money(usdValue)}. ${rest > 0 ? `${t.remainingWith} ${money(rest)} ${t.withMethod} ${methodLabel(method)}.` : t.coversInCash}</p>
      </div>` : "";
    return `<div class="pay-head"><p>${esc(displayName(mesaById(hostOf(mesaId))))}</p>
        <div class="opt-menu"><button type="button" class="opt-btn" data-toggle-opts>${t.options} ▾</button>
          ${optionsOpen ? `<div class="opt-pop">
            <label><input type="checkbox" data-flag="discount" ${discountOn ? "checked" : ""} /> ${t.applyDiscountLabel}</label>
            <label><input type="checkbox" data-flag="split" ${split ? "checked" : ""} /> ${t.splitBill}</label>
            <label><input type="checkbox" data-flag="dollars" ${dollars ? "checked" : ""} /> ${t.payDollars}</label>
          </div>` : ""}
        </div></div>
      <div class="total"><span>${t.dueTotal}</span><span>${money(total)}</span></div>
      ${discount}
      <div class="total"><span>${t.amountToCollect}</span><span>${money(bill.due)}</span></div>
      ${splitRows || dollarBox || ""}
      ${split ? "" : methodButtons(method)}
      ${dollars && split ? `<label class="field">${t.rateUsd}<input id="rate" type="number" min="0" step="0.01" value="${rate}" /></label>` : ""}
      ${payError ? `<p class="pay-error">${esc(payError)}</p>` : ""}`;
  };
  const paint = () => {
    $("sheet-body").innerHTML = body();
    $("sheet").querySelector(".sheet-card").classList.toggle("wide", split || dollars || discountOn);
    const root = $("sheet-body");
    root.querySelector("[data-toggle-opts]").onclick = () => { readForm(); optionsOpen = !optionsOpen; paint(); };
    root.querySelectorAll("[data-flag]").forEach((box) => {
      box.onchange = () => {
        readForm();
        const flag = box.dataset.flag;
        if (flag === "discount") discountOn = box.checked;
        if (flag === "dollars") dollars = box.checked;
        if (flag === "split") {
          split = box.checked;
          if (split) {
            const due = quote().due;
            const half = round2(due / 2);
            parts = [{ metodo: "Efectivo", monto: half.toFixed(2) }, { metodo: "Tarjeta", monto: round2(due - half).toFixed(2) }];
          }
        }
        optionsOpen = true;
        payError = "";
        paint();
      };
    });
    root.querySelectorAll("[data-pay]").forEach((button) => { button.onclick = () => { readForm(); method = button.dataset.pay; paint(); }; });
    root.querySelector("[data-add-part]")?.addEventListener("click", () => {
      readForm();
      parts.push({ metodo: "Transferencia", monto: "" });
      paint();
    });
    root.querySelectorAll("[data-drop-part]").forEach((button) => {
      button.onclick = () => { readForm(); parts.splice(Number(button.dataset.dropPart), 1); paint(); };
    });
    ["#coupon", "#disc-value", "#rate", "#usd"].forEach((selector) => {
      const field = root.querySelector(selector);
      field?.addEventListener("input", () => {
        const pos = field.selectionStart;
        readForm();
        paint();
        const next = document.querySelector("#sheet-body " + selector);
        if (next) { next.focus(); if (pos != null) next.setSelectionRange(pos, pos); }
      });
    });
    root.querySelector("#disc-type")?.addEventListener("change", () => { readForm(); paint(); });
  };
  const buildParts = (due) => {
    if (split) {
      const tasa = Number(rate) || 0;
      const built = parts.map((part) => {
        const amount = round2(Number(part.monto) || 0);
        if (part.metodo === "Dólares") return { metodo: "Efectivo", moneda: "USD", monto: amount, tasa, cordobas: round2(amount * tasa) };
        return { metodo: part.metodo, moneda: "NIO", monto: amount };
      }).filter((part) => part.monto > 0);
      const covered = built.reduce((sum, part) => sum + (part.moneda === "USD" ? part.cordobas : part.monto), 0);
      return { partes: built, covered: round2(covered) };
    }
    if (dollars) {
      const usdAmount = Number(usd) || 0;
      const tasa = Number(rate) || 0;
      if (tasa > 0 && usdAmount * tasa + 0.001 >= due) {
        return { partes: [{ metodo: "Efectivo", moneda: "USD", monto: round2(due / tasa), tasa, cordobas: due }], covered: due };
      }
      const usdUsed = round2(usdAmount);
      const usdValue = round2(usdUsed * tasa);
      const rest = round2(Math.max(0, due - usdValue));
      const built = [];
      if (usdUsed > 0) built.push({ metodo: "Efectivo", moneda: "USD", monto: usdUsed, tasa, cordobas: usdValue });
      if (rest > 0) built.push({ metodo: method, moneda: "NIO", monto: rest });
      return { partes: built, covered: round2(usdValue + rest) };
    }
    return { partes: [{ metodo: method, moneda: "NIO", monto: due }], covered: due };
  };
  openSheet(t.confirmPay, "", () => {
    if (!state.caja.open) { openSheet(t.cashClosed, `<p>${t.cashClosedPay}</p>`, closeSheet, t.gotIt); return false; }
    readForm();
    const bill = quote();
    const built = buildParts(bill.due);
    if (Math.abs(built.covered - bill.due) > 0.05 || !built.partes.length) {
      payError = t.payError;
      paint();
      return false;
    }
    const paidName = displayName(mesaById(hostOf(mesaId)));
    const ids = new Set(groupIds(mesaId));
    const paidOrders = state.ordenes.filter((order) => ids.has(order.mesaId));
    const desc = paidOrders.flatMap((order) => order.items.map((item) => item.nombre)).join(", ");
    const items = paidOrders.flatMap((order) => order.items.map((item) => ({ nombre: item.nombre, precio: item.precio, qty: item.qty })));
    const metodo = built.partes.length === 1 && built.partes[0].moneda !== "USD"
      ? built.partes[0].metodo
      : built.partes.map((part) => part.moneda === "USD" ? `USD $${part.monto.toFixed(2)}` : `${part.metodo} ${money(part.monto)}`).join(" + ");
    state.ordenes = state.ordenes.filter((order) => !ids.has(order.mesaId));
    ids.forEach((id) => {
      delete state.billing[id];
      delete state.seated[id];
      if (mesaById(id)?.temporal) freeClient(id);
    });
    if (bill.coupon) bill.coupon.usado = true;
    state.ventas.unshift({ id: uid("v"), at: new Date().toISOString(), mesa: hostOf(mesaId), nombre: paidName, total: bill.due, metodo, partes: built.partes, descuento: bill.off, desc, items });
    state.detail = null;
    save();
    closeSheet();
    render();
    if (tourPaused) openTour(tourIndex + 1);
  }, t.confirm);
  paint();
}

function sendDraft() {
  if (!state.adding || !state.draft.length) return;
  state.draft.forEach((item) => moveStock(item.nombre, -item.qty));
  const numero = state.ordenes.reduce((max, order) => Math.max(max, Number(order.numero) || 0), 0) + 1;
  state.ordenes.unshift({
    id: uid("o"),
    numero,
    mesaId: state.adding,
    status: "pending",
    createdAt: new Date().toISOString(),
    items: state.draft.map((item) => ({ ...item, id: uid("i"), note: item.note || "", delivered: false, takeaway: !!state.takeaway })),
  });
  delete state.billing[state.adding];
  state.adding = null;
  state.draft = [];
  state.note = "";
  state.takeaway = false;
  save();
}

function scrollToAdded() {
  if (!matchMedia("(max-width: 767px)").matches) return;
  const modal = [...document.querySelectorAll(".modal")].at(-1);
  const line = modal?.querySelector(".sum-line.fresh");
  if (!modal || !line) return;
  const delta = line.getBoundingClientRect().bottom - modal.getBoundingClientRect().bottom + 20;
  modal.scrollTo({ top: Math.max(0, modal.scrollTop + delta), behavior: "smooth" });
}
function releaseAdded() {
  state.lastAdded = null;
  document.querySelectorAll(".dish.on").forEach((dish) => {
    dish.classList.remove("on");
    dish.querySelector(".pick-check")?.remove();
    const plus = dish.querySelector(".plus");
    if (plus) plus.textContent = "+";
  });
}
function onClick(event) {
  const button = event.target.closest("[data-act]");
  if (!button || dragged) return;
  const act = button.dataset.act;
  if (act === "view") {
    state.view = button.dataset.view;
    state.admin = null;
    state.detail = null;
    state.adding = null;
    noteTour(button);
  }
  if (act === "exit") return exitDemo();
  if (act === "tour") { openTour(0); return; }
  if (act === "reset") return resetDemo();
  if (act === "filter") state.mesaFilter = button.dataset.filter;
  if (act === "area") state.areasOpen[button.dataset.area] = state.areasOpen[button.dataset.area] === false;
  if (act === "occupy") {
    state.seated[Number(button.dataset.id)] = true;
    save();
    render();
    return;
  }
  if (act === "mesa") { state.detail = Number(button.dataset.id); noteTour(button); render(); return; }
  if (act === "close-detail") state.detail = null;
  if (act === "open-client") { state.clientOpen = true; render(); $("cli-name")?.focus(); return; }
  if (act === "close-client") state.clientOpen = false;
  if (act === "create-client") return createClient();
  if (act === "free-client") { freeClient(button.dataset.id); render(); return; }
  if (act === "unjoin") unjoin(button.dataset.id);
  if (act === "add") {
    state.adding = Number(button.dataset.id);
    state.draft = [];
    state.addCat = t.allCats;
    state.productQuery = "";
    state.lastAdded = null;
    state.takeaway = false;
    noteTour(button);
  }
  if (act === "soon") return openSheet(t.fullProgram, `<p>${t.inFull}</p>`, closeSheet, t.gotIt);
  if (act === "takeaway-mode") state.takeaway = !state.takeaway;
  if (act === "discount") state.discount = !!button.querySelector("input")?.checked;
  if (act === "note-toggle") {
    const line = state.draft.find((item) => item.nombre === button.dataset.name);
    if (line) line.noteOpen = !line.noteOpen;
  }
  if (act === "item-done" || act === "takeaway") {
    const order = state.ordenes.find((item) => item.id === button.dataset.order);
    const line = order?.items.find((item) => item.id === button.dataset.id);
    const box = button.querySelector("input");
    if (line && box) {
      if (act === "item-done") line.delivered = box.checked;
      else line.takeaway = box.checked;
      if (order.items.every((item) => item.delivered)) order.status = "delivered";
      else if (order.status === "delivered") order.status = "pending";
    }
    save();
  }
  if (act === "drop-item") {
    const order = state.ordenes.find((item) => item.id === button.dataset.order);
    if (order) {
      const gone = order.items.find((item) => item.id === button.dataset.id);
      if (gone) moveStock(gone.nombre, gone.qty);
      order.items = order.items.filter((item) => item.id !== button.dataset.id);
      order.total = orderTotal(order);
      if (!order.items.length) state.ordenes = state.ordenes.filter((item) => item !== order);
    }
    save();
  }
  if (act === "drop-order") {
    const order = state.ordenes.find((item) => item.id === button.dataset.id);
    order?.items.forEach((item) => moveStock(item.nombre, item.qty));
    state.ordenes = state.ordenes.filter((item) => item.id !== button.dataset.id);
    save();
  }
  if (act === "deliver-all") {
    ordersFor(button.dataset.id).forEach((order) => {
      order.status = "delivered";
      order.items.forEach((item) => { item.delivered = true; });
    });
    save();
  }
  if (act === "close-add") { state.adding = null; state.draft = []; clearTimeout(addedTimer); state.lastAdded = null; }
  if (act === "cat") state.addCat = button.dataset.cat;
  if (act === "qty") {
    const line = state.draft.find((item) => item.nombre === button.dataset.name);
    if (line) {
      const dir = Number(button.dataset.dir) || 0;
      const product = state.productos.find((item) => item.nombre === line.nombre);
      if (dir > 0 && product && stockLeft(product) < 1) { render(); return; }
      line.qty += dir;
      if (line.qty < 1) state.draft = state.draft.filter((item) => item !== line);
    }
  }
  if (act === "pick") {
    const product = state.productos.find((item) => item.id === button.dataset.id);
    if (product && stockLeft(product) >= 1) {
      const line = state.draft.find((item) => item.nombre === product.nombre);
      if (line) line.qty += 1;
      else state.draft.push({ nombre: product.nombre, precio: product.precio, qty: 1, note: "" });
      state.lastAdded = product.id;
    }
    noteTour(button);
    render();
    requestAnimationFrame(scrollToAdded);
    clearTimeout(addedTimer);
    addedTimer = setTimeout(releaseAdded, 420);
    return;
  }
  if (act === "send") {
    sendDraft();
    noteTour(button);
  }
  if (act === "pay") {
    if (!$("tour").hidden && steps()[tourIndex]?.sel === '[data-tour="pay"]') {
      tourPaused = true;
      $("tour").hidden = true;
    }
    askPay(Number(button.dataset.id));
    return;
  }
  if (act === "deliver") {
    const order = state.ordenes.find((item) => item.id === button.dataset.id);
    const card = button.closest(".ticket");
    const finish = () => {
      if (order) { order.status = "delivered"; order.items.forEach((item) => { item.delivered = true; }); save(); }
      render();
    };
    if (card) {
      card.classList.add("leaving");
      setTimeout(finish, 320);
      return;
    }
    finish();
    return;
  }
  if (act === "admin") { state.admin = button.dataset.admin || null; noteTour(button); }
  if (act === "prod-tab") state.prodTab = button.dataset.tab;
  if (act === "inv-tab") state.invTab = button.dataset.tab;
  if (act === "stock") return askStock(button.dataset.id);
  if (act === "close-cash") { state.caja.open = false; save(); }
  if (act === "open-cash") return askOpenCash();
  if (act === "add-product") return askProduct(null);
  if (act === "edit-product") return askProduct(button.dataset.id);
  if (act === "add-cat") return askCategory();
  if (act === "del-cat") { state.categorias = state.categorias.filter((cat) => cat !== button.dataset.id); save(); }
  if (act === "emp-tab") state.empTab = button.dataset.tab;
  if (act === "add-emp") return askEmployee();
  if (act === "full-emp") {
    const what = button.dataset.what || t.employees;
    return openSheet(what, `<p>${esc(what)} ${t.fullActionInProgram} ${t.fullEmpDemo}</p>`, closeSheet, t.gotIt);
  }
  if (act === "calc-pay") { state.payroll = simulatedPayroll(); state.payOpen = ""; }
  if (act === "pay-detail") state.payOpen = state.payOpen === button.dataset.id ? "" : button.dataset.id;
  if (act === "pay-report" && state.payroll) {
    const lines = state.payroll.map((row) => `<p><strong>${esc(row.nombre)}</strong> · ${money(row.pagoTotal)}</p>`).join("");
    const total = state.payroll.reduce((sum, row) => sum + row.pagoTotal, 0);
    return openSheet(t.salaryReport, `<p>${t.period} ${esc(state.payStart)} ${t.toWord} ${esc(state.payEnd)}</p>${lines}<p><strong>${t.grandTotal} ${money(total)}</strong></p><p class="floor-note">${t.printReceiptFull}</p>`, closeSheet, t.gotIt);
  }
  if (act === "toggle-emp") {
    const person = state.empleados.find((item) => item.id === button.dataset.id);
    if (person) { person.activo = !person.activo; save(); }
  }
  if (act === "add-coupon") return askCoupon();
  if (act === "report") state.report = button.dataset.report;
  if (act === "report-group") state.reportGroup = button.dataset.group;
  if (act === "report-apply") {
    const start = $("report-start")?.value;
    const end = $("report-end")?.value;
    if (start) state.reportStart = start;
    if (end) state.reportEnd = end;
    if (state.reportStart > state.reportEnd) [state.reportStart, state.reportEnd] = [state.reportEnd, state.reportStart];
  }
  if (act === "report-today") {
    const today = dayKey(new Date());
    state.reportStart = today;
    state.reportEnd = today;
  }
  if (act === "report-condense") state.reportCondensed = !state.reportCondensed;
  if (act === "report-sort") {
    const key = button.dataset.key;
    if (state.reportSort?.key === key) state.reportSort.dir = state.reportSort.dir === "asc" ? "desc" : "asc";
    else state.reportSort = { key, dir: key === "name" ? "asc" : "desc" };
  }
  if (act === "sale-detail") state.reportSale = state.reportSale === button.dataset.id ? "" : button.dataset.id;
  if (act === "export") return openSheet(t.exportTitle, `<p>${t.exportBody}</p>`, closeSheet, t.gotIt);
  render();
}
function onChange(event) {
  if (event.target.id !== "gasto-emp") return;
  state.gastoEmp = event.target.value;
  render();
}
function onInput(event) {
  if (event.target.classList.contains("line-note")) {
    const line = state.draft.find((item) => item.nombre === event.target.dataset.name);
    if (line) line.note = event.target.value;
    return;
  }
  if (event.target.id === "note") state.note = event.target.value;
  if (event.target.id !== "mesa-q" && event.target.id !== "product-q") return;
  const field = event.target;
  const start = field.selectionStart;
  if (field.id === "mesa-q") state.mesaQuery = field.value;
  else state.productQuery = field.value;
  render();
  const next = document.getElementById(field.id);
  if (next) {
    next.focus();
    if (start != null) next.setSelectionRange(start, start);
  }
}

function askOpenCash() {
  openSheet(t.openCashTitle, `<label class="field">${t.openingFloat}<input id="opening" class="qty" type="number" min="0" value="800" /></label>`, () => {
    state.caja = { open: true, opening: Math.max(0, Number($("opening").value) || 0) };
    save();
    closeSheet();
    render();
  }, t.open);
}
function askProduct(id) {
  const product = id ? state.productos.find((item) => item.id === id) : { nombre: "", categoria: state.categorias[0] || t.defaultCategory, precio: 0 };
  if (!product) return;
  openSheet(id ? t.editProduct : t.addProduct, `
    <label class="field">${t.name}<input id="pn" value="${esc(product.nombre)}" /></label>
    <label class="field">${t.category}<input id="pc" value="${esc(product.categoria)}" /></label>
    <label class="field">${t.priceField}<input id="pp" type="number" min="0" value="${product.precio}" /></label>
  `, () => {
    const nombre = $("pn").value.trim();
    if (!nombre) return;
    const next = { nombre, categoria: $("pc").value.trim() || t.defaultCategory, precio: Math.max(0, Number($("pp").value) || 0) };
    if (!state.categorias.includes(next.categoria)) state.categorias.push(next.categoria);
    if (id) Object.assign(product, next);
    else state.productos.unshift({ id: uid("p"), ...next });
    save();
    closeSheet();
    render();
  }, t.save);
}
function askCategory() {
  openSheet(t.addCategory, `<label class="field">${t.name}<input id="cn" /></label>`, () => {
    const nombre = $("cn").value.trim();
    if (!nombre || state.categorias.includes(nombre)) return;
    state.categorias.push(nombre);
    save();
    closeSheet();
    render();
  }, t.save);
}
function askStock(id) {
  const product = state.productos.find((item) => item.id === id);
  if (!product) return;
  openSheet(`${t.stockOf} ${product.nombre}`, `
    <label class="field">${t.available}<input id="stk" type="number" min="0" value="${product.stock}" /></label>
    <label class="field">${t.minimum}<input id="stm" type="number" min="0" value="${product.minimo}" /></label>
  `, () => {
    product.stock = Math.max(0, Number($("stk").value) || 0);
    product.minimo = Math.max(0, Number($("stm").value) || 0);
    save();
    closeSheet();
    render();
  }, t.save);
}
function askEmployee() {
  openSheet(t.addEmployee, `
    <label class="field">${t.name}<input id="en" /></label>
    <label class="field">${t.roleLbl}<input id="er" value="${t.defaultRole}" /></label>
    <label class="field">${t.salary}<input id="es" type="number" min="0" value="8000" /></label>
    <label class="field">${t.salaryType}<select id="et"><option value="mensual">${t.monthly}</option><option value="diario">${t.perDay}</option></select></label>
  `, () => {
    const nombre = $("en").value.trim();
    if (!nombre) return;
    state.empleados.push({ id: uid("e"), nombre, rol: $("er").value.trim() || t.defaultRole, activo: true, salario: Math.max(0, Number($("es").value) || 0), tipoSalario: $("et").value === "diario" ? "diario" : "mensual" });
    save();
    closeSheet();
    render();
  }, t.save);
}
function askCoupon() {
  openSheet(t.createCoupon, `
    <label class="field">${t.couponCode}<input id="cc" placeholder="${t.couponPh}" /></label>
    <label class="field">${t.discountType}<select id="ct"><option value="porcentaje">${t.percent}</option><option value="fijo">${t.fixedAmount}</option></select></label>
    <label class="field">${t.value}<input id="cv" type="number" min="1" value="10" /></label>
  `, () => {
    const codigo = $("cc").value.trim().toUpperCase();
    if (!codigo) return;
    state.cupones.unshift({ codigo, tipo: $("ct").value, valor: Math.max(1, Number($("cv").value) || 1), usado: false });
    save();
    closeSheet();
    render();
  }, t.create);
}

function openSheet(title, html, onOk, okLabel) {
  $("sheet-title").textContent = title;
  $("sheet-body").innerHTML = html;
  $("sheet-ok").textContent = okLabel || t.accept;
  sheetOk = onOk;
  $("sheet").hidden = false;
  $("sheet-ok").onclick = () => { if (sheetOk() === false) return; };
}
function closeSheet() { $("sheet").hidden = true; }

function ensureTourMesa() {
  const id = hostOf(1);
  state.seated[id] = true;
  delete state.billing[id];
  if (ordersFor(id).length) return;
  const product = state.productos.find((item) => stockLeft(item) >= 1) || state.productos[0];
  if (!product) return;
  const numero = state.ordenes.reduce((max, order) => Math.max(max, Number(order.numero) || 0), 0) + 1;
  state.ordenes.unshift({
    id: uid("o"),
    numero,
    mesaId: id,
    status: "pending",
    createdAt: new Date().toISOString(),
    items: [{ id: uid("i"), nombre: product.nombre, precio: product.precio, qty: 1, note: "", delivered: false, takeaway: false }],
  });
  moveStock(product.nombre, -1);
}
function goCash() {
  state.view = "admin";
  state.admin = "caja";
  state.detail = null;
  state.adding = null;
  state.clientOpen = false;
  if (!state.caja.open) state.caja.open = true;
  closeSheet();
}
const steps = () => [
  {
    sel: '[data-tour="mesa"]',
    title: t.tourMesaTitle,
    text: t.tourMesaText,
    prep() {
      state.view = "mesas";
      state.detail = null;
      state.adding = null;
      state.admin = null;
      state.clientOpen = false;
      state.mesaFilter = "all";
      state.mesaQuery = "";
      closeSheet();
    },
  },
  {
    sel: '[data-tour="add"]',
    title: t.tourAddTitle,
    text: t.tourAddText,
    prep() {
      state.view = "mesas";
      state.admin = null;
      state.adding = null;
      state.detail = hostOf(1);
      state.mesaFilter = "all";
      closeSheet();
    },
  },
  {
    sel: '[data-tour="product"]',
    title: t.tourProductTitle,
    text: t.tourProductText,
    prep() {
      state.view = "mesas";
      state.detail = hostOf(1);
      state.adding = hostOf(1);
      state.draft = [];
      state.addCat = t.allCats;
      state.productQuery = "";
      state.lastAdded = null;
      state.takeaway = false;
      closeSheet();
    },
  },
  {
    sel: '[data-tour="send"]',
    title: t.tourSendTitle,
    text: t.tourSendText,
    prep() {
      state.view = "mesas";
      state.detail = hostOf(1);
      state.adding = hostOf(1);
      if (!state.draft.length) {
        const product = state.productos.find((item) => stockLeft(item) >= 1) || state.productos[0];
        if (product) state.draft = [{ nombre: product.nombre, precio: product.precio, qty: 1, note: "" }];
      }
      closeSheet();
    },
  },
  {
    sel: '[data-tour="pay"]',
    title: t.tourPayTitle,
    text: t.tourPayText,
    prep() {
      ensureTourMesa();
      state.view = "mesas";
      state.adding = null;
      state.detail = hostOf(1);
      state.mesaFilter = "all";
      closeSheet();
    },
  },
  {
    sel: '[data-tour="admin"]',
    title: t.tourAdminTitle,
    text: matchMedia("(max-width: 1099px)").matches ? t.tourAdminTextMobile : t.tourAdminTextDesktop,
    prep() {
      state.view = "mesas";
      state.admin = null;
      state.detail = null;
      state.adding = null;
      closeSheet();
    },
  },
  {
    sel: '[data-tour="caja"]',
    title: t.tourCajaTitle,
    text: t.tourCajaText,
    prep() {
      state.view = "admin";
      state.admin = null;
      state.detail = null;
      state.adding = null;
      closeSheet();
    },
  },
  {
    sel: '[data-tour="cash-title"]',
    next: true,
    title: t.tourCashTitle,
    text: t.tourCashText,
    prep: goCash,
  },
  {
    sel: '[data-tour="cash-sales"]',
    next: true,
    title: t.tourSalesTitle,
    text: t.tourSalesText,
    prep: goCash,
  },
  {
    sel: '[data-tour="cash-nio"]',
    next: true,
    title: t.tourNioTitle,
    text: t.tourNioText,
    prep: goCash,
  },
  {
    sel: '[data-tour="cash-usd"]',
    next: true,
    title: t.tourUsdTitle,
    text: t.tourUsdText,
    prep: goCash,
  },
  {
    sel: '[data-tour="cash-transfer"]',
    next: true,
    title: t.tourTransferTitle,
    text: t.tourTransferText,
    prep: goCash,
  },
  {
    sel: '[data-tour="cash-card-pay"]',
    next: true,
    title: t.tourCardTitle,
    text: t.tourCardText,
    prep: goCash,
  },
  {
    sel: '[data-tour="cash-total"]',
    next: true,
    title: t.tourTotalTitle,
    text: t.tourTotalText,
    prep: goCash,
  },
  {
    sel: '[data-tour="cash-floor"]',
    next: true,
    title: t.tourFloorTitle,
    text: t.tourFloorText,
    prep: goCash,
  },
  {
    sel: '[data-tour="cash-open"]',
    next: true,
    title: t.tourOpenTitle,
    text: t.tourOpenText,
    prep: goCash,
  },
  {
    sel: '[data-tour="cash-expect-nio"]',
    next: true,
    title: t.tourExpectNioTitle,
    text: t.tourExpectNioText,
    prep: goCash,
  },
  {
    sel: '[data-tour="cash-expect-usd"]',
    next: true,
    title: t.tourExpectUsdTitle,
    text: t.tourExpectUsdText,
    prep: goCash,
  },
  {
    sel: '[data-tour="cash-close"]',
    next: true,
    title: t.tourDoneTitle,
    text: t.tourDoneText,
    prep: goCash,
  },
];
function tourTarget(sel) {
  return [...document.querySelectorAll(sel)].find((node) => {
    const rects = node.getClientRects();
    if (!rects.length) return false;
    const style = getComputedStyle(node);
    return style.display !== "none" && style.visibility !== "hidden" && style.opacity !== "0";
  }) || null;
}
function openTour(index) {
  if (index >= steps().length) return closeTour();
  tourPaused = false;
  const step = steps()[index];
  tourIndex = index;
  if (step.prep) step.prep();
  render();
  const target = tourTarget(step.sel);
  if (!target) return openTour(index + 1);
  $("tour-step").textContent = `${index + 1} / ${steps().length}`;
  $("tour-title").textContent = step.title;
  $("tour-text").textContent = step.text;
  $("tour-next").hidden = !step.next;
  $("tour-next").textContent = index === steps().length - 1 ? t.endTour : t.continue;
  $("tour").hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(placeCoach));
}
function placeCoach() {
  const step = steps()[tourIndex];
  const element = step && tourTarget(step.sel);
  if (!element || $("tour").hidden) return;
  const mobile = matchMedia("(max-width: 1099px)").matches;
  element.scrollIntoView({ block: mobile ? "center" : "nearest", inline: "nearest" });
  const rect = element.getBoundingClientRect();
  const pad = 6;
  const x = Math.max(0, rect.left - pad);
  const y = Math.max(0, rect.top - pad);
  const w = Math.min(window.innerWidth - x, rect.width + pad * 2);
  const h = Math.min(window.innerHeight - y, rect.height + pad * 2);
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const dock = document.querySelector(".dock");
  const dockH = mobile && dock && getComputedStyle(dock).display !== "none" ? dock.getBoundingClientRect().height : 0;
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
  const cardW = card.offsetWidth || 320;
  const cardH = card.offsetHeight || 150;
  const gap = 12;
  const floor = vh - dockH - 8;
  const spots = mobile
    ? [
        { left: 8, top: Math.max(8, y - cardH - gap) },
        { left: 8, top: Math.min(floor - cardH, y + h + gap) },
        { left: Math.max(8, vw - cardW - 8), top: Math.max(8, y - cardH - gap) },
        { left: 8, top: 8 },
        { left: 8, top: Math.max(8, floor - cardH) },
      ]
    : [
        { left: x, top: y + h + gap },
        { left: x, top: y - cardH - gap },
        { left: x + w + gap, top: y },
        { left: x - cardW - gap, top: y },
        { left: 8, top: Math.max(8, floor - cardH) },
      ];
  const onScreen = (spot) => spot.left >= 8 && spot.top >= 8 && spot.left + cardW <= vw - 8 && spot.top + cardH <= floor;
  const clear = (spot) => spot.left + cardW < x - 4 || spot.left > x + w + 4 || spot.top + cardH < y - 4 || spot.top > y + h + 4;
  const spot = spots.find((item) => onScreen(item) && clear(item)) || spots.find(onScreen) || { left: 8, top: 8 };
  card.style.top = spot.top + "px";
  card.style.left = Math.max(8, Math.min(spot.left, vw - cardW - 8)) + "px";
}
function box(id, left, top, width, height) {
  const element = $(id);
  element.style.left = left + "px";
  element.style.top = top + "px";
  element.style.width = Math.max(0, width) + "px";
  element.style.height = Math.max(0, height) + "px";
}
function noteTour(node) {
  if ($("tour").hidden || tourPaused || !node) return;
  const step = steps()[tourIndex];
  if (!step || step.next) return;
  if (node.closest(step.sel) || (step.sel && tourTarget(step.sel) === node)) openTour(tourIndex + 1);
}
function closeTour() {
  $("tour").hidden = true;
  $("tour-next").hidden = true;
  tourPaused = false;
  if (!preview) localStorage.setItem(KEY + ":tour", "1");
}

async function resetDemo() {
  localStorage.removeItem(KEY);
  const data = await fetch(DATA_URL).then((response) => response.json());
  applyData(data);
  state.view = "mesas";
  state.admin = null;
  state.detail = null;
  state.adding = null;
  state.draft = [];
  save();
  render();
}

async function boot() {
  if (!preview) rememberOrigin();
  document.documentElement.lang = lang;
  $("sheet-cancel").textContent = t.cancel;
  $("tour-skip").textContent = t.skipTour;
  const data = await fetch(DATA_URL).then((response) => response.json());
  const saved = preview ? null : loadSaved();
  applyData(saved || data);
  $("app").addEventListener("click", onClick);
  $("app").addEventListener("input", onInput);
  $("app").addEventListener("change", onChange);
  $("sheet-cancel").addEventListener("click", () => {
    closeSheet();
    if (tourPaused) {
      tourPaused = false;
      $("tour").hidden = false;
      requestAnimationFrame(placeCoach);
    }
  });
  $("tour-skip").addEventListener("click", closeTour);
  $("tour-next").addEventListener("click", () => {
    if ($("tour").hidden || tourPaused) return;
    const step = steps()[tourIndex];
    if (step?.next) openTour(tourIndex + 1);
  });
  window.addEventListener("resize", () => { if (!$("tour").hidden) placeCoach(); });
  window.addEventListener("scroll", () => { if (!$("tour").hidden) placeCoach(); }, true);
  matchMedia("(max-width: 639px)").addEventListener("change", () => render());
  render();
  if (!preview && !localStorage.getItem(KEY + ":tour")) openTour(0);
}

boot();
