# SKALE Skills MCP Server

A minimal remote MCP server that exposes SKALE developer skills from local markdown files as MCP tools for LLM agents.

## Quick Start

```bash
bun install
bun run server/index.ts
```

Server endpoint: `http://localhost:3001/sse`

## MCP Client Config

Claude Code:

```bash
claude mcp add --transport sse skale-network http://localhost:3001/sse
```

Claude Desktop (`claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "skale-network": {
      "url": "http://localhost:3001/sse"
    }
  }
}
```

Cursor (`.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "skale-network": {
      "url": "http://localhost:3001/sse"
    }
  }
}
```

## Tools

- `list_skills`: list all skill names and descriptions
- `get_skill`: return full markdown body for one skill by `name`
- `search_skills`: keyword search by `query`

## Add a New Skill

1. Create a new `skills/<name>.md` file.
2. Include frontmatter:

```markdown
---
title: Human readable title
description: One-line summary
tags: [keyword1, keyword2]
---
```

3. Restart the server.

## Deployment (Docker)

```bash
docker build -t skale-skills-mcp .
docker run --rm -p 3001:3001 skale-skills-mcp
```
