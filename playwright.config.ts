import { defineConfig, devices } from '@playwright/test';

const port = 4321;

/**
 * Smoke tests against the production build (`npm run build` first), served by
 * `astro preview`, so drafts and the 404 page behave as they do on Vercel.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: `http://localhost:${port}`,
    trace: 'off',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    // The narrowest width the design supports.
    {
      name: 'mobile-360',
      use: { ...devices['Desktop Chrome'], viewport: { width: 360, height: 740 } },
    },
  ],
  webServer: {
    // --ignore-lock keeps `astro preview` in the foreground (it backgrounds itself when
    // it detects a coding agent), so Playwright owns the server's lifecycle.
    command: `astro preview --port ${port} --ignore-lock`,
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI,
  },
});
