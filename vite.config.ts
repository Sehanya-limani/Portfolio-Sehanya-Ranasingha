import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Relative asset paths work on GitHub Pages project sites as well as custom domains.
  base: "./",
  plugins: [
    react(),
    tailwindcss(),
  ],
});
