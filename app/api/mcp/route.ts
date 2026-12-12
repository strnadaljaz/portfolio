import { searchPortfolio } from "@/lib/portfolio-search";

type JsonRpcId = string | number | null;
type JsonObject = Record<string, unknown>;

const toolDefinition = {
    name: "search_portfolio",
    description: "Search the public portfolio and privacy policy for matching sections.",
    inputSchema: {
        type: "object",
        properties: {
            query: {
                type: "string",
                description: "A topic, project, skill, or other phrase to search for.",
                minLength: 1,
                maxLength: 200,
            },
        },
        required: ["query"],
        additionalProperties: false,
    },
};

function isObject(value: unknown): value is JsonObject {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function rpcResponse(id: JsonRpcId, result: unknown): Response {
    return Response.json(
        { jsonrpc: "2.0", id, result },
        {
            headers: {
                "Cache-Control": "no-store",
                "X-Content-Type-Options": "nosniff",
            },
        }
    );
}

function rpcError(id: JsonRpcId, code: number, message: string): Response {
    return Response.json(
        { jsonrpc: "2.0", id, error: { code, message } },
        {
            headers: {
                "Cache-Control": "no-store",
                "X-Content-Type-Options": "nosniff",
            },
        }
    );
}

export async function POST(request: Request): Promise<Response> {
    let payload: unknown;
    try {
        payload = await request.json();
    } catch {
        return rpcError(null, -32700, "Parse error");
    }

    if (!isObject(payload) || payload.jsonrpc !== "2.0" || typeof payload.method !== "string") {
        return rpcError(null, -32600, "Invalid Request");
    }

    const hasId = Object.hasOwn(payload, "id");
    const id = payload.id;
    if (
        hasId &&
        id !== null &&
        typeof id !== "string" &&
        typeof id !== "number"
    ) {
        return rpcError(null, -32600, "Invalid Request");
    }
    const requestId = hasId ? (id as JsonRpcId) : null;

    if (payload.method.startsWith("notifications/")) {
        return new Response(null, {
            status: 202,
            headers: { "Cache-Control": "no-store" },
        });
    }

    if (!hasId) {
        return rpcError(null, -32600, "Requests must include an id");
    }

    const params = isObject(payload.params) ? payload.params : {};
    if (payload.method === "initialize") {
        return rpcResponse(requestId, {
            protocolVersion: "2025-03-26",
            capabilities: { tools: {} },
            serverInfo: {
                name: "Aljaž Strnad Portfolio",
                version: "1.0.0",
            },
        });
    }

    if (payload.method === "tools/list") {
        return rpcResponse(requestId, { tools: [toolDefinition] });
    }

    if (payload.method === "tools/call") {
        if (typeof params.name !== "string" || params.name !== toolDefinition.name) {
            return rpcError(requestId, -32602, "Unknown tool");
        }
        if (!isObject(params.arguments) || typeof params.arguments.query !== "string") {
            return rpcError(requestId, -32602, "The query argument must be a string");
        }

        const query = params.arguments.query.trim();
        if (!query || query.length > 200 || /\p{Cc}/u.test(query)) {
            return rpcError(requestId, -32602, "The query must contain 1 to 200 printable characters");
        }

        const results = searchPortfolio(query);
        const text = results.length
            ? results
                  .map(
                      (result) =>
                          `## ${result.title}\nSource: ${result.url}\nRelevance score: ${result.score.toFixed(2)}\n\n${result.content}`
                  )
                  .join("\n\n---\n\n")
            : "No matching public content was found.";

        return rpcResponse(requestId, {
            content: [{ type: "text", text }],
            isError: false,
        });
    }

    return rpcError(requestId, -32601, "Method not found");
}
