import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vite";

// GitHub Pages serves the repo at /terminus-v2/, so this must match its name.
export default defineConfig({
  base: "/terminus-v2/",
  plugins: [svelte()],
});
