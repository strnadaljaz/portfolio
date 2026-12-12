import { getMarkdownDocument } from "@/lib/markdown";

const searchablePages = [
    {
        title: "Aljaž Strnad — Portfolio",
        url: "https://strnadaljaz.si",
        content: getMarkdownDocument("home") ?? "",
    },
    {
        title: "Privacy Policy",
        url: "https://strnadaljaz.si/privacy",
        content: getMarkdownDocument("privacy") ?? "",
    },
];

export type PortfolioSearchResult = {
    title: string;
    url: string;
    content: string;
    score: number;
};

function normalizeText(value: string): string {
    return value
        .normalize("NFKD")
        .replace(/\p{M}/gu, "")
        .toLowerCase();
}

function tokenize(value: string): string[] {
    return normalizeText(value).match(/[\p{L}\p{N}]{2,}/gu) ?? [];
}

export function searchPortfolio(query: string): PortfolioSearchResult[] {
    const terms = [...new Set(tokenize(query))];
    if (terms.length === 0) return [];

    return searchablePages
        .flatMap((page) =>
            page.content
                .split(/(?=^#{1,3}\s)/m)
                .map((section) => {
                    const sectionTerms = new Set(tokenize(section));
                    const matches = terms.filter((term) => sectionTerms.has(term));
                    if (matches.length === 0) return undefined;

                    const heading = section.match(/^#{1,3}\s+(.+)$/m)?.[1];
                    return {
                        title: heading ?? page.title,
                        url: page.url,
                        content: section.trim().slice(0, 1200),
                        score: matches.length / terms.length,
                    };
                })
                .filter((result) => result !== undefined)
        )
        .sort((left, right) => right.score - left.score)
        .slice(0, 5);
}

export function escapeSearchMarkdown(value: string): string {
    return value.replace(/[\\`*_{}[\]()#+.!|>~-]/g, "\\$&");
}
