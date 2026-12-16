import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const landings = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../src/content/landings/en");
const note = "This is a light version for an online try. The downloaded program includes every feature.";

const map = [
  {
    files: [
      "software-for-restaurant.json",
      "software-for-restaurants-nicaragua.json",
      "software-for-restaurants-masatepe.json",
      "software-for-restaurants-la-concepcion.json",
      "software-for-restaurants-juigalpa.json",
    ],
    demo: {
      href: "demos/easy-restaurant/index.html",
      label: "Try it yourself",
      text: "Open a table and charge the check in the browser. You get Tables, Orders, and Administration. Nothing to install.",
      hint: "Click to see the full demo",
      note,
    },
  },
  {
    files: ["software-for-cafe.json", "software-for-cafes-nicaragua.json"],
    demo: {
      href: "demos/easy-restaurant/cafeteria.html",
      label: "Try it yourself",
      text: "Charge a coffee or breakfast in the browser. You get Tables, Orders, and Administration. Nothing to install.",
      hint: "Click to see the full demo",
      note,
    },
  },
  {
    files: ["software-for-bar.json", "software-for-bars-nicaragua.json"],
    demo: {
      href: "demos/easy-restaurant/bar.html",
      label: "Try it yourself",
      text: "Open a bar table and charge drinks in the browser. You get Tables, Orders, and Administration. Nothing to install.",
      hint: "Click to see the full demo",
      note,
    },
  },
  {
    files: ["software-for-pizzeria.json", "software-for-pizzerias-nicaragua.json"],
    demo: {
      href: "demos/easy-restaurant/pizzeria.html",
      label: "Try it yourself",
      text: "Order a pizza and charge the table in the browser. You get Tables, Orders, and Administration. Nothing to install.",
      hint: "Click to see the full demo",
      note,
    },
  },
  {
    files: ["software-for-bakery.json", "software-for-bakeries-nicaragua.json"],
    demo: {
      href: "demos/easy-restaurant/panaderia.html",
      label: "Try it yourself",
      text: "Charge bread or pastry in the browser. You get Tables, Orders, and Administration. Nothing to install.",
      hint: "Click to see the full demo",
      note,
    },
  },
];

for (const group of map) {
  for (const file of group.files) {
    const full = path.join(landings, file);
    if (!fs.existsSync(full)) {
      console.warn("missing", file);
      continue;
    }
    const data = JSON.parse(fs.readFileSync(full, "utf8"));
    data.demo = group.demo;
    fs.writeFileSync(full, `${JSON.stringify(data, null, 2)}\n`);
    console.log("wired", file, "->", group.demo.href);
  }
}
