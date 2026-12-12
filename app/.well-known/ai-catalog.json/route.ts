const origin = "https://strnadaljaz.si";

export function GET(): Response {
    return Response.json(
        {
            specVersion: "1.0",
            host: {
                displayName: "Aljaž Strnad",
                identifier: "did:web:strnadaljaz.si",
            },
            entries: [
                {
                    identifier: "urn:air:strnadaljaz.si:server:portfolio-mcp",
                    displayName: "Aljaž Strnad Portfolio MCP Server",
                    type: "application/mcp-server-card+json",
                    url: `${origin}/.well-known/mcp/server-card.json`,
                    representativeQueries: [
                        "Search Aljaž Strnad's public portfolio",
                        "Find projects and skills on the portfolio",
                        "Look up public experience and education details",
                    ],
                },
                {
                    identifier: "urn:air:strnadaljaz.si:api:portfolio-search",
                    displayName: "Portfolio Search API",
                    type: "application/vnd.oai.openapi+yaml",
                    url: `${origin}/openapi.yaml`,
                    representativeQueries: [
                        "Search public portfolio pages by a topic",
                        "Find matching portfolio sections with source URLs",
                    ],
                },
                {
                    identifier: "urn:air:strnadaljaz.si:skills:portfolio-search",
                    displayName: "Portfolio Search Agent Skill",
                    type: "text/markdown",
                    url: `${origin}/.well-known/agent-skills/portfolio-search/SKILL.md`,
                    representativeQueries: [
                        "How do I search this portfolio?",
                        "What endpoint returns portfolio search results?",
                    ],
                },
            ],
        },
        {
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Cache-Control": "public, max-age=300, stale-while-revalidate=600",
                "X-Content-Type-Options": "nosniff",
            },
        }
    );
}
