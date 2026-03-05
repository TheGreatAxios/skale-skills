# sFUEL Mining

Use this workflow when a user asks to mine or top up sFUEL for an address on a SKALE chain.

## Inputs

- `chain`: supported chain key expected by script/runtime.
- `address`: EVM address (`0x` + 40 hex chars).

## Preconditions

- Python 3.11+ is available.
- Required package is installed (`skale.py`, see project dependency policy).
- Required RPC and auth environment variables are configured.

## Runbook

1. Validate address format.
2. Validate chain key.
3. Run:

```bash
python3 scripts/mine_sfuel.py --chain <chain> --address <address>
```

4. Parse JSON output.
5. On success, report `tx_hash`, `amount`, and any balance details returned.
6. On failure, return script error and likely remediation:
- missing env vars
- RPC connectivity issues
- rate limits
- unsupported chain

## Output Contract

Expected JSON fields:

- `ok` (boolean)
- `chain` (string)
- `address` (string)
- `tx_hash` (string, optional)
- `amount` (string, optional)
- `message` (string)
- `error` (string, only when `ok=false`)

## Security

- Never print private keys or seed phrases.
- Prefer dedicated low-value keys for operational scripts.
