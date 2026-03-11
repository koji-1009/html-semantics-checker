import type { NodeInfo } from "./types";

/**
 * Build a NodeInfo tree from a DOM Element.
 * Works with both jsdom and browser DOM since both implement the standard Element interface.
 *
 * This is static logic (no I/O) — safe to import from both frontmatter and Islands per CRZ rules.
 */
export function buildTree(node: Element): NodeInfo {
	const attributes: Record<string, string> = {};
	for (const attr of node.attributes) {
		attributes[attr.name] = attr.value;
	}

	const children: NodeInfo[] = [];
	for (const child of node.children) {
		children.push(buildTree(child));
	}

	const textContent =
		children.length === 0 ? node.textContent?.trim().slice(0, 50) || undefined : undefined;

	return {
		tag: node.tagName.toLowerCase(),
		attributes,
		children,
		textContent,
	};
}
