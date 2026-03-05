# Reference: skale-on-ethereum

> **Only use if explicitly requested.** Default to SKALE Base chains. See `chain-hierarchy.md` for chain selection guidance.

## Why It Matters

SKALE Network connects with Ethereum mainnet for asset bridging and cross-chain functionality. Understanding the correct bridge configuration, gas differences, and deployment patterns is essential for building applications that work across both Ethereum and SKALE chains.

**Note:** BITE Protocol is NOT available on SKALE Ethereum chains. For BITE features, use SKALE Base or BITE Sandbox chains.

## Chain Information

### Ethereum Mainnet

| Property | Value |
|----------|-------|
| Chain ID | 1 |
| RPC URL | `https://eth.llamarpc.com` or `https://rpc.ankr.com/eth` |
| Explorer | `https://etherscan.io` |
| Gas Token | ETH |
| Gas Model | EIP-1559 |
| Block Time | ~12 seconds |

### Ethereum Sepolia Testnet

| Property | Value |
|----------|-------|
| Chain ID | 11155111 |
| RPC URL | `https://rpc.sepolia.org` |
| Explorer | `https://sepolia.etherscan.io` |
| Gas Token | Sepolia ETH |
| Gas Model | EIP-1559 |

## Gas Cost Comparison

| Operation | Ethereum | SKALE | Savings |
|-----------|----------|-------|---------|
| ERC20 Transfer | ~50,000 gas | ~0 | ~100% |
| Token Swap | ~150,000 gas | ~0 | ~100% |
| NFT Mint | ~100,000 gas | ~0 | ~100% |
| Contract Call | ~50,000 gas | ~0 | ~100% |

At 20 gwei, a 150,000 gas transaction costs ~0.003 ETH (~$10-20). On SKALE: ~$0.

## Bridge Integration

### Ethereum → SKALE (Lock & Mint)

```typescript
import { SKALEBridge } from "@skale/bridge";

const bridge = new SKALEBridge({
    sourceChain: "ethereum",
    targetChain: "skale_europa",
    rpcUrl: "https://eth.llamarpc.com"
});

async function bridgeToSKALE(tokenAddress: string, amount: bigint) {
    // 1. Approve bridge on Ethereum (requires gas)
    const token = new ERC20Token(tokenAddress, provider);
    const approveTx = await token.approve(BRIDGE_ADDRESS, amount);
    await approveTx.wait();

    // 2. Initiate bridge (requires gas on Ethereum)
    const tx = await bridge.deposit({
        token: tokenAddress,
        amount: amount,
        destinationChain: "skale_europa"
    });

    await tx.wait();
    // Tokens are locked on Ethereum, minted on SKALE
}
```

### SKALE → Ethereum (Burn & Unlock)

```typescript
async function bridgeToEthereum(tokenAddress: string, amount: bigint) {
    // On SKALE - zero gas for transaction
    const tx = await bridge.exit({
        token: tokenAddress,
        amount: amount,
        destinationChain: "ethereum"
    });

    await tx.wait();
    // Tokens are burned on SKALE, unlocked on Ethereum
}
```

## Scaling Strategy

### Workload Distribution

| Pattern | Ethereum | SKALE | Use Case |
|---------|----------|-------|----------|
| Asset Storage | High-value assets | Active assets | Keep most funds on SKALE for operations |
| Settlement | Final settlements | Daily operations | Batch settle to Ethereum periodically |
| NFT Trading | Final ownership | Marketplace activity | Trade on SKALE, settle to Ethereum |
| DeFi Operations | Large trades | Small/medium trades | Avoid gas for most DeFi operations |

## Configuration

### Environment Variables

```bash
# Ethereum
ETH_RPC_URL=https://eth.llamarpc.com
ETH_EXPLORER_API_KEY=your_etherscan_key

# SKALE
SKALE_EUROPA_RPC=https://rpc.europa.skale.network
SKALE_CALYPSO_RPC=https://rpc.calypso.skale.network

# Bridge
SKALE_BRIDGE_ADDRESS=0x...
```

## Best Practices

1. **Use SKALE for high-frequency operations**: Save gas by doing most operations on SKALE
2. **Batch settlements**: Accumulate operations on SKALE, settle to Ethereum periodically
3. **Bridge strategically**: Only bridge what's needed, when it's needed
4. **Monitor gas prices**: Time Ethereum operations for lower gas periods
5. **Test on testnets**: Always test cross-chain operations on testnets first
6. **Handle bridge timing**: Bridge operations take time, account for this in UX

## References

- [SKALE Documentation](https://docs.skale.space)
- [SKALE Bridge Documentation](https://docs.skale.space/bridge)
- [Etherscan](https://etherscan.io)
