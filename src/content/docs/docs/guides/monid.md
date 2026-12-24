---
title: Monid
description: Let your team look up company, social, place, product and market data in Draft chat with one key.
---

Connect [Monid](https://monid.ai) and your team can ask Draft chat for outside data from many sources. One key covers all of
its tools. Owners and admins connect it once for the organization.

## Connect it

1. Create a key on [Monid's API keys page](https://app.monid.ai/access/api-keys). Tools are paid from your Monid credit.
2. In AskBase, open **Settings → Integrations** and choose **Connect** beside Monid.
3. Paste the **API key** and choose **Connect Monid**. The check runs no paid tool.

Monid is on straight away. The key is encrypted and never shown again.

## Try it

In Draft chat, ask “What do people say about” with the name and city of a place. The assistant finds a tool, reads its fields
and runs it. The data it gets back is cited like any other source.

## Limits

- An answer runs at most two Monid tools. Each is capped at an estimated $0.05, but a tool priced per result can cost more.
- A run is sent once. AskBase waits up to 20 seconds for it, and a run it stops may still be charged.
- An organization gets 20 Monid steps a minute.
- AskBase asks only for tools that Monid marks as read-only.

[Usage details](/docs/guides/dashboard/#understand-usage-and-spend) counts the requests. It does not know Monid's prices, so check the amounts in Monid.

## What is sent out

Monid receives the search terms and inputs. AskBase does not send names, numbers or phrases that appear only in your documents,
records or earlier private answers. This check compares wording and cannot catch a fact told in other words. To allow a value,
write it in your message.

## Who can use it

Only signed-in members, and only in Draft chat. Versions, channels and evaluations never use Monid.

Turn it off with its switch on Monid's page in **Tools**. To remove the key, choose **Manage connection → Disconnect** there.
