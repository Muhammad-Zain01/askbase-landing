---
title: Authentication
description: API keys for the response endpoints.
---

A key belongs to one organization's assistant.

## Create a key

[Publish a release and turn on the assistant](/docs/guides/publishing/), then open
**Assistant → API keys → New key**. Name the key and copy it. Keys start with `ab_`.
A key works only while the assistant is on and a release is live.

:::caution[Shown once]
AskBase shows the full key only when you create it. If you lose it, delete it and create another.
:::

## Send the key

```http
Authorization: Bearer ab_xxxxxxxxxxxxxxxxxxxx
```

Keep the key on your server, for example in `ASKBASE_API_KEY`. Never put it in browser or mobile code; use the
[widget](/docs/guides/widget/) there.

## What a key can do

It can ask questions of the live release and rate your organization's answers. It cannot reach the draft, change
settings or read documents. Deleting it revokes it at once. AskBase stores only a SHA-256 digest and the first ten
characters.

## Errors

| Status and `detail` | Cause |
| --- | --- |
| `401` Send your API key as: … | The header is missing or is not a bearer token |
| `401` The API key is not valid. | The key is wrong, truncated or deleted |
| `404` This assistant is not available. | The assistant is off or has no live release |
