---
title: Observability
description: Send a trace of every answer to your own Langfuse project to see its steps, models, tokens and outcome.
---

Connect your own [Langfuse](https://langfuse.com) project and AskBase sends it one trace for each answer, from workspace chat,
every channel and evaluations. Owners and admins connect it once for the organization.

## Connect it

1. In Langfuse, open the project's settings and create API keys.
2. In AskBase, open **Settings → Observability**. Choose **Langfuse Cloud** and the region of your project, or **Self-hosted**
   and the base URL you open Langfuse with.
3. Paste the **Public key** and **Secret key** and choose **Connect**. AskBase checks them before it saves anything.
4. Ask something in Chat, then open **Traces** in Langfuse. The answer is there within a few seconds.

The secret key is encrypted and never shown again.

A self-hosted server needs Langfuse 3.63.0 or later. If it uses HTTP, another port or a private address, an operator first adds
its origin to `ASKBASE_LANGFUSE_ORIGINS` in [the configuration](/docs/configuration/). The API and the worker must both be able to
reach it. Inside Docker, `localhost` is the container itself.

## What is sent

| | Always | Only with **Include message content** |
| --- | --- | --- |
| Answer | Outcome, channel kind, version and conversation ID | The question and the reply |
| Model | Name, times and token counts | Instructions, earlier messages and the model's own words |
| Tools | Names and times | Arguments and results, such as document passages and CRM records |
| Email | | The sender's name and address |

**Include message content** starts switched off. Credentials are never sent, and a chat someone stopped is sent without its text.

Text you send stays in Langfuse until you delete it there. The end of AskBase's history period, deleting a conversation and
disconnecting do not remove it.

## Outcomes

| Outcome | Meaning |
| --- | --- |
| `answered` | An answer with sources |
| `conversation` | A reply that needs none, such as a greeting |
| `no_answer` | AskBase found no supported answer |
| `change_unconfirmed` | A tool may have changed something, and the reply says to check |
| `failed` | The answer ended in an error |
| `cancelled` | Someone stopped the chat |

Slack, Gmail, Telegram and WhatsApp answers that continue after a restart are also marked `resumed`.

## When Langfuse is slow or down

Answers go on as before. The badge changes to **Needs attention** and the card says why. Traces Langfuse missed are not sent
again. You can still turn off **Send traces** or disconnect.

Indexing, question generation, grading and visitor ratings are not traced.
