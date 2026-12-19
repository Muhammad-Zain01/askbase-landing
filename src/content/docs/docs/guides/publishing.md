---
title: Publishing and versions
description: Turn a tested draft into a version and offer it in a channel.
---

Owners and admins publish.

## Publish a version

Review the draft, and the instructions under **Channels → Answer settings**. In **Versions**, choose **Publish version**,
enter a name (required, and unique in your organization), optionally add a note, and confirm. AskBase copies the
draft into a snapshot of your knowledge that never changes, records the answer settings with it and makes it the
latest version. Channels that follow the latest version serve it at once; a channel pinned to an older version stays.

## Choose the tools of a version

The publish and save dialogs end with **Tools for published answers**. When you publish, Knowledge is checked. Each active web
capability and each reviewed Custom API or MCP operation starts unchecked and shows its method. What you check is
frozen with the version. When you check a web capability, choose the web calls per turn. Later changes to
**Tools** never change a version, and evaluations always read the knowledge only. **Save as new version**
restores the source version’s reads. Select each write again to allow it in the new version.
Check the method and destination before enabling a write for visitors. An operation you keep checked takes its current definition
if it changed, once you have reviewed it and turned it on in **Tools**.

A version never changes except for its name and note. Open its menu and choose **Rename** to edit them.

## Save a version as a new version

To try other instructions, another chat model or a different number of passages, open a version's menu and choose
**Save as new version**. Give it a name. The embedding model and chunking are shown read-only, because they belong
to the saved knowledge. Nothing is copied or embedded again, so the new version shares the knowledge of the one it
came from, and it becomes the latest. To change the embedding model or chunking, change the draft and publish.

## Roll back or delete

To roll back, pin a channel to an older version on the **Channels** page. Open a version's menu to choose
**Delete version**. Each channel protects its configured version even when switched off. Queued and running evaluations also protect their targets.
Its saved knowledge is removed only when no other version still uses it. AskBase keeps the newest
`VERSION_RETENTION` versions (five by default) plus the protected ones. Version numbers are never reused.

## Turn on a channel

Open **Channels**. A new organization starts with a **Web chat** and an **API** channel, both off; **Add channel**
adds more, including Widget, Slack and Gmail. Turn on the Web chat and copy its **Hosted link** from the channel's page:

```text
https://askbase.example.com/a/YOUR_CHANNEL_ID
```

Anyone with the link can use the assistant. A channel cannot be turned on until a version exists. Turning it off
makes its endpoints return 404 and leaves the other channels answering.

Each channel follows the latest version unless you pin it with **Change version**, and can add its own
instructions. Choose whether visitors see citations under **Channels → Answer settings**.

The **Last activity** column shows the most recent completed exchange still in history for each channel.
To rotate credentials, open the Slack or Gmail channel and save the replacement under **Credentials**.
Use the same Slack app or Gmail address. AskBase checks the bot token or mailbox login before saving.
Slack’s next signed event verifies the signing secret. Gmail continues from its saved inbox position.

## Test the hosted link

Open the link in a private browser window and ask a question you tested in Chat.
Check the answer and source visibility. You can also [embed the widget](/docs/guides/widget/)
or [call the API from your server](/docs/api/overview/).

## When changes take effect

| Change | Takes effect |
| --- | --- |
| Sources, instructions, model, passages per search, tools | After you publish or save a version |
| Citation visibility, history retention, widget websites, channel instructions | When saved |
| A channel's switch or version pin | Immediately |
