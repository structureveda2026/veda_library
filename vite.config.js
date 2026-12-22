import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          const normalized = id.replace(/\\/g, "/");
          if (normalized.includes("node_modules/react") || normalized.includes("node_modules/react-dom") || normalized.includes("node_modules/react-router")) {
            return "react-vendor";
          }
          if (normalized.includes("node_modules/lucide-react")) {
            return "ui-icons";
          }
          if (normalized.includes("/src/data/scriptures/") && !normalized.endsWith("/index.js")) {
            const name = normalized.split("/").pop().replace(/\.js$/, "");
            return `scripture-${name}`;
          }
        },
      },
    },
  },
});
