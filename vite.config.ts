import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import legacy from "@vitejs/plugin-legacy";
import path from "path"
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: "./",
  build: {
    outDir: "webapp",
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  plugins: [
    react(),
    tailwindcss(),
    legacy({
      targets: ["Chrome 69"],
    }),
  ],
});
