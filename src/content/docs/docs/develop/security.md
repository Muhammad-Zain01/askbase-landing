---
title: Security model
description: Tenant isolation, secrets and public access.
---

## Tenant isolation

Every tenant-owned table has an `org_id` and every query filters by it. Vector collections are per organization.
A user who is not a member gets `404` for an organization, the same as for one that does not exist.

## Secrets

| Secret | Storage |
| --- | --- |
| Passwords | Salted scrypt hashes |
| Session tokens | SHA-256 digests; the cookie is `HttpOnly` and `SameSite=Lax` |
| API keys for channels and agents | SHA-256 digests, shown once |
| Model provider, web tool, channel, connector and Langfuse secrets | Encrypted per organization |

## Public access

Visitor endpoints serve only the version of a channel that is turned on, and are
[rate limited](/docs/api/rate-limits/). Only widgets can be framed. Each widget permits the AskBase site and the websites you allow. Anyone with the Widget ID can call its public endpoints.

Sign-ins are rate limited and recorded.

## Your responsibilities

Put HTTPS in front of a published installation and set `ASKBASE_PUBLIC_URL`. Protect `data/`, `.env` and backups.
If you turn on **Include message content** for [Langfuse](/docs/guides/observability/), private text is copied there and you delete it there.
Anyone with a hosted link can ask questions, so only add content you are willing to share to a version a
channel serves. A published Custom API write can change data for anyone reaching the channel.
