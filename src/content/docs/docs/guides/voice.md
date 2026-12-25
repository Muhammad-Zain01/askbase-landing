---
title: Phone calls with Vapi
description: Let your assistant answer phone calls through a Vapi Custom LLM.
---

[Vapi](https://vapi.ai) runs the call: it listens, speaks and keeps the line open. AskBase writes each answer from a published version.

## Before you start

- [Publish a version](/docs/guides/publishing/).
- Give AskBase a public [HTTPS address](/docs/configuration/#hosting-behind-https), set `ASKBASE_PUBLIC_URL` and restart. Vapi refuses private addresses.

## Connect

1. In AskBase choose **Channels → Add channel → Vapi** and enter a name. Copy the key now. It is shown only once.
2. In the Vapi Dashboard open **Integrations → Custom LLM**, paste the key into **API Key** and save.
3. Open your Vapi assistant's model settings and choose **Custom LLM**. Paste the **Model** and **Custom LLM URL** from AskBase. The URL looks like `https://askbase.example.com/api/v1/vapi`.
4. Write a **First Message** in Vapi and save the same text as the **Greeting** on the channel's **Settings** tab. Leave Vapi's system prompt and tools empty, because AskBase does not read them.
5. Publish in Vapi and turn the channel on in AskBase. Choose **Talk** in Vapi and ask a question.

## What callers hear

| Message | When |
| --- | --- |
| Greeting | At the start. Vapi speaks it |
| While paused | The channel is off |
| While looking something up | Once, when an answer takes longer than 2.5 seconds |
| When an answer fails | An answer failed, took longer than 18 seconds or reached a limit |

Answers are read without citation numbers, links or formatting. **Conversations** keeps each one with its sources, and one call is one conversation.

## Pause or change the key

Turn the channel off to pause it. The next thing a caller says gets the paused message, and nothing changes in Vapi. To hang up as
well, add the same text to **End Call Phrases** in Vapi.

To change the key, create a new one on the channel, replace it in Vapi, make a test call, then revoke the old one. Removing the channel
revokes its keys, and calls then end with an error.

## Limits

- A call can use the version's knowledge, page reading, web search and tools that only read. It never uses a tool that changes data.
- The channel answers up to 1,000 times in 24 hours. Change it under **Daily limit**, or clear it for no limit.
- A caller cannot be transferred or booked in by AskBase.

AskBase does not store the caller's phone number. Vapi keeps recordings and transcripts under your Vapi settings.
