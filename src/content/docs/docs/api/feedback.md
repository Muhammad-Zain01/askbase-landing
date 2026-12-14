---
title: Rate a response
description: Record whether an answer helped.
---

```http
POST /api/v1/responses/{exchange_id}/feedback
```

```bash
curl -X POST "https://askbase.example.com/api/v1/responses/7f021630438d4abc91293127594a506a/feedback" \
  -H "Authorization: Bearer $ASKBASE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"value": "up"}'
```

`value` is `up` or `down`. A later rating replaces the earlier one.

| Status | Meaning |
| --- | --- |
| `204` | Saved. There is no body |
| `404` | Unknown `exchange_id` for your organization, or the assistant is off |
| `409` | The answer is still being generated |
| `422` | `value` is missing or not `up` or `down` |
