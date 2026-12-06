import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    devtools: {
      // Remove this `apply` property to enable devtools for build as well
      apply: "serve",
    },
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        // Requests to /api/* are forwarded to the ASP.NET API, so the app can call fetch("/api/...").
        "/api": {
          target: env.VITE_API_PROXY_TARGET || "http://localhost:5045",
          changeOrigin: true,
        },
      },
    },
  };
});
