import { JSDOM } from "jsdom";
import { describe, expect, it } from "vitest";
import { buildTree } from "../build-tree";

function treeFrom(html: string) {
	const doc = new JSDOM(html).window.document;
	return buildTree(doc.body);
}

describe("buildTree", () => {
	it("builds tree from simple element", () => {
		const tree = treeFrom("<p>Hello</p>");
		expect(tree.tag).toBe("body");
		expect(tree.children).toHaveLength(1);
		expect(tree.children[0]!.tag).toBe("p");
		expect(tree.children[0]!.textContent).toBe("Hello");
	});

	it("captures attributes", () => {
		const tree = treeFrom('<a href="/page" class="link">Link</a>');
		const anchor = tree.children[0]!;
		expect(anchor.tag).toBe("a");
		expect(anchor.attributes).toEqual({ href: "/page", class: "link" });
		expect(anchor.textContent).toBe("Link");
	});

	it("builds nested tree", () => {
		const tree = treeFrom("<div><ul><li>A</li><li>B</li></ul></div>");
		const div = tree.children[0]!;
		expect(div.tag).toBe("div");
		const ul = div.children[0]!;
		expect(ul.tag).toBe("ul");
		expect(ul.children).toHaveLength(2);
		expect(ul.children[0]!.tag).toBe("li");
		expect(ul.children[0]!.textContent).toBe("A");
		expect(ul.children[1]!.textContent).toBe("B");
	});

	it("omits textContent for elements with children", () => {
		const tree = treeFrom("<div><p>Text</p></div>");
		const div = tree.children[0]!;
		expect(div.textContent).toBeUndefined();
		expect(div.children[0]!.textContent).toBe("Text");
	});

	it("truncates long text content to 50 characters", () => {
		const longText = "A".repeat(100);
		const tree = treeFrom(`<p>${longText}</p>`);
		expect(tree.children[0]!.textContent).toHaveLength(50);
	});

	it("returns undefined textContent for empty elements", () => {
		const tree = treeFrom("<br />");
		// jsdom wraps <br> in <body>, body has children so no textContent
		// The <br> itself is an empty element
		const br = tree.children[0]!;
		expect(br.tag).toBe("br");
		expect(br.textContent).toBeUndefined();
	});

	it("handles element with only whitespace text", () => {
		const tree = treeFrom("<p>   </p>");
		const p = tree.children[0]!;
		// trim() + || undefined means whitespace-only returns undefined
		expect(p.textContent).toBeUndefined();
	});
});
