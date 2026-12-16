import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const landings = path.resolve(__dirname, "../../src/content/landings/es");

const note =
  "Esta es una versión liviana para probar en línea. Para ver todas las funciones, ábrelo en el programa descargado.";

const map = [
  {
    files: [
      "sistema-para-restaurante.json",
      "sistema-para-restaurantes-nicaragua.json",
      "sistema-para-restaurantes-masatepe.json",
      "sistema-para-restaurantes-la-concepcion.json",
      "sistema-para-restaurantes-juigalpa.json",
    ],
    demo: {
      href: "demos/easy-restaurant/index.html",
      label: "Pruébalo tú mismo",
      text: "Abre una mesa y cobra la cuenta en el navegador. Ves Mesas, Órdenes y Administración. No se instala nada.",
      hint: "Haz click para ver completo",
      note,
    },
  },
  {
    files: ["sistema-para-cafeteria.json", "sistema-para-cafeterias-nicaragua.json"],
    demo: {
      href: "demos/easy-restaurant/cafeteria.html",
      label: "Pruébalo tú mismo",
      text: "Cobra un café o un desayuno en el navegador. Ves Mesas, Órdenes y Administración. No se instala nada.",
      hint: "Haz click para ver completo",
      note,
    },
  },
  {
    files: ["sistema-para-bar.json", "sistema-para-bares-nicaragua.json"],
    demo: {
      href: "demos/easy-restaurant/bar.html",
      label: "Pruébalo tú mismo",
      text: "Abre una mesa del bar y cobra tragos o cervezas en el navegador. Ves Mesas, Órdenes y Administración. No se instala nada.",
      hint: "Haz click para ver completo",
      note,
    },
  },
  {
    files: ["sistema-para-pizzeria.json", "sistema-para-pizzerias-nicaragua.json"],
    demo: {
      href: "demos/easy-restaurant/pizzeria.html",
      label: "Pruébalo tú mismo",
      text: "Pide una pizza y cobra la mesa en el navegador. Ves Mesas, Órdenes y Administración. No se instala nada.",
      hint: "Haz click para ver completo",
      note,
    },
  },
  {
    files: ["sistema-para-panaderia.json", "sistema-para-panaderias-nicaragua.json"],
    demo: {
      href: "demos/easy-restaurant/panaderia.html",
      label: "Pruébalo tú mismo",
      text: "Cobra pan o pastelería en el navegador. Ves Mesas, Órdenes y Administración. No se instala nada.",
      hint: "Haz click para ver completo",
      note,
    },
  },
];

for (const group of map) {
  for (const file of group.files) {
    const full = path.join(landings, file);
    const data = JSON.parse(fs.readFileSync(full, "utf8"));
    data.demo = group.demo;
    fs.writeFileSync(full, `${JSON.stringify(data, null, 2)}\n`);
    console.log("wired", file, "->", group.demo.href);
  }
}
