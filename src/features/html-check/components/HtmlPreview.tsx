interface HtmlPreviewProps {
	html: string;
}

export function HtmlPreview({ html }: HtmlPreviewProps) {
	if (!html.trim()) {
		return (
			<div className="flex h-full min-h-[280px] items-center justify-center rounded-md border-2 border-dashed border-gray-200 bg-white">
				<p className="text-sm text-gray-600">Preview will appear here.</p>
			</div>
		);
	}

	return (
		<iframe
			srcDoc={html}
			sandbox=""
			title="HTML Preview"
			width="100%"
			height="280"
			className="h-full min-h-[280px] w-full rounded-md border border-gray-300 bg-white"
		/>
	);
}
