---
title: API overview
description: Ask your published assistant from your own server.
---

The API runs on your own installation. These pages use `https://askbase.example.com` as a placeholder. Replace it with your server address.

[Create an API key](/docs/api/authentication/) and [send your first question](/docs/api/responses/). Public chat uses [server-sent events](/docs/api/public/#ask-a-question).

```text
https://askbase.example.com/api/v1
```

| Endpoint | Use | Key |
| --- | --- | --- |
| [`POST /responses`](/docs/api/responses/) | Ask a question and get a cited answer | Required |
| [`POST /responses/{id}/feedback`](/docs/api/feedback/) | Rate an answer | Required |
| [`/public/channels/…`](/docs/api/public/) | Hosted Web chat | None |
| [`/public/widgets/…`](/docs/api/public/) | Embedded widget | None |

## Conventions

- Request bodies are JSON. Send `Content-Type: application/json`.
- `POST /responses` returns one JSON object when the answer is complete. Allow a timeout of at
  least 60 seconds.
- Ratings return `204 No Content`. Skip JSON parsing for these responses.
- The URL includes the API version. Ignore additional response fields in `v1`. Removing a field or changing its meaning requires a new version.
- Unknown request fields are rejected with `422`.
