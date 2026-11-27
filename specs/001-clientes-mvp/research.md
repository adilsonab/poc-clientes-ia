# Research: Cadastro e Listagem de Clientes

**Date**: 2026-11-27  
**Feature**: [spec.md](spec.md)

## Decisions

### Historical toolchain

- **Decision**: Keep Angular/CLI `20.3.35`, Node.js `22.23.5`, TypeScript `5.9.3`,
  RxJS `7.8.2`, Quarkus Platform `3.20.6.2`, Java `21.0.13`, Maven Wrapper `3.9.9`,
  and PostgreSQL `16.16`.
- **Rationale**: These pins were explicitly checked and recorded in the root README for
  the learning baseline. Changing the version line while generating the MVP would mix
  an upgrade into the feature work.
- **Alternatives considered**: Current framework releases; rejected for this increment
  to preserve the agreed historical baseline.
- **Source**: Root README version matrix and its official references.

### Function invocation

- **Decision**: Use Quarkus `quarkus-funqy-http` only. The function name maps to the
  HTTP path; create accepts JSON via POST and listing is a no-input GET function.
- **Rationale**: This matches the already approved contract and avoids a parallel
  Jakarta REST interface.
- **Alternatives considered**: Quarkus REST; rejected because it violates the
  Funqy-only technical constraint.
- **Source**: [Quarkus 3.20 Funqy HTTP guide](https://quarkus.io/version/3.20/guides/funqy-http/).

### Persistence and schema

- **Decision**: Use Hibernate ORM with Panache for the small entity/repository flow,
  PostgreSQL JDBC for database access, and the Quarkus Liquibase extension for schema
  migration. Keep changelogs in `database/liquibase` and package them as
  `db/changelog` resources in the backend artifact.
- **Rationale**: This keeps schema ownership explicit and aligns the generated schema
  with the approved repository structure, while using the Quarkus-managed BOM versions.
- **Alternatives considered**: Hibernate schema generation; rejected because Liquibase
  is the chosen schema source of truth. Handwritten JDBC; not selected for this
  learning MVP because ORM/Panache is the planned persistence path.

### Local database for tests

- **Decision**: Use Quarkus Dev Services with the pinned PostgreSQL image for local
  development and backend integration tests, relying on the available Docker engine.
- **Rationale**: This exercises the real PostgreSQL schema and Liquibase migration
  without committing local credentials or requiring a separately managed test DB.
- **Alternatives considered**: H2; rejected because it is not PostgreSQL and can hide
  dialect and migration differences. A permanent external database; rejected because
  this is a local POC.

### Frontend interaction

- **Decision**: Use Angular standalone components, a reactive form, Angular
  `HttpClient`, and a single screen with form, status feedback, and list.
- **Rationale**: The MVP has one route-less user flow and no need for a routing or state
  management abstraction.
- **Alternatives considered**: Additional routing/state libraries; rejected as
  unnecessary scope.

### Errors and HTTP status mapping

- **Decision**: Do not promise a custom error body or an exact status for function
  exceptions. Validate the required name in the UI, reject it again in the backend,
  and display transport/function failures as errors.
- **Rationale**: In Quarkus 3.20's Funqy HTTP source, JSON unmarshalling failures call
  `routingContext.fail(400)`, while function exceptions are passed to
  `routingContext.fail(t)` for the HTTP failure handler. Successful function outputs
  are serialized with status 200. This binding does not provide a REST-style response
  type or a project-specific error schema.
- **Alternatives considered**: Adding a Quarkus REST endpoint or an error wrapper was
  rejected because the approved MVP explicitly uses only Funqy and returns the
  registered client directly.
- **Source**: [Quarkus 3.20 Funqy HTTP request handler](https://github.com/quarkusio/quarkus/blob/3.20/extensions/funqy/funqy-http/runtime/src/main/java/io/quarkus/funqy/runtime/bindings/http/VertxRequestHandler.java).

## Risks / Follow-up

- Funqy HTTP is marked preview and intentionally lacks many REST features. Re-evaluate
  the API choice before production use; do not add REST endpoints to this MVP.
- The workstation currently has Node `20.19.0` and Java `21.0.10`, not the exact pins
  in the README. Node `22.23.5` was verified in the cached Docker image and will be
  used for frontend generation/builds. Java `21.0.10` is the available JDK 21 runtime;
  record this patch-version difference when reporting local validation.
- PostgreSQL integration tests depend on Docker being available to Quarkus Dev Services.
