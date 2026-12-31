A flow is a list of steps, a pot that pays for them, and the rules for when they can run. You compose it on the canvas and publish it, sealed, to one contract on BSC testnet. See [Private strategies](/docs/model/strategies).

## What a flow holds

| Part | What it means | Can change later |
| --- | --- | --- |
| Steps | Up to 5 payments, swaps or deposits, run in order | No |
| Recipients | One locked wallet for each payment | No |
| Amounts and caps | Encrypted before they leave your browser | No |
| Agent wallet | The only wallet besides yours that can start a run | No |
| Accountant | An optional wallet that can read payments | No |
| Valid for | 30, 90 or 180 days, or 1 year | No |
| Minimum days between runs | None, 1, 7, 14 or 30 days | No |
| Pot | Private USDC set aside for this flow | Add or withdraw |

A published flow cannot be edited. To change a recipient or an amount, revoke the flow and publish a new one.

## Pots

Each flow has its own pot. Money in one pot can never pay for another flow. The balance is encrypted, and only you can open it.

- **Add money** at any time from the flow page. The money comes from your private balance, which you fill from your [Profile](/docs/wallet/profile) or with [Bridge](/docs/bridge/overview), from more than 150 tokens on 31 chains. The arrival is simulated for now.
- **Withdraw** returns everything left in the pot to your private balance.
- **Revoke** stops the flow for good. You can still withdraw afterwards.

If the pot cannot cover a step, that step pays 0 and the others still run.

## Names stay on your device

The names of flows and steps are saved in your browser, not on the blockchain. On another device you see names such as "Flow 2" and "Payment 1". Your agent sees wallet addresses only.
