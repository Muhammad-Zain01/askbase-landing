---
title: Local development
description: Run AskBase with hot reload and run the checks.
---

You need Python 3.12, Node.js 24 with npm, and Docker. Stop an installed stack first with `./setup.sh stop`.

```bash
python3.12 -m venv backend/.venv
backend/.venv/bin/python -m pip install -r backend/requirements.txt
npm --prefix frontend ci
./run.sh
```

PostgreSQL, Redis and Qdrant run in Docker. The API, worker and Vite run on your machine.

| Service | Address |
| --- | --- |
| App | `http://127.0.0.1:5173` |
| Interactive API reference | `http://127.0.0.1:8000/docs` |
| Qdrant dashboard | `http://127.0.0.1:6333/dashboard` |

Ctrl+C stops the local processes and leaves PostgreSQL, Redis and Qdrant running.

## Checks

Set `TEST_DATABASE_URL` to a disposable PostgreSQL database where the test role can create schemas.
Tests create and drop a separate schema per test. Use disposable test services. Set `TEST_QDRANT_URL` and `TEST_REDIS_URL` to keep tests away from a real
installation. The defaults are Qdrant on port 6333 and Redis database 15 on port 6380. Install pytest first.

```bash
backend/.venv/bin/python -m pytest backend/tests
npm --prefix frontend run typecheck
npm --prefix frontend run lint
npm --prefix frontend test
npm --prefix frontend run build
```

The worker process test also needs `TEST_WORKER_REDIS_URL`, a separate disposable broker. Live web provider
tests can spend credits on searches, crawls and research. To opt in, supply dedicated `FIRECRAWL_API_KEY`
and `CONTEXTDEV_API_KEY` values in your environment and run the following command.

```bash
ASKBASE_TEST_LIVE_WEB=1 backend/.venv/bin/python -m pytest backend/tests/test_live_web.py
```

## Contributing

Issues and pull requests are welcome. Read the product spec and engineering checklist in the repository's `docs/`
folder, and run the checks before opening a pull request.
