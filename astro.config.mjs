import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://www.saulofaria.com",
  output: "static",
  image: { service: { entrypoint: "./src/image-service.ts" } },
  vite: { plugins: [tailwindcss()] },
});
