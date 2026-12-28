import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import handler from "./api/prices.js";
import newsHandler from "./api/news.js";

const localApi = {
  name: "local-api",
  configureServer(server) {
    server.middlewares.use("/api/prices", handler);
        server.middlewares.use("/api/news", newsHandler);
  },
};

export default defineConfig({
  plugins: [react(), localApi],
});