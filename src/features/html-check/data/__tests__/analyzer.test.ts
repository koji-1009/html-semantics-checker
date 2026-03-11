import { describe, expect, it } from "vitest";
import { analyzeHtml } from "../analyzer";

describe("analyzeHtml (jsdom integration)", () => {
	it("returns results for problematic HTML", () => {
		const results = analyzeHtml('<div onclick="go()">Click</div>');
		expect(results.length).toBeGreaterThan(0);
		expect(results[0]!.ruleId).toBe("div-onclick");
	});

	it("returns empty array for clean HTML", () => {
		const results = analyzeHtml(`
      <main>
        <h1>Title</h1>
        <img src="photo.jpg" alt="Photo" />
      </main>
    `);
		expect(results).toHaveLength(0);
	});

	it("handles empty input", () => {
		const results = analyzeHtml("");
		expect(results).toEqual([]);
	});

	it("produces same results as check-runner with jsdom Document", () => {
		const html = `
      <img src="a.jpg" />
      <button>Click</button>
      <label>Name</label>
    `;
		const results = analyzeHtml(html);
		const ruleIds = results.map((r) => r.ruleId);
		expect(ruleIds).toContain("img-missing-alt");
		expect(ruleIds).toContain("button-missing-type");
		expect(ruleIds).toContain("label-input-association");
	});
});
