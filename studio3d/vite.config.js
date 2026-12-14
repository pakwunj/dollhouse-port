import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

// base "./" → works from any sub-folder.  publicDir/alias reuse the media + content of the main project.
export default defineConfig({
  base: "./",
  plugins: [react()],
  publicDir: path.resolve(__dirname, "../public"),
  resolve: { alias: { "@data": path.resolve(__dirname, "../src/portfolioData.js") } },
  server: { fs: { allow: [".."] } },
  build: { chunkSizeWarningLimit: 1500 },
});
