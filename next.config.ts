import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* config options here */
    experimental: {
        agentFeedback: true,
    },
    // cacheComponents: true,
    // partialPrefetching: true,
    async headers() {
        const sharedHeaders = [
            { key: "Vary", value: "Accept" },
            {
                key: "Content-Signal",
                value: "ai-train=no, search=yes, ai-input=yes",
            },
        ];

        return [
            {
                source: "/",
                headers: [
                    ...sharedHeaders,
                    {
                        key: "Link",
                        value:
                            '<https://strnadaljaz.si>; rel="canonical", <https://strnadaljaz.si/markdown/home>; rel="alternate"; type="text/markdown", <https://strnadaljaz.si/llms.txt>; rel="describedby"; type="text/plain", <https://strnadaljaz.si/openapi.yaml>; rel="service-desc"; type="text/yaml"',
                    },
                ],
            },
            {
                source: "/privacy",
                headers: [
                    ...sharedHeaders,
                    {
                        key: "Link",
                        value:
                            '<https://strnadaljaz.si/privacy>; rel="canonical", <https://strnadaljaz.si/markdown/privacy>; rel="alternate"; type="text/markdown", <https://strnadaljaz.si/llms.txt>; rel="describedby"; type="text/plain", <https://strnadaljaz.si/openapi.yaml>; rel="service-desc"; type="text/yaml"',
                    },
                ],
            },
            {
                source: "/blog",
                headers: [
                    ...sharedHeaders,
                    {
                        key: "Link",
                        value:
                            '<https://strnadaljaz.si/blog>; rel="canonical", <https://strnadaljaz.si/markdown/blog>; rel="alternate"; type="text/markdown", <https://strnadaljaz.si/openapi.yaml>; rel="service-desc"; type="text/yaml"',
                    },
                ],
            },
        ];
    },
};

export default nextConfig;
