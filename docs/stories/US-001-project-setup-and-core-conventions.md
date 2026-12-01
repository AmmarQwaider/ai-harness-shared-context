# US-001: Project Setup & Core Conventions

- **Status:** `TODO`
- **Blocked By:** None
- **Target Owner:** Machine A (Antigravity)

## Description
Initialize the TaskFlow Mini backend project with a working `/health` endpoint and establish the core architectural conventions that all subsequent stories must follow.

## Acceptance Criteria
1. Project initialized (`package.json`, source folder, start/test scripts).
2. `GET /health` endpoint returns HTTP `200` with service status.
3. Core conventions are decided, documented in code, and **saved to shared MCP memory**:
   - Standard JSON response envelope (e.g., `{ status, data, meta }` or similar)
   - Standard error response format
   - Storage choice (e.g., in-memory store, JSON file, or SQLite)
   - Default port and environment variables
4. Automated smoke test for `/health` passes.

## Memory Handoff Requirement
Upon completion, write a memory entry tagged `US-001` with `status: DONE` and the exact conventions chosen so `US-002` can follow them on another machine.
