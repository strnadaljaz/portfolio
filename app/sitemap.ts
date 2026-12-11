import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: "https://strnadaljaz.si/",
            changeFrequency: "monthly",
            priority: 1,
        },
        {
            url: "https://strnadaljaz.si/privacy",
            changeFrequency: "yearly",
            priority: 0.3,
        },
    ];
}
