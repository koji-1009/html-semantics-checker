import { defineConfig } from "@playwright/test";

export default defineConfig({
	testDir: "./e2e",
	webServer: {
		command: "node dist/server/entry.mjs",
		port: 4321,
		reuseExistingServer: !process.env.CI,
	},
	use: {
		baseURL: "http://localhost:4321/html-check/",
	},
});
