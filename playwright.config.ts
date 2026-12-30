import { defineConfig, devices } from "@playwright/test";

// Runs against the built site: run `pnpm build` first.
const url = `http://localhost:4173${process.env.PAGES_BASE_PATH ?? ""}/`;

export default defineConfig({
  testDir: "e2e",
  forbidOnly: !!process.env.CI,
  use: { baseURL: url },
  projects: [
    { name: "desktop", use: devices["Desktop Chrome"] },
    { name: "mobile", use: devices["Pixel 7"] },
  ],
  webServer: { command: "node e2e/serve.mjs", url, reuseExistingServer: !process.env.CI },
});
