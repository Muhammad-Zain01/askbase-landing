---
title: Publishing and releases
description: Turn a tested draft into a release and share the assistant.
---

Owners and admins publish.

## Publish a release

Review the draft and the instructions under **Assistant → Answers**. In **Releases**, choose **Publish release**,
optionally give it a name, and confirm. AskBase copies the draft into a release that never changes, records the
answer settings with it and makes it live.

## Roll back or delete

Open an older release's menu to choose **Make live** or **Delete release**. The live release, and releases used
by a queued or running evaluation, cannot be deleted. AskBase keeps the newest `RELEASE_RETENTION` releases
(five by default) plus the protected ones. Release numbers are never reused.

## Turn on public access

Under **Assistant → Visitors**, choose whether visitors see citations. Then open **Sharing**, select
**Turn on** and copy the hosted link:

```text
https://askbase.example.com/a/YOUR_ORG_ID
```

Anyone with the link can use the assistant. It cannot be turned on until a release is live, and turning it off
makes every visitor endpoint return 404.

## Test the hosted link

Open the link in a private browser window and ask a question you tested in Chat.
Check the answer and source visibility. You can also [embed the widget](/docs/guides/widget/)
or [call the API from your server](/docs/api/overview/).

## When changes take effect

| Change | Takes effect |
| --- | --- |
| Sources, instructions, model, passages per search | After you publish a new release |
| Citation visibility, history retention, widget websites | When saved |
| Sharing on or off | Immediately |
