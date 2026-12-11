import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    const publicContentSignals = {
        "Content-Signal": "ai-train=no, search=yes, ai-input=yes",
    };

    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                other: publicContentSignals,
            },
            {
                userAgent: [
                    "Googlebot",
                    "Googlebot-Image",
                    "Bingbot",
                    "OAI-SearchBot",
                    "ChatGPT-User",
                    "Claude-SearchBot",
                    "Claude-User",
                    "PerplexityBot",
                ],
                allow: "/",
                other: publicContentSignals,
            },
            {
                userAgent: ["GPTBot", "ClaudeBot", "Google-Extended"],
                disallow: "/",
                other: { "Content-Signal": "ai-train=no" },
            },
        ],
        sitemap: "https://strnadaljaz.si/sitemap.xml",
        host: "https://strnadaljaz.si",
    };
}
