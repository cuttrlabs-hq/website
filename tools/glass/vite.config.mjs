// Builds site/assets/glass/glass.js + glass.css from entry.tsx and the Liquid Glass UI files
// in ./liquid-glass (copied unchanged, MIT, see liquid-glass/LICENSE).
// Run: tools/glass/node_modules/.bin/vite build --config tools/glass/vite.config.mjs
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const here = (p) => fileURLToPath(new URL(p, import.meta.url))

export default defineConfig({
  root: here('.'),
  plugins: [react(), tailwindcss()],
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    outDir: here('../../site/assets/glass'),
    emptyOutDir: true,
    target: 'es2022',
    minify: true,
    lib: { entry: here('./entry.tsx'), formats: ['es'], fileName: () => 'glass.js', cssFileName: 'glass' },
    rolldownOptions: {
      output: {
        minify: true,
        inlineDynamicImports: true,
        postBanner: '/*! Liquid Glass UI (c) 2026 Bilal Abdullah Gürşen, MIT: github.com/bilalgursen/liquid-glass | React (c) Meta Platforms, MIT */',
      },
    },
  },
})
