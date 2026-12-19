---
title: OpenAI-compatible clients
description: Send text to a published assistant from an existing Chat Completions or Responses client.
---

## Ask a question

[Create an API channel key](/docs/api/authentication/) and keep it on your server in `ASKBASE_API_KEY`. Set the client's base URL to `https://askbase.example.com/v1`, replacing the host with your installation. Use the model name `askbase`. The channel determines the version and actual model.

```bash
curl -X POST "https://askbase.example.com/v1/chat/completions" \
  -H "Authorization: Bearer $ASKBASE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"askbase","messages":[{"role":"user","content":"How long do I have to return an item?"}]}'
```

Use `GET /v1/models` to see the alias. The compatible `/v1/responses` and AskBase's [native /api/v1/responses](/docs/api/responses/) use different request and response formats.

## Continue the conversation

Send one new user message of up to 1,000 characters. Pass the previous result's `id` in the field below. AskBase resolves retained history on the server.

| Endpoint | Text input | Follow-up field |
| --- | --- | --- |
| `POST /v1/chat/completions` | One user message in `messages` | `metadata.previous_response_id` |
| `POST /v1/responses` | A string or one user message in `input` | `previous_response_id` |

Set `stream` to `true` for server-sent events. Text arrives after validation. For Chat Completions, set `stream_options.include_usage` to request the final usage chunk. The `citations` extension contains visible sources.

## Client limits

Disable client-supplied instructions, tools, sampling controls, media and history replay. The API supports text only. Disable automatic retries on timeout and check the saved conversation before resending. Expired or unrelated response IDs cannot continue the conversation.
