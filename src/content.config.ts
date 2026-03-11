import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const tags = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/tags" }),
	schema: z.object({
		tag: z.string(),
		category: z.enum(["structure", "form", "interaction", "table", "meta"]),
		summary: z.string(),
		flutterAnalogy: z.string().optional(),
		relatedTags: z.array(z.string()).optional(),
	}),
});

export const collections = { tags };
