import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../public/demos/easy-restaurant/data");

const catEn = {
  Entrada: "Starter",
  Plato: "Main",
  Bebida: "Drink",
  Postre: "Dessert",
  Café: "Coffee",
  Desayuno: "Breakfast",
  Repostería: "Pastry",
  Trago: "Cocktail",
  Cerveza: "Beer",
  Snack: "Snack",
  Pizza: "Pizza",
  Extra: "Extra",
  Pan: "Bread",
  Pastelería: "Pastry",
  Combo: "Combo",
};

const areaEn = {
  Salón: "Dining room",
  Barra: "Bar",
  Mostrador: "Counter",
  Clientes: "Clients",
};

const rolEn = {
  Mesera: "Waitress",
  Cocina: "Kitchen",
  Caja: "Cashier",
  Barista: "Barista",
  Bartender: "Bartender",
  Mostrador: "Counter",
  Horneo: "Baker",
};

const nameEn = {
  Nachos: "Nachos",
  "Sopa del día": "Soup of the day",
  "Pollo a la plancha": "Grilled chicken",
  "Carne asada": "Grilled steak",
  "Pescado frito": "Fried fish",
  Gallopinto: "Gallopinto plate",
  Refresco: "Soft drink",
  Agua: "Water",
  Cerveza: "Beer",
  "Tres leches": "Tres leches",
  Flan: "Flan",
  Café: "Coffee",
  "Café americano": "Americano",
  Capuchino: "Cappuccino",
  Latte: "Latte",
  Espresso: "Espresso",
  "Desayuno típico": "Typical breakfast",
  "Tostadas con huevo": "Toast with eggs",
  Omelette: "Omelette",
  Croissant: "Croissant",
  Brownie: "Brownie",
  Cheesecake: "Cheesecake",
  "Jugo natural": "Fresh juice",
  "Té chai": "Chai tea",
  "Alitas BBQ": "BBQ wings",
  Mojito: "Mojito",
  "Cuba libre": "Cuba libre",
  "Piña colada": "Piña colada",
  "Gin tonic": "Gin and tonic",
  "Cerveza nacional": "Local beer",
  "Cerveza importada": "Import beer",
  Michelada: "Michelada",
  Tequeños: "Cheese sticks",
  "Papas fritas": "French fries",
  "Pizza margarita": "Margherita pizza",
  "Pizza pepperoni": "Pepperoni pizza",
  "Pizza hawaiana": "Hawaiian pizza",
  "Pizza suprema": "Supreme pizza",
  "Pizza personal": "Personal pizza",
  "Pizza vegetariana": "Veggie pizza",
  "Extra queso": "Extra cheese",
  "Extra pepperoni": "Extra pepperoni",
  Baguette: "Baguette",
  "Pan dulce": "Sweet bread",
  Concha: "Concha bun",
  Rosquilla: "Rosquilla",
  Queque: "Cake",
  "Galletas (bolsa)": "Cookies (bag)",
  "Pastel de chocolate": "Chocolate cake",
  "Chocolate caliente": "Hot chocolate",
  "Docena de conchas": "Dozen conchas",
};

for (const file of fs.readdirSync(root).filter((name) => name.endsWith(".json"))) {
  const full = path.join(root, file);
  const data = JSON.parse(fs.readFileSync(full, "utf8"));
  data.mesas = (data.mesas || []).map((mesa) => ({
    ...mesa,
    areaEn: areaEn[mesa.area] || mesa.area,
  }));
  data.categoriasEn = (data.categorias || []).map((cat) => catEn[cat] || cat);
  data.productos = (data.productos || []).map((product) => ({
    ...product,
    nombreEn: nameEn[product.nombre] || product.nombre,
    categoriaEn: catEn[product.categoria] || product.categoria,
  }));
  data.empleados = (data.empleados || []).map((person) => ({
    ...person,
    rolEn: rolEn[person.rol] || person.rol,
  }));
  fs.writeFileSync(full, `${JSON.stringify(data, null, 2)}\n`);
  console.log("en fields", file);
}
