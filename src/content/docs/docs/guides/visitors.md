---
title: Conversations
description: Review conversations and feedback, and turn questions into tests.
---

Every answer from the hosted page, widget, API, Vapi, Slack, Gmail, Telegram and WhatsApp is saved with its question, channel, status,
version, sources and feedback. Slack, Gmail, Telegram and WhatsApp can also retain a sender identifier. Treat transcripts as private since visitors may include personal information in their messages.

## Review

The **Conversations** page has two views:

- **Threads** lists each conversation with feedback totals and a **Live** badge while a chat is open.
- **Messages** lists individual questions. Filter them by unanswered or not helpful, channel and version.

Both open the transcript. The top of the page shows the channel, dates, versions, API key and feedback. Above each answer
you see the tools that ran. Choose one to read what it gave back. If a service refused the call, owners and admins also see
its reply.

A source button shows the cited passage from the version that answered. If that version
has been removed, you still see where the passage came from. Web and tool citations show their source details
without storing the original result in history. Removing a channel keeps past exchanges under its kind.
A follow-up can continue a conversation only on the same channel.

## Unanswered questions

**Answered** means the assistant returned an answer. It can still be wrong. **Conversational** covers replies like greetings. **Unanswered** (`no_answer`) flags questions the assistant declined to answer. Review **Not helpful** ratings too, even if [Dashboard](/docs/guides/dashboard/) shows zero unanswered questions.

## Turn a question into a test

1. Choose **Use as a test** on a completed exchange. Check the question for any private details.
2. Select a ready **Document**. Check any suggested source yourself.
3. For **Expected result**, choose **The documents answer it** or **The documents do not answer it**. For the second option, describe how the assistant should acknowledge the missing information.
4. Write the **Reference answer** in your own words. Select **Add to evaluation questions**, then [review and approve the question](/docs/guides/evaluations/#prepare-questions).

## Retention

Set how long to keep history under **Channels → Answer settings**, from 1 to 3650 days (90 by default). Saving a
shorter period deletes older exchanges immediately.
