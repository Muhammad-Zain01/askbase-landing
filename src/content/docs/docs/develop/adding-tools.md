---
title: Adding agent tools
description: How authenticated draft chat loads additional tool groups.
---

Knowledge search starts on. Owners and admins can pause it for Draft chat. Python tool groups load **only in authenticated workspace Draft
chat**, never for visitors, versions or evaluations. A version freezes web capabilities and reviewed Custom API
operations instead, and every turn binds from one tool policy.

## The pieces

`backend/app/tools/runtime.py` defines `Operation` and `ToolGroup`. An operation has:

| Field | Meaning |
| --- | --- |
| `operation_id`, `name` | Stable ID and the unique name the model sees |
| `description` | What the model reads when choosing |
| `schema` | A Pydantic model with `extra="forbid"`. Only these fields come from the model |
| `kind` | The evidence kind, `web` or `tool` |
| `execute` | Async handler returning a list of `Citation` |
| `identity` | Detects repeated requests |
| `check_access` | Rechecks permission when the call runs |
| `connection_id` | The configured connection it uses |
| `budgets` | Limit categories from the group it consumes |

## Register a group

A group factory receives the turn, the tool service and the question, and returns a `ToolGroup` with only the
operations this organization is allowed to use. Add the factory to `DRAFT_GROUPS` in
`backend/app/tools/registry.py`. Keep provider-specific logic in an adapter.

Keep the factory free of side effects. The admin catalog calls it with an empty question to list the available
operations. Choose stable operation IDs and reserve `knowledge` and `web` for the built-in switches. Restart
the backend and turn on the operation in **Tools** for each organization. The test adapter in
`backend/tests/tool_adapters.py` shows how to register an operation.

For connections that require no code, see [Custom APIs](/docs/guides/remote-tools/).

## Rules the registry enforces

- A whole parallel batch is validated before any handler runs.
- Each call counts against the turn's four tool calls and its own budgets. A group can raise the total with `max_calls`.
- `tool` evidence needs a stable `point_id`.
- Provider error text is never passed to the model.

`backend/tests/tool_adapters.py` contains a complete test-only ticket adapter. Use it as the example, and do
not register it in the application.
