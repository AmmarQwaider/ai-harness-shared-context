# Shared Memory Setup Guide (Mem0 Cloud — Phase 1 PoC)

> **Security Note:** Never commit your real Mem0 API key to this public repository. Keep the key only in your local IDE MCP config.

---

## 1. Mem0 Account & Shared API Key
1. Sign up / sign in at [mem0.ai](https://mem0.ai).
2. Generate an API key (`m0-...`) in the dashboard.
3. Share the **same API key** (or same Mem0 project) between both test machines so all IDEs read and write to the same memory store.
4. Use the shared project/user identifier `ai-harness-shared-context` as specified in `AGENTS.md`.

---

## 2. Configure Your IDE MCP Client

### Antigravity
Edit `~/.gemini/config/mcp_config.json` (on Windows: `%USERPROFILE%\.gemini\config\mcp_config.json`):

```json
{
  "mcpServers": {
    "mem0": {
      "url": "https://mcp.mem0.ai/mcp",
      "headers": {
        "Authorization": "Bearer m0-YOUR_API_KEY_HERE"
      }
    }
  }
}
```

Verify in Antigravity via **Additional Options (`...`) > MCP Servers**.

---

### Claude Code
```bash
claude mcp add --transport http mem0 https://mcp.mem0.ai/mcp --header "Authorization: Bearer m0-YOUR_API_KEY_HERE"
```

---

### VS Code (GitHub Copilot) / Cursor
Add to your IDE MCP config (`mcp.json`):

```json
{
  "mcpServers": {
    "mem0": {
      "type": "http",
      "url": "https://mcp.mem0.ai/mcp",
      "headers": {
        "Authorization": "Bearer m0-YOUR_API_KEY_HERE"
      }
    }
  }
}
```

---

### Codex
Add to `~/.codex/config.toml`:

```toml
[mcp_servers.mem0]
url = "https://mcp.mem0.ai/mcp"
http_headers = { "Authorization" = "Bearer m0-YOUR_API_KEY_HERE" }
```

---

## 3. Running the 2-Machine Test
1. **Machine A (Antigravity):** Ask the agent to implement `US-001` following `AGENTS.md`. Confirm it writes `US-001: DONE` and the chosen conventions to Mem0, then `git push`.
2. **Machine B (Friend's IDE):** Run `git pull`, verify `mem0` MCP is connected, and ask the agent:
   > *"Check shared memory and implement the next unblocked user story."*
