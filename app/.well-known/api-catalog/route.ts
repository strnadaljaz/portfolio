const origin = "https://strnadaljaz.si";
const searchEndpoint = `${origin}/.well-known/search`;

export function GET(): Response {
    return Response.json(
        {
            linkset: [
                {
                    anchor: searchEndpoint,
                    "service-desc": [
                        {
                            href: `${origin}/openapi.yaml`,
                            type: "text/yaml",
                        },
                    ],
                    "service-doc": [
                        {
                            href: `${origin}/api-search.md`,
                            type: "text/markdown",
                        },
                    ],
                    status: [
                        {
                            href: `${origin}/api/health`,
                            type: "application/json",
                        },
                    ],
                },
            ],
        },
        {
            headers: {
                "Content-Type": "application/linkset+json; charset=utf-8",
                "Cache-Control": "public, max-age=300, stale-while-revalidate=600",
                "X-Content-Type-Options": "nosniff",
            },
        }
    );
}
