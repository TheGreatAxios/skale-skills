---
title: sFUEL Faucet
description: How to request sFUEL (gas tokens) on SKALE chains for development and production use
tags: [sfuel, gas, faucet, tokens, onboarding, gasless, fuel]
---

# Requesting sFUEL on SKALE

sFUEL is the gas token on SKALE chains. Unlike ETH on mainnet, sFUEL has no monetary value and exists only to prevent spam.

## Using the sFUEL Faucet API

To request sFUEL for a wallet address, send a POST request to the SKALE faucet:

```typescript
const response = await fetch("https://faucet.skale.network/api/v1/faucet", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    address: "0xYOUR_WALLET_ADDRESS",
    chainName: "europa-testnet"
  })
});
```

## Important Notes

- sFUEL is free but rate-limited per address
- Each SKALE chain has its own sFUEL supply
- Integrate faucet requests into onboarding so users do not request manually
