import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

// Deploy target: Nitro picks a sensible preset automatically (Vercel, Netlify,
// Cloudflare, Node...). Force one with the NITRO_PRESET env var, e.g.
//   NITRO_PRESET=vercel npm run build
export default defineConfig(({ command }) => ({
  css: { transformer: "lightningcss" },
  resolve: {
    dedupe: ["react", "react-dom", "react/jsx-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
  server: { host: "::", port: 3000 },
  plugins: [
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      // src/server.ts wraps SSR so a crash renders a friendly error page.
      server: { entry: "server" },
      importProtection: { behavior: "error", client: { files: ["**/server/**"], specifiers: ["server-only"] } },
    }),
    ...(command === "build" ? [nitro({ compressPublicAssets: true })] : []),
    viteReact(),
  ],
}));
