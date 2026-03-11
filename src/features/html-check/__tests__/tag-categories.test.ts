import { describe, expect, it } from "vitest";
import { getCategoryConfig, TAG_CATEGORIES } from "../tag-categories";

describe("TAG_CATEGORIES", () => {
	it("has 5 categories", () => {
		expect(TAG_CATEGORIES).toHaveLength(5);
	});

	it("has unique keys", () => {
		const keys = TAG_CATEGORIES.map((c) => c.key);
		expect(new Set(keys).size).toBe(keys.length);
	});

	it("all categories have required styling fields", () => {
		for (const cat of TAG_CATEGORIES) {
			expect(cat.key).toBeTruthy();
			expect(cat.label).toBeTruthy();
			expect(cat.description).toBeTruthy();
			expect(cat.color).toBeTruthy();
			expect(cat.badge).toBeTruthy();
		}
	});
});

describe("getCategoryConfig", () => {
	it("returns config for valid key", () => {
		const config = getCategoryConfig("structure");
		expect(config).toBeDefined();
		expect(config!.label).toBe("Structure");
	});

	it("returns undefined for invalid key", () => {
		const config = getCategoryConfig("nonexistent");
		expect(config).toBeUndefined();
	});

	it("returns correct config for each category", () => {
		for (const cat of TAG_CATEGORIES) {
			const config = getCategoryConfig(cat.key);
			expect(config).toBe(cat);
		}
	});
});
