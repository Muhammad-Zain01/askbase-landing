---
title: Rate limits
description: Per-minute limits on questions and ratings.
---

Limits use fixed 60-second windows shared by every API process. The default is **20 requests per window**, set by
`VISITOR_RATE_LIMIT` in `.env`.

| Caller | Counted per |
| --- | --- |
| API key | One counter for the key across questions and ratings |
| Public endpoints | Visitor IP address and channel, with separate counters for questions and ratings |
| Vapi | One counter for each call, and five times the limit for the whole channel |

A request over the limit gets `429` and is not answered or saved. Wait for the next window, up to a minute, before retrying. A phone caller hears a message instead.

```json
{"detail": "Too many questions. Wait a minute and try again."}
```

There are no `Retry-After` or remaining-quota headers. If the counter store is unreachable, requests fail with
`503` and are not let through.

The public limit uses the address the server sees. Behind a reverse proxy, make sure the real client address is
passed through, or all visitors share one counter.
