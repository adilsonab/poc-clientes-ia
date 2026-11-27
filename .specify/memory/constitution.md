# POC Clientes IA Constitution

## Core Principles

### I. MVP Scope
Changes MUST support the approved customer-registration and customer-listing MVP.
Search by ID, editing, deletion, authentication, Kafka, additional services, and
Knative deployment are out of scope unless separately approved.

### II. Contract Before Implementation
User-visible behavior and service contracts MUST be specified before implementation.
Keep the vertical flow small and avoid parallel APIs or abstractions that the MVP
does not need.

### III. Verifiable Quality
Each implemented behavior MUST have focused automated tests at the appropriate
level. Changes MUST be validated with the narrowest relevant test/build commands,
and completion reports MUST distinguish verified results from assumptions.

### IV. Data and Secret Handling
The backend owns customer identifiers and generates UUIDs. The name is required;
email is optional and MUST NOT be unique for this MVP. Credentials and local
environment values MUST NOT be committed. Database access MUST use the least
privilege practical for local development.

### V. Reproducible, Incremental Changes
Tool and dependency versions MUST follow the documented baseline. Each phase MUST
remain reviewable and MUST update directly related documentation. Version
migrations or scope expansions MUST be proposed separately rather than silently
mixed into the historical learning baseline.

## Technical Constraints

- The MVP uses Angular 20, Quarkus 3.20 with Funqy HTTP, PostgreSQL, and Liquibase
  at the versions recorded in the root README.
- Funqy HTTP is the only backend HTTP interface for this MVP; do not add Quarkus
  REST endpoints in parallel.
- PostgreSQL and application services are local development/test dependencies.
  Quarkus 3.20 is a historical learning baseline, not a production recommendation.
- Knative Serving remains a future evaluation and MUST NOT add manifests or runtime
  dependencies to the MVP.

## Development Workflow

- Use the repository's Spec Kit workflow: specify, review, plan, review, generate
  tasks, then implement.
- Keep user stories independently testable and prioritize the smallest complete
  vertical increment.
- Update the README when commands, prerequisites, project structure, or validated
  versions change.
- Do not publish the repository or configure external services as part of local
  project generation.

## Governance

This constitution governs project specifications, plans, tasks, and implementation.
Any change that conflicts with it MUST be called out and approved before proceeding.
Amendments require an updated semantic version and dates, plus a review of affected
templates, plans, and documentation. Implementation reviews MUST verify scope,
contract, data-handling, and test requirements above.

**Version**: 1.0.0 | **Ratified**: 2026-11-27 | **Last Amended**: 2026-11-27
