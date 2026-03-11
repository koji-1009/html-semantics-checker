import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { buildTree } from "../build-tree";
import { runChecks } from "../check-runner";
import type { CheckResult, NodeInfo, Severity } from "../types";

const DEBOUNCE_MS = 300;

export function useAnalyzer(initialHtml: string) {
	const [html, setHtml] = useState(initialHtml);
	const [allResults, setAllResults] = useState<CheckResult[]>([]);
	const [tree, setTree] = useState<NodeInfo | null>(null);
	const [selectedNodeIndex, setSelectedNodeIndex] = useState<number | null>(null);
	const [severityFilter, setSeverityFilter] = useState<Set<Severity>>(
		new Set(["error", "warning", "info"]),
	);
	const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

	useEffect(() => {
		clearTimeout(timerRef.current);
		timerRef.current = setTimeout(() => {
			if (!html.trim()) {
				setAllResults([]);
				setTree(null);
				return;
			}
			const parser = new DOMParser();
			const doc = parser.parseFromString(html, "text/html");
			setAllResults(runChecks(doc));
			setTree(buildTree(doc.body));
		}, DEBOUNCE_MS);

		return () => clearTimeout(timerRef.current);
	}, [html]);

	const filteredResults = useMemo(
		() => allResults.filter((r) => severityFilter.has(r.severity)),
		[allResults, severityFilter],
	);

	const toggleSeverity = useCallback((severity: Severity) => {
		setSeverityFilter((prev) => {
			const next = new Set(prev);
			if (next.has(severity)) {
				next.delete(severity);
			} else {
				next.add(severity);
			}
			return next;
		});
	}, []);

	const selectNode = useCallback((index: number | null) => setSelectedNodeIndex(index), []);

	return {
		html,
		setHtml,
		results: filteredResults,
		allResults,
		tree,
		selectedNodeIndex,
		severityFilter,
		toggleSeverity,
		selectNode,
	};
}
