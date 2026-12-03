# Project Plan — TaskFlow Mini (Shared Memory PoC)

## Goal
Build a minimal **TaskFlow Mini** REST API service as a controlled mockup to validate **cross-machine, cross-IDE AI memory sharing** over MCP.

The primary goal is **not** complex business logic—it is proving that:
1. Machine A (Antigravity) can analyze, implement a story, and push architectural decisions + story status to shared cloud memory via MCP.
2. Machine B (a different laptop/developer/IDE) can pull the Git repo, query shared MCP memory + GitHub Issues, understand what is done vs. blocked, and continue implementing the next story **using Machine A's exact conventions without re-explaining them in the prompt**.

## Tech Stack (Baseline)
- **Runtime:** Node.js (TypeScript or JavaScript) — kept intentionally lightweight.
- **Specific choices** (HTTP framework, storage mechanism, response envelope, error format, port) are deliberately left to **US-001 (#1)** so they can be decided once, stored in shared MCP memory, and picked up by **US-002..US-004 (#2–#4)** on another machine.

## Story Dependency Graph (GitHub Issues)

```text
#1 US-001 (Project Setup & Core Conventions)
  └──▶ #2 US-002 (Task CRUD API)
         ├──▶ #3 US-003 (Task Status & Assignment)
         └──▶ #4 US-004 (Activity Log & Summary)
```

| Issue | Story ID | Title | Blocked By | Owner (PoC) |
| :--- | :--- | :--- | :--- | :--- |
| `#1` | `US-001` | Project Setup & Core Conventions | None | Machine A (Antigravity) |
| `#2` | `US-002` | Task CRUD API | `#1` (`US-001`) | Machine B (Friend's IDE) |
| `#3` | `US-003` | Task Status & Assignment | `#2` (`US-002`) | Machine A or B |
| `#4` | `US-004` | Activity Log & Summary | `#2` (`US-002`) | Machine A or B |

## 2-Machine PoC Test Protocol
1. **Machine A:** Configure Mem0/OpenMemory MCP with shared `user_id`: `ai-harness-shared-context`.
2. **Machine A:** Implement `#1` (`US-001`), record the chosen conventions and `US-001: DONE` in Mem0, close GitHub Issue `#1`, and `git push`.
3. **Machine B:** `git pull`, configure the same Mem0/OpenMemory MCP + shared `user_id`: `ai-harness-shared-context`.
4. **Machine B:** Ask the agent to check Mem0 + GitHub Issues and try `#3` (`US-003`)—confirming it refuses because `#2` (`US-002`) is still open—then implement `#2` (`US-002`) using `#1`'s exact conventions from Mem0.
