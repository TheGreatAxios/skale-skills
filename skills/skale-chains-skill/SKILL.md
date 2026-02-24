---
name: skale-chains-skill
description: Provide current SKALE chain directory information across SKALE Mainnet, SKALE Testnet, SKALE on Base, SKALE on Base Testnet. Use when users ask for SKALE chain names, short aliases, chain IDs, RPC endpoints, SKALE portal links, or block explorer links.
---

# SKALE Chains Skill

Use this skill to answer chain directory questions for SKALE networks.

## Workflow

1. Load `references/chains.json`.
2. Filter by requested network (`mainnet`, `testnet`, `base-mainnet`, `base-testnet`) when provided.
3. Match a specific chain by `name`, `short_alias`, or `chain_id` when requested.
4. Return only requested fields, but include these by default:
- `name`
- `short_alias`
- `chain_id`
- `rpc_endpoint`
- `portal_url`
- `explorer_url`

## Response Rules

- If user asks for "all chains", return grouped by network.
- If a field is unavailable, return `N/A` and do not invent values.
- Keep links absolute and clickable markdown links.
- For endpoint values, use the exact URL from `references/chains.json`.

## Source

The dataset in `references/chains.json` is sourced from SKALE official docs page:
`https://docs.skale.space/developers/integrate-skale/connect-to-skale`
