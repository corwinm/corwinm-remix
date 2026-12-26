import { defineConfig } from "@playwright/test";
import { readFileSync } from "node:fs";

// Exercise the same bundle the Vercel preset selected for the homepage.
const { buildManifest } = JSON.parse(
  readFileSync(".vercel/react-router-build-result.json", "utf8"),
);
const bundle =
  buildManifest.serverBundles[
    buildManifest.routeIdToServerBundleId["routes/_index"]
  ];
const baseURL = "http://127.0.0.1:4173";

export default defineConfig({
  testDir: "./e2e",
  testMatch: "**/*.e2e.ts",
  forbidOnly: !!process.env.CI,
  use: { baseURL, trace: "retain-on-failure" },
  webServer: {
    command: `pnpm exec react-router-serve "${bundle.file}"`,
    env: { HOST: "127.0.0.1", PORT: "4173", NODE_ENV: "production" },
    url: baseURL,
  },
});
