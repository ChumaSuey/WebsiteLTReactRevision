import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the built report works from any GitHub Pages subpath.
export default defineConfig({
  plugins: [react()],
  base: './',
})
