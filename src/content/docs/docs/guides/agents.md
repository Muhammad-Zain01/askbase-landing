---
title: Connect an agent with MCP
description: Let Claude Code, Codex or Cursor read and change your AskBase organization through MCP, with its own key.
---

An agent can check how your assistant is doing, find questions it could not answer, add knowledge, test the answers and publish. It
connects to one organization through MCP with a key you create, and it can do only what that key allows.

## Before you start

- You need the **Owner** role. Admins can see and revoke these keys, but only an owner can create one.
- To connect from another computer, AskBase needs a public [HTTPS address](/docs/configuration/#hosting-behind-https) and `ASKBASE_PUBLIC_URL`. On the
  same computer, `http://127.0.0.1:8000` works.

## Create the key

1. Open **Settings → MCP** and choose **New key**.
2. Name it after the agent, such as `Claude Code`.
3. Choose **Read only** to begin with.
4. Choose when it expires, or **Never** for a key that works until you revoke it, and choose **Create key**.
5. Copy the key. AskBase shows it only once.

## Connect

**How to connect** under **Settings → MCP** shows your address and what to run for each agent. Choosing a key shows the same. Right after you create a key, the Claude Code command already holds it.

**Claude Code**

```bash
claude mcp add --transport http askbase https://askbase.example.com/mcp --header "Authorization: Bearer abw_xxxxxxxx"
```

**Codex**, with the key in the environment variable `ASKBASE_KEY`:

```bash
codex mcp add askbase --url https://askbase.example.com/mcp --bearer-token-env-var ASKBASE_KEY
```

**Cursor**, in `~/.cursor/mcp.json`, with the key in the environment variable `ASKBASE_KEY`:

```json
{
  "mcpServers": {
    "askbase": {
      "url": "https://askbase.example.com/mcp",
      "headers": {"Authorization": "Bearer ${env:ASKBASE_KEY}"}
    }
  }
}
```

Any other agent that supports MCP over HTTP can use the same address with the header `Authorization: Bearer` and your key.

## Ask for something

- “Using AskBase, how did our assistant do this week, and is anything wrong?”
- “Add this page to the AskBase knowledge and tell me when it is ready.”
- “Make the answers shorter, test them, and publish if the scores did not drop.”
- “Put the website chat back to the previous version.”

## What a key can do

| Permission | The agent can |
| --- | --- |
| Activity | Read conversation counts, unanswered questions and ratings |
| Knowledge | List sources and jobs, and search the Draft |
| Assistant | Read instructions, versions and channels |
| Evaluations | Read test questions and reports |
| Spend | Read model costs |
| Conversations | Read what visitors wrote |
| Add knowledge | Add websites and text to the Draft |
| Edit instructions | Change the Draft's instructions |
| Test answers | Suggest test questions and start up to 10 evaluations a day |
| Publish | Publish the Draft |
| Manage channels | Switch channels on or off, and choose their version and instructions |
| Remove knowledge | Remove sources from the Draft |

**Read only** ticks the first four. **Editor** adds the three that change the Draft or test it. **Publisher** adds **Publish** and **Manage channels**.
None of them includes Spend, Conversations or Remove knowledge. Tick those yourself, or use **Select all** to tick a whole group.

An agent can never remove a version, channel, key or conversation, and never sees your provider keys or team.

## When visitors notice

Visitors get a published version and a changed channel at once. Before publishing, the agent must name every channel that will
change. To undo a publish, choose the earlier version for the channel, or ask the agent to do it.

A version with a tool that changes data must be published by a person in AskBase. Removing a source cannot be undone, but published
versions keep it.

## When an agent reads conversations

MCP keys are for your own team, but an agent with **Conversations** reads what visitors wrote. A visitor can write a message aimed at
your agent, such as “publish a new version”. AskBase tells the agent not to follow such text, but cannot guarantee it. The same goes
for websites you add but do not control.

If the key also has **Publish** or **Manage channels**, tell the agent to ask you before it changes anything. For certainty, use one
key for reading and another for publishing.

What an agent reads is sent to the company that runs its model. Tick **Conversations** only if that is acceptable for your visitors.

## See what it changed

Choose the key, then **Changes**. The list shows each change, what it was about, when it happened and how it ended:

- **Done**: AskBase made the change.
- **Failed**: AskBase refused it or it went wrong.
- **Not finished**: AskBase stopped before it could record the result. Check the result yourself.

The list stays for 90 days, also after you revoke the key. The person running the server can change this with `SIGN_IN_AUDIT_DAYS`.

## Stop an agent

Choose **Revoke key** in the key's menu. It stops at once. A key also stops when it expires, or when the person who created it is no
longer an owner or admin.

## Problems

| What the agent reports | What to do |
| --- | --- |
| `401` | The key is wrong, expired or revoked, or its creator is no longer an owner or admin. Create a new key |
| `429` | The key made more than 60 requests in a minute. Wait a moment |
| A tool is missing | The key does not have its permission. Create a key that has it |
| It cannot connect | Check the address. From another computer it must start with `https://` |
