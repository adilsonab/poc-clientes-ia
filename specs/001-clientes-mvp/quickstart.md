# Quickstart: Validar Cadastro e Listagem

**Date**: 2026-11-27  
**Feature**: [spec.md](spec.md)  
**Contract**: [contracts/funqy-http.md](contracts/funqy-http.md)

## Prerequisites

- Windows PowerShell
- Node.js `22.23.5` and npm
- Java `21.0.13`
- Docker Engine available for PostgreSQL
- Maven `3.9.9` (or a working Maven Wrapper download)

## Start PostgreSQL

From the repository root, start the pinned PostgreSQL service:

```powershell
docker compose --env-file .devcontainer/.env.example -f .devcontainer/compose.yaml up -d --wait postgres
```

The sample credentials are for local development only. The Compose service publishes
port `5432`; its data is stored in a named Docker volume.

## Start the backend

From `backend/`, point Quarkus to that database and start the application:

```powershell
$env:QUARKUS_DATASOURCE_JDBC_URL = "jdbc:postgresql://localhost:5432/clientes_dev"
$env:QUARKUS_DATASOURCE_USERNAME = "clientes_dev"
$env:QUARKUS_DATASOURCE_PASSWORD = "replace-with-local-only-value"
mvn quarkus:dev
```

Liquibase applies the changelog during startup. The backend listens on port `8080`.
When no datasource URL is configured, Quarkus Dev Services can provide PostgreSQL
automatically if Docker is available.

## Start the frontend

From `frontend/`:

```powershell
npm start
```

The Angular development server listens on port `4200`.
The frontend calls the backend at `http://localhost:8080`; CORS is restricted to that
origin.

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

From `frontend/`:

```powershell
npm test -- --watch=false
npm run build
```

From `backend/`:

```powershell
$env:QUARKUS_DATASOURCE_JDBC_URL = "jdbc:postgresql://localhost:5432/clientes_dev"
$env:QUARKUS_DATASOURCE_USERNAME = "clientes_dev"
$env:QUARKUS_DATASOURCE_PASSWORD = "replace-with-local-only-value"
mvn test
```

The backend tests use the configured PostgreSQL database; if no datasource URL is
provided, they use PostgreSQL Dev Services and require Docker. The current backend
suite verifies generated UUIDs, optional/repeated email values, rejection of blank
names, persisted listing, and the empty-list response.
