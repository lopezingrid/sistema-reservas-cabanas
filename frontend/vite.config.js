import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:3000", // Acá poné el puerto de tu backend local
      "/reservas": "http://localhost:3000",
      "/cabanas": "http://localhost:3000",
      "/usuario": "http://localhost:3000",
    },
  },
});
