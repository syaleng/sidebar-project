import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  // Prevent Vite from searching parent folders
  // for an invalid PostCSS configuration.
  css: {
    postcss: {
      plugins: [],
    },
  },
});
