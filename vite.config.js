import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import handler from "./api/prices.js";

// Vercel runs api/prices.js for us once the site is live.
// This small plugin runs the same file on your own computer.
const localApi = {
  name: "local-api",
  configureServer(server) {
    server.middlewares.use("/api/prices", (req, res) => {
      const url = new URL(req.url, "http://localhost");
      req.query = Object.fromEntries(url.searchParams);
      res.status = (code) => {
        res.statusCode = code;
        return res;
      };
      res.json = (data) => {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(data));
      };
      handler(req, res);
    });
  },
};

export default defineConfig({ plugins: [react(), localApi] });
