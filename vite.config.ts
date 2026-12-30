import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig(({ command }) => ({
  plugins: [react()],
  define: {
    "import.meta.env.DEV_TOOLS": JSON.stringify(
      command === "serve" || process.env.VERCEL_ENV === "preview",
    ),
  },
  build: {
    outDir: "build",
  },
}));
