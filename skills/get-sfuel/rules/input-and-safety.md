# Input and Safety Rules

## Validation Rules

- Require `chain` and `address` before execution.
- Validate address format (`0x` + 40 hex).
- Reject unsupported chain values.

## Security Rules

- Never print private keys, seed phrases, or raw secret env vars.
- Recommend low-value operational keys only.
- Surface environment/config errors without leaking sensitive content.
