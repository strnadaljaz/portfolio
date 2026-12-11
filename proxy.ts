import { NextResponse, type NextRequest } from "next/server";

const markdownRoutes: Record<string, string> = {
    "/": "/markdown/home",
    "/blog": "/markdown/blog",
    "/privacy": "/markdown/privacy",
};

function qualityFor(accept: string, mediaType: string): number {
    const type = mediaType.split("/")[0];
    let exactQuality: number | undefined;
    let typeQuality: number | undefined;
    let wildcardQuality: number | undefined;

    for (const mediaRange of accept.split(",")) {
        const [range, ...parameters] = mediaRange.split(";");
        const normalizedRange = range.trim().toLowerCase();
        const qualityParameter = parameters.find((parameter) =>
            /^q\s*=/i.test(parameter.trim())
        );
        const quality = qualityParameter
            ? Number(
                  qualityParameter
                      .trim()
                      .slice(qualityParameter.indexOf("=") + 1)
              )
            : 1;
        const validQuality =
            Number.isFinite(quality) && quality >= 0 && quality <= 1
                ? quality
                : 0;

        if (normalizedRange === mediaType) {
            exactQuality = validQuality;
        } else if (normalizedRange === `${type}/*`) {
            typeQuality = validQuality;
        } else if (normalizedRange === "*/*") {
            wildcardQuality = validQuality;
        }
    }

    return exactQuality ?? typeQuality ?? wildcardQuality ?? 0;
}

export function proxy(request: NextRequest) {
    if (request.method !== "GET" && request.method !== "HEAD") {
        return NextResponse.next();
    }

    const destination = markdownRoutes[request.nextUrl.pathname];
    const accept = request.headers.get("accept");
    if (!destination || !accept) {
        return NextResponse.next();
    }

    const markdownQuality = qualityFor(accept, "text/markdown");
    const htmlQuality = qualityFor(accept, "text/html");

    if (markdownQuality > htmlQuality && markdownQuality > 0) {
        const response = NextResponse.rewrite(new URL(destination, request.url));
        response.headers.set("Vary", "Accept");
        return response;
    }

    if (htmlQuality > 0) {
        return NextResponse.next();
    }

    return new Response("Not Acceptable\n", {
        status: 406,
        headers: {
            "Content-Type": "text/plain; charset=utf-8",
            Vary: "Accept",
        },
    });
}

export const config = {
    matcher: ["/", "/blog", "/privacy"],
};
