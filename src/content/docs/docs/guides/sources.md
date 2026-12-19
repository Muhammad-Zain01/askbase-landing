---
title: Sources
description: Add documents and web pages to your draft.
---

Start with a public web page or a file you know well. AskBase splits the text into passages and indexes them in
your organization's draft.

## Upload documents

Open **Knowledge → Add source** and choose **Documents**. Upload PDF, Word (`.docx`), Markdown or plain text files up to
2 MiB each. PDFs need selectable text and can have up to 100 pages. Word imports include paragraphs and tables from the main document. Uploading the same file again reuses its record.

## Import web pages

Open **Knowledge → Add source → Web pages** and paste a public HTTP or HTTPS address. Import that single page, or
let AskBase discover the site's pages and choose which to index.

The built-in reader uses server-rendered HTML and respects `robots.txt`. Pages that only render with JavaScript
may give little text. For a single page you can instead choose a connected [web tool](/docs/guides/web-tools/)
as the reader.

## Manage what you added

- Search filenames and URLs on **Knowledge**, or filter to documents or websites.
- Select a website page to read the Markdown that was saved. **Full page** expands it.
- Delete whole sources or individual website pages, and inspect file ingestion attempts.

Review your selection and submit it. Indexing runs in the background. **Jobs** shows progress and errors, and lets you retry. Once the job finishes, [ask a question and verify its citation](/docs/guides/chat/).
