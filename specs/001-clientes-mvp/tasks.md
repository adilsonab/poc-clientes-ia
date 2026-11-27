# Tasks: Clientes MVP

**Input**: Design documents from `specs/001-clientes-mvp/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`,
`contracts/funqy-http.md`, and `quickstart.md`

**Tests**: Required by the project constitution. Add focused tests before the
corresponding implementation and verify that they fail for the missing behavior.

**Organization**: Tasks are grouped by user story so each vertical slice can be
implemented and validated independently.

## Format

- **[P]** means the task touches files independent of unfinished tasks.
- **[US1]** and **[US2]** link implementation tasks to stories in `spec.md`.
- Each task names the expected repository path.

## Phase 1: Setup

**Purpose**: Generate the pinned frontend/backend projects and shared repository
structure.

- [x] T001 Generate the Angular 20.3.35 application and lockfile in `frontend/`.
- [x] T002 Generate the Quarkus 3.20.6.2 Maven application in `backend/` with
  Funqy HTTP, Hibernate ORM with Panache, PostgreSQL JDBC, and Liquibase; do not add
  Quarkus REST.
- [x] T003 [P] Create the Liquibase master changelog and changes directory in
  `database/liquibase/`.
- [x] T004 [P] Add a reproducible local development container configuration in
  `.devcontainer/devcontainer.json`.

## Phase 2: Foundational

**Purpose**: Configure the shared database, migration, HTTP, and test environment
before implementing either user story.

- [x] T005 Configure PostgreSQL Dev Services, Hibernate schema handling, Liquibase
  classpath location, and local CORS in `backend/src/main/resources/application.properties`.
- [x] T006 Package `database/liquibase/` as `db/changelog/` resources in
  `backend/pom.xml`.
- [x] T007 Configure Angular `HttpClient` and the local backend base URL in
  `frontend/src/app/app.config.ts` and `frontend/src/environments/environment.ts`.
- [x] T008 Create the `clients` table, UUID primary key, required-name constraint,
  optional email, and no email uniqueness constraint in
  `database/liquibase/changes/001-create-clients.yaml`.

**Checkpoint**: Both applications start with the shared schema managed by Liquibase.

## Phase 3: User Story 1 - Cadastrar cliente (Priority: P1)

**Goal**: Submit a client with a required name and optional email, persist it, and
show an accurate confirmation.

**Independent Test**: Create a client with and without email, verify the returned
UUID and persisted record, and confirm a blank name is rejected without persistence.

### Tests for User Story 1

- [x] T009 [P] [US1] Add Quarkus integration tests for valid creation, generated UUID,
  optional/repeated email, and blank-name rejection in
  `backend/src/test/java/com/poc/clientesia/clients/api/ClientCreateTest.java`.
- [x] T010 [P] [US1] Add Angular form tests for required-name validation and
  success/failure feedback in
  `frontend/src/app/clients/client-form.component.spec.ts`.

### Implementation for User Story 1

- [x] T011 [US1] Implement the `Client` entity and Panache repository in
  `backend/src/main/java/com/poc/clientesia/clients/domain/Client.java` and
  `backend/src/main/java/com/poc/clientesia/clients/persistence/ClientRepository.java`.
- [x] T012 [US1] Implement server-side name validation, UUID generation, and
  transactional persistence in
  `backend/src/main/java/com/poc/clientesia/clients/domain/ClientService.java`.
- [x] T013 [US1] Expose `POST /createClient` with the contract payload and saved
  client response in
  `backend/src/main/java/com/poc/clientesia/clients/api/ClientFunctions.java`.
- [x] T014 [US1] Implement the client model, API service, and registration form with
  visible validation and request feedback in `frontend/src/app/clients/`.

**Checkpoint**: The create story works independently and its tests pass.

## Phase 4: User Story 2 - Consultar clientes cadastrados (Priority: P2)

**Goal**: Display saved clients and distinguish populated, empty, and failed list
states.

**Independent Test**: Load known saved records and verify their fields; verify `[]`
renders an empty state and a failed request renders an error.

### Tests for User Story 2

- [x] T015 [P] [US2] Add a Quarkus integration test for `GET /listClients`, including
  saved clients and an empty collection, in
  `backend/src/test/java/com/poc/clientesia/clients/api/ClientListTest.java`.
- [x] T016 [P] [US2] Add Angular tests for populated, empty, and failed list states in
  `frontend/src/app/clients/client-list.component.spec.ts`.

### Implementation for User Story 2

- [x] T017 [US2] Implement `listClients` using the repository in
  `backend/src/main/java/com/poc/clientesia/clients/api/ClientFunctions.java`.
- [x] T018 [US2] Render client rows, empty state, and load errors in
  `frontend/src/app/clients/client-list.component.ts` and
  `frontend/src/app/clients/client-list.component.html`.
- [x] T019 [US2] Refresh the list after successful registration using
  `frontend/src/app/clients/client-form.component.ts` and
  `frontend/src/app/clients/client-list.component.ts`.

**Checkpoint**: Both user stories work independently and pass their focused tests.

## Phase 5: Polish and Validation

**Purpose**: Keep setup instructions aligned with the generated projects and verify
the end-to-end flow.

- [x] T020 [P] Document Spec Kit initialization, workflow commands, generated
  structure, Dev Container prerequisites, and container validation results in
  `README.md`.
- [x] T021 Update the end-to-end commands and expected results for the Dev Container
  in `specs/001-clientes-mvp/quickstart.md`.
- [x] T022 Run the headless Chrome Angular tests and `npm run build` in the Dev
  Container's `frontend/`.
- [x] T023 Run `mvn clean test` in the Dev Container's `backend/` against the Compose
  PostgreSQL datasource.
- [x] T024 Verify that no Quarkus REST endpoint/dependency, credentials, or
  out-of-scope feature was introduced in `backend/pom.xml`, `.gitignore`, and the
  repository tree.

## Dependencies and Execution Order

### Phase Dependencies

- **Setup**: T001-T004 can begin immediately; T003 and T004 are independent of
  application generation.
- **Foundational**: T005-T008 depend on the Quarkus project and migration structure
  from Setup; T007 also depends on the Angular scaffold.
- **US1**: T009-T014 depend on the foundation; tests precede implementation.
- **US2**: T015-T019 depend on the shared model and US1 client API service.
- **Polish**: T020-T024 follow the implementation and its focused tests.

### Parallel Opportunities

- T003 and T004 can run in parallel with T001-T002.
- T009 and T010 can run in parallel after the foundation.
- T015 and T016 can run in parallel after the list test boundary is available.
- Documentation updates can run in parallel with final test execution once commands
  and generated paths are stable.

## MVP Strategy

1. Complete Setup and Foundational tasks.
2. Complete US1 and validate registration independently.
3. Complete US2 and validate populated, empty, and failure list states.
4. Run both project test suites and the quickstart smoke test.

Each user story remains a review checkpoint. Do not mark a task complete until the
corresponding files exist and its validation command passes.
