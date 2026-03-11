export type Severity = "error" | "warning" | "info";

export interface CheckResult {
	ruleId: string;
	severity: Severity;
	message: string;
	element: string;
	tagRef?: string;
}

export interface CheckRule {
	id: string;
	severity: Severity;
	category: "element-choice" | "structure" | "forms" | "accessibility" | "semantics";
	description: string;
	rationale: string;
}

export interface NodeInfo {
	tag: string;
	attributes: Record<string, string>;
	children: NodeInfo[];
	textContent?: string | undefined;
}
