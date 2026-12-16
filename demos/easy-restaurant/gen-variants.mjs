import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "../../public/demos/easy-restaurant");
const htmlTpl = fs.readFileSync(path.join(root, "index.html"), "utf8");

const shared = {
  joined: { 8: 3 },
  billing: [5],
  asistencias: [
    { empleadoId: "e1", dia: 1, entrada: "08:00", salida: "16:00", horas: 8, extras: 0, descuento: 0 },
    { empleadoId: "e1", dia: 2, entrada: "08:00", salida: "17:00", horas: 8, extras: 1, descuento: 0 },
    { empleadoId: "e1", dia: 3, libre: true },
    { empleadoId: "e1", dia: 4, entrada: "08:00", salida: "16:00", horas: 8, extras: 0, descuento: 0, feriado: true },
    { empleadoId: "e1", dia: 6, entrada: "08:15", salida: "16:00", horas: 7.75, extras: 0, descuento: 0.25 },
    { empleadoId: "e1", dia: 10, entrada: "08:00", salida: "16:30", horas: 8, extras: 0.5, descuento: 0 },
    { empleadoId: "e2", dia: 1, entrada: "07:00", salida: "15:00", horas: 8, extras: 0, descuento: 0 },
    { empleadoId: "e2", dia: 2, entrada: "07:00", salida: "18:00", horas: 8, extras: 2, descuento: 0 },
    { empleadoId: "e2", dia: 4, entrada: "07:00", salida: "15:00", horas: 8, extras: 0, descuento: 0 },
    { empleadoId: "e2", dia: 7, libre: true },
    { empleadoId: "e2", dia: 8, entrada: "07:00", salida: "15:00", horas: 8, extras: 0, descuento: 0, feriado: true },
    { empleadoId: "e2", dia: 11, entrada: "07:20", salida: "15:00", horas: 7.67, extras: 0, descuento: 0.33 },
    { empleadoId: "e3", dia: 1, entrada: "09:00", salida: "17:00", horas: 8, extras: 0, descuento: 0 },
    { empleadoId: "e3", dia: 2, entrada: "09:00", salida: "18:00", horas: 8, extras: 1, descuento: 0 },
    { empleadoId: "e3", dia: 3, entrada: "09:00", salida: "17:00", horas: 8, extras: 0, descuento: 0 },
    { empleadoId: "e3", dia: 6, libre: true },
    { empleadoId: "e3", dia: 9, entrada: "09:00", salida: "17:00", horas: 8, extras: 0, descuento: 0 },
    { empleadoId: "e3", dia: 12, entrada: "09:00", salida: "17:00", horas: 8, extras: 0, descuento: 0, feriado: true },
  ],
  gastosEmpleado: [
    { empleadoId: "e1", dia: 2, descripcion: "Adelanto de salario", monto: 800 },
    { empleadoId: "e1", dia: 6, descripcion: "Uniforme", monto: 180 },
    { empleadoId: "e2", dia: 4, descripcion: "Adelanto de salario", monto: 1200 },
    { empleadoId: "e2", dia: 8, descripcion: "Almuerzo", monto: 150 },
    { empleadoId: "e3", dia: 3, descripcion: "Adelanto de salario", monto: 400 },
    { empleadoId: "e3", dia: 9, descripcion: "Transporte", monto: 80 },
  ],
  cupones: [{ codigo: "MESA10", tipo: "porcentaje", valor: 10, usado: false }],
  caja: { open: true, opening: 800 },
};

function pack(area, roles, categorias, productos, ordenes, ventas) {
  return {
    mesas: Array.from({ length: 8 }, (_, i) => ({ id: i + 1, number: i + 1, area })),
    joined: shared.joined,
    billing: shared.billing,
    categorias,
    productos,
    empleados: [
      { id: "e1", nombre: "Ana", rol: roles[0], activo: true, salario: 9000, tipoSalario: "mensual" },
      { id: "e2", nombre: "Luis", rol: roles[1], activo: true, salario: 11000, tipoSalario: "mensual" },
      { id: "e3", nombre: "María", rol: roles[2], activo: true, salario: 450, tipoSalario: "diario" },
    ],
    asistencias: shared.asistencias,
    gastosEmpleado: shared.gastosEmpleado,
    cupones: shared.cupones,
    ordenes,
    ventas,
    caja: shared.caja,
  };
}

const variants = {
  cafeteria: {
    title: "Cafetería",
    letter: "CF",
    exit: "/es/sistema-para-cafeteria/",
    data: pack(
      "Salón",
      ["Mesera", "Barista", "Caja"],
      ["Café", "Desayuno", "Repostería", "Bebida"],
      [
        { id: "p1", nombre: "Café americano", categoria: "Café", precio: 45, stock: 40, minimo: 10, costo: 12 },
        { id: "p2", nombre: "Capuchino", categoria: "Café", precio: 65, stock: 28, minimo: 8, costo: 18 },
        { id: "p3", nombre: "Latte", categoria: "Café", precio: 70, stock: 22, minimo: 8, costo: 20 },
        { id: "p4", nombre: "Espresso", categoria: "Café", precio: 40, stock: 35, minimo: 10, costo: 10 },
        { id: "p5", nombre: "Desayuno típico", categoria: "Desayuno", precio: 120, stock: 18, minimo: 6, costo: 45 },
        { id: "p6", nombre: "Tostadas con huevo", categoria: "Desayuno", precio: 85, stock: 20, minimo: 6, costo: 30 },
        { id: "p7", nombre: "Omelette", categoria: "Desayuno", precio: 95, stock: 14, minimo: 5, costo: 35 },
        { id: "p8", nombre: "Croissant", categoria: "Repostería", precio: 55, stock: 16, minimo: 6, costo: 20 },
        { id: "p9", nombre: "Brownie", categoria: "Repostería", precio: 60, stock: 12, minimo: 4, costo: 22 },
        { id: "p10", nombre: "Cheesecake", categoria: "Repostería", precio: 90, stock: 8, minimo: 4, costo: 35 },
        { id: "p11", nombre: "Jugo natural", categoria: "Bebida", precio: 50, stock: 24, minimo: 8, costo: 18 },
        { id: "p12", nombre: "Té chai", categoria: "Bebida", precio: 48, stock: 0, minimo: 6, costo: 15 },
      ],
      [
        { id: "o1", mesaId: 1, status: "pending", items: [
          { id: "i1", nombre: "Capuchino", precio: 65, qty: 2, note: "", delivered: false },
          { id: "i2", nombre: "Croissant", precio: 55, qty: 1, note: "", delivered: true },
        ] },
        { id: "o2", mesaId: 3, status: "pending", items: [
          { id: "i3", nombre: "Desayuno típico", precio: 120, qty: 1, note: "Sin cebolla", delivered: false },
        ] },
        { id: "o3", mesaId: 8, status: "delivered", items: [
          { id: "i4", nombre: "Latte", precio: 70, qty: 2, note: "", delivered: true },
        ] },
        { id: "o4", mesaId: 5, status: "delivered", items: [
          { id: "i5", nombre: "Cheesecake", precio: 90, qty: 1, note: "", delivered: true },
          { id: "i6", nombre: "Café americano", precio: 45, qty: 1, note: "", delivered: true },
        ] },
      ],
      [
        { id: "v1", mesa: 2, total: 130, metodo: "Efectivo", desc: "Capuchino, Croissant", items: [{ nombre: "Capuchino", precio: 65, qty: 1 }, { nombre: "Croissant", precio: 55, qty: 1 }] },
        { id: "v2", mesa: 4, total: 120, metodo: "Tarjeta", desc: "Desayuno típico", items: [{ nombre: "Desayuno típico", precio: 120, qty: 1 }] },
        { id: "v3", dias: 1, mesa: 1, total: 185, metodo: "Efectivo", items: [{ nombre: "Latte", precio: 70, qty: 1 }, { nombre: "Brownie", precio: 60, qty: 1 }, { nombre: "Café americano", precio: 45, qty: 1 }] },
        { id: "v4", dias: 3, mesa: 6, total: 160, metodo: "Transferencia", items: [{ nombre: "Omelette", precio: 95, qty: 1 }, { nombre: "Capuchino", precio: 65, qty: 1 }] },
        { id: "v5", dias: 6, mesa: 3, total: 180, metodo: "Tarjeta", items: [{ nombre: "Cheesecake", precio: 90, qty: 2 }] },
        { id: "v6", dias: 9, mesa: 5, total: 215, metodo: "Efectivo", items: [{ nombre: "Desayuno típico", precio: 120, qty: 1 }, { nombre: "Jugo natural", precio: 50, qty: 1 }, { nombre: "Café americano", precio: 45, qty: 1 }] },
        { id: "v7", dias: 12, mesa: 2, total: 70, metodo: "Tarjeta", items: [{ nombre: "Latte", precio: 70, qty: 1 }] },
        { id: "v8", dias: 16, mesa: 7, total: 205, metodo: "Efectivo", items: [{ nombre: "Tostadas con huevo", precio: 85, qty: 1 }, { nombre: "Capuchino", precio: 65, qty: 1 }, { nombre: "Croissant", precio: 55, qty: 1 }] },
        { id: "v9", dias: 20, mesa: 4, total: 150, metodo: "Transferencia", items: [{ nombre: "Brownie", precio: 60, qty: 1 }, { nombre: "Cheesecake", precio: 90, qty: 1 }] },
        { id: "v10", dias: 24, mesa: 1, total: 240, metodo: "Tarjeta", items: [{ nombre: "Desayuno típico", precio: 120, qty: 2 }] },
        { id: "v11", dias: 28, mesa: 3, total: 65, metodo: "Efectivo", items: [{ nombre: "Capuchino", precio: 65, qty: 1 }] },
      ],
    ),
  },
  bar: {
    title: "Bar",
    letter: "BR",
    exit: "/es/sistema-para-bar/",
    data: pack(
      "Barra",
      ["Mesera", "Bartender", "Caja"],
      ["Entrada", "Trago", "Cerveza", "Snack"],
      [
        { id: "p1", nombre: "Nachos", categoria: "Entrada", precio: 180, stock: 20, minimo: 6, costo: 70 },
        { id: "p2", nombre: "Alitas BBQ", categoria: "Entrada", precio: 160, stock: 16, minimo: 5, costo: 65 },
        { id: "p3", nombre: "Mojito", categoria: "Trago", precio: 120, stock: 30, minimo: 8, costo: 35 },
        { id: "p4", nombre: "Cuba libre", categoria: "Trago", precio: 110, stock: 28, minimo: 8, costo: 32 },
        { id: "p5", nombre: "Piña colada", categoria: "Trago", precio: 130, stock: 18, minimo: 6, costo: 40 },
        { id: "p6", nombre: "Gin tonic", categoria: "Trago", precio: 140, stock: 0, minimo: 6, costo: 45 },
        { id: "p7", nombre: "Cerveza nacional", categoria: "Cerveza", precio: 60, stock: 48, minimo: 12, costo: 28 },
        { id: "p8", nombre: "Cerveza importada", categoria: "Cerveza", precio: 90, stock: 24, minimo: 8, costo: 45 },
        { id: "p9", nombre: "Michelada", categoria: "Cerveza", precio: 75, stock: 22, minimo: 8, costo: 30 },
        { id: "p10", nombre: "Tequeños", categoria: "Snack", precio: 100, stock: 15, minimo: 5, costo: 40 },
        { id: "p11", nombre: "Papas fritas", categoria: "Snack", precio: 70, stock: 25, minimo: 8, costo: 22 },
        { id: "p12", nombre: "Agua", categoria: "Snack", precio: 25, stock: 40, minimo: 12, costo: 8 },
      ],
      [
        { id: "o1", mesaId: 1, status: "pending", items: [
          { id: "i1", nombre: "Mojito", precio: 120, qty: 2, note: "", delivered: false },
          { id: "i2", nombre: "Nachos", precio: 180, qty: 1, note: "", delivered: true },
        ] },
        { id: "o2", mesaId: 3, status: "pending", items: [
          { id: "i3", nombre: "Cerveza nacional", precio: 60, qty: 4, note: "Bien frías", delivered: false },
        ] },
        { id: "o3", mesaId: 8, status: "delivered", items: [
          { id: "i4", nombre: "Cuba libre", precio: 110, qty: 2, note: "", delivered: true },
        ] },
        { id: "o4", mesaId: 5, status: "delivered", items: [
          { id: "i5", nombre: "Alitas BBQ", precio: 160, qty: 1, note: "", delivered: true },
          { id: "i6", nombre: "Michelada", precio: 75, qty: 2, note: "", delivered: true },
        ] },
      ],
      [
        { id: "v1", mesa: 2, total: 240, metodo: "Efectivo", desc: "Mojito x2", items: [{ nombre: "Mojito", precio: 120, qty: 2 }] },
        { id: "v2", mesa: 4, total: 180, metodo: "Tarjeta", desc: "Nachos", items: [{ nombre: "Nachos", precio: 180, qty: 1 }] },
        { id: "v3", dias: 1, mesa: 1, total: 300, metodo: "Efectivo", items: [{ nombre: "Cerveza nacional", precio: 60, qty: 5 }] },
        { id: "v4", dias: 3, mesa: 6, total: 240, metodo: "Transferencia", items: [{ nombre: "Piña colada", precio: 130, qty: 1 }, { nombre: "Cuba libre", precio: 110, qty: 1 }] },
        { id: "v5", dias: 6, mesa: 3, total: 320, metodo: "Tarjeta", items: [{ nombre: "Alitas BBQ", precio: 160, qty: 2 }] },
        { id: "v6", dias: 9, mesa: 5, total: 280, metodo: "Efectivo", items: [{ nombre: "Nachos", precio: 180, qty: 1 }, { nombre: "Tequeños", precio: 100, qty: 1 }] },
        { id: "v7", dias: 12, mesa: 2, total: 90, metodo: "Tarjeta", items: [{ nombre: "Cerveza importada", precio: 90, qty: 1 }] },
        { id: "v8", dias: 16, mesa: 7, total: 370, metodo: "Efectivo", items: [{ nombre: "Mojito", precio: 120, qty: 2 }, { nombre: "Papas fritas", precio: 70, qty: 1 }, { nombre: "Cerveza nacional", precio: 60, qty: 1 }] },
        { id: "v9", dias: 20, mesa: 4, total: 220, metodo: "Transferencia", items: [{ nombre: "Cuba libre", precio: 110, qty: 2 }] },
        { id: "v10", dias: 24, mesa: 1, total: 390, metodo: "Tarjeta", items: [{ nombre: "Piña colada", precio: 130, qty: 3 }] },
        { id: "v11", dias: 28, mesa: 3, total: 160, metodo: "Efectivo", items: [{ nombre: "Alitas BBQ", precio: 160, qty: 1 }] },
      ],
    ),
  },
  pizzeria: {
    title: "Pizzería",
    letter: "PZ",
    exit: "/es/sistema-para-pizzeria/",
    data: pack(
      "Salón",
      ["Mesera", "Cocina", "Caja"],
      ["Pizza", "Extra", "Bebida", "Postre"],
      [
        { id: "p1", nombre: "Pizza margarita", categoria: "Pizza", precio: 220, stock: 20, minimo: 6, costo: 80 },
        { id: "p2", nombre: "Pizza pepperoni", categoria: "Pizza", precio: 260, stock: 18, minimo: 6, costo: 95 },
        { id: "p3", nombre: "Pizza hawaiana", categoria: "Pizza", precio: 250, stock: 14, minimo: 5, costo: 90 },
        { id: "p4", nombre: "Pizza suprema", categoria: "Pizza", precio: 290, stock: 12, minimo: 4, costo: 110 },
        { id: "p5", nombre: "Pizza personal", categoria: "Pizza", precio: 150, stock: 25, minimo: 8, costo: 55 },
        { id: "p6", nombre: "Pizza vegetariana", categoria: "Pizza", precio: 240, stock: 0, minimo: 5, costo: 85 },
        { id: "p7", nombre: "Extra queso", categoria: "Extra", precio: 40, stock: 40, minimo: 10, costo: 15 },
        { id: "p8", nombre: "Extra pepperoni", categoria: "Extra", precio: 50, stock: 30, minimo: 8, costo: 20 },
        { id: "p9", nombre: "Refresco", categoria: "Bebida", precio: 40, stock: 48, minimo: 12, costo: 12 },
        { id: "p10", nombre: "Agua", categoria: "Bebida", precio: 25, stock: 50, minimo: 12, costo: 8 },
        { id: "p11", nombre: "Cerveza", categoria: "Bebida", precio: 60, stock: 24, minimo: 8, costo: 28 },
        { id: "p12", nombre: "Brownie", categoria: "Postre", precio: 70, stock: 10, minimo: 4, costo: 25 },
      ],
      [
        { id: "o1", mesaId: 1, status: "pending", items: [
          { id: "i1", nombre: "Pizza pepperoni", precio: 260, qty: 1, note: "", delivered: false },
          { id: "i2", nombre: "Refresco", precio: 40, qty: 2, note: "", delivered: true },
        ] },
        { id: "o2", mesaId: 3, status: "pending", items: [
          { id: "i3", nombre: "Pizza suprema", precio: 290, qty: 1, note: "Bien cocida", delivered: false },
        ] },
        { id: "o3", mesaId: 8, status: "delivered", items: [
          { id: "i4", nombre: "Pizza personal", precio: 150, qty: 2, note: "", delivered: true },
        ] },
        { id: "o4", mesaId: 5, status: "delivered", items: [
          { id: "i5", nombre: "Pizza hawaiana", precio: 250, qty: 1, note: "", delivered: true },
          { id: "i6", nombre: "Cerveza", precio: 60, qty: 1, note: "", delivered: true },
        ] },
      ],
      [
        { id: "v1", mesa: 2, total: 300, metodo: "Efectivo", desc: "Pizza margarita, Refresco x2", items: [{ nombre: "Pizza margarita", precio: 220, qty: 1 }, { nombre: "Refresco", precio: 40, qty: 2 }] },
        { id: "v2", mesa: 4, total: 260, metodo: "Tarjeta", desc: "Pizza pepperoni", items: [{ nombre: "Pizza pepperoni", precio: 260, qty: 1 }] },
        { id: "v3", dias: 1, mesa: 1, total: 340, metodo: "Efectivo", items: [{ nombre: "Pizza personal", precio: 150, qty: 2 }, { nombre: "Refresco", precio: 40, qty: 1 }] },
        { id: "v4", dias: 3, mesa: 6, total: 350, metodo: "Transferencia", items: [{ nombre: "Pizza hawaiana", precio: 250, qty: 1 }, { nombre: "Extra queso", precio: 40, qty: 1 }, { nombre: "Cerveza", precio: 60, qty: 1 }] },
        { id: "v5", dias: 6, mesa: 3, total: 580, metodo: "Tarjeta", items: [{ nombre: "Pizza suprema", precio: 290, qty: 2 }] },
        { id: "v6", dias: 9, mesa: 5, total: 295, metodo: "Efectivo", items: [{ nombre: "Pizza margarita", precio: 220, qty: 1 }, { nombre: "Extra pepperoni", precio: 50, qty: 1 }, { nombre: "Agua", precio: 25, qty: 1 }] },
        { id: "v7", dias: 12, mesa: 2, total: 150, metodo: "Tarjeta", items: [{ nombre: "Pizza personal", precio: 150, qty: 1 }] },
        { id: "v8", dias: 16, mesa: 7, total: 480, metodo: "Efectivo", items: [{ nombre: "Pizza pepperoni", precio: 260, qty: 1 }, { nombre: "Pizza margarita", precio: 220, qty: 1 }] },
        { id: "v9", dias: 20, mesa: 4, total: 110, metodo: "Transferencia", items: [{ nombre: "Brownie", precio: 70, qty: 1 }, { nombre: "Refresco", precio: 40, qty: 1 }] },
        { id: "v10", dias: 24, mesa: 1, total: 560, metodo: "Tarjeta", items: [{ nombre: "Pizza pepperoni", precio: 260, qty: 2 }, { nombre: "Refresco", precio: 40, qty: 1 }] },
        { id: "v11", dias: 28, mesa: 3, total: 290, metodo: "Efectivo", items: [{ nombre: "Pizza suprema", precio: 290, qty: 1 }] },
      ],
    ),
  },
  panaderia: {
    title: "Panadería",
    letter: "PN",
    exit: "/es/sistema-para-panaderia/",
    data: pack(
      "Mostrador",
      ["Mostrador", "Horneo", "Caja"],
      ["Pan", "Pastelería", "Bebida", "Combo"],
      [
        { id: "p1", nombre: "Baguette", categoria: "Pan", precio: 35, stock: 40, minimo: 12, costo: 12 },
        { id: "p2", nombre: "Pan dulce", categoria: "Pan", precio: 15, stock: 60, minimo: 20, costo: 5 },
        { id: "p3", nombre: "Concha", categoria: "Pan", precio: 20, stock: 48, minimo: 15, costo: 7 },
        { id: "p4", nombre: "Rosquilla", categoria: "Pan", precio: 25, stock: 36, minimo: 12, costo: 8 },
        { id: "p5", nombre: "Queque", categoria: "Pastelería", precio: 180, stock: 0, minimo: 4, costo: 70 },
        { id: "p6", nombre: "Tres leches", categoria: "Pastelería", precio: 90, stock: 12, minimo: 4, costo: 35 },
        { id: "p7", nombre: "Galletas (bolsa)", categoria: "Pastelería", precio: 40, stock: 22, minimo: 8, costo: 15 },
        { id: "p8", nombre: "Pastel de chocolate", categoria: "Pastelería", precio: 200, stock: 6, minimo: 3, costo: 80 },
        { id: "p9", nombre: "Café", categoria: "Bebida", precio: 35, stock: 40, minimo: 10, costo: 10 },
        { id: "p10", nombre: "Chocolate caliente", categoria: "Bebida", precio: 40, stock: 28, minimo: 8, costo: 12 },
        { id: "p11", nombre: "Agua", categoria: "Bebida", precio: 25, stock: 50, minimo: 12, costo: 8 },
        { id: "p12", nombre: "Docena de conchas", categoria: "Combo", precio: 180, stock: 10, minimo: 4, costo: 70 },
      ],
      [
        { id: "o1", mesaId: 1, status: "pending", items: [
          { id: "i1", nombre: "Docena de conchas", precio: 180, qty: 1, note: "", delivered: false },
          { id: "i2", nombre: "Café", precio: 35, qty: 2, note: "", delivered: true },
        ] },
        { id: "o2", mesaId: 3, status: "pending", items: [
          { id: "i3", nombre: "Pastel de chocolate", precio: 200, qty: 1, note: "Para llevar", delivered: false },
        ] },
        { id: "o3", mesaId: 8, status: "delivered", items: [
          { id: "i4", nombre: "Baguette", precio: 35, qty: 3, note: "", delivered: true },
        ] },
        { id: "o4", mesaId: 5, status: "delivered", items: [
          { id: "i5", nombre: "Tres leches", precio: 90, qty: 1, note: "", delivered: true },
          { id: "i6", nombre: "Chocolate caliente", precio: 40, qty: 1, note: "", delivered: true },
        ] },
      ],
      [
        { id: "v1", mesa: 2, total: 70, metodo: "Efectivo", desc: "Baguette x2", items: [{ nombre: "Baguette", precio: 35, qty: 2 }] },
        { id: "v2", mesa: 4, total: 180, metodo: "Tarjeta", desc: "Docena de conchas", items: [{ nombre: "Docena de conchas", precio: 180, qty: 1 }] },
        { id: "v3", dias: 1, mesa: 1, total: 125, metodo: "Efectivo", items: [{ nombre: "Tres leches", precio: 90, qty: 1 }, { nombre: "Café", precio: 35, qty: 1 }] },
        { id: "v4", dias: 3, mesa: 6, total: 100, metodo: "Transferencia", items: [{ nombre: "Concha", precio: 20, qty: 3 }, { nombre: "Chocolate caliente", precio: 40, qty: 1 }] },
        { id: "v5", dias: 6, mesa: 3, total: 200, metodo: "Tarjeta", items: [{ nombre: "Pastel de chocolate", precio: 200, qty: 1 }] },
        { id: "v6", dias: 9, mesa: 5, total: 110, metodo: "Efectivo", items: [{ nombre: "Baguette", precio: 35, qty: 1 }, { nombre: "Galletas (bolsa)", precio: 40, qty: 1 }, { nombre: "Café", precio: 35, qty: 1 }] },
        { id: "v7", dias: 12, mesa: 2, total: 40, metodo: "Tarjeta", items: [{ nombre: "Galletas (bolsa)", precio: 40, qty: 1 }] },
        { id: "v8", dias: 16, mesa: 7, total: 160, metodo: "Efectivo", items: [{ nombre: "Pan dulce", precio: 15, qty: 6 }, { nombre: "Rosquilla", precio: 25, qty: 2 }, { nombre: "Café", precio: 35, qty: 1 }] },
        { id: "v9", dias: 20, mesa: 4, total: 130, metodo: "Transferencia", items: [{ nombre: "Tres leches", precio: 90, qty: 1 }, { nombre: "Chocolate caliente", precio: 40, qty: 1 }] },
        { id: "v10", dias: 24, mesa: 1, total: 360, metodo: "Tarjeta", items: [{ nombre: "Docena de conchas", precio: 180, qty: 2 }] },
        { id: "v11", dias: 28, mesa: 3, total: 35, metodo: "Efectivo", items: [{ nombre: "Baguette", precio: 35, qty: 1 }] },
      ],
    ),
  },
};

for (const [id, conf] of Object.entries(variants)) {
  fs.writeFileSync(path.join(root, "data", `${id}.json`), `${JSON.stringify(conf.data, null, 2)}\n`);
  const html = htmlTpl
    .replace("Demo Easy Restaurant — Restaurante", `Demo Easy Restaurant — ${conf.title}`)
    .replace("er-demo:restaurante", `er-demo:${id}`)
    .replace('"letter": "ER"', `"letter": "${conf.letter}"`)
    .replace("data/restaurante.json", `data/${id}.json`)
    .replace("/es/sistema-para-restaurante/", conf.exit);
  fs.writeFileSync(path.join(root, `${id}.html`), html);
  console.log("wrote", id);
}
