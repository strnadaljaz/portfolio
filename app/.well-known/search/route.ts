import { escapeSearchMarkdown, searchPortfolio } from "@/lib/portfolio-search";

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

    const results = searchPortfolio(query);
    if (results.length === 0) {
        return markdownResponse(
            `# Search results\n\nQuery: ${escapeSearchMarkdown(query)}\n\nNo matching public content was found.\n`
        );
    }

    const resultMarkdown = results
        .map(
            (result, index) =>
                `## ${index + 1}. [${result.title}](${result.url})\n\nSource: <${result.url}>\n\nRelevance score: ${result.score.toFixed(2)}\n\n${result.content}`
        )
        .join("\n\n---\n\n");

    return markdownResponse(
        `# Search results\n\nQuery: ${escapeSearchMarkdown(query)}\n\n${resultMarkdown}\n`
    );
}
