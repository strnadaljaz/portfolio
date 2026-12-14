import {
    achievements,
    education,
    experience,
    projects,
    skills,
} from "@/Data/main";

const siteUrl = "https://strnadaljaz.si";

function renderHomepage(): string {
    const projectSections = projects.map((project) => {
        const links = project.links
            .map((link) => `[${link.label}](${link.href})`)
            .join(" · ");

        return [
            `### ${project.title}`,
            "",
            `**Type:** ${project.type}`,
            "",
            project.description,
            "",
            `**Technologies:** ${project.tech}`,
            ...(links ? ["", links] : []),
        ].join("\n");
    }).join("\n\n");

    const experienceSections = experience.map((item) =>
        [
            `### ${item.role} — ${item.company}`,
            "",
            `**Period:** ${item.period}`,
            "",
            ...item.bullets.map((bullet) => `- ${bullet}`),
        ].join("\n")
    ).join("\n\n");

    const skillSections = Object.entries(skills).map(
        ([category, items]) => `- **${category}:** ${items.join(", ")}`
    );

    const educationSections = education.map((item) =>
        [
            `### ${item.title}`,
            "",
            `**Institution:** ${item.org}`,
            "",
            `**Period:** ${item.period}`,
            "",
            item.note,
        ].join("\n")
    ).join("\n\n");

    return [
        `# Aljaž Strnad`,
        `> Programmer and Computer Science student at FERI in Maribor, Slovenia.`,
        `Canonical URL: ${siteUrl}`,
        `## About`,
        `Computer science student at FERI with hands-on experience in full-stack web development and automation, gained through professional practice and building solutions for companies. Interested in backend systems, process automation, and applications that use AI.`,
        `## Selected projects`,
        projectSections,
        `## Experience`,
        experienceSections,
        `## Skills`,
        skillSections.join("\n"),
        `## Education`,
        educationSections,
        `### Achievements`,
        achievements.map((achievement) => `- ${achievement}`).join("\n"),
        `## Contact`,
        `- Email: [aljaz.strnad@student.um.si](mailto:aljaz.strnad@student.um.si)`,
        `- Phone: [+386 (0)51 769 401](tel:+38651769401)`,
        `- LinkedIn: [Aljaž Strnad](https://linkedin.com/in/aljaz-strnad)`,
        `- GitHub: [strnadaljaz](https://github.com/strnadaljaz)`,
        `- Location: Maribor, Slovenia`,
    ].join("\n\n");
}

const privacyMarkdown = `# Privacy Policy

Canonical URL: ${siteUrl}/privacy

Last updated: December 2026

## 1. Who is responsible

This website is operated by Aljaž Strnad, an individual developer based in Maribor, Slovenia. For privacy-related questions, email [aljaz.strnad@student.um.si](mailto:aljaz.strnad@student.um.si).

## 2. What this site collects

This is a static personal portfolio. It has no accounts, comments, newsletters, or user registration. The only data processing is anonymous analytics.

The site itself does not collect names, email addresses, IP addresses in identifiable form, or other personal data through the site itself.

## 3. Analytics — Cloudflare

This website uses the free Cloudflare Web Analytics and dashboard analytics included with its hosting plan. These tools provide aggregate information such as page views, referrers, browser and device types, approximate location, requests, performance, and security events.

Cloudflare's Web Analytics is designed to operate without advertising cookies or persistent visitor identifiers. This site does not set analytics cookies or use the collected metrics to build profiles of visitors.

Some request information may still be necessary for security and rate limiting. Processing is based on legitimate interest (Art. 6(1)(f) GDPR) in operating, securing, and improving the website.

## 4. Data processor — Cloudflare

Cloudflare, Inc. (101 Townsend St, San Francisco, CA 94107, USA) provides hosting, content delivery, analytics, and security services for this website. Cloudflare acts as a data processor on my behalf, subject to its applicable privacy terms and data processing terms.

Cloudflare may process and transfer data outside the EEA. Cloudflare provides appropriate safeguards for international transfers, including contractual transfer mechanisms where required. See [Cloudflare's privacy policy](https://www.cloudflare.com/privacypolicy/).

## 5. Server logs

Cloudflare records standard edge request and security information (request time, URL, HTTP status, user agent, IP address, and country or approximate region) to deliver the site and protect it from abuse. Retention periods depend on the Cloudflare service and plan, and this information is not used to build personal profiles.

## 6. Your rights

Under the GDPR, you have rights to access, rectify, erase, restrict, or object to processing of personal data, and to data portability. Since this site does not collect identifiable data, there is usually nothing to access or erase. Contact [aljaz.strnad@student.um.si](mailto:aljaz.strnad@student.um.si); responses are provided within 30 days.

You may also complain to the [Information Commissioner of the Republic of Slovenia (IP RS)](https://www.ip-rs.si/).

## 7. External links

This site links to external services such as GitHub and LinkedIn. Their privacy policies apply after you leave this site.

## 8. Changes to this policy

If the analytics setup changes or a feature that processes personal data is added, this page and its update date will be revised. Material changes will be reflected before they take effect.
`;

const blogMarkdown = `# Blog

Canonical URL: ${siteUrl}/blog

No articles have been published on Aljaž Strnad's blog yet.

Visit the [portfolio homepage](${siteUrl}/) for projects, experience, skills, education, achievements, and contact information.
`;

const documents: Record<string, string> = {
    home: renderHomepage(),
    privacy: privacyMarkdown,
    blog: blogMarkdown,
};

export function getMarkdownDocument(slug: string): string | undefined {
    return documents[slug];
}
