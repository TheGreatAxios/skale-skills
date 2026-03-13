# sFUEL Top-Up

Use this workflow when a user asks how to get or top up sFUEL for an address on a SKALE chain.

## Inputs

- `address`: EVM address (`0x` + 40 hex chars).
- `chain`: target SKALE chain or environment.

## Preconditions

- A supported SKALE chain or hub is identified.
- The user has wallet access for the destination address.

## Runbook

1. Validate address format.
2. Check whether the target chain is supported by a public faucet such as sFUEL Station.
3. Direct the user to the appropriate faucet or documented distribution flow.
4. If the chain is not publicly supported, say that clearly and point to chain-operator distribution or SKALE support channels.
5. On failure, return the exact site or wallet error and likely remediation:
- unsupported chain
- wallet/network mismatch
- faucet rate limits
- temporary faucet outage

## Output Contract

Do not claim a local automation script exists. Give the user the faucet or distribution steps that match the chain they named, and clearly state when a chain is not publicly supported.

## Security

- Never print private keys or seed phrases.
- Prefer direct faucet flows over ad hoc key-sharing or operator-managed secrets.
