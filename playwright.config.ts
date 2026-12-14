import { defineConfig } from "@playwright/test";

const PORT = 4174;

/** Smoke tests against the production build: every page renders, and core interactions work. */
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  // A `test.only` left in by mistake would quietly skip every other test.
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  // Many parallel browsers each load a set's game data cold, so a page can take a few seconds to render.
  expect: { timeout: 15_000 },
  use: {
    baseURL: `http://localhost:${PORT}/tfteam/`,
    // CI installs Playwright's Chromium. Locally it uses Google Chrome, so a Chrome install is needed (or run with
    // CI=1 after `npx playwright install chromium`).
    channel: process.env.CI ? undefined : "chrome",
  },
  webServer: {
    command: `npx vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}/tfteam/`,
    // Always a fresh server: a leftover preview would serve whatever build it started with.
    reuseExistingServer: false,
  },
});
