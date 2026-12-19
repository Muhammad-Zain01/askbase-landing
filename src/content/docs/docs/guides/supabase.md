---
title: Supabase
description: Test a tool that reads or changes approved records in a Supabase project.
---
:::caution[For isolated testing]
This connector is off by default. Hosted Edge Function verification is still outstanding. Use a disposable project with sample records. Follow the operator instructions in `integrations/supabase/README.md` from your installed AskBase version before enabling it.
:::

## Prepare the project once

Your **Supabase administrator** sets up the dedicated `askbase` schema, a restricted database identity and a customer-operated Edge Function. They decide which operations, rows and fields it can expose.

- **Existing database** — Keep the original tables where they are. Expose only the reviewed fields and records through the dedicated schema.
- **New project** — Review the optional leads, complaints or appointments SQL templates in the operator bundle. Apply only those you need. AskBase does not create business tables from chat.

Your **AskBase operator** enables `ASKBASE_SUPABASE_TOOLS` in the test installation after the project-side checks. An **owner or admin** opens **Settings → Integrations → Connect Supabase** and enters the display name, project origin, integration identifier and dedicated integration secret. Review the trust confirmation, test and save. Keep database passwords and service-role keys out of AskBase.

## Create a tool

Open **Tools → Add tool → Supabase**. Choose the existing connection to reuse it. One tool handles one action on one approved target. For example, use separate tools to create a complaint and count open complaints.

| Action | Example | Required review |
| --- | --- | --- |
| Select | Show available appointment slots | Choose public fields carefully. Anonymous reads need a filter. |
| Insert | Record a complaint | Map required inputs and return only the reference. |
| Count | Count open complaints | Filter by status. |
| Update | Close a complaint | Require an Equals filter on a unique key. Admins only. |
| RPC | Reserve a slot | Select an approved function and map its arguments. Confirmation is required. |

Use disposable values for **Test read** or **Preview changes**. A read queries data. A write preview checks the request without changing records or testing database constraints. Choose **Save as disabled**, review the fields and audience, then approve. If an object is missing, have the operator check both grants and gateway rules before refreshing discovery.

## Control who can use it

Enable the tool in Draft for testing. Members need explicit access. For public use, review each Web chat and Widget separately and select the tool when you [publish](/docs/guides/publishing/). Only use outputs safe to retain in conversation history. API, Gmail, Slack and evaluations cannot use Supabase tools.

To confirm a change, open **Review details** on the original turn and confirm or cancel the exact request. Typing “yes” leaves it unconfirmed. If the result is uncertain, check the receipt or business record before taking any further action. Never repeat an uncertain write.
