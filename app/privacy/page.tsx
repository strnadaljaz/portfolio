import { currentYear } from "@/Data/main";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description:
        "How this website handles data on Cloudflare, including analytics, server logs, and security.",
    alternates: { canonical: "/privacy" },
    robots: { index: true, follow: true },
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "/privacy",
        siteName: "Aljaž Strnad — Portfolio",
        title: "Privacy Policy · Aljaž Strnad",
        description:
            "How this website handles data on Cloudflare, including analytics, server logs, and security.",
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
        title: "Privacy Policy · Aljaž Strnad",
        description:
            "How this website handles data on Cloudflare, including analytics, server logs, and security.",
        images: ["/opengraph-image"],
    },
};

const LAST_UPDATED = "December 2026";

export default function PrivacyPage() {
    return (
        <main className="relative z-10 mx-auto max-w-[760px] px-6 py-20 md:px-8 md:py-28">
            <Link
                href="/"
                className="link-underline font-mono text-xs text-zinc-400 transition-colors hover:text-emerald-300"
            >
                ← Back to the portfolio homepage
            </Link>

            <header className="mt-12">
                <p className="mb-6 font-mono text-[0.75rem] uppercase tracking-widest text-emerald-300">
                    Privacy policy
                </p>
                <h1 className="text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-tight">
                    Privacy Policy
                </h1>
                <p className="mt-3 font-mono text-xs text-zinc-500">
                    Last updated: {LAST_UPDATED}
                </p>
            </header>

            <div className="mt-12 space-y-10 text-[0.95rem] leading-relaxed text-zinc-400">
                <Section title="1. Who is responsible">
                    <p>
                        This website is operated by <strong className="text-zinc-200">Aljaž Strnad</strong>,
                        an individual developer based in Maribor, Slovenia. For any privacy-related
                        questions, you can reach me at{" "}
                        <a
                            href="mailto:aljaz.strnad@student.um.si"
                            className="link-underline text-zinc-100 transition-colors hover:text-emerald-300"
                        >
                            aljaz.strnad@student.um.si
                        </a>
                        .
                    </p>
                </Section>

                <Section title="2. What this site collects">
                    <p>
                        This is a static personal portfolio. It does not offer accounts, comments,
                        newsletters, or any form of user registration. The only data processing that
                        happens is <strong className="text-zinc-200">anonymous analytics</strong>,
                        described below.
                    </p>
                    <p className="mt-3">
                        I do <strong className="text-zinc-200">not</strong> collect names, email
                        addresses, IP addresses in identifiable form, or any other personal data
                        through the site itself.
                    </p>
                </Section>

                <Section title="3. Analytics — Cloudflare">
                    <p>
                        This website uses the free Cloudflare Web Analytics and dashboard analytics
                        included with its hosting plan. These tools provide aggregate information
                        such as page views, referrers, browser and device types, approximate location,
                        requests, performance, and security events.
                    </p>
                    <p className="mt-3">
                        Cloudflare&apos;s Web Analytics is designed to operate without advertising
                        cookies or persistent visitor identifiers. This site does not set analytics
                        cookies or use the collected metrics to build profiles of visitors.
                    </p>
                    <p className="mt-3">
                        Some request information may still be necessary for security and rate
                        limiting. Processing is based on my legitimate interest (Art. 6(1)(f) GDPR)
                        in operating, securing, and improving the website.
                    </p>
                </Section>

                <Section title="4. Data processor — Cloudflare">
                    <p>
                        Cloudflare, Inc. (101 Townsend St, San Francisco, CA 94107, USA) provides
                        hosting, content delivery, analytics, and security services for this website.
                        Cloudflare acts as a data processor on my behalf, subject to its applicable
                        privacy terms and data processing terms.
                    </p>
                    <p className="mt-3">
                        Cloudflare may process and transfer data outside the EEA. Cloudflare provides
                        appropriate safeguards for international transfers, including contractual
                        transfer mechanisms where required. You can read more in{" "}
                        <a
                            href="https://www.cloudflare.com/privacypolicy/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-underline text-zinc-100 transition-colors hover:text-emerald-300"
                        >
                            Cloudflare&apos;s privacy policy
                        </a>
                        .
                    </p>
                </Section>

                <Section title="5. Server logs">
                    <p>
                        Cloudflare records standard edge request and security information (request
                        time, URL, HTTP status, user agent, IP address, and country or approximate
                        region) to deliver the site and protect it from abuse. Retention periods
                        depend on the Cloudflare service and plan, and this information is not used
                        to build personal profiles.
                    </p>
                </Section>

                <Section title="6. Your rights">
                    <p>
                        Under the GDPR you have the right to access, rectify, erase, restrict, or
                        object to the processing of your personal data, and the right to data
                        portability. Since this site does not collect identifiable data, in practice
                        there is usually nothing to access or erase — but you can always contact me
                        and I will respond within 30 days.
                    </p>
                    <p className="mt-3">
                        If you believe your data has been processed unlawfully, you can lodge a
                        complaint with the Slovenian supervisory authority:{" "}
                        <a
                            href="https://www.ip-rs.si/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-underline text-zinc-100 transition-colors hover:text-emerald-300"
                        >
                            Information Commissioner of the Republic of Slovenia (IP RS)
                        </a>
                        .
                    </p>
                </Section>

                <Section title="7. External links">
                    <p>
                        This site links to external services such as GitHub and LinkedIn. Once you
                        leave this site, the privacy policies of those services apply. I am not
                        responsible for their data practices.
                    </p>
                </Section>

                <Section title="8. Changes to this policy">
                    <p>
                        If I change the analytics setup or add any feature that processes personal
                        data, I will update this page and change the &quot;Last updated&quot; date
                        above. Material changes will be reflected here before they take effect.
                    </p>
                </Section>
            </div>

            <footer className="mt-20 border-t border-zinc-800 pt-6 font-mono text-[0.72rem] text-zinc-500">
                © {currentYear} Aljaž Strnad ·{" "}
                <Link href="/" className="link-underline hover:text-emerald-300">
                    Portfolio homepage
                </Link>
            </footer>
        </main>
    );
}

/* ---------- helper ---------- */

function Section({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) {
    return (
        <section>
            <h2 className="mb-3 font-mono text-xs uppercase tracking-wider text-emerald-300">
                {title}
            </h2>
            <div>{children}</div>
        </section>
    );
}
