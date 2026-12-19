---
title: Authentication
description: API keys for the response endpoints.
---

A key belongs to one API channel. It answers only through that channel: its switch, version and instructions.

## Create a key

[Publish a version](/docs/guides/publishing/), then open your API channel under **Channels**, turn it on and
choose **New key**. Name the key and copy it. Keys start with `ab_`.
A key works only while its channel is on.

:::caution[Shown once]
AskBase shows the full key only when you create it. If you lose it, revoke it and create another.
:::

## Send the key

```http
Authorization: Bearer ab_xxxxxxxxxxxxxxxxxxxx
```

Keep the key on your server, for example in `ASKBASE_API_KEY`. Never put it in browser or mobile code; use the
[widget](/docs/guides/widget/) there.

## What a key can do

It can ask questions of its channel's version and rate answers from that same channel. It cannot reach the draft, change
settings or read documents. Revoking it, or removing its channel, stops it at once. AskBase stores only a SHA-256 digest and the first ten
characters.

## Errors

| Status and `detail` | Cause |
| --- | --- |
| `401` Send your API key as: … | The header is missing or is not a bearer token |
| `401` The API key is not valid. | The key is wrong, truncated or revoked |
| `404` This assistant is not available. | The key's channel is off or has no version |
