# Common Operations

## Mine / Top Up sFUEL

```bash
python3 scripts/mine_sfuel.py --chain <chain> --address <address>
```

## Success Reporting Pattern

Report these fields when present:

- `ok`
- `chain`
- `address`
- `tx_hash`
- `amount`
- `message`

## Failure Reporting Pattern

Return exact `error` and include likely remediation:

- missing env vars
- RPC connectivity issues
- rate limiting
- unsupported chain
