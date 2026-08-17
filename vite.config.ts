import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Detecta automaticamente o ambiente da Vercel para gerar o Build Output nativo
if (!process.env.NITRO_PRESET && (process.env.VERCEL || process.env.VERCEL_ENV)) {
  process.env.NITRO_PRESET = "vercel";
}

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
