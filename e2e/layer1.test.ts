import { test, expect } from "@playwright/test";

test.describe("Layer 1: No JavaScript", () => {
	test.use({ javaScriptEnabled: false });

	test("page loads without JS", async ({ page }) => {
		await page.goto("./");
		await expect(page.locator("h1")).toContainText("HTML Semantics Checker");
	});

	test("form POST shows results", async ({ page }) => {
		await page.goto("./");
		await page.fill("#html-input", '<div onclick="x()">Click</div>');
		await page.click('button:has-text("Check")');
		// After PRG redirect, results should appear with the rule description
		await expect(page.locator("text=should be a").first()).toBeVisible();
	});

	test("sample button submits and shows results", async ({ page }) => {
		await page.goto("./");
		await page.click('button:has-text("Accessibility")');
		// The Accessibility sample has <img> without alt -- two results expected
		await expect(page.locator("text=missing alt").first()).toBeVisible();
	});

	test("clear link resets the page", async ({ page }) => {
		await page.goto("./");
		await page.fill("#html-input", "<div>test</div>");
		await page.click('button:has-text("Check")');
		await page.click('a:has-text("Clear")');
		await expect(page.locator("#html-input")).toHaveValue("");
	});

	test("rules page loads", async ({ page }) => {
		await page.goto("./rules");
		await expect(page.locator("h1")).toContainText("Check Rules");
	});

	test("tags page loads", async ({ page }) => {
		await page.goto("./tags/");
		await expect(page.locator("h1")).toContainText("Tag Reference");
	});
});
