---
title: Sources
description: Give the assistant material it can search, from a single document to selected pages of a website.
---

For a first test, use the [sample returns policy](/docs/quickstart/#add-a-sample-document). AskBase saves each source in Draft. Visitors keep using their channel's published version until you [publish the updated knowledge](/docs/guides/publishing/).

## Upload documents

Open **Knowledge → Add source → Documents** and choose your files. Each can be up to **2 MiB**.

- **PDF** — Up to 100 pages with selectable text. For a scanned page, extract the text before uploading.
- **Word** — Use an unencrypted `.docx` file. AskBase reads the main document text and tables.
- **Markdown or plain text** — Useful for policies, FAQs and short examples.

Select **Continue**, check the file list and choose **Add sources**. Uploading the same file again reuses its record.

## Import web pages

Open **Knowledge → Add source → Web pages** and enter a public HTTP or HTTPS address. Choose **Single page** for one article. For a larger site, discover pages first and select only the ones that should inform replies. This selection defines the scope of the import.

The built-in reader uses server-rendered HTML and respects `robots.txt`. Pages that rely on JavaScript can return little text. For a single page, you can choose a connected [web tool](/docs/guides/web-tools/) as the reader. Review the selection and add your sources.

## Wait for Ready

Indexing prepares the text for search. AskBase splits it into passages called **chunks**. An **embedding** is a numeric representation of a passage's meaning, so a question about “sending something back” can match a policy about “returns”.

Follow progress in **Jobs**. Once the source is **Ready**, [ask a question and verify its citation](/docs/guides/chat/). If indexing fails, [check the job error](/docs/troubleshooting/#my-source-isnt-ready).

## Manage what you added

- Search filenames and URLs on **Knowledge**, or filter to documents or websites.
- Select a website page to read the Markdown that was saved. **Full page** expands it.
- Delete whole sources or individual website pages, and inspect file ingestion attempts.

## Adjust passage size

Start with the defaults in **Settings → Indexing**. Larger chunks keep more context together but can include unrelated text. **Overlap** repeats text across neighboring chunks so an answer split at a boundary is less likely to be lost. Too much overlap can return nearly identical results.

Changing chunk size, overlap or the embedding profile rebuilds Draft and may incur provider charges. [Inspect retrieval](/docs/guides/chat/#inspect-retrieval) before adjusting these settings.
