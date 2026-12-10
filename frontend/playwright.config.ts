import { defineConfig, devices } from "@playwright/test";

// Not 3000: a running `next dev` there would be reused, and the suite
// would test the dev build instead of the production one.
const PORT = 3100;

// End-to-end checks run against a production build (`next start`).
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "on-first-retry",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    // The standalone server, as in the Docker image
    command: `npm run build && npm run start:standalone -- ${PORT}`,
    url: `http://localhost:${PORT}/en`,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
    // Log contact messages instead of emailing them (lib/email.server.ts)
    env: { CONTACT_EMAIL_TRANSPORT: "console" },
  },
});
