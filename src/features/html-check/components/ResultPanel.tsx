import type { CheckResult, Severity } from "../types";

interface ResultPanelProps {
	results: CheckResult[];
	allResults: CheckResult[];
	severityFilter: Set<Severity>;
	onToggleSeverity: (severity: Severity) => void;
}

const SEVERITY_CONFIG = {
	error: { label: "Error", bg: "bg-red-100", text: "text-red-700", border: "border-red-300" },
	warning: {
		label: "Warning",
		bg: "bg-amber-100",
		text: "text-amber-700",
		border: "border-amber-300",
	},
	info: { label: "Info", bg: "bg-blue-100", text: "text-blue-700", border: "border-blue-300" },
} as const;

const SEVERITIES: Severity[] = ["error", "warning", "info"];

export function ResultPanel({
	results,
	allResults,
	severityFilter,
	onToggleSeverity,
}: ResultPanelProps) {
	return (
		<div>
			<div className="mb-3 flex items-center gap-2">
				<span className="text-sm font-medium text-gray-700">Filter:</span>
				{SEVERITIES.map((s) => {
					const config = SEVERITY_CONFIG[s];
					const count = allResults.filter((r) => r.severity === s).length;
					const active = severityFilter.has(s);
					return (
						<button
							key={s}
							type="button"
							onClick={() => onToggleSeverity(s)}
							className={`rounded-full px-2.5 py-0.5 text-xs font-medium transition-opacity ${config.bg} ${config.text} ${
								active ? "opacity-100" : "opacity-40"
							}`}
						>
							{config.label} ({count})
						</button>
					);
				})}
			</div>

			{results.length === 0 ? (
				<p className="py-4 text-center text-sm text-gray-600">
					{allResults.length === 0 ? "No issues found." : "No issues match the current filter."}
				</p>
			) : (
				<ul className="space-y-2">
					{results.map((result, i) => {
						const config = SEVERITY_CONFIG[result.severity];
						return (
							<li key={i} className={`rounded-md border p-3 ${config.border} ${config.bg}`}>
								<div className="flex items-start gap-2">
									<span
										className={`mt-0.5 rounded px-1.5 py-0.5 text-xs font-medium uppercase ${config.text}`}
									>
										{config.label}
									</span>
									<div className="min-w-0 flex-1">
										<p className={`font-medium ${config.text}`}>{result.message}</p>
										<code className="mt-1 block truncate text-xs opacity-75">{result.element}</code>
									</div>
								</div>
							</li>
						);
					})}
				</ul>
			)}
		</div>
	);
}
