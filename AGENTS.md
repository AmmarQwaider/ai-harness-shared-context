# AGENTS.md — Shared AI Agent Instructions

This file governs **all** AI coding agents (Antigravity, Codex, Claude Code, GitHub Copilot) working on `ai-harness-shared-context`.

## 1. Source of Truth
- **Project Plan:** `plan.md`
- **User Stories & Dependencies:** GitHub Issues `#1`–`#4` on `mabusall/ai-harness-shared-context` (via GitHub MCP or `gh` CLI)
- **Shared Memory (MCP):** Mem0 / OpenMemory (Phase 1) or Zep / Graphiti (Phase 2), scoped to shared `user_id` / project ID `ai-harness-shared-context`

## 2. Mandatory Shared Memory & Issue Protocol

### Before Starting Any Task
1. **Search shared memory (Mem0 MCP)** for:
   - Recent architectural decisions and conventions
   - Current status of user stories and handoff notes
   - Any interface contracts or gotchas recorded by other developers/tools
2. **Check GitHub Issue dependencies:** Inspect the target GitHub Issue (e.g., `gh issue view <number>` or GitHub MCP) and its `blocked_by` relationships.
   - If any blocking issue is still **open** (or not marked `DONE` in shared memory), **do not start implementation**—inform the developer which issue is blocking and why.

### During Implementation
- Follow all conventions and decisions retrieved from shared memory (e.g., response formats, error schemas, storage choices, naming) so all 4 tools produce compatible code.

### After Finishing a Task
1. **Write to shared memory (Mem0 MCP):** Every entry **must** include:
   - `developer`: developer name or handle
   - `tool`: IDE/agent used (e.g., `antigravity`, `codex`, `claude-code`, `copilot`)
   - `story_id`: e.g., `US-001` (and GitHub Issue `#1`)
   - `status`: `DONE` or `IN_PROGRESS`
   - `decisions`: concrete technical choices made (API envelope, storage, schema, ports, env vars)
   - `handoff_notes`: anything the next story/developer needs to know
2. **Update GitHub Issue:** Comment with a brief summary and close the issue (`gh issue close <number>`) when `DONE`.
3. **Commit and push** your code changes to Git so the next developer's machine has the latest code.
