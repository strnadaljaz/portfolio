# Portfolio Search API

The public, read-only search endpoint finds matching sections in the portfolio
and privacy policy.

## Request

Send a `GET` request to
`https://strnadaljaz.si/.well-known/search?q={URL-encoded-query}`.

The required `q` parameter must contain 1–200 characters. No authentication is
required.

## Response

Successful requests return `text/markdown` with matching excerpts, canonical
source URLs, and relevance scores. A valid query with no matches returns a
Markdown message. Missing, empty, overlong, or control-character queries return
HTTP 400.

See the [OpenAPI description](https://strnadaljaz.si/openapi.yaml) for the
machine-readable API definition. The [health endpoint](https://strnadaljaz.si/api/health)
returns the service's current response status.
