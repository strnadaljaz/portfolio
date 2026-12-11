import { getMarkdownDocument } from "@/lib/markdown";

const searchablePages = [
    {
        slug: "home",
        title: "Aljaž Strnad — Portfolio",
        url: "https://strnadaljaz.si",
        content: getMarkdownDocument("home") ?? "",
    },
    {
        slug: "privacy",
        title: "Privacy Policy",
        url: "https://strnadaljaz.si/privacy",
        content: getMarkdownDocument("privacy") ?? "",
    },
];

function normalizeText(value: string): string {
    return value
        .normalize("NFKD")
        .replace(/\p{M}/gu, "")
        .toLowerCase();
}

function tokenize(value: string): string[] {
    return normalizeText(value).match(/[\p{L}\p{N}]{2,}/gu) ?? [];
}

function escapeMarkdown(value: string): string {
    return value.replace(/[\\`*_{}[\]()#+.!|>~-]/g, "\\$&");
}

function search(query: string) {
    const terms = [...new Set(tokenize(query))];
    if (terms.length === 0) return [];

    return searchablePages
        .flatMap((page) =>
            page.content
                .split(/(?=^#{1,3}\s)/m)
                .map((section) => {
                    const sectionTerms = new Set(tokenize(section));
                    const matches = terms.filter((term) => sectionTerms.has(term));
                    if (matches.length === 0) return undefined;

                    const heading = section.match(/^#{1,3}\s+(.+)$/m)?.[1];
                    return {
                        title: heading ?? page.title,
                        url: page.url,
                        content: section.trim().slice(0, 1200),
                        score: matches.length / terms.length,
                    };
                })
                .filter((result) => result !== undefined)
        )
        .sort((left, right) => right.score - left.score)
        .slice(0, 5);
}

function markdownResponse(body: string, status = 200): Response {
    return new Response(body, {
        status,
        headers: {
            "Content-Type": "text/markdown; charset=utf-8",
            "Content-Signal": "ai-train=no, search=yes, ai-input=yes",
            "Cache-Control": "public, max-age=0, s-maxage=300, stale-while-revalidate=600",
            "X-Content-Type-Options": "nosniff",
        },
    });
}

export function GET(request: Request): Response {
    const query = new URL(request.url).searchParams.get("q")?.trim();
    if (!query || query.length > 200 || /\p{Cc}/u.test(query)) {
        return new Response("A non-empty q query of at most 200 characters is required.\n", {
            status: 400,
            headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
    }

    const results = search(query);
    if (results.length === 0) {
        return markdownResponse(
            `# Search results\n\nQuery: ${escapeMarkdown(query)}\n\nNo matching public content was found.\n`
        );
    }

    const resultMarkdown = results
        .map(
            (result, index) =>
                `## ${index + 1}. [${result.title}](${result.url})\n\nSource: <${result.url}>\n\nRelevance score: ${result.score.toFixed(2)}\n\n${result.content}`
        )
        .join("\n\n---\n\n");

    return markdownResponse(
        `# Search results\n\nQuery: ${escapeMarkdown(query)}\n\n${resultMarkdown}\n`
    );
}
