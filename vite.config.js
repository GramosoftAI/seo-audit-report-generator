import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// The API key lives in .env (GCRAWL_API_KEY) and is injected here by the
// dev proxy, so it never reaches the browser bundle and CORS is avoided.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const target = env.GCRAWL_API_URL || "https://gcuat.gramosoft.tech";

  const headers = {};
  if (env.GCRAWL_API_KEY) headers["X-API-Key"] = env.GCRAWL_API_KEY;
  if (env.GCRAWL_BEARER_TOKEN) headers["Authorization"] = `Bearer ${env.GCRAWL_BEARER_TOKEN}`;

  if (!env.GCRAWL_API_KEY && !env.GCRAWL_BEARER_TOKEN) {
    console.warn("\n[seo-audit] GCRAWL_API_KEY is not set. Copy .env.example to .env first.\n");
  }

  return {
    plugins: [react()],
    server: {
      port: 5173,
      proxy: {
        "/gc": { target, changeOrigin: true, secure: true, headers },
      },
    },
  };
});
