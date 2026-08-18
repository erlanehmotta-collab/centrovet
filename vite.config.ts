import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Detecta automaticamente o ambiente para gerar o build correto para Cloudflare Pages
if (!process.env.NITRO_PRESET) {
  if (process.env.VERCEL || process.env.VERCEL_ENV) {
    process.env.NITRO_PRESET = "vercel";
  } else {
    process.env.NITRO_PRESET = "cloudflare_pages";
  }
}

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
