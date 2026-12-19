import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  testMatch: "deployment.spec.js",
  workers: 1,
  use: { ...devices["iPhone 13"], browserName: "webkit" },
  webServer: {
    command: "node scripts/serve-built.mjs",
    url: "http://127.0.0.1:5184/Smruti_Ranjan/",
    reuseExistingServer: false,
  },
});
