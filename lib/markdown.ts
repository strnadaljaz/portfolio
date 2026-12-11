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

Last updated: November 2026

## 1. Who is responsible

This website is operated by Aljaž Strnad, an individual developer based in Maribor, Slovenia. For privacy-related questions, email [aljaz.strnad@student.um.si](mailto:aljaz.strnad@student.um.si).

## 2. What this site collects

This is a static personal portfolio. It has no accounts, comments, newsletters, or user registration. The only data processing is anonymous analytics.

The site itself does not collect names, email addresses, IP addresses in identifiable form, or other personal data through the site itself.

## 3. Analytics — Vercel Analytics and Speed Insights

This site uses Vercel Analytics to count page views and referrers in aggregate, and Vercel Speed Insights to measure real-user performance metrics such as Core Web Vitals.

Neither tool uses cookies or stores persistent identifiers on visitors' devices. Visitors are counted using a hash derived from the request and rotated daily. The data is aggregated and cannot be used to identify visitors.

Because no cookies or similar technologies are used, the site does not show a cookie consent banner. Processing is based on legitimate interest (Art. 6(1)(f) GDPR) in understanding site performance and improving it.

## 4. Data processor — Vercel Inc.

Vercel Inc. (440 N Barranca Ave #4133, Covina, CA 91723, USA) hosts this website and provides its analytics tools. Vercel acts as a data processor.

Some data may be transferred outside the EEA. These transfers are protected by Standard Contractual Clauses included in Vercel's Data Processing Addendum, which I have accepted. See [Vercel's privacy policy](https://vercel.com/legal/privacy-policy).

## 5. Server logs

The hosting provider records standard technical logs (request time, path, HTTP status, user agent, and truncated IP) for security and abuse prevention. Logs are retained for a short period, are not used for profiling, and are not shared beyond the hosting provider.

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
