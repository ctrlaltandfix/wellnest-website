import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: { "process.env.NODE_ENV": '"production"' },
  build: {
    outDir: "dist", emptyOutDir: true, minify: true,
    lib: { entry: "src/mount.tsx", formats: ["es"], fileName: () => "wn-landing-cards-20261212b.js" },
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
});
