---
title: Authentication
description: API keys for the response endpoints.
---

A key belongs to one channel, either API or [Vapi](/docs/guides/voice/). It answers only through that channel: its switch, version and instructions.
The endpoints in this reference take the key of an API channel. A key for an agent, which starts with `abw_`, does not work here; see
[Connect an agent](/docs/guides/agents/).

## Create a key

[Publish a version](/docs/guides/publishing/), then open your API channel under **Channels**, turn it on and
choose **New key**. Name the key and copy it. These keys start with `ab_`.
A key works only while its channel is on.

:::caution[Shown once]
AskBase shows the full key only when you create it. If you lose it, revoke it and create another.
:::

## Send the key

```http
Authorization: Bearer ab_xxxxxxxxxxxxxxxxxxxx
```

See these keys, their channels and their last use under **Settings → API keys**. Keys for Claude Code and other agents are under **Settings → MCP**.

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
| `401` The API key is not valid. | The key is wrong, truncated, revoked or made for an agent |
| `403` This key belongs to a different kind of channel. | A Vapi key was sent to an API endpoint, or the reverse |
| `404` This assistant is not available. | The key's channel is off or has no version |
