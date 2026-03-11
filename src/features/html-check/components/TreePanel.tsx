import type { NodeInfo } from "../types";
import { TreeNode } from "./TreeNode";

interface TreePanelProps {
	tree: NodeInfo | null;
	selectedIndex: number | null;
	onSelectNode: (index: number | null) => void;
}

export function TreePanel({ tree, selectedIndex, onSelectNode }: TreePanelProps) {
	if (!tree) {
		return (
			<p className="py-4 text-center text-sm text-gray-600">Enter HTML to see the DOM tree.</p>
		);
	}

	const counterRef = { current: 0 };

	return (
		<div className="overflow-auto rounded-md border border-gray-200 bg-white p-2" role="tree">
			{tree.children.map((child, i) => (
				<TreeNode
					key={i}
					node={child}
					depth={0}
					selectedIndex={selectedIndex}
					onSelect={(idx) => onSelectNode(idx === selectedIndex ? null : idx)}
					counterRef={counterRef}
				/>
			))}
		</div>
	);
}
