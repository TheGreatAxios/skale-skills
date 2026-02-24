# SKALE Skills

Collection of installable Agent Skills for SKALE Network workflows.

## Install

List skills available in this repo:

```bash
npx -y skills add skalenetwork/skale-skills --list
```

Install one skill:

```bash
npx -y skills add skalenetwork/skale-skills --skill skale-chains-skill
```

Install all skills from this repo:

```bash
npx -y skills add skalenetwork/skale-skills --skill '*' --agent '*' -y
```

## Available Skills

* `skale-chains-skill`: SKALE chain directory across SKALE Mainnet, SKALE Testnet, SKALE on Base, and SKALE on Base Testnet.
  Returns chain names, aliases, chain IDs, endpoints, portal links, and explorer links.

## Repository Structure

Installable skills should live under `skills/`:

```text
skills/
  <skill-name>/
    SKILL.md
    references/   (optional)
    scripts/      (optional)
    assets/       (optional)
    agents/       (optional)
```

## Creating a New Skill

1. Create a folder: `skills/<skill-name>/`
2. Add `SKILL.md` with YAML frontmatter:

```yaml
---
name: <skill-name>
description: <what the skill does and when to use it>
---
```

3. Add optional resource folders only if needed:

* `references/` for source data/docs
* `scripts/` for executable helpers
* `assets/` for templates/static files
* `agents/` for UI metadata

## Data Source Notes

`skale-chains-skill` data is stored in:

* `skills/skale-chains-skill/references/chains.json`

Primary source:

* <https://docs.skale.space/developers/integrate-skale/connect-to-skale>
