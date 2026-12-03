import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works from any sub-path (e.g. GitHub Pages at /Portfolio-v0.5/).
// Runtime asset paths use import.meta.env.BASE_URL; routing uses HashRouter.
export default defineConfig({
  base: './',
  plugins: [react()],
})
