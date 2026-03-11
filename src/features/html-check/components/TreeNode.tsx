import { useState } from "react";
import type { NodeInfo } from "../types";

interface TreeNodeProps {
	node: NodeInfo;
	depth: number;
	selectedIndex: number | null;
	onSelect: (index: number) => void;
	counterRef: { current: number };
}

export function TreeNode({ node, depth, selectedIndex, onSelect, counterRef }: TreeNodeProps) {
	const [expanded, setExpanded] = useState(depth < 2);
	const myIndex = counterRef.current++;
	const isSelected = myIndex === selectedIndex;
	const hasChildren = node.children.length > 0;

	const attrs = Object.entries(node.attributes)
		.map(([k, v]) => (v ? `${k}="${v}"` : k))
		.join(" ");

	return (
		<div className="font-mono text-sm">
			<div
				className={`flex cursor-pointer items-center gap-1 rounded px-1 py-0.5 hover:bg-gray-100 ${
					isSelected ? "bg-blue-100 ring-1 ring-blue-300" : ""
				}`}
				style={{ paddingLeft: `${depth * 16}px` }}
				onClick={() => onSelect(myIndex)}
				role="treeitem"
				aria-expanded={hasChildren ? expanded : undefined}
				aria-selected={isSelected}
				tabIndex={0}
				onKeyDown={(e) => {
					if (e.key === "Enter" || e.key === " ") {
						e.preventDefault();
						onSelect(myIndex);
					}
				}}
			>
				{hasChildren && (
					<button
						type="button"
						className="flex h-4 w-4 items-center justify-center text-gray-600 hover:text-gray-700"
						onClick={(e) => {
							e.stopPropagation();
							setExpanded(!expanded);
						}}
						aria-label={expanded ? "Collapse" : "Expand"}
					>
						{expanded ? "\u25BE" : "\u25B8"}
					</button>
				)}
				{!hasChildren && <span className="inline-block w-4" />}
				<span className="text-purple-700">&lt;{node.tag}</span>
				{attrs && <span className="text-green-700"> {attrs}</span>}
				<span className="text-purple-700">&gt;</span>
				{node.textContent && (
					<span className="ml-1 truncate text-gray-600">{node.textContent}</span>
				)}
			</div>
			{expanded &&
				hasChildren &&
				node.children.map((child, i) => (
					<TreeNode
						key={i}
						node={child}
						depth={depth + 1}
						selectedIndex={selectedIndex}
						onSelect={onSelect}
						counterRef={counterRef}
					/>
				))}
		</div>
	);
}
