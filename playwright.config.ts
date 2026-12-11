import { defineConfig, devices } from '@playwright/test'

/**
 * End-to-End Playwright configuration for DeutschSchritt.
 * Verifies core user journeys, SEO metadata, privacy messaging, A1–B1 curriculum,
 * SM-2 spaced repetition, speaking studio, and zero horizontal overflow on desktop & mobile.
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  retries: 1,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'desktop-chrome',
      use: { ...devices['Desktop Chrome'], channel: 'chrome', viewport: { width: 1280, height: 800 } },
    },
    {
      name: 'mobile-viewport',
      use: { ...devices['Pixel 7'], channel: 'chrome', viewport: { width: 390, height: 844 } },
    },
  ],
})
