import { describe, expect, it } from "vitest";
import { CHECK_RULES } from "../rules";

describe("CHECK_RULES integrity", () => {
	it("has exactly 10 rules", () => {
		expect(CHECK_RULES).toHaveLength(10);
	});

	it("has unique rule IDs", () => {
		const ids = CHECK_RULES.map((r) => r.id);
		expect(new Set(ids).size).toBe(ids.length);
	});

	it("all rules have required fields", () => {
		for (const rule of CHECK_RULES) {
			expect(rule.id).toBeTruthy();
			expect(rule.severity).toBeTruthy();
			expect(rule.category).toBeTruthy();
			expect(rule.description).toBeTruthy();
			expect(rule.rationale).toBeTruthy();
		}
	});

	it("all severities are valid", () => {
		const validSeverities = ["error", "warning", "info"];
		for (const rule of CHECK_RULES) {
			expect(validSeverities).toContain(rule.severity);
		}
	});

	it("all categories are valid", () => {
		const validCategories = ["element-choice", "structure", "forms", "accessibility", "semantics"];
		for (const rule of CHECK_RULES) {
			expect(validCategories).toContain(rule.category);
		}
	});

	it("every category has at least one rule", () => {
		const categories = ["element-choice", "structure", "forms", "accessibility", "semantics"];
		for (const cat of categories) {
			expect(CHECK_RULES.some((r) => r.category === cat)).toBe(true);
		}
	});
});
