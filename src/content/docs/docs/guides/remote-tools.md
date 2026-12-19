---
title: MCP and custom APIs
description: Connect shared services and choose the tools available in Draft chat and in a version.
---

Choose **MCP server** to discover read-only tools a service provides. Choose **Custom API** to configure one HTTPS request, such as looking up an order or submitting a support ticket. For a database project, see the [Supabase testing guide](/docs/guides/supabase/).

Owners and admins can connect services from **Settings → Integrations** or **Tools → Add tool**.
Each organization has its own connections. Everyone in the organization can use an enabled tool
in Draft chat. A published version uses a service only if you chose its operation when you published or saved
the version. Evaluations always read indexed knowledge only.

Use a trusted service that everyone in the organization may use in the same way. Give it a dedicated service
token or key with no more rights than the tool needs. Keep personal accounts and services with individual
permissions disconnected. AskBase sends arguments to the service and can send evidence to your model provider.

## Connect an MCP server

1. Choose **MCP server**. Give it a unique name and enter a Streamable HTTP URL such as
   `https://tools.example.org/mcp`. Enter the bearer token if required.
2. Confirm that all members may access the results and choose **Discover and save**. The server's page opens.
3. Review each tool’s description and input schema. AskBase lists compatible tools marked read-only.
   Go to **Tools** and turn on the individual operations you want to use.

Choose **Refresh tools** on the server's page after it changes. New or changed operations start off.
AskBase checks the definition again before calling a tool. If it changes, review it before enabling it again.

## Connect a custom API

1. Choose **Custom API**. Name the connection, choose a method (GET, POST, PUT, PATCH or DELETE) and enter an
   endpoint such as `https://orders.example.org/orders/{number}`. Optionally fill in **When to use this tool**. If you leave it blank, AskBase uses the name and method to guide the assistant.
2. Add the parameters and their types. A parameter named in the URL, like `{number}`, fills that whole path
   segment. Others go to the query or, for POST, PUT and PATCH, to a JSON body. A write takes no true or false
   parameter.
3. To authenticate, add up to five secret headers, such as `X-Api-Key`, or `Authorization` with
   `Bearer your-token`. AskBase encrypts the values and never shows them again.
4. Under **Allowed response fields**, type `status` and press Enter. Repeat for `expected_delivery` or paste a comma-separated list. Limit the list to fields everyone in the audience can see. For a GET, enter test
   values and choose **Test and save**, then review the filtered preview. A write is never sent while
   connecting: choose **Save**.
5. Turn on the tool in **Tools**. In Draft chat, ask “What is the status of order 42?” Include exact values
   in your question: the assistant sends only whole values you wrote.

A GET must return a JSON object with the selected fields at the top level. Only strings, numbers and booleans
are supported. Any 2xx answer to a write is a success. A write is sent once, follows no redirect and is never
retried. If a change may have been made but the answer failed, the reply says so: check the service before asking
again. A GET may be redirected only within the same host. Both connection types require public HTTPS on the standard port, without credentials, query strings or
fragments in the URL.

A version shows the method of each operation, and none is checked for you. Choose a write operation only when
everyone who can reach that channel may make the change.

## Manage access

Use the **Draft chat** switches in **Tools** to pause individual operations without losing the connection.
To rotate a token or key, open the connection from its row menu in **Tools** (**Configure**) and choose **Replace
credentials**. Versions keep using it. To change an endpoint or its parameters, choose **Disconnect** and connect
the service again.
A version keeps the operation as it was when you chose it. If the service is removed, the operation disappears
from that version's answers. If an MCP server changes the operation, the version refuses it until you review it in **Tools** and save a new
version with it checked. A Custom API definition is fixed: connect it again to change it.

You can also [register a Python tool](/docs/develop/adding-tools/) in the backend.
