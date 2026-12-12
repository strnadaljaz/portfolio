"use client";

import { useEffect } from "react";

type WebMcpTool = {
    name: string;
    title: string;
    description: string;
    inputSchema: Record<string, unknown>;
    execute: (input: Record<string, unknown>) => Promise<string>;
};

type WebMcpContext = {
    registerTool(
        tool: WebMcpTool,
        options?: { signal?: AbortSignal }
    ): Promise<unknown>;
};

declare global {
    interface Document {
        modelContext?: WebMcpContext;
    }

    interface Navigator {
        modelContext?: WebMcpContext;
    }
}

const sections = ["about", "projects", "experience", "skills", "education", "contact"];

export default function WebMcpTools() {
    useEffect(() => {
        const modelContext = document.modelContext ?? navigator.modelContext;
        if (!modelContext) return;

        const controller = new AbortController();
        const tools: WebMcpTool[] = [
            {
                name: "search_portfolio",
                title: "Search portfolio",
                description: "Search public portfolio and privacy content for matching sections.",
                inputSchema: {
                    type: "object",
                    properties: {
                        query: {
                            type: "string",
                            description: "A topic, project, skill, or phrase to search for.",
                            minLength: 1,
                            maxLength: 200,
                        },
                    },
                    required: ["query"],
                    additionalProperties: false,
                },
                async execute(input) {
                    if (typeof input.query !== "string" || !input.query.trim()) {
                        return JSON.stringify({ error: "A non-empty query is required." });
                    }

                    const url = new URL("/.well-known/search", window.location.origin);
                    url.searchParams.set("q", input.query);
                    const response = await fetch(url, { signal: controller.signal });
                    if (!response.ok) {
                        throw new Error(`Portfolio search failed with HTTP ${response.status}`);
                    }
                    return await response.text();
                },
            },
            {
                name: "navigate_portfolio",
                title: "Navigate portfolio",
                description: "Scroll the current portfolio page to one of its named sections.",
                inputSchema: {
                    type: "object",
                    properties: {
                        section: {
                            type: "string",
                            enum: sections,
                            description: "The section to display.",
                        },
                    },
                    required: ["section"],
                    additionalProperties: false,
                },
                async execute(input) {
                    if (typeof input.section !== "string" || !sections.includes(input.section)) {
                        return JSON.stringify({ error: "Choose a valid portfolio section." });
                    }
                    const section = document.getElementById(input.section);
                    if (!section) {
                        throw new Error(`Portfolio section "${input.section}" is unavailable`);
                    }
                    section.scrollIntoView({ behavior: "smooth", block: "start" });
                    return JSON.stringify({ navigatedTo: input.section });
                },
            },
        ];

        tools.forEach((tool) => {
            void modelContext.registerTool(tool, { signal: controller.signal }).catch((error: unknown) => {
                if (!controller.signal.aborted) {
                    console.error(`Unable to register WebMCP tool "${tool.name}"`, error);
                }
            });
        });

        return () => controller.abort();
    }, []);

    return null;
}
