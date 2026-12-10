import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  reporter: [["html", { outputFolder: "playwright-report", open: "never" }]],
  projects: [{ name: "core", use: { browserName: "chromium" } }],
  webServer: {
    command: "pnpm --filter web exec vite preview --port 4173",
    port: 4173,
    reuseExistingServer: true,
  },
});
