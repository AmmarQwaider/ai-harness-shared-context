# US-003: Task Status & Assignment

- **Status:** `TODO`
- **Blocked By:** `US-002`
- **Target Owner:** Machine A or B

## Description
Allow updating a task's status and assignee, and filtering the task list by `status` or `assignee`.

## Acceptance Criteria
1. Verify in shared MCP memory that `US-002` is `DONE`.
2. `PATCH /tasks/:id` updates `status` (`todo` | `in_progress` | `done`) and/or `assignee`.
3. Invalid status values return `400` using the standard error format.
4. `GET /tasks?status=...&assignee=...` filters results accordingly.
5. Tests cover valid updates, invalid status rejection, and filtering.

## Memory Handoff Requirement
Write a memory entry tagged `US-003` with `status: DONE` and any endpoint or validation updates.
