import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/yuque-ecosystem/',
  build: {
    rollupOptions: {
      // Multi-page: the landing page plus the standalone YMD syntax reference at /ymd/
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        ymd: resolve(import.meta.dirname, 'ymd/index.html'),
      },
    },
  },
})
