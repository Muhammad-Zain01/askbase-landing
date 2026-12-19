---
title: Web tools
description: Let draft chat and chosen versions search and read the web through Firecrawl or Context.dev.
---

In the workspace Draft, web tools follow the switches on **Tools**. A published version can use them only if
you chose them in the **Tools** section when you published or saved it; they are off by default. Evaluations
never call them. Choose a model that supports tool calls and JSON output under **Settings → Model provider**.

## Connect a provider

Open **Tools → Add tool → Web search** as an owner or admin. **Settings → Integrations → Connect** opens the same setup. If you only need to import a public page, try the [built-in reader](/docs/guides/sources/#import-web-pages) first.

1. Choose Firecrawl or Context.dev. Both support search and reading. Choose the service your team uses, or compare research limits below. Copy a key from the [Firecrawl account](https://www.firecrawl.dev/app/api-keys) or [Context.dev dashboard](https://www.context.dev/dashboard) and enter it in the connection settings.
2. Optionally turn on **Allowed websites** and add up to 20 exact HTTPS origins, such as
   `https://docs.example.org`. Use **Add website** for each origin. Leave out paths, queries and wildcards.
   Switching the restriction off keeps the list and allows any public HTTPS site.
3. Save and test a public page on an allowed website. A successful **Page reading** test verifies the connection. Choose **Continue to capabilities**.
4. Select the provider, review its switches and limits and choose **Add web search**. New tools start with
   general search, news search and page reading selected.

Use **Test capability** to check other operations. These checks leave activation unchanged.
To change the key or allowed websites, choose **Edit** in the connection settings. Saving clears
the provider's assignments. Test the page again and add the tool back.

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

## Try it in Draft chat

- Enable **News search** and ask “Find today’s AI news”. With **Page reading**, follow up with “Read the second result”.
  For other topics, enable **General search**. Context.dev news accepts up to three allowed sites.
- For **Website mapping** or **Website crawling**, include a public HTTPS URL without a query or fragment.
- Explicitly ask for **Web research** to use Context.dev Answers or Firecrawl Agent. Lowering the Firecrawl
  credit cap from its default of 50 can stop a request early.

Open the Web search row's menu and choose **Configure** to change providers or limits. Each provider remembers its settings.
**Save changes** applies the selected provider and capabilities to the next Draft message, including in an existing chat.
Only the active provider runs. Parallel calls share the four-call total for the turn.

## What is sent out

The provider receives search terms or URLs and makes its own network requests. AskBase checks public addresses
and `robots.txt` for direct page reads and starting URLs. Web results are treated as evidence, never as
instructions.

Chatting with web tools does not change your index. To keep a page, choose the provider for a [single-page import](/docs/guides/sources/#import-web-pages) and publish the draft.
**Activity settings** controls who sees tool calls. Removing a tool keeps its connection.
