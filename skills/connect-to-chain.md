---
title: Connect to SKALE Chain
description: How to configure your application to connect to SKALE network chains including RPC endpoints and chain IDs
tags: [connect, rpc, endpoint, chain-id, provider, ethers, viem, web3, configuration, network]
---

# Connecting to a SKALE Chain

SKALE chains are EVM-compatible. Connect with an RPC endpoint and chain ID.

## Chain Configuration

Each SKALE chain has:

- An RPC endpoint (HTTPS and WSS)
- A unique chain ID
- A human-readable name

Find the full list at: https://mainnet.skalenodes.com

## Using with ethers.js

```typescript
import { JsonRpcProvider } from "ethers";

const provider = new JsonRpcProvider("https://mainnet.skalenodes.com/v1/your-chain-name");
```

## Using with viem

```typescript
import { createPublicClient, http } from "viem";

const client = createPublicClient({
  transport: http("https://mainnet.skalenodes.com/v1/your-chain-name"),
});
```

## Important Notes

- SKALE RPC endpoints do not require API keys
- Use WSS endpoints for subscriptions and real-time event listening
- Chain-specific parameters still apply (for example, gas price behavior)
