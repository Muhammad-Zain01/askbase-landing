---
title: Errors
description: Status codes, error bodies and what to retry.
---

HTTP errors return JSON with a `detail` property. Once [public chat](/docs/api/public/#ask-a-question)
starts streaming, an error arrives as a `run.failed` event inside a successful HTTP response.

```json
{"detail": "The API key is not valid."}
```

Validation failures (`422`) return `detail` as a list. Each item gives the field location (`loc`), message (`msg`) and error type (`type`).

```json
{
  "detail": [
    {"loc": ["body", "question"], "msg": "String should have at least 1 character", "type": "string_too_short"}
  ]
}
```

Error text never includes your documents, prompts, keys or the provider's own messages.

| Status | Meaning |
| --- | --- |
| `200` | Success. For questions, also read `status` |
| `204` | Success with no body |
| `401` | Missing or invalid API key |
| `403` | The key belongs to a different kind of channel |
| `404` | Assistant unavailable, or unknown exchange |
| `409` | The answer to rate is still being generated |
| `422` | Missing, invalid or unexpected field. Fix it before retrying |
| `429` | [Rate limit](/docs/api/rate-limits/) reached |
| `502` | Check the model provider key, available credits and upstream service |
| `503` | A required service such as Qdrant or Redis is unavailable |

## What to retry

For `429`, wait for the next [rate limit window](/docs/api/rate-limits/). Resolve the cause of `401`, `403`, `404` or `422` before trying again. For a timeout, `502` or `503`, [check the saved result](/docs/troubleshooting/#the-model-provider-request-failed) and the connected service before sending a question again. A retry counts as a new question and can repeat a write.
