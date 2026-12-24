import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;

export default defineConfig({
  testDir: "e2e",
  forbidOnly: Boolean(process.env.CI),
  use: {
    ...devices["Pixel 7"],
    baseURL: `http://127.0.0.1:${PORT}`,
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  // Tests the production build, served by the real server. Run a build first.
  webServer: {
    command: "npm start",
    cwd: "../..",
    env: { PORT: String(PORT) },
    url: `http://127.0.0.1:${PORT}/health`,
  },
});
