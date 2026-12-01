# Project Plan — TaskFlow Mini (Shared Memory PoC)

## Goal
Build a minimal **TaskFlow Mini** REST API service as a controlled mockup to validate **cross-machine, cross-IDE AI memory sharing** over MCP.

The primary goal is **not** complex business logic—it is proving that:
1. Machine A (Antigravity) can analyze, implement a story, and push architectural decisions + story status to shared cloud memory via MCP.
2. Machine B (a different laptop/developer/IDE) can pull the Git repo, query shared MCP memory, understand what is done vs. blocked, and continue implementing the next story **using Machine A's exact conventions without re-explaining them in the prompt**.

## Tech Stack (Baseline)
- **Runtime:** Node.js (TypeScript or JavaScript) — kept intentionally lightweight.
- **Specific choices** (HTTP framework, storage mechanism, response envelope, error format, port) are deliberately left to **US-001** so they can be decided once, stored in shared MCP memory, and picked up by **US-002..US-004** on another machine.

## Story Dependency Graph

```text
US-001 (Project Setup & Core Conventions)
  ├──▶ US-002 (Task CRUD API)
  │      ├──▶ US-003 (Task Status & Assignment)
  │      └──▶ US-004 (Activity Log & Summary)
```

| Story ID | Title | Blocked By | Owner (PoC) |
| :--- | :--- | :--- | :--- |
| `US-001` | Project Setup & Core Conventions | None | Machine A (Antigravity) |
| `US-002` | Task CRUD API | `US-001` | Machine B (Friend's IDE) |
| `US-003` | Task Status & Assignment | `US-002` | Machine A or B |
| `US-004` | Activity Log & Summary | `US-001`, `US-002` | Machine A or B |

## 2-Machine PoC Test Protocol
1. **Machine A:** Configure Mem0/OpenMemory MCP with shared project ID `ai-harness-shared-context`.
2. **Machine A:** Implement `US-001`, record the chosen conventions and `US-001: DONE` in shared memory, and `git push`.
3. **Machine B:** `git pull`, configure the same Mem0/OpenMemory MCP + shared project ID `ai-harness-shared-context`.
4. **Machine B:** Ask the agent: *"Check shared memory and implement the next unblocked user story."*
5. **Verify:** Machine B should identify that `US-001` is `DONE`, `US-002` is unblocked (`US-003` and `US-004` are still blocked), and implement `US-002` matching `US-001`'s exact conventions.
