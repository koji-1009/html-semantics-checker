import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fetchCrzDoc } from "../fetch-doc";

describe("fetchCrzDoc", () => {
	const originalFetch = globalThis.fetch;

	beforeEach(() => {
		vi.restoreAllMocks();
	});

	afterEach(() => {
		globalThis.fetch = originalFetch;
	});

	it("returns ok result on successful fetch", async () => {
		globalThis.fetch = vi.fn().mockResolvedValue({
			ok: true,
			status: 200,
			text: () => Promise.resolve("# CRZ\n\nSome content"),
		});

		const result = await fetchCrzDoc();
		expect(result.ok).toBe(true);
		if (result.ok) {
			expect(result.html).toContain("CRZ");
			expect(result.fetchedAt).toBeTruthy();
			expect(result.sourceUrl).toContain("architecture.md");
		}
	});

	it("returns error result on HTTP error", async () => {
		globalThis.fetch = vi.fn().mockResolvedValue({
			ok: false,
			status: 404,
			statusText: "Not Found",
		});

		const result = await fetchCrzDoc();
		expect(result.ok).toBe(false);
		if (!result.ok) {
			expect(result.status).toBe(404);
			expect(result.message).toContain("404");
		}
	});

	it("returns error result on network failure", async () => {
		globalThis.fetch = vi.fn().mockRejectedValue(new Error("Network error"));

		const result = await fetchCrzDoc();
		expect(result.ok).toBe(false);
		if (!result.ok) {
			expect(result.status).toBeNull();
			expect(result.message).toBe("Network error");
		}
	});

	it("returns error result on non-Error exception", async () => {
		globalThis.fetch = vi.fn().mockRejectedValue("unexpected");

		const result = await fetchCrzDoc();
		expect(result.ok).toBe(false);
		if (!result.ok) {
			expect(result.message).toBe("Unknown error");
		}
	});

	it("always includes sourceUrl in result", async () => {
		globalThis.fetch = vi.fn().mockRejectedValue(new Error("fail"));

		const result = await fetchCrzDoc();
		expect(result.sourceUrl).toContain("raw.githubusercontent.com");
		expect(result.sourceUrl).toContain("architecture.md");
	});
});
