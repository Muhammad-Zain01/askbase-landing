---
title: Publishing and versions
description: Turn a tested draft into a named version, check who will receive it and roll back a channel if needed.
---

Owners and admins can publish. Adding sources and editing answer settings changes your working **Draft**. A **version** records the saved knowledge, answer settings and tools you choose. A **channel** decides which version a visitor gets.

## Publish a version

1. Check that your [sources](/docs/guides/sources/) are ready. Save any edits in **Channels → Answer settings** and test them in **Chat → Draft**.
2. Open **Versions → Publish version**. Enter a unique name such as “December returns policy”. Add a note describing the change if useful.
3. [Choose the tools](#choose-the-tools-of-a-version). Leave only **Knowledge** selected for a document-only assistant.
4. Read **What will change**. Check the source and passage counts, model, instructions, selected tools and channel names. Confirm only when the content and tools are safe for all the listed audiences.

**Follow latest** moves a live channel to the new version as soon as you publish. An off channel stays off and uses the latest version when enabled. **Pinned** keeps a channel on the named version until you change it. To hold a channel back, open it under **Channels → Change version** and pin it before publishing.

## Choose the tools of a version

Under **Tools for published answers**, Knowledge starts selected. Web search capabilities and Custom API operations require an explicit choice. Set the web call limit if you choose any web tools.

Check the destination and method for each operation. A [Custom API](/docs/guides/remote-tools/) write can change real data for anyone who can access that channel.

The version keeps the definitions you selected. Draft switches affect Draft chat. Removing a connection stops published versions from using its operations. An [evaluation](/docs/guides/evaluations/) of the version uses the same tools.

## Save a version as a new version

Choose **Save as new version** from a version's menu to try different instructions, chat model, passages per search or tools against the same knowledge. It reuses the snapshot without reindexing. Review the restored read operations and select any writes again. Saving makes this the latest version, so check the channel impact here too. Turn on **Move pinned channels to the new version** to take along channels pinned to the one you started from.

Choose a version's name to open its page, with its settings, channels and tools. You can pick other tools there and save them as a new version.

To include new documents, change chunking or switch embedding models, publish from Draft instead. **Rename** changes only the name and note.

## Roll back or delete

Under **Channels**, open the affected channel and select **Change version**. Choose a known good version, then retest that channel. Repeat for any other affected channels. You can return to **Follow latest** later.

**Delete version** is available from the version menu. Channels protect their configured versions even when switched off. Queued and running evaluations also protect their targets. AskBase keeps the newest `VERSION_RETENTION` versions (five by default) plus protected versions. Version numbers are never reused. Shared knowledge remains until the last version that uses it is removed.

## Turn on a channel

A new organization starts with Web chat and API switched off. Choose a channel or select **Add channel** to create another. Each has a unique name, its own switch, version selection and optional instructions. At least one published version is required to enable it.

- [Web chat](/docs/guides/web-chat/) gives you a standalone page.
- [Widget](/docs/guides/widget/) adds a chat button to a website.
- [API](/docs/api/authentication/) lets a server ask questions using a key.
- [Slack, Gmail, Telegram and WhatsApp](/docs/guides/messaging/) answer messages from allowed senders.
- [Vapi](/docs/guides/voice/) answers phone calls.

## Test the hosted link

Open the Web chat's **Hosted link** in a private window. Ask a question you tested in Draft. Check the answer and source visibility, then find the exchange in [Conversations](/docs/guides/visitors/).

## When changes take effect

| Change | Visitors see it |
| --- | --- |
| Added or edited knowledge | When their channel serves a version published from the new draft |
| Answer model, assistant instructions, passages per search and tool selection | When their channel serves a version with those settings |
| Channel switch or version pin | Immediately for new requests |
| Channel instructions or citation visibility | On subsequent replies after saving |
| Appearance and allowed websites | On the next page load after saving |

**History retention** is separate. Saving a shorter period deletes older exchanges immediately.
