---
title: Slack and Gmail
description: Answer Slack messages or reply to a dedicated Gmail inbox using a published version.
---

An owner or admin can add either channel. [Publish a version](/docs/guides/publishing/) and review its knowledge and tools for the intended audience first.

:::caution[Limit the audience before switching on]
An empty allowlist lets the assistant answer everyone who can message the Slack bot or send eligible email to the inbox. Start with a test sender. These channels send real replies when enabled.
:::

## Slack

Slack needs a reachable [HTTPS address](/docs/configuration/#hosting-behind-https) for AskBase. Set `ASKBASE_PUBLIC_URL` and restart the installation for the event URL to appear.

1. Ask your Slack administrator for an installed app with direct messages enabled, bot scopes `app_mentions:read`, `im:history` and `chat:write`, and access to its event subscription settings.
2. Choose **Channels → Add channel → Slack**. Enter a unique name, bot user OAuth token and signing secret. Add allowed Slack member IDs separated by commas. Select **Connect Slack**.
3. Copy **Event URL** into the Slack app's event request URL. After verification, subscribe to the bot events `app_mention` and `message.im` and save.
4. Choose **Test connection** in AskBase. Confirm the bot and workspace, then enable the channel. Test a direct message and a mention from an allowed account. Mentions receive threaded replies.

## Gmail

AskBase checks the inbox about once a minute from the worker. You can keep the installation private.

1. Use a dedicated Gmail mailbox with IMAP access and an app password. Ask your mail administrator if app passwords are unavailable. Keep your regular account password private.
2. Choose **Channels → Add channel → Gmail**. Enter the channel name, mailbox address and app password. Restrict allowed senders to specific addresses or a domain such as `@example.com`. Select **Connect Gmail**.
3. Choose **Test connection**. Review the mailbox before turning the channel on. Eligible messages received after connecting, including while the channel was off, can receive replies when you enable it.

Replies stay in the email thread. AskBase skips automated mail, its own messages and mail that fails its sender authentication checks. It leaves messages in place.

## When a connection needs attention

Check the last error and run **Test connection**. To replace a revoked secret, open **Credentials** on the channel and save a replacement for the same Slack app or Gmail account. Gmail keeps its inbox position. Slack verifies the signing secret on the next signed event. Removing the channel keeps previous replies in [Conversations](/docs/guides/visitors/).
