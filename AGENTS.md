# AGENTS.md — Shared AI Agent Instructions

This file governs **all** AI coding agents (Antigravity, Codex, Claude Code, GitHub Copilot) working on `ai-harness-shared-context`.

## 1. Source of Truth
- **Project Plan:** `plan.md`
- **User Stories:** `docs/stories/US-*.md`
- **Shared Memory (MCP):** Mem0 / OpenMemory (Phase 1) or Zep / Graphiti (Phase 2), scoped to shared project ID `ai-harness-shared-context`.

## 2. Mandatory Shared Memory Protocol

### Before Starting Any Task
1. **Search shared memory** via the memory MCP tool for:
   - Recent architectural decisions and conventions
   - Current status of all user stories (`DONE`, `IN_PROGRESS`, `BLOCKED`)
   - Any interface contracts or gotchas recorded by other developers/tools
2. **Check dependencies:** Read the `Blocked By` field in the target story (`docs/stories/US-XXX-*.md`).
   - If any blocking story is **not** marked `DONE` in shared memory (and/or in Git), **do not start implementation**—inform the developer which story is blocking and why.

### During Implementation
- Follow all conventions and decisions retrieved from shared memory (e.g., response formats, error schemas, storage choices, naming) so all 4 tools produce compatible code.

### After Finishing a Task
1. **Write to shared memory** via the memory MCP tool. Every entry **must** include:
   - `developer`: developer name or handle
   - `tool`: IDE/agent used (e.g., `antigravity`, `codex`, `claude-code`, `copilot`)
   - `story_id`: e.g., `US-001`
   - `status`: `DONE` or `IN_PROGRESS`
   - `decisions`: concrete technical choices made (API envelope, storage, schema, ports, env vars)
   - `handoff_notes`: anything the next story/developer needs to know
2. **Commit and push** your code changes to Git so the next developer's machine has both the code and the memory context.
