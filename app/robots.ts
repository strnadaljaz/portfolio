import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            { userAgent: "*", disallow: "/" },
            ...[
                "Googlebot",
                "Googlebot-Image",
                "Bingbot",
                "GPTBot",
                "ClaudeBot",
                "PerplexityBot",
                "Google-Extended",
                "OAI-SearchBot",
                "Twitterbot",
                "facebookexternalhit",
                "LinkedInBot",
                "Slackbot",
                "Discordbot",
            ].map((userAgent) => ({ userAgent, allow: "/" })),
        ],
        sitemap: "https://strnadaljaz.si/sitemap.xml",
        host: "https://strnadaljaz.si",
    };
}
