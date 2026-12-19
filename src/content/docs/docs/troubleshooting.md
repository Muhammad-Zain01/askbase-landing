---
title: Troubleshooting
description: Start with the symptom you see. Check saved results before repeating a request that may have run already.
---

## My source isn't ready

Open **Jobs** and find the indexing job. A queued job may be waiting for an earlier job in the same organization. If nothing progresses, ask the operator to check the worker with [the installation commands](/docs/installation/#manage-the-installation).

If indexing failed, read the job error. Check that your [file meets the upload limits](/docs/guides/sources/#upload-documents) or that your website returns readable text. For model errors, check the embedding provider under **Settings → Indexing**. Retry after correcting the cause.

## The model provider request failed

If you see “The model provider request failed. Check the selected model before retrying.”, keep your workspace open.

1. Check the target at the top of **Chat**. A published version can use a different model from Draft.
2. Ask an admin to check **Settings → Model provider** for the organization. Confirm access to the selected model, provider credits and support for tool calls. A successful key test alone only verifies authentication.
3. For Draft, check whether **Channels → Answer settings** overrides the chat model. Try a small question after correcting the setting. For a version, [save a new version](/docs/guides/publishing/#save-a-version-as-a-new-version) with a working model.

A timed-out request can still incur a charge. If a tool could have changed a record, verify the result in the connected service before trying again.

## My answer has no citation

Try a specific question your file answers. Greetings can get conversational replies without a search. In Draft, check that the source is **Ready** and an admin has enabled **Tools → Knowledge retrieval**. [Inspect retrieval](/docs/guides/chat/#inspect-retrieval) if the answer used indexed passages. For visitors, also check citation visibility under **Channels → Answer settings**.

## Visitors still see old answers

Check **Channels → Version** for the exact channel. Saving a Draft edit leaves published knowledge unchanged. [Publish](/docs/guides/publishing/) the saved draft and check whether the channel is pinned. Test in a new conversation.

## Chat won't open

- **Hosted page** — Check that the channel is on and copy the [hosted link](/docs/guides/web-chat/#test-the-live-link) again. A loopback address only works on your own computer.
- **Website widget** — Check the [embed code, website origin and content security policy](/docs/guides/widget/#if-the-widget-does-not-open).
- **API request** — Look up the [status code](/docs/api/errors/) and confirm the key belongs to an enabled API channel.

If you need help, share the page, steps and error text with your operator. Leave out tokens, customer messages, private URLs and configuration files.
