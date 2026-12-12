# Aljaž Strnad — Portfolio

A minimal, single-page portfolio for a programmer and CS student.
Built with Next.js (App Router), TypeScript, and Tailwind CSS.

Live: https://strnadaljaz.si

---

## Agent discovery

The portfolio publishes read-only search through `GET /.well-known/search?q=...`, a Streamable HTTP MCP endpoint at `/api/mcp`, an MCP Server Card at `/.well-known/mcp/server-card.json`, an Agent Skills index at `/.well-known/agent-skills/index.json`, and an ARD catalog at `/.well-known/ai-catalog.json`. The WebMCP-enabled homepage exposes portfolio search and in-page navigation when the browser supports `document.modelContext` (or `navigator.modelContext`).

The MCP and browser tools only read public portfolio content or navigate the current page; they do not submit forms or change server-side data. Search returns Markdown excerpts, canonical source URLs, and relevance scores. The API catalog for the existing REST-style search endpoint is at `/.well-known/api-catalog`, its OpenAPI description is at `/openapi.yaml`, and its status endpoint is `/api/health`.

`robots.txt` permits named search and user-triggered fetch crawlers, signals that search and live AI input are permitted but training is not, and blocks explicitly named training crawlers. Production responses also publish `Content-Signal` and RFC 8288 `Link` headers. Sitemap, Markdown negotiation, response headers, JSON-LD, and the published `llms.txt` can be checked locally with:

```sh
npm run build
npm run start
npm run verify:agent-ready
```

Set `AGENT_READY_BASE_URL` or pass a URL argument to verify a different deployment. DNS-AID SVCB publication and DNSSEC signing are managed by the authoritative DNS provider and must be configured there; this repository cannot publish or sign the live DNS zone.

---

## License — Public Domain (CC0 1.0 Universal)

This project is released into the **public domain** under the
**Creative Commons Zero v1.0 Universal (CC0 1.0)** dedication.

You can do **whatever you want** with this code:

- Use it for personal or commercial projects.
- Modify it, remix it, rename it.
- Distribute it, sublicense it, sell it.
- **Do not keep this license file.**
- **Do not credit me.** Attribution is not required, not expected,
  and not requested.

There are **no conditions**. No warranty. No liability. Use it as if
you wrote it yourself.

Full legal text: https://creativecommons.org/publicdomain/zero/1.0/legalcode

### What this does NOT cover

The CC0 dedication applies to the **source code** in this repository.
It does **not** apply to:

- The name **"Aljaž Strnad"**.
- The photo of Aljaž Strnad.
- The CV content, personal data, or any text that describes Aljaž Strnad
  specifically (projects, experience, education, achievements, contact
  details).

Those are personal and remain the property of Aljaž Strnad. If you reuse
this project, **replace all personal content with your own**. You may not
present yourself as Aljaž Strnad or reuse his identity.

### No warranty

The software is provided "as is", without warranty of any kind, express or
implied. In no event shall the author be liable for any claim, damages, or
other liability arising from the use of the software.

---
