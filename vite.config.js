import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue"
import path from "node:path"

export default defineConfig({
  plugins: [vue()],
  base: '/TOP-WISE-CHOICE/',
  resolve: {
    alias: {
      "@": path.resolve(process.cwd(), "src"),
    },
  },
})
