import { marked } from "marked";

const GITHUB_RAW_BASE =
	"https://raw.githubusercontent.com/koji-1009/crumple-zone-architecture/main";

const CRZ_DOC_PATH = "architecture.md";

export interface FetchResult {
	ok: true;
	html: string;
	fetchedAt: string;
	sourceUrl: string;
}

export interface FetchError {
	ok: false;
	status: number | null;
	message: string;
	sourceUrl: string;
}

export type DocResult = FetchResult | FetchError;

/**
 * Fetch CRZ documentation from GitHub.
 * Backend boundary — only called from frontmatter.
 */
export async function fetchCrzDoc(): Promise<DocResult> {
	const sourceUrl = `${GITHUB_RAW_BASE}/${CRZ_DOC_PATH}`;

	try {
		const res = await fetch(sourceUrl);

		if (!res.ok) {
			return {
				ok: false,
				status: res.status,
				message: `GitHub returned ${res.status} ${res.statusText}`,
				sourceUrl,
			};
		}

		const markdown = await res.text();
		const html = await marked(markdown);
		const fetchedAt = new Date().toISOString();

		return { ok: true, html, fetchedAt, sourceUrl };
	} catch (e) {
		return {
			ok: false,
			status: null,
			message: e instanceof Error ? e.message : "Unknown error",
			sourceUrl,
		};
	}
}
