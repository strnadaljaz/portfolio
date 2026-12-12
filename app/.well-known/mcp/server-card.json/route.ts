const origin = "https://strnadaljaz.si";
const endpoint = `${origin}/api/mcp`;

export function GET(): Response {
    return Response.json(
        {
            $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
            name: "si.strnadaljaz/portfolio",
            version: "1.0.0",
            description: "Read-only tools for searching Aljaž Strnad's public portfolio.",
            title: "Aljaž Strnad Portfolio",
            websiteUrl: origin,
            remotes: [
                {
                    type: "streamable-http",
                    url: endpoint,
                    supportedProtocolVersions: ["2025-03-26"],
                },
            ],
            serverInfo: {
                name: "Aljaž Strnad Portfolio",
                version: "1.0.0",
            },
            endpoint,
            transport: {
                type: "streamable-http",
                endpoint,
            },
            capabilities: {
                tools: ["search_portfolio"],
                resources: [],
                prompts: [],
            },
        },
        {
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Cache-Control": "public, max-age=300, stale-while-revalidate=600",
                "Content-Type": "application/mcp-server-card+json; charset=utf-8",
                "X-Content-Type-Options": "nosniff",
            },
        }
    );
}
