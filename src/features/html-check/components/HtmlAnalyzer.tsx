import type { HtmlSample } from "../samples";
import { ErrorBoundary } from "./ErrorBoundary";
import { HtmlPreview } from "./HtmlPreview";
import { ResultPanel } from "./ResultPanel";
import { TreePanel } from "./TreePanel";
import { useAnalyzer } from "./useAnalyzer";

interface HtmlAnalyzerProps {
	initialHtml?: string;
	samples?: readonly HtmlSample[];
}

function HtmlAnalyzerInner({ initialHtml = "", samples }: HtmlAnalyzerProps) {
	const {
		html,
		setHtml,
		results,
		allResults,
		tree,
		selectedNodeIndex,
		severityFilter,
		toggleSeverity,
		selectNode,
	} = useAnalyzer(initialHtml);

	return (
		<div className="space-y-4">
			{/* Sample selector */}
			{samples && samples.length > 0 && (
				<fieldset>
					<legend className="mb-2 text-sm font-medium text-gray-700">Try a sample:</legend>
					<div className="flex flex-wrap gap-2">
						{samples.map((sample) => (
							<button
								key={sample.id}
								type="button"
								onClick={() => setHtml(sample.html)}
								title={sample.description}
								className="rounded-full border border-gray-300 bg-white px-3 py-1 text-sm text-gray-700 transition-colors hover:border-gray-400 hover:bg-gray-50"
							>
								{sample.label}
							</button>
						))}
					</div>
				</fieldset>
			)}

			{/* Input + Preview side by side */}
			<div className="grid gap-4 lg:grid-cols-2">
				<div>
					<div className="mb-1.5 flex items-center justify-between">
						<label htmlFor="realtime-input" className="text-sm font-medium text-gray-700">
							HTML
						</label>
						{html && (
							<button
								type="button"
								onClick={() => setHtml("")}
								className="rounded px-2 py-0.5 text-xs text-gray-600 hover:bg-gray-100 hover:text-gray-900"
							>
								Clear
							</button>
						)}
					</div>
					<textarea
						id="realtime-input"
						value={html}
						onChange={(e) => setHtml(e.target.value)}
						rows={12}
						className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 font-mono text-sm shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
						placeholder='<div onclick="doSomething()">Click me</div>'
					/>
				</div>
				<div>
					<p className="mb-1.5 text-sm font-medium text-gray-700">Preview</p>
					<HtmlPreview html={html} />
				</div>
			</div>

			{/* Findings + Tree side by side */}
			<div className="grid gap-4 lg:grid-cols-2">
				<div>
					<h3 className="mb-2 text-sm font-semibold text-gray-700">Findings</h3>
					<ResultPanel
						results={results}
						allResults={allResults}
						severityFilter={severityFilter}
						onToggleSeverity={toggleSeverity}
					/>
				</div>
				<div>
					<h3 className="mb-2 text-sm font-semibold text-gray-700">DOM Tree</h3>
					<TreePanel tree={tree} selectedIndex={selectedNodeIndex} onSelectNode={selectNode} />
				</div>
			</div>
		</div>
	);
}

function Fallback() {
	return (
		<div className="rounded-md border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
			<p className="font-medium">Real-time analysis is temporarily unavailable.</p>
			<p className="mt-1">Use the form above to check your HTML.</p>
		</div>
	);
}

export default function HtmlAnalyzer(props: HtmlAnalyzerProps) {
	return (
		<ErrorBoundary fallback={<Fallback />}>
			<HtmlAnalyzerInner {...props} />
		</ErrorBoundary>
	);
}
