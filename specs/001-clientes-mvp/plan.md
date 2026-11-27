# Implementation Plan: Cadastro e Listagem de Clientes

**Feature**: `001-clientes-mvp` | **Git branch**: `master` | **Date**: 2026-11-27 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/001-clientes-mvp/spec.md`

## Summary

Implement a small, independently testable customer-registration and customer-listing
vertical slice. An Angular standalone UI calls only Quarkus Funqy HTTP functions. The
backend validates input, generates UUIDs, persists customer records to PostgreSQL using
Hibernate ORM with Panache, and applies schema changes through Liquibase. The existing
historical version pins are retained.

## Technical Context

**Language/Version**: TypeScript 5.9.3 / Angular 20.3.35 on Node.js 22.23.5; Java 21.0.13

**Primary Dependencies**: Angular CLI 20.3.35, RxJS 7.8.2, Quarkus Platform 3.20.6.2,
Funqy HTTP, Hibernate ORM with Panache, Quarkus JDBC PostgreSQL, Quarkus Liquibase

**Storage**: PostgreSQL 16.16; Liquibase 4.29.1 is managed by the Quarkus BOM

**Testing**: Angular CLI component/service tests; Quarkus JUnit 5 tests with PostgreSQL
Dev Services for persistence and Funqy HTTP contract checks

**Target Platform**: Local development on Windows 11; Node.js frontend and JVM backend

**Project Type**: Monorepo web application with separate frontend and backend projects

**Performance Goals**: No specialized throughput or latency target for this local MVP

**Constraints**: Preserve approved scope and version pins; backend HTTP interface is
Funqy only; tests must distinguish empty results from service failures; do not commit
credentials or local environment values

**Scale/Scope**: One shared customer collection, one registration form, one customer
list, two function endpoints; no auth, search, update, delete, or pagination

## Constitution Check

| Principle / constraint | Status | Evidence |
|---|---|---|
| MVP Scope | PASS | Only create and list customers; excluded features remain out of scope |
| Contract Before Implementation | PASS | User stories, acceptance scenarios, and function contract precede code |
| Verifiable Quality | PASS | Focused frontend, backend, and PostgreSQL-backed tests are planned |
| Data and Secret Handling | PASS | Backend-generated UUID, required name, optional non-unique email; local config excluded |
| Reproducible, Incremental Changes | PASS | Historical pins retained; scaffold, implementation, and validation are separate |
| Funqy-only HTTP | PASS | `createClient` and `listClients` are the only backend HTTP functions |
| Historical Quarkus preview | ACCEPTED | Funqy HTTP is preview in this chosen learning baseline; not a production recommendation |
| Knative exclusion | PASS | No Knative dependency or manifest is planned |

**Gate result**: PASS. The preview status is an explicit, previously accepted learning
trade-off documented in the root README.

## Project Structure

### Documentation (this feature)

```text
specs/001-clientes-mvp/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── funqy-http.md
├── checklists/
│   └── requirements.md
└── tasks.md
```

### Source Code (repository root)

```text
frontend/
├── package.json
├── package-lock.json
├── angular.json
└── src/
    ├── app/
    │   ├── clients/
    │   └── app.component.*
    └── environments/

backend/
├── pom.xml
├── mvnw
├── mvnw.cmd
└── src/
    ├── main/
    │   ├── java/.../clients/
    │   │   ├── api/
    │   │   ├── domain/
    │   │   └── persistence/
    │   └── resources/application.properties
    └── test/
        └── java/.../clients/

database/
└── liquibase/
    ├── db.changelog-master.yaml
    └── changes/

.devcontainer/
└── devcontainer.json
```

Liquibase changelogs remain at the repository-level `database/liquibase` location
documented in the README and are packaged as backend classpath resources by Maven. The
database directory is the single source of truth for schema changes.

**Structure Decision**: Keep the agreed monorepo boundaries: Angular application in
`frontend/`, Quarkus application in `backend/`, and authoritative Liquibase changelogs
in `database/liquibase/`. Use standard Angular and Quarkus source layouts within each
application. Do not create a second REST API or a separate shared library for this
two-function feature.

## Phase 0: Research

See [research.md](research.md). The selected versions and Funqy HTTP behavior are based
on the official versioned documentation and the existing README decision record.

## Phase 1: Design

- [Data model](data-model.md) defines the client entity and persistence constraints.
- [Funqy HTTP contract](contracts/funqy-http.md) defines the two user-facing functions.
- [Quickstart](quickstart.md) defines commands and observable end-to-end checks.

## Post-Design Constitution Check

| Check | Status | Evidence |
|---|---|---|
| Contract still uses only Funqy | PASS | Both functions use Funqy name-to-path binding |
| Schema changes remain Liquibase-managed | PASS | Initial table is created by a versioned changelog |
| UUID is generated by backend | PASS | UUID creation is in the create use case |
| Tests cover the vertical flow | PASS | Design includes function, persistence, and UI tests |
| No scope expansion | PASS | No auth, search, edit/delete, or Knative artifacts |

**Post-design gate result**: PASS.

## Complexity Tracking

No constitution violations or additional architectural projects are introduced.
