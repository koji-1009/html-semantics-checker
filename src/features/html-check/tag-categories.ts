export const TAG_CATEGORIES = [
	{
		key: "structure",
		label: "Structure",
		description: "Elements that define the document's layout and semantic regions.",
		color: "border-emerald-300 bg-emerald-50",
		badge: "bg-emerald-100 text-emerald-800",
	},
	{
		key: "interaction",
		label: "Interaction",
		description: "Elements for user actions and navigation.",
		color: "border-sky-300 bg-sky-50",
		badge: "bg-sky-100 text-sky-800",
	},
	{
		key: "form",
		label: "Forms",
		description: "Elements for data input and form controls.",
		color: "border-violet-300 bg-violet-50",
		badge: "bg-violet-100 text-violet-800",
	},
	{
		key: "table",
		label: "Tables",
		description: "Elements for displaying tabular data.",
		color: "border-orange-300 bg-orange-50",
		badge: "bg-orange-100 text-orange-800",
	},
	{
		key: "meta",
		label: "Meta / Media",
		description: "Elements for images, metadata, and embedded content.",
		color: "border-gray-300 bg-gray-50",
		badge: "bg-gray-100 text-gray-800",
	},
] as const;

export type TagCategoryKey = (typeof TAG_CATEGORIES)[number]["key"];

export function getCategoryConfig(key: string) {
	return TAG_CATEGORIES.find((c) => c.key === key);
}
