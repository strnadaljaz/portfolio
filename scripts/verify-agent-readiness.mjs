import assert from "node:assert/strict";
import { createHash } from "node:crypto";

const baseUrl = new URL(
    process.argv[2] ?? process.env.AGENT_READY_BASE_URL ?? "http://127.0.0.1:3000"
);
const origin = baseUrl.origin;

async function get(path, accept) {
    const response = await fetch(new URL(path, origin), {
        headers: accept ? { Accept: accept } : undefined,
        redirect: "manual",
    });
    const body = await response.text();
    return { response, body };
}

for (const path of ["/", "/privacy", "/blog"]) {
    const { response, body } = await get(path, "text/html");
    assert.equal(response.status, 200, `${path} should return HTTP 200`);
    assert.match(
        response.headers.get("content-type") ?? "",
        /^text\/html\b/i,
        `${path} should return HTML to browsers`
    );
    assert.match(response.headers.get("vary") ?? "", /\baccept\b/i);
    const canonicalUrl = `https://strnadaljaz.si${path === "/" ? "" : path}`;
    assert.ok(body.includes(`href="${canonicalUrl}"`), `${path} should expose its canonical URL`);
    assert.match(body, /rel="canonical"/);
    assert.match(
        response.headers.get("content-signal") ?? "",
        /ai-train=no,\s*search=yes,\s*ai-input=yes/
    );
    assert.match(response.headers.get("link") ?? "", /rel="canonical"/);
    assert.match(body, /<title>[^<]+<\/title>/);
    assert.match(body, /<meta name="description" content="[^"]+"/);
    assert.equal((body.match(/<h1\b/g) ?? []).length, 1, `${path} should have one h1`);
}

const homepage = await get("/", "text/html");
const structuredData = homepage.body.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/
);
assert.ok(structuredData, "homepage should contain JSON-LD");
const graph = JSON.parse(structuredData[1])["@graph"];
assert.ok(graph.some((entry) => entry["@type"] === "Person"));
assert.ok(graph.some((entry) => entry["@type"] === "WebSite"));
assert.match(homepage.body, /name="agent:endpoint"/);
assert.match(
    homepage.body,
    /content="https:\/\/strnadaljaz\.si\/\.well-known\/search\?q=\{query\}"/
);
assert.match(homepage.body, /name="agent:method" content="GET"/);

const defaultHtml = await get("/");
assert.match(defaultHtml.response.headers.get("content-type") ?? "", /^text\/html\b/i);

for (const path of ["/", "/privacy", "/blog"]) {
    const { response, body } = await get(path, "text/markdown");
    assert.equal(response.status, 200, `${path} Markdown variant should return HTTP 200`);
    assert.match(
        response.headers.get("content-type") ?? "",
        /^text\/markdown;\s*charset=utf-8$/i
    );
    assert.match(response.headers.get("vary") ?? "", /\baccept\b/i);
    assert.match(
        response.headers.get("content-signal") ?? "",
        /ai-train=no,\s*search=yes,\s*ai-input=yes/
    );
    assert.match(response.headers.get("link") ?? "", /rel="canonical"/);
    assert.match(body, /^# /m, `${path} Markdown should have a heading`);
    assert.doesNotMatch(body, /<html\b|<body\b/i, `${path} must not disguise HTML as Markdown`);
    assert.match(body, /Canonical URL: https:\/\/strnadaljaz\.si(?:\/|$)/m);
}

const qZero = await get("/", "text/markdown;q=0");
assert.equal(qZero.response.status, 406);
const qWeighted = await get("/", "text/html;q=0.5, text/markdown;q=0.8");
assert.match(qWeighted.response.headers.get("content-type") ?? "", /^text\/markdown\b/i);
const qHtmlPreferred = await get("/", "text/html;q=0.9, text/markdown;q=0.5");
assert.match(qHtmlPreferred.response.headers.get("content-type") ?? "", /^text\/html\b/i);
const unsupportedType = await get("/", "application/json");
assert.equal(unsupportedType.response.status, 406);
const directMarkdown = await get("/markdown/home");
assert.equal(directMarkdown.response.status, 200);
assert.match(
    directMarkdown.response.headers.get("content-type") ?? "",
    /^text\/markdown;\s*charset=utf-8$/i
);

const links = homepage.response.headers.get("link") ?? "";
assert.match(links, /rel="describedby"/);
assert.match(links, /rel="alternate";\s*type="text\/markdown"/);
assert.match(links, /https:\/\/strnadaljaz\.si\/llms\.txt/);
assert.match(links, /<https:\/\/strnadaljaz\.si\/openapi\.yaml>; rel="service-desc"; type="text\/yaml"/);

const robots = await get("/robots.txt");
assert.equal(robots.response.status, 200);
for (const crawler of [
    "Googlebot",
    "Bingbot",
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "Claude-User",
    "PerplexityBot",
    "Google-Extended",
]) {
    assert.ok(robots.body.includes(crawler), `robots.txt should mention ${crawler}`);
}
assert.match(robots.body, /Content-Signal: ai-train=no, search=yes, ai-input=yes/);
assert.match(
    robots.body,
    /User-Agent: GPTBot\nUser-Agent: ClaudeBot\nUser-Agent: Google-Extended\nDisallow: \/\nContent-Signal: ai-train=no/
);
assert.match(robots.body, /Sitemap: https:\/\/strnadaljaz\.si\/sitemap\.xml/);

const sitemap = await get("/sitemap.xml");
assert.equal(sitemap.response.status, 200);
assert.match(sitemap.response.headers.get("content-type") ?? "", /application\/xml/i);
assert.match(
    sitemap.body,
    /^<\?xml version="1\.0" encoding="UTF-8"\?>\s*<urlset\b[\s\S]*<\/urlset>\s*$/
);
assert.match(sitemap.body, /<loc>https:\/\/strnadaljaz\.si<\/loc>/);
assert.match(sitemap.body, /<loc>https:\/\/strnadaljaz\.si\/privacy<\/loc>/);
assert.doesNotMatch(sitemap.body, /https:\/\/strnadaljaz\.si\/blog/);

const llms = await get("/llms.txt");
assert.equal(llms.response.status, 200);
assert.match(llms.body, /https:\/\/strnadaljaz\.si\//);

const apiCatalog = await get("/openapi.yaml");
assert.equal(apiCatalog.response.status, 200);
assert.match(apiCatalog.response.headers.get("content-type") ?? "", /^text\/yaml(?:;|$)/);
assert.match(apiCatalog.body, /^openapi: 3\.1\.1/m);
assert.match(apiCatalog.body, /\/\.well-known\/search:/);
assert.match(apiCatalog.body, /name: q/);

const apiLinkset = await get("/.well-known/api-catalog");
assert.equal(apiLinkset.response.status, 200);
assert.match(
    apiLinkset.response.headers.get("content-type") ?? "",
    /^application\/linkset\+json\b/i
);
const linkset = JSON.parse(apiLinkset.body);
assert.equal(linkset.linkset.length, 1);
assert.equal(linkset.linkset[0].anchor, "https://strnadaljaz.si/.well-known/search");
assert.equal(linkset.linkset[0]["service-desc"][0].href, "https://strnadaljaz.si/openapi.yaml");
assert.equal(linkset.linkset[0]["service-doc"][0].href, "https://strnadaljaz.si/api-search.md");
assert.equal(linkset.linkset[0].status[0].href, "https://strnadaljaz.si/api/health");

const apiDocs = await get("/api-search.md");
assert.equal(apiDocs.response.status, 200);
assert.match(apiDocs.body, /^# Portfolio Search API/m);
const health = await get("/api/health");
assert.equal(health.response.status, 200);
assert.deepEqual(JSON.parse(health.body), { status: "ok" });

const serverCard = await get("/.well-known/mcp/server-card.json");
assert.equal(serverCard.response.status, 200);
assert.match(
    serverCard.response.headers.get("content-type") ?? "",
    /^application\/(?:mcp-server-card\+)?json\b/i
);
const card = JSON.parse(serverCard.body);
assert.equal(card.serverInfo.name, "Aljaž Strnad Portfolio");
assert.equal(card.serverInfo.version, "1.0.0");
assert.equal(card.endpoint, "https://strnadaljaz.si/api/mcp");
assert.ok(card.capabilities.tools.includes("search_portfolio"));

const skillsIndexResponse = await get("/.well-known/agent-skills/index.json");
assert.equal(skillsIndexResponse.response.status, 200);
const skillsIndex = JSON.parse(skillsIndexResponse.body);
assert.equal(
    skillsIndex.$schema,
    "https://schemas.agentskills.io/discovery/0.2.0/schema.json"
);
assert.equal(skillsIndex.skills.length, 1);
const skill = skillsIndex.skills[0];
assert.deepEqual(
    Object.keys(skill).sort(),
    ["description", "digest", "name", "type", "url"].sort()
);
assert.match(skill.digest, /^sha256:[a-f0-9]{64}$/);
const skillArtifact = await get(new URL(skill.url).pathname);
assert.equal(skillArtifact.response.status, 200);
assert.equal(
    skill.digest,
    `sha256:${createHash("sha256").update(skillArtifact.body).digest("hex")}`
);

const ardResponse = await get("/.well-known/ai-catalog.json");
assert.equal(ardResponse.response.status, 200);
assert.match(ardResponse.response.headers.get("content-type") ?? "", /^application\/json\b/i);
assert.equal(ardResponse.response.headers.get("access-control-allow-origin"), "*");
const catalog = JSON.parse(ardResponse.body);
assert.equal(catalog.specVersion, "1.0");
assert.equal(catalog.host.identifier, "did:web:strnadaljaz.si");
assert.ok(catalog.entries.length > 0);
for (const entry of catalog.entries) {
    assert.match(entry.identifier, /^urn:air:strnadaljaz\.si:[^:]+:[^:]+$/);
    assert.ok(Boolean(entry.url) !== Boolean(entry.data));
    assert.ok(entry.representativeQueries.length >= 2 && entry.representativeQueries.length <= 5);
}

const mcpRequest = async (payload) => {
    const response = await fetch(new URL("/api/mcp", origin), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
    return { response, body: await response.json() };
};
const initialized = await mcpRequest({
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "test", version: "1" } },
});
assert.equal(initialized.response.status, 200);
assert.equal(initialized.body.result.serverInfo.version, "1.0.0");
const tools = await mcpRequest({ jsonrpc: "2.0", id: 2, method: "tools/list" });
assert.deepEqual(tools.body.result.tools.map(({ name }) => name), ["search_portfolio"]);
const toolCall = await mcpRequest({
    jsonrpc: "2.0",
    id: 3,
    method: "tools/call",
    params: { name: "search_portfolio", arguments: { query: "ISS Tracker" } },
});
assert.match(toolCall.body.result.content[0].text, /ISS Tracker/);

const search = await get("/.well-known/search?q=ISS%20Tracker");
assert.equal(search.response.status, 200);
assert.match(search.response.headers.get("content-type") ?? "", /^text\/markdown\b/i);
assert.match(search.body, /ISS Tracker/);
assert.match(search.body, /Source: <https:\/\/strnadaljaz\.si>/);
assert.match(search.body, /Relevance score: 1\.00/);
const emptySearch = await get("/.well-known/search");
assert.equal(emptySearch.response.status, 400);
const tooLongSearch = await get(`/.well-known/search?q=${"a".repeat(201)}`);
assert.equal(tooLongSearch.response.status, 400);
const missingSearch = await get("/.well-known/search?q=zxqvnonexistenttoken");
assert.equal(missingSearch.response.status, 200);
assert.match(missingSearch.body, /No matching public content was found/);

for (const path of ["/markdown/not-a-page", "/not-a-page"]) {
    const { response } = await get(path, "text/markdown");
    assert.equal(response.status, 404, `${path} should not return a fake success page`);
}

console.log(`Agent-readiness HTTP checks passed for ${origin}.`);
console.log("DNS, external scanner, Cloudflare Search for Agents, and deployment settings require external access.");
