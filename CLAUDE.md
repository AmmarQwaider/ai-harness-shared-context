@AGENTS.md

# CLAUDE.md — Claude Code Project Instructions

This file extends [AGENTS.md](AGENTS.md) for Claude Code on `ai-harness-shared-context`.

## GitHub Issues & Dependency Flow
All user stories are tracked as GitHub Issues in `mabusall/ai-harness-shared-context` with native `blocked_by` dependencies:

```text
#1 US-001 (Project Setup & Core Conventions)
  └──▶ #2 US-002 (Task CRUD API)
         ├──▶ #3 US-003 (Task Status & Assignment)
         └──▶ #4 US-004 (Activity Log & Summary)
```

- **#1** `US-001`: Project Setup & Core Conventions (No blockers)
- **#2** `US-002`: Task CRUD API (`Blocked By: #1`)
- **#3** `US-003`: Task Status & Assignment (`Blocked By: #2`)
- **#4** `US-004`: Activity Log & Summary (`Blocked By: #2`)

## Workflow for Claude Code
1. **Before starting:** Search Mem0 shared memory (`user_id: "ai-harness-shared-context"`) AND check the target GitHub Issue's `blocked_by` status. Do not start a story if any blocking issue/story is not `DONE`.
2. **During implementation:** Follow all conventions and decisions retrieved from Mem0 and `AGENTS.md`.
3. **After finishing:** Record your `developer`, `tool` (`claude-code`), `story_id`, `status`, `decisions`, and `handoff_notes` in Mem0, close/update the corresponding GitHub Issue, and `git push`.
