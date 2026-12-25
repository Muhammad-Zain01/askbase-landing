---
title: Slack, Gmail, Telegram and WhatsApp
description: Answer Slack, Telegram and WhatsApp messages or reply to a dedicated Gmail inbox using a published version.
---

An owner or admin can add these channels. [Publish a version](/docs/guides/publishing/) and review its knowledge and tools for the intended audience first.

:::caution[Limit the audience before switching on]
An empty allowlist lets the assistant answer everyone who can message the Slack or Telegram bot or the WhatsApp number, or send eligible email to the inbox. Start with a test sender. These channels send real replies when enabled.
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

## Telegram

AskBase reads new messages from the worker. You can keep the installation private, but the server must be able to connect to `api.telegram.org`.

1. In Telegram, send `/newbot` to [@BotFather](https://t.me/BotFather). Choose a name and a username, then copy the bot token. Use a bot that no other service answers from.
2. Choose **Channels → Add channel → Telegram**. Enter the channel name and bot token. Restrict **Allowed Telegram users** to usernames such as `@ann_lee` or numeric user ids. Numeric ids are safer because a username can change hands. Select **Connect Telegram**.
3. Choose **Test connection** and confirm the bot, then enable the channel. Open **Bot link** and send a question from an allowed account.

The bot answers text in private chats. It ignores groups, photos, files, voice messages and messages sent before you connected. After a stop, it answers messages from the last hour.

## WhatsApp

WhatsApp needs a reachable [HTTPS address](/docs/configuration/#hosting-behind-https) for AskBase. Set `ASKBASE_PUBLIC_URL` and restart the installation. A number that you connect stops working in the WhatsApp app, so do not use your personal number.

Choose how to connect:

- **Meta** (recommended) is WhatsApp's owner. Use your own number, or Meta's free test number to try it.
- **Twilio** suits you if you already use it or want to try its sandbox. Twilio adds its own price to Meta's.

### Through Meta

1. Create an app at [developers.facebook.com](https://developers.facebook.com/apps) with the WhatsApp use case. Copy **Phone number ID** and **WhatsApp Business Account ID** from **API Setup**.
2. In Meta's business settings, create a system user token with `whatsapp_business_messaging` and `whatsapp_business_management`. Copy the **App secret** from **App settings → Basic**.
3. Choose **Channels → Add channel → WhatsApp → Meta**, paste all four values and select **Connect WhatsApp**.
4. Follow the checklist. If the number is not registered, choose a six-digit PIN and write it down. AskBase does not store it. Publish your Meta app when you use your own number.

### Through Twilio

1. Copy **Account SID** and **Auth token** from the Twilio Console. An API key does not work here.
2. Choose **Channels → Add channel → WhatsApp → Twilio**. Enter both and the WhatsApp number, then select **Connect WhatsApp**.
3. For the sandbox, paste the address that AskBase shows into **Sandbox settings → When a message comes in** in Twilio.

### After connecting

**Human contact** is required: an email address, another phone number or an HTTPS page. The assistant gives it to people who ask for a person. Send a message to the number, check that the channel shows **Messages arrive**, then enable it.

The assistant answers text in private chats and asks people who send a voice message to type. It ignores groups, stickers and files without a caption. It never writes first. A channel gives up to 1,000 answers in 24 hours, which you can change, and one person gets up to 100.

WhatsApp's rules ask for a published privacy policy, and allow an assistant for your own business but not a general AI assistant.

## When a connection needs attention

Check the last error and run **Test connection**. To replace a revoked secret, open **Credentials** on the channel and save a replacement for the same Slack app, Gmail account, Telegram bot or WhatsApp number. Gmail and Telegram keep their position. Slack verifies the signing secret on the next signed event. **Delivery problem** beside an answer in Conversations means the reply did not reach the person. Removing the channel keeps previous replies in [Conversations](/docs/guides/visitors/).
