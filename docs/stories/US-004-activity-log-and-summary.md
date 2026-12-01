# US-004: Activity Log & Summary

- **Status:** `TODO`
- **Blocked By:** `US-001`, `US-002`
- **Target Owner:** Machine A or B

## Description
Provide a summary endpoint showing task counts by status and a recent activity log of task changes.

## Acceptance Criteria
1. Verify in shared MCP memory that `US-001` and `US-002` are `DONE`.
2. `GET /summary` returns counts grouped by status (`todo`, `in_progress`, `done`) in the standard response envelope.
3. `GET /activity` returns recent task creation/update events in reverse chronological order.
4. Tests verify summary counts and activity entries after task operations.

## Memory Handoff Requirement
Write a memory entry tagged `US-004` with `status: DONE` and any notes on the activity event format.
