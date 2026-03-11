import { test, expect } from "@playwright/test";

test.describe("Layer 4: React Island", () => {
	test("real-time analysis updates on input", async ({ page }) => {
		await page.goto("./");
		await page.fill("#realtime-input", '<img src="x.jpg" />');
		// Wait for debounce (300ms) + rendering; match the rule description text
		await expect(page.locator("text=missing alt").first()).toBeVisible({ timeout: 5000 });
	});

	test("sample button loads HTML into Island", async ({ page }) => {
		await page.goto("./");
		// Click the Island's sample button (inside the last section)
		const islandSection = page.locator("section").last();
		await islandSection.locator('button:has-text("Mixed")').click();
		// The Mixed sample has div onclick, which triggers "should be a <button>" message
		await expect(islandSection.locator("text=should be a")).toBeVisible({ timeout: 5000 });
	});

	test("clear button empties the textarea", async ({ page }) => {
		await page.goto("./");
		const islandSection = page.locator("section").last();
		await page.fill("#realtime-input", "<p>test</p>");
		// Wait for the Clear button to appear (React re-render)
		const clearButton = islandSection.locator('button:has-text("Clear")');
		await expect(clearButton).toBeVisible({ timeout: 5000 });
		await clearButton.click();
		await expect(page.locator("#realtime-input")).toHaveValue("");
	});
});
