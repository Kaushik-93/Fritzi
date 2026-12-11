import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

/**
 * Vite configuration for Fritzi.
 * Completely client-side and offline-capable (PWA) — zero backend or LLM required.
 * Uses Vite 8 / Rolldown `codeSplitting` groups to isolate the Goethe vocabulary bank
 * and vendor libraries into cache-friendly production chunks.
 */
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  worker: {
    format: 'es',
  },
  optimizeDeps: {
    exclude: ['@huggingface/transformers'],
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'vocab-bank',
              test: /vocab-bank\.json$/,
              priority: 30,
            },
            {
              name: 'vendor-react',
              test: /node_modules\/(react|react-dom|scheduler)\//,
              priority: 25,
            },
            {
              name: 'vendor-motion',
              test: /node_modules\/(framer-motion|motion-dom|motion-utils)\//,
              priority: 20,
            },
            {
              name: 'vendor-ui',
              test: /node_modules\/(@radix-ui|lucide-react|class-variance-authority|clsx|tailwind-merge)\//,
              priority: 15,
            },
            {
              name: 'vendor-data',
              test: /node_modules\/(dexie|dexie-react-hooks|zustand)\//,
              priority: 10,
            },
          ],
        },
      },
    },
  },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'Fritzi — Speak German A1 to B1',
        short_name: 'Fritzi',
        description: 'Step-by-step Goethe A1–B1 German grammar & speaking practice, 100% offline with zero LLM.',
        theme_color: '#0f111a',
        background_color: '#0f111a',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: 'favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,woff2}'],
      },
    }),
  ],
})
