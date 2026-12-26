import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import handler from "./api/prices.js";

const localApi = {
  name: "local-api",
  configureServer(server) {
    server.middlewares.use("/api/prices", handler);
  },
};

export default defineConfig({
  plugins: [react(), localApi],
});