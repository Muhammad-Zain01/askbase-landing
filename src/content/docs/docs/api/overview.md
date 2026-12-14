---
title: API overview
description: Ask your published assistant from your own server.
---

The API runs on your own installation. These pages use `https://askbase.example.com` as a placeholder.

```text
https://askbase.example.com/api/v1
```

| Endpoint | Use | Key |
| --- | --- | --- |
| [`POST /responses`](/docs/api/responses/) | Ask a question and get a cited answer | Required |
| [`POST /responses/{id}/feedback`](/docs/api/feedback/) | Rate an answer | Required |
| [`/public/assistants/…`](/docs/api/public/) | The calls behind the hosted page and widget | None |

## Conventions

- Request bodies are JSON. Send `Content-Type: application/json`.
- The response API returns one JSON object when the answer is complete; it does not stream. Allow a timeout of at
  least 60 seconds.
- Fields may be added to responses within `v1`, so ignore the ones you do not know.
- Unknown request fields are rejected with `422`.
