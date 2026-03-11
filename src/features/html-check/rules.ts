import type { CheckRule } from "./types";

export const CHECK_RULES = [
	{
		id: "div-onclick",
		severity: "error",
		category: "element-choice",
		description: "<div> with onclick handler should be a <button>",
		rationale:
			"A <div> with an onclick handler is not keyboard accessible and lacks button semantics. Screen readers cannot identify it as an interactive element.",
	},
	{
		id: "button-navigation",
		severity: "warning",
		category: "element-choice",
		description: "<button> used for navigation should be an <a>",
		rationale:
			"Links (<a>) communicate navigation intent. Buttons communicate action intent. Using a button for navigation prevents middle-click to open in new tab and breaks browser history expectations.",
	},
	{
		id: "section-without-heading",
		severity: "warning",
		category: "structure",
		description: "<section> without a heading (<h2>–<h6>)",
		rationale:
			"A <section> represents a thematic grouping of content and should have a heading. Without one, assistive technology cannot describe the section's purpose.",
	},
	{
		id: "skipped-heading-level",
		severity: "warning",
		category: "structure",
		description: "Skipped heading level",
		rationale:
			"Heading levels should increase by one. Skipping levels (e.g., <h1> to <h3>) breaks the document outline and confuses screen reader users navigating by headings.",
	},
	{
		id: "label-input-association",
		severity: "error",
		category: "forms",
		description: "<label> not associated with an <input>",
		rationale:
			"A <label> without a for attribute matching an input's id (or without wrapping an input) provides no accessible name. Clicking the label won't focus the input.",
	},
	{
		id: "button-missing-type",
		severity: "warning",
		category: "forms",
		description: "<button> missing type attribute",
		rationale:
			'A <button> without a type attribute defaults to type="submit", which may cause unintended form submissions. Always specify type="button", type="submit", or type="reset".',
	},
	{
		id: "img-missing-alt",
		severity: "error",
		category: "accessibility",
		description: "<img> missing alt attribute",
		rationale:
			'Every <img> must have an alt attribute. Decorative images use alt="". Informative images need descriptive text. Without alt, screen readers may read the file path.',
	},
	{
		id: "table-missing-thead",
		severity: "warning",
		category: "accessibility",
		description: "<table> without <thead> or <th>",
		rationale:
			"Tables without header cells (<th>) or a <thead> section are not properly structured for assistive technology. Screen readers use headers to associate data cells with their column/row.",
	},
	{
		id: "article-independence",
		severity: "info",
		category: "semantics",
		description: "<article> independence check",
		rationale:
			"An <article> should be independently distributable or reusable (e.g., a blog post, comment, or widget). If the content doesn't make sense on its own, <section> may be more appropriate.",
	},
	{
		id: "duplicate-main",
		severity: "error",
		category: "semantics",
		description: "Duplicate <main> element",
		rationale:
			"A document must have at most one visible <main> element. Multiple <main> elements confuse assistive technology about where the primary content begins.",
	},
] as const satisfies readonly CheckRule[];

export type RuleId = (typeof CHECK_RULES)[number]["id"];
