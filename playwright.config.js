import { defineConfig, devices } from "@playwright/test";
const channel = process.env.PW_CHANNEL; // e.g. PW_CHANNEL=chrome uses the installed Chrome
export default defineConfig({
  testDir: "tests/e2e",
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  use: { baseURL: "http://localhost:3100", channel, serviceWorkers: "block" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel } },
    { name: "phone", use: { ...devices["Pixel 7"], channel } },
  ],
  webServer: { command: "node scripts/serve.js", env: { PORT: "3100" }, url: "http://localhost:3100", reuseExistingServer: !process.env.CI },
});
