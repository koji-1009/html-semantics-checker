import { JSDOM } from "jsdom";
import { runChecks } from "../check-runner";
import type { CheckResult } from "../types";

/**
 * Server-side HTML analyzer. Uses jsdom to parse HTML, then delegates
 * to the shared check runner.
 * Backend boundary — only called from frontmatter.
 */
export function analyzeHtml(html: string): CheckResult[] {
	const dom = new JSDOM(html);
	return runChecks(dom.window.document);
}
