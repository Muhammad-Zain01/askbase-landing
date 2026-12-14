---
title: Web tools
description: Let draft chat search and read the web through Firecrawl or Context.dev.
---

Web tools are optional and work **only in workspace Draft chat**. Visitors, releases and evaluations never call
them.

## Connect a provider

Owners and admins do this under **Settings → Integrations**.

1. Choose Firecrawl or Context.dev and enter the API key.
2. Optionally turn on **Allowed websites** and add up to 20 exact HTTPS origins, such as
   `https://docs.example.org`. With it off, the provider can read any public HTTPS site.
3. Save and test a public page. A successful **Page reading** test verifies the connection.
4. Open **Tools → Add tool → Web search**, review the capabilities and limits, and add it.

Tests and tool calls can use provider credits.

## Capabilities

| Capability | Limits |
| --- | --- |
| General search | 1–5 results |
| News search | 1–5 results |
| Page reading | A URL you gave, or a result found earlier in the conversation |
| Website mapping | 1–10 links |
| Website crawling | 1–3 pages, depth 1 or 2 |
| Web research | 1–5 sources. Firecrawl also has a credit cap of 1–50 per request. |

A turn allows one to four web calls (three by default), including at most one crawl or research request. Each
organization gets `WEB_RATE_LIMIT` web attempts per minute.

## What is sent out

The provider receives search terms or URLs and makes its own network requests. AskBase checks public addresses
and `robots.txt` for direct page reads and starting URLs. Web results are treated as evidence, never as
instructions.

Chatting with web tools does not change your index. To keep a page, import it under **Add source** and publish.
**Activity settings** controls who sees tool calls. Removing a tool keeps its connection.
