import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Blog",
    description: "No articles have been published on Aljaž Strnad's blog yet.",
    alternates: { canonical: "/blog" },
    robots: { index: false, follow: true },
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "/blog",
        siteName: "Aljaž Strnad — Portfolio",
        title: "Blog · Aljaž Strnad",
        description: "No articles have been published on Aljaž Strnad's blog yet.",
        images: [
            {
                url: "/opengraph-image",
                width: 1200,
                height: 630,
                alt: "Aljaž Strnad — Programmer and Computer Science Student",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Blog · Aljaž Strnad",
        description: "No articles have been published on Aljaž Strnad's blog yet.",
        images: ["/opengraph-image"],
    },
};

const Blog = () => {
    return (
        <main className="relative z-10 mx-auto flex min-h-screen max-w-[760px] flex-col justify-center px-6 py-20 md:px-8">
            <header>
                <p className="mb-6 font-mono text-[0.75rem] uppercase tracking-widest text-emerald-300">
                    Blog
                </p>
                <h1 className="text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-tight">
                    No articles published yet
                </h1>
                <p className="mt-6 max-w-[520px] text-[1.05rem] text-zinc-400">
                    This blog does not have any published articles yet. Visit the portfolio
                    to learn about my projects, experience, skills, and education.
                </p>
            </header>
            <Link
                href="/"
                className="link-underline mt-10 w-fit font-mono text-sm text-zinc-100 transition-colors hover:text-emerald-300"
            >
                View Aljaž Strnad&apos;s portfolio
            </Link>
        </main>
    );
}

export default Blog;
