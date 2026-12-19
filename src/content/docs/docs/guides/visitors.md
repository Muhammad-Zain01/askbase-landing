---
title: Conversations
description: Review conversations and feedback, and turn questions into tests.
---

Every answer from the hosted page, widget, API, Slack and Gmail is saved with its question, channel, status,
version, sources and feedback. Nothing about who asked is stored, except a Slack member id or email address,
which AskBase never shows and deletes with the history.

## Review

The **Conversations** page has two views:

- **Threads** lists each conversation with feedback totals and a **Live** badge while a chat is open.
- **Messages** lists individual questions. Filter them by unanswered or not helpful, channel and version.

Both open the transcript. A source button shows the cited passage from the version that answered. If that version
has been removed, you still see where the passage came from. Web and tool citations show their source details
without storing the original result in history. Removing a channel keeps past exchanges under its kind.
A follow-up can continue a conversation only on the same channel.

## Unanswered questions

Answers with status `no_answer` are flagged. They usually point at a gap in your sources.

## Turn a question into a test

In a completed exchange, open the three-dot menu and choose **Use as a test**. Pick the document, edit the
question and write the reference answer yourself. It is added as a pending evaluation question, and the visitor's
answer is never copied in as the reference.

## Retention

Set how long to keep history under **Channels → Answer settings**, from 1 to 3650 days (90 by default). Saving a
shorter period deletes older exchanges immediately.
