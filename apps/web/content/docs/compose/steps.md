A flow can pay a wallet, swap into private BNB, or deposit into a test vault.

## Pay

Sends private USDC to one wallet. The recipient's address is locked when you publish. Payments settle at once.

## Swap

Swaps private USDC into private BNB through a PancakeSwap V2 test pool. Swaps from different runs share a batch, and the result goes to the owner of the flow. If a swap fails, the money goes back to the owner.

## Earn

Deposits private USDC into a test vault. The yield is simulated, and the vault shares go to the owner of the flow. For real Aave contracts, see [Private Earn](/docs/private-earn/overview).

## Fixed or filled in by the agent

| Amount | How it works | Who knows it |
| --- | --- | --- |
| **Fixed amount** | Every run sends the same amount | You and the recipient |
| **Agent fills it in** | Your agent enters an amount for each run, up to your cap | You, your agent and the recipient. Only you know the cap |

An amount exactly at the cap is paid in full. One unit above it pays 0.

## Limits

- 1 to 5 steps in a flow.
- At most 2 Swap or Earn steps.
- A flow with 2 Swap or Earn steps can have up to 4 steps in total.

These limits keep a run within what Zama can process in one transaction.
