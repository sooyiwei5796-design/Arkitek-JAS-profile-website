// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://arkitekjas.com", // TODO: replace with the real domain once known
  trailingSlash: "ignore",
  vite: {
    plugins: [tailwindcss()],
  },
});
