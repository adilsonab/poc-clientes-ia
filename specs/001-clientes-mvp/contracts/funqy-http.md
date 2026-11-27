# Funqy HTTP Contract

The function name is the URL path. Requests and successful responses use JSON.
There is no Quarkus REST API in this MVP.

## `createClient`

- **Method and path**: `POST /createClient`
- **Request**:

  ```json
  {
    "name": "Ana Souza",
    "email": "ana@example.test"
  }
  ```

- `name` is required and must not be blank.
- `email` may be omitted, null, or empty; duplicate emails are accepted.
- **Success**: HTTP `200`, returning the persisted client:

  ```json
  {
    "id": "6ed2f566-68e9-4a14-8cd2-81cba0048d45",
    "name": "Ana Souza",
    "email": "ana@example.test"
  }
  ```

- The backend generates `id` as a UUID. An absent or empty email is returned as
  `null`.
- The frontend blocks a blank name before sending. The backend also rejects it.
- The UI displays an error on function/transport failure and never reports success
  for a failed request. Funqy does not define a stable project-specific error body or
  status for function exceptions; malformed JSON is rejected by the binding.

## `listClients`

- **Method and path**: `GET /listClients`
- **Success**: HTTP `200`, returning a JSON array:

  ```json
  [
    {
      "id": "6ed2f566-68e9-4a14-8cd2-81cba0048d45",
      "name": "Ana Souza",
      "email": "ana@example.test"
    }
  ]
  ```

- No records returns `[]`.
- A failed query is displayed as an error, never as an empty list.
- Ordering is unspecified.

## Local Development

The Angular dev server at `http://localhost:4200` may call the backend at
`http://localhost:8080`. Restrict CORS to that origin and the required methods and
headers.
