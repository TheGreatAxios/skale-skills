# Example: bridge-skale-bridge

## Incorrect

```typescript
// Not using official SKALE Bridge
async function transferToSKALE(amount: bigint) {
    // Direct transfer - won't work!
    await token.transfer(skaleAddress, amount);
}

// Wrong: Using ETH transfer for ERC20
const tx = await wallet.sendTransaction({
    to: SKALE_BRIDGE_ADDRESS,
    value: amount  // ERC20s don't use value!
});

// Missing approval for bridge
await bridgeContract.deposit(tokenAddress, amount);
// Fails: Bridge can't pull tokens
```

## Correct

```typescript
// Using SKALE Bridge SDK
import { SKALEBridge, BridgeTransaction } from "@skale/bridge";

class SKALEBridgeManager {
    private bridge: SKALEBridge;
    private chainId: string;

    constructor(
        rpcUrl: string,
        chainId: string,
        privateKey: string
    ) {
        this.bridge = new SKALEBridge({
            rpcUrl,
            chainId,
            privateKey
        });
        this.chainId = chainId;
    }

    /// Bridge tokens from Ethereum to SKALE
    async bridgeToSKALE(
        tokenAddress: string,
        amount: bigint,
        targetChain: string
    ): Promise<string> {
        // 1. Approve bridge to spend tokens
        const approveTx = await this.bridge.approveToken(tokenAddress, amount);
        await approveTx.wait();
        console.log(`Approved ${amount} tokens for bridge`);

        // 2. Get current allowance (verify)
        const allowance = await this.bridge.getAllowance(
            tokenAddress,
            await this.getBridgeAddress()
        );
        if (allowance < amount) {
            throw new Error("Insufficient allowance");
        }

        // 3. Initiate bridge transfer
        const bridgeTx = await this.bridge.deposit({
            token: tokenAddress,
            amount: amount,
            destinationChain: targetChain,
            receiver: await this.getSignerAddress()
        });

        console.log(`Bridge transaction: ${bridgeTx.hash}`);

        // 4. Wait for confirmation with timeout
        const receipt = await this.waitForConfirmation(bridgeTx.hash, 300000);

        if (!receipt.status) {
            throw new Error("Bridge transaction failed");
        }

        console.log(`Bridged ${amount} tokens to ${targetChain}`);
        return receipt.transactionHash;
    }

    /// Bridge tokens from SKALE to Ethereum
    async bridgeToEthereum(
        tokenAddress: string,
        amount: bigint
    ): Promise<string> {
        // SKALE → Ethereum uses exit/withdraw
        const exitTx = await this.bridge.exit({
            token: tokenAddress,
            amount: amount,
            destinationChain: "ethereum",
            receiver: await this.getSignerAddress()
        });

        const receipt = await this.waitForConfirmation(exitTx.hash, 300000);
        return receipt.transactionHash;
    }

    /// Get bridge status
    async getTransferStatus(txHash: string): Promise<BridgeTransaction> {
        return await this.bridge.getTransactionStatus(txHash);
    }

    private async waitForConfirmation(
        txHash: string,
        timeout: number
    ): Promise<any> {
        const startTime = Date.now();

        while (Date.now() - startTime < timeout) {
            const receipt = await this.bridge.provider.getTransactionReceipt(txHash);

            if (receipt) {
                return receipt;
            }

            await new Promise(resolve => setTimeout(resolve, 5000));
        }

        throw new Error(`Transaction ${txHash} timed out after ${timeout}ms`);
    }

    private async getBridgeAddress(): Promise<string> {
        return await this.bridge.getBridgeAddress(this.chainId);
    }

    private async getSignerAddress(): Promise<string> {
        return (await this.bridge.signer.getAddress()).toLowerCase();
    }
}
```

## Bridge Architecture

```
┌─────────────┐          SKALE Bridge          ┌─────────────┐
│  Ethereum   │ ──────────────────────────────▶│ SKALE Chain │
│  (ERC20)    │    Lock & Mint Pattern        │ (Bridged)   │
└─────────────┘                                └─────────────┘
       │                                             │
       │ Exit (Burn)                                │ Deposit (Lock)
       │                                             │
       └─────────────────────────────────────────────┘
```

## Bridge Operations

| Direction | Operation | Mechanism |
|-----------|-----------|-----------|
| Ethereum → SKALE | Deposit | Lock on Ethereum, Mint on SKALE |
| SKALE → Ethereum | Exit | Burn on SKALE, Unlock on Ethereum |
| SKALE ↔ SKALE | Transfer | Lock/Mint or Burn/Unlock |
| SKALE ↔ Base | Transfer | Via MessageProxy |

## Transaction Flow

```typescript
// 1. Approve bridge
await token.approve(BRIDGE_ADDRESS, amount);

// 2. Initiate bridge
const tx = await bridge.deposit({
    token: tokenAddress,
    amount: amount,
    destinationChain: targetChainId,
    receiver: recipientAddress
});

// 3. Wait for confirmation
const receipt = await tx.wait();

// 4. Track status
const status = await bridge.getTransactionStatus(receipt.transactionHash);

// 5. Claim on destination (automatic via relayers)
```

## Fee Structure

| Operation | Gas Cost | Additional Fees |
|-----------|----------|-----------------|
| Ethereum → SKALE | Ethereum gas | Bridge fee (~0.1%) |
| SKALE → Ethereum | SKALE gas (~0) | Exit fee |
| SKALE ↔ SKALE | SKALE gas (~0) | Minimal |

## Integration Checklist

- [ ] Import `@skale/bridge` SDK
- [ ] Configure bridge addresses per chain
- [ ] Implement token approval before bridge
- [ ] Add timeout handling for bridge transactions
- [ ] Track transaction status
- [ ] Handle failed bridge transactions
- [ ] Test on testnet before mainnet
- [ ] Implement event listeners for completed transfers

## References

- [SKALE Bridge Documentation](https://docs.skale.network/bridge)
- [SKALE Bridge SDK](https://github.com/skalenetwork/bridge-ui)
- [Cross-Chain Messaging](https://docs.skale.network/cross-chain)
