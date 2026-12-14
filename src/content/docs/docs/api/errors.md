---
title: Errors
description: Status codes, error bodies and what to retry.
---

Errors are JSON with a `detail` property.

```json
{"detail": "The API key is not valid."}
```

Validation failures (`422`) return `detail` as a list:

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
| `404` | Assistant unavailable, or unknown exchange |
| `409` | The answer to rate is still being generated |
| `422` | Invalid request. Fix it before retrying |
| `429` | [Rate limit](/docs/api/rate-limits/) reached |
| `502` | The model provider failed. Check provider settings |
| `503` | A required service is unavailable |

## What to retry

Retry `429`, `502` and `503` with exponential backoff. `401`, `404` and `422` fail the same way until something
changes. A retried question counts as a new one.
