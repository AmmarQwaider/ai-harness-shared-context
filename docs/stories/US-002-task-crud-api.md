# US-002: Task CRUD API

- **Status:** `TODO`
- **Blocked By:** `US-001`
- **Target Owner:** Machine B (Friend's IDE)

## Description
Implement task creation and listing endpoints using the storage layer, response envelope, and error handling conventions established in `US-001`.

## Acceptance Criteria
1. Verify in shared MCP memory that `US-001` is `DONE` and retrieve its conventions.
2. `POST /tasks` creates a task with `{ id, title, description, status, assignee, createdAt }`.
   - `title` is required (return standard error format on `400` if missing).
   - Default `status` is `todo`.
3. `GET /tasks` returns all tasks wrapped in the `US-001` response envelope.
4. `GET /tasks/:id` returns a single task or `404` in the standard error format.
5. Unit/integration tests cover create, list, get-by-id, and validation errors.

## Memory Handoff Requirement
Write a memory entry tagged `US-002` with `status: DONE`, the exact task schema/ID format used, and confirmation that `US-003` and `US-004` are now unblocked.
