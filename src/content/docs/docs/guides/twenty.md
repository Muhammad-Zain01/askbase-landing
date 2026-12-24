---
title: Twenty CRM
description: Connect Twenty with an address and a key so your team can find, add, update and delete CRM records in chat.
---

Connect [Twenty](https://twenty.com), an open-source CRM, and AskBase adds ready-made tools for people, companies,
opportunities, tasks and notes. You do not describe any endpoint. Owners and admins connect it once for the organization.

## Connect it

1. In Twenty, open **Settings**, go to the API page and choose **Create API key**. Give the key a role that covers only the
   records your assistant needs. AskBase can do no more than that role allows.
2. In AskBase, open **Settings → Integrations** and choose **Connect** beside Twenty.
3. Enter the **Base URL**: `https://api.twenty.com` for Twenty Cloud, or the public HTTPS address of your own server,
   without a path.
4. Paste the **API key** and choose **Connect Twenty**. AskBase checks both before it saves anything, then says which records
   the key can read.
5. Choose **Choose its tools** and turn on the ones you want. All of them start switched off.

The key is encrypted and never shown again.

For a Twenty server on the same computer as `./run.sh`, an operator first adds its address to `ASKBASE_LOCAL_SERVICES`, for
example `http://localhost:3001`. When AskBase runs in Docker, `localhost` is the container itself, so use a public address.

## Use it in chat

| Ask | What happens |
| --- | --- |
| “Find Ann Example” | Up to five matching records, newest first |
| “Add Ann Example, ann@example.com” | One new record with the values you wrote |
| “Set the job title of ann@example.com to CTO” | Only that value changes |
| “Delete ann@example.com” | A card with the record, **Delete** and **Cancel** |

- Write every value in the message. The assistant never fills in one it guessed or found elsewhere.
- Name the record you mean by email address, domain, full name or title. If more than one matches, nothing changes and the
  assistant asks which one you mean.
- Only pressing **Delete** on the card deletes. The card works once, for five minutes, for the person who asked. Twenty keeps
  deleted records, so you can restore them there.
- A change is sent once. If Twenty does not answer, the reply says the change is unconfirmed. Check the record before trying again.

A note is not linked to a person or company, and an opportunity is not linked to a company. For custom objects or other fields, use a [Custom API](/docs/guides/remote-tools/).

## Try a tool

Owners and admins can open the **Test** tab on Twenty's page and run any of its tools, also one that is off. Creating and
updating there change real records, so use a test record. A delete shows the record and asks before it removes it.

## Who can use the tools

Only signed-in members can use them, in Draft chat and on versions that include them. Visitors, API keys, phone calls, Slack,
Gmail and Telegram never get them.

The one exception is **Create a person**. People on a public channel can add themselves when the version that channel serves
includes it. Phone calls never can. To keep it off a channel, choose a version without it on that channel's page.

## Manage the connection

Open **Manage connection** on Twenty's page to replace the key, test it or disconnect. A new key keeps your switches and
versions. A new address turns the tools off, and versions stop using them. When an update adds tools, the page says so: choose
**Test connection** to list them.
