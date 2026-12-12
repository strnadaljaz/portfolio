const origin = "https://strnadaljaz.si";

export function GET(): Response {
    return Response.json(
        {
            $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
            skills: [
                {
                    name: "portfolio-search",
                    type: "skill-md",
                    description: "Search the public portfolio and interpret its Markdown search results.",
                    url: `${origin}/.well-known/agent-skills/portfolio-search/SKILL.md`,
                    digest: "sha256:4a29f336f3b94ef3e3dc61414faa89f912d028ce9b7749229e2b3d60afa45ee1",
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
