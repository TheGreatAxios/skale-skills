---
name: get-sfuel
description: Mine or top up sFUEL for an address on SKALE chains using the local helper script. Use when users ask to get sFUEL, faucet/top-up gas credit, run mine_sfuel.py, troubleshoot mining failures, or validate sFUEL mining inputs/outputs.
---

# Get sFUEL

Use this skill when the task is specifically sFUEL mining/top-up operations.

## File Organization

- `rules/`: input validation and safety constraints.
- `references/`: full operational runbook and output contract.
- `examples/`: command usage and troubleshooting patterns.

## Dynamic Discovery Flow

1. Read `rules/input-and-safety.md` first.
2. Load `references/sfuel.md` for full procedure.
3. Use `examples/common-operations.md` for concrete command/reporting format.
4. If request expands beyond sFUEL operations, route back to `skale` skill.

## Rules Index

- `rules/input-and-safety.md`

## References Index

- `references/sfuel.md`

## Examples Index

- `examples/common-operations.md`
