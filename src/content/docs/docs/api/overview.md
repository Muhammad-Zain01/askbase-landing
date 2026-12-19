---
title: API overview
description: Ask your published assistant from your own server.
---

The API runs on your own installation. These pages use `https://askbase.example.com` as a placeholder. Replace it with your server address.

## Choose an interface

- **Your own backend** — [Create an API key](/docs/api/authentication/) and [send a question](/docs/api/responses/) for one JSON answer.
- **Existing OpenAI client** — Use [Chat Completions or Responses](/docs/api/openai/) with the `/v1` base path and `askbase` model.
- **Browser** — [Embed the widget](/docs/guides/widget/) or use [public chat events](/docs/api/public/#ask-a-question). Keep API keys on your server.

## Native endpoints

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
