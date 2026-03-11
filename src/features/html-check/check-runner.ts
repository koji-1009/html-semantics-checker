import { CHECK_RULES, type RuleId } from "./rules";
import type { CheckResult } from "./types";

const RULE_MAP = new Map(CHECK_RULES.map((r) => [r.id, r]));

/**
 * Run all check rules against a parsed Document.
 * Works with both jsdom (server) and DOMParser (browser) since
 * both implement the standard Document interface.
 *
 * This is static logic (no I/O, no async, no secrets) — safe to
 * import from both frontmatter and Islands per CRZ rules.
 */
export function runChecks(doc: Document): CheckResult[] {
	const results: CheckResult[] = [];

	for (const el of doc.querySelectorAll("div[onclick], span[onclick]")) {
		const rule = ruleFor("div-onclick");
		results.push({
			ruleId: rule.id,
			severity: rule.severity,
			message: `${rule.description}. Use <button> for interactive elements.`,
			element: outerSnippet(el),
			tagRef: "button",
		});
	}

	// Query buttons once for both button-navigation and button-missing-type checks
	const buttons = doc.querySelectorAll("button");

	const navRule = ruleFor("button-navigation");
	const typeRule = ruleFor("button-missing-type");
	for (const el of buttons) {
		const onclick = el.getAttribute("onclick") ?? "";
		if (
			onclick.includes("location") ||
			onclick.includes("navigate") ||
			onclick.includes("window.open")
		) {
			results.push({
				ruleId: navRule.id,
				severity: navRule.severity,
				message: `${navRule.description}. This button appears to navigate — use <a href="..."> instead.`,
				element: outerSnippet(el),
				tagRef: "a",
			});
		}

		if (!el.hasAttribute("type")) {
			results.push({
				ruleId: typeRule.id,
				severity: typeRule.severity,
				message: `${typeRule.description}. Add type="button", type="submit", or type="reset".`,
				element: outerSnippet(el),
				tagRef: "button",
			});
		}
	}

	const sectionRule = ruleFor("section-without-heading");
	for (const el of doc.querySelectorAll("section")) {
		if (!el.querySelector("h1, h2, h3, h4, h5, h6")) {
			results.push({
				ruleId: sectionRule.id,
				severity: sectionRule.severity,
				message: `${sectionRule.description}. Add a heading to describe this section's content.`,
				element: outerSnippet(el),
				tagRef: "section",
			});
		}
	}

	const headingRule = ruleFor("skipped-heading-level");
	const headings = doc.querySelectorAll("h1, h2, h3, h4, h5, h6");
	let prevLevel = 0;
	for (const el of headings) {
		const level = parseInt(el.tagName[1]!, 10);
		if (prevLevel > 0 && level > prevLevel + 1) {
			results.push({
				ruleId: headingRule.id,
				severity: headingRule.severity,
				message: `Heading level skipped from <h${prevLevel}> to <h${level}>. Use <h${prevLevel + 1}> instead.`,
				element: outerSnippet(el),
			});
		}
		prevLevel = level;
	}

	const labelRule = ruleFor("label-input-association");
	for (const label of doc.querySelectorAll("label")) {
		const forAttr = label.getAttribute("for");
		const wrapsInput = label.querySelector("input, select, textarea");
		if (!forAttr && !wrapsInput) {
			results.push({
				ruleId: labelRule.id,
				severity: labelRule.severity,
				message: `${labelRule.description}. Add a "for" attribute or wrap the input inside the label.`,
				element: outerSnippet(label),
			});
		} else if (forAttr && !doc.getElementById(forAttr)) {
			results.push({
				ruleId: labelRule.id,
				severity: labelRule.severity,
				message: `<label for="${forAttr}"> references a non-existent id. No matching element found.`,
				element: outerSnippet(label),
			});
		}
	}

	const imgRule = ruleFor("img-missing-alt");
	for (const el of doc.querySelectorAll("img")) {
		if (!el.hasAttribute("alt")) {
			results.push({
				ruleId: imgRule.id,
				severity: imgRule.severity,
				message: `${imgRule.description}. Add alt="" for decorative images or descriptive text for informative ones.`,
				element: outerSnippet(el),
				tagRef: "img",
			});
		}
	}

	const tableRule = ruleFor("table-missing-thead");
	for (const el of doc.querySelectorAll("table")) {
		if (!el.querySelector("thead") && !el.querySelector("th")) {
			results.push({
				ruleId: tableRule.id,
				severity: tableRule.severity,
				message: `${tableRule.description}. Add <thead> with <th> elements to define column headers.`,
				element: outerSnippet(el),
				tagRef: "table",
			});
		}
	}

	const articleRule = ruleFor("article-independence");
	for (const el of doc.querySelectorAll("article")) {
		if (!el.querySelector("h1, h2, h3, h4, h5, h6")) {
			results.push({
				ruleId: articleRule.id,
				severity: articleRule.severity,
				message:
					"<article> without a heading may not be independently meaningful. Consider if <section> is more appropriate.",
				element: outerSnippet(el),
				tagRef: "article",
			});
		}
	}

	const mains = doc.querySelectorAll("main");
	if (mains.length > 1) {
		const rule = ruleFor("duplicate-main");
		for (const el of mains) {
			results.push({
				ruleId: rule.id,
				severity: rule.severity,
				message: `${rule.description}. Only one <main> element should exist per document.`,
				element: outerSnippet(el),
				tagRef: "main",
			});
		}
	}

	return results;
}

function ruleFor(id: RuleId) {
	const rule = RULE_MAP.get(id);
	if (!rule) {
		throw new Error(`Unknown rule ID: ${id}`);
	}
	return rule;
}

/**
 * Build a snippet of the element's opening tag only,
 * avoiding full subtree serialization.
 */
export function outerSnippet(el: Element, maxLen = 80): string {
	let snippet = `<${el.tagName.toLowerCase()}`;
	for (const attr of el.attributes) {
		const next = attr.value ? ` ${attr.name}="${attr.value}"` : ` ${attr.name}`;
		if (snippet.length + next.length > maxLen - 1) {
			return `${snippet}\u2026`;
		}
		snippet += next;
	}
	snippet += ">";
	if (snippet.length <= maxLen) return snippet;
	return `${snippet.slice(0, maxLen)}\u2026`;
}
