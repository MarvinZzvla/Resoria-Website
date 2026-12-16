import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));

export default {
  root: path.resolve(dir, "../.."),
  publicDir: false,
  build: {
    lib: {
      entry: path.join(dir, "app.js"),
      name: "RestauranteDemo",
      formats: ["iife"],
      fileName: () => "restaurante.js",
    },
    outDir: path.resolve(dir, "../../public/demos/easy-restaurant"),
    emptyOutDir: false,
    cssCodeSplit: false,
    rollupOptions: {
      external: [],
    },
  },
};
