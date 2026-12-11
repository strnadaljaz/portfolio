import { getMarkdownDocument } from "@/lib/markdown";

const siteUrl = "https://strnadaljaz.si";

export function generateStaticParams() {
    return [{ slug: "home" }, { slug: "privacy" }, { slug: "blog" }];
}

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ slug: string }> }
) {
    const { slug } = await params;
    const document = getMarkdownDocument(slug);

    if (!document) {
        return new Response("Not Found\n", {
            status: 404,
            headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
    }

    const canonicalPath = slug === "home" ? "" : `/${slug}`;
    return new Response(document, {
        headers: {
            "Content-Type": "text/markdown; charset=utf-8",
            "Content-Signal": "ai-train=no, search=yes, ai-input=yes",
            Link: `<${siteUrl}${canonicalPath}>; rel="canonical"`,
            Vary: "Accept",
            "X-Content-Type-Options": "nosniff",
        },
    });
}
