# Quickstart: Validar Cadastro e Listagem pelo Dev Container

**Date**: 2026-11-27  
**Feature**: [spec.md](spec.md)  
**Contract**: [contracts/funqy-http.md](contracts/funqy-http.md)

## Prerequisites

- Docker Desktop (or Docker Engine)
- VS Code with the **Dev Containers** extension

Open the repository in VS Code and run **Dev Containers: Reopen in Container** from
the command palette. The Compose project starts the workspace and PostgreSQL; use
integrated terminals for all commands below. The container's datasource environment
already points to PostgreSQL, and its default credentials are for local development
only.

## Install dependencies and start the applications

Install frontend dependencies once:

```bash
cd /workspaces/poc-clientes-ia/frontend
npm ci
```

Start the backend and frontend in separate integrated terminals:

```bash
cd /workspaces/poc-clientes-ia/backend
mvn quarkus:dev
```

```bash
cd /workspaces/poc-clientes-ia/frontend
npm start
```

Liquibase applies migrations during backend startup. Open `http://localhost:4200`;
the backend listens on `http://localhost:8080`. PostgreSQL is available on port
`5432` and persists data in a named Docker volume.

## Validate manually

1. Open `http://localhost:4200`.
2. Submit a client with a name and optional email; verify confirmation and that the
   client appears in the list.
3. Reload the page and verify the client remains in the list.
4. Submit a blank or whitespace-only name; verify a validation message and no new row.
5. Start with an empty database; verify the UI shows an empty-list message, not an error.
6. Stop the backend and retry; verify the UI shows a load/create failure rather than
   success or an empty list.

## Automated validation

Install the pinned Chrome Headless Shell once inside the container:

```bash
npx --yes @puppeteer/browsers@3.3.0 install \
  chrome-headless-shell@158.0.8127.88 \
  --path "$HOME/.cache/puppeteer"
```

Run frontend validation:

```bash
cd /workspaces/poc-clientes-ia/frontend
export CHROME_BIN="$HOME/.cache/puppeteer/chrome-headless-shell/linux-158.0.8127.88/chrome-headless-shell-linux64/chrome-headless-shell"
npm test -- --watch=false --browsers=ChromeHeadlessNoSandbox
npm run build
```

Run backend tests with the Compose PostgreSQL service active:

```bash
cd /workspaces/poc-clientes-ia/backend
mvn clean test
```

The backend suite verifies generated UUIDs, optional/repeated email values, rejection
of blank names, persisted listing, and the empty-list response. The frontend suite
contains 7 tests; the backend suite contains 5 tests.
