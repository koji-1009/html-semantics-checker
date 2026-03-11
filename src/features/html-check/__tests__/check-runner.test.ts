import { JSDOM } from "jsdom";
import { describe, expect, it } from "vitest";
import { outerSnippet, runChecks } from "../check-runner";

function check(html: string) {
	const doc = new JSDOM(html).window.document;
	return runChecks(doc);
}

function findByRule(html: string, ruleId: string) {
	return check(html).filter((r) => r.ruleId === ruleId);
}

// --- div-onclick ---

describe("div-onclick", () => {
	it("detects <div> with onclick", () => {
		const results = findByRule('<div onclick="doSomething()">Click</div>', "div-onclick");
		expect(results).toHaveLength(1);
		expect(results[0]!.severity).toBe("error");
		expect(results[0]!.tagRef).toBe("button");
	});

	it("detects <span> with onclick", () => {
		const results = findByRule('<span onclick="doSomething()">Click</span>', "div-onclick");
		expect(results).toHaveLength(1);
	});

	it("does not flag <button> with onclick", () => {
		const results = findByRule('<button onclick="doSomething()">Click</button>', "div-onclick");
		expect(results).toHaveLength(0);
	});

	it("does not flag <div> without onclick", () => {
		const results = findByRule("<div>Content</div>", "div-onclick");
		expect(results).toHaveLength(0);
	});
});

// --- button-navigation ---

describe("button-navigation", () => {
	it("detects button with location navigation", () => {
		const results = findByRule(
			"<button onclick=\"location.href='/page'\">Go</button>",
			"button-navigation",
		);
		expect(results).toHaveLength(1);
		expect(results[0]!.severity).toBe("warning");
		expect(results[0]!.tagRef).toBe("a");
	});

	it("detects button with window.open", () => {
		const results = findByRule(
			"<button onclick=\"window.open('/page')\">Open</button>",
			"button-navigation",
		);
		expect(results).toHaveLength(1);
	});

	it("detects button with navigate", () => {
		const results = findByRule(
			"<button onclick=\"navigate('/page')\">Go</button>",
			"button-navigation",
		);
		expect(results).toHaveLength(1);
	});

	it("does not flag button with non-navigation onclick", () => {
		const results = findByRule(
			'<button onclick="submitForm()">Submit</button>',
			"button-navigation",
		);
		expect(results).toHaveLength(0);
	});
});

// --- section-without-heading ---

describe("section-without-heading", () => {
	it("detects section without heading", () => {
		const results = findByRule("<section><p>Content</p></section>", "section-without-heading");
		expect(results).toHaveLength(1);
		expect(results[0]!.severity).toBe("warning");
	});

	it("does not flag section with h2", () => {
		const results = findByRule(
			"<section><h2>Title</h2><p>Content</p></section>",
			"section-without-heading",
		);
		expect(results).toHaveLength(0);
	});

	it("does not flag section with any heading level", () => {
		for (let i = 1; i <= 6; i++) {
			const results = findByRule(
				`<section><h${i}>Title</h${i}></section>`,
				"section-without-heading",
			);
			expect(results).toHaveLength(0);
		}
	});
});

// --- skipped-heading-level ---

describe("skipped-heading-level", () => {
	it("detects skipped heading from h1 to h3", () => {
		const results = findByRule("<h1>Title</h1><h3>Sub</h3>", "skipped-heading-level");
		expect(results).toHaveLength(1);
		expect(results[0]!.severity).toBe("warning");
		expect(results[0]!.message).toContain("h1");
		expect(results[0]!.message).toContain("h3");
	});

	it("does not flag sequential headings h1 -> h2", () => {
		const results = findByRule("<h1>Title</h1><h2>Sub</h2>", "skipped-heading-level");
		expect(results).toHaveLength(0);
	});

	it("does not flag decreasing headings h2 -> h1", () => {
		const results = findByRule("<h2>Sub</h2><h1>Title</h1>", "skipped-heading-level");
		expect(results).toHaveLength(0);
	});

	it("detects multiple skips", () => {
		const results = findByRule("<h1>A</h1><h3>B</h3><h6>C</h6>", "skipped-heading-level");
		expect(results).toHaveLength(2);
	});
});

// --- label-input-association ---

describe("label-input-association", () => {
	it("detects orphaned label without for or wrapping", () => {
		const results = findByRule("<label>Name</label>", "label-input-association");
		expect(results).toHaveLength(1);
		expect(results[0]!.severity).toBe("error");
	});

	it("detects label with for pointing to non-existent id", () => {
		const results = findByRule('<label for="missing">Name</label>', "label-input-association");
		expect(results).toHaveLength(1);
		expect(results[0]!.message).toContain("missing");
	});

	it("does not flag label with valid for", () => {
		const results = findByRule(
			'<label for="name">Name</label><input id="name" />',
			"label-input-association",
		);
		expect(results).toHaveLength(0);
	});

	it("does not flag label wrapping input", () => {
		const results = findByRule("<label>Name <input /></label>", "label-input-association");
		expect(results).toHaveLength(0);
	});

	it("does not flag label wrapping select", () => {
		const results = findByRule(
			"<label>Choice <select><option>A</option></select></label>",
			"label-input-association",
		);
		expect(results).toHaveLength(0);
	});

	it("does not flag label wrapping textarea", () => {
		const results = findByRule(
			"<label>Text <textarea></textarea></label>",
			"label-input-association",
		);
		expect(results).toHaveLength(0);
	});
});

// --- button-missing-type ---

describe("button-missing-type", () => {
	it("detects button without type", () => {
		const results = findByRule("<button>Click</button>", "button-missing-type");
		expect(results).toHaveLength(1);
		expect(results[0]!.severity).toBe("warning");
		expect(results[0]!.tagRef).toBe("button");
	});

	it("does not flag button with type='button'", () => {
		const results = findByRule('<button type="button">Click</button>', "button-missing-type");
		expect(results).toHaveLength(0);
	});

	it("does not flag button with type='submit'", () => {
		const results = findByRule('<button type="submit">Submit</button>', "button-missing-type");
		expect(results).toHaveLength(0);
	});
});

// --- img-missing-alt ---

describe("img-missing-alt", () => {
	it("detects img without alt", () => {
		const results = findByRule('<img src="photo.jpg" />', "img-missing-alt");
		expect(results).toHaveLength(1);
		expect(results[0]!.severity).toBe("error");
		expect(results[0]!.tagRef).toBe("img");
	});

	it("does not flag img with alt", () => {
		const results = findByRule('<img src="photo.jpg" alt="A photo" />', "img-missing-alt");
		expect(results).toHaveLength(0);
	});

	it("does not flag img with empty alt (decorative)", () => {
		const results = findByRule('<img src="decoration.png" alt="" />', "img-missing-alt");
		expect(results).toHaveLength(0);
	});
});

// --- table-missing-thead ---

describe("table-missing-thead", () => {
	it("detects table without thead or th", () => {
		const results = findByRule(
			"<table><tr><td>A</td><td>B</td></tr></table>",
			"table-missing-thead",
		);
		expect(results).toHaveLength(1);
		expect(results[0]!.severity).toBe("warning");
		expect(results[0]!.tagRef).toBe("table");
	});

	it("does not flag table with thead", () => {
		const results = findByRule(
			"<table><thead><tr><th>H</th></tr></thead><tbody><tr><td>D</td></tr></tbody></table>",
			"table-missing-thead",
		);
		expect(results).toHaveLength(0);
	});

	it("does not flag table with th (no thead)", () => {
		const results = findByRule(
			"<table><tr><th>Header</th></tr><tr><td>Data</td></tr></table>",
			"table-missing-thead",
		);
		expect(results).toHaveLength(0);
	});
});

// --- article-independence ---

describe("article-independence", () => {
	it("flags article without heading", () => {
		const results = findByRule("<article><p>Content</p></article>", "article-independence");
		expect(results).toHaveLength(1);
		expect(results[0]!.severity).toBe("info");
		expect(results[0]!.tagRef).toBe("article");
	});

	it("does not flag article with heading", () => {
		const results = findByRule(
			"<article><h2>Title</h2><p>Content</p></article>",
			"article-independence",
		);
		expect(results).toHaveLength(0);
	});
});

// --- duplicate-main ---

describe("duplicate-main", () => {
	it("detects multiple main elements", () => {
		const results = findByRule("<main>A</main><main>B</main>", "duplicate-main");
		expect(results).toHaveLength(2);
		expect(results[0]!.severity).toBe("error");
		expect(results[0]!.tagRef).toBe("main");
	});

	it("does not flag single main element", () => {
		const results = findByRule("<main>Content</main>", "duplicate-main");
		expect(results).toHaveLength(0);
	});

	it("does not flag zero main elements", () => {
		const results = findByRule("<div>Content</div>", "duplicate-main");
		expect(results).toHaveLength(0);
	});
});

// --- combined scenarios ---

describe("combined scenarios", () => {
	it("returns empty array for clean HTML", () => {
		const results = check(`
      <main>
        <h1>Page Title</h1>
        <section>
          <h2>Section</h2>
          <p>Content</p>
          <img src="photo.jpg" alt="A photo" />
        </section>
        <form>
          <label for="name">Name</label>
          <input id="name" />
          <button type="submit">Submit</button>
        </form>
      </main>
    `);
		expect(results).toHaveLength(0);
	});

	it("detects multiple issues in one document", () => {
		const results = check(`
      <div onclick="go()">Click</div>
      <img src="photo.jpg" />
      <button>Submit</button>
    `);
		const ruleIds = results.map((r) => r.ruleId);
		expect(ruleIds).toContain("div-onclick");
		expect(ruleIds).toContain("img-missing-alt");
		expect(ruleIds).toContain("button-missing-type");
	});
});

// --- outerSnippet ---

describe("outerSnippet", () => {
	it("returns opening tag for simple element", () => {
		const doc = new JSDOM("<div>Hello</div>").window.document;
		const el = doc.querySelector("div")!;
		expect(outerSnippet(el)).toBe("<div>");
	});

	it("includes attributes in snippet", () => {
		const doc = new JSDOM('<img src="photo.jpg" alt="A photo" />').window.document;
		const el = doc.querySelector("img")!;
		const snippet = outerSnippet(el);
		expect(snippet).toContain("src=");
		expect(snippet).toContain("alt=");
	});

	it("truncates when attributes are long", () => {
		const longVal = "A".repeat(200);
		const doc = new JSDOM(`<div data-long="${longVal}">Content</div>`).window.document;
		const el = doc.querySelector("div")!;
		const snippet = outerSnippet(el);
		expect(snippet.length).toBeLessThanOrEqual(81); // maxLen + ellipsis
		expect(snippet).toMatch(/\u2026$/);
	});

	it("respects custom maxLen", () => {
		const doc = new JSDOM('<div class="test-class" id="myid">Content</div>').window.document;
		const el = doc.querySelector("div")!;
		const snippet = outerSnippet(el, 20);
		expect(snippet.length).toBeLessThanOrEqual(21);
	});
});
