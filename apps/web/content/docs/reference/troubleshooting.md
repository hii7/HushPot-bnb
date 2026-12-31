Most problems come from the network, the agent wallet or a missing approval.

## The app asks me to switch networks

HushPot only runs on BSC testnet. Choose **Switch network**, and your wallet will offer to add it.

## My wallet has no test BNB

Every transaction needs a little test BNB for the fee. Get some from the [BNB Chain faucet](https://www.bnbchain.org/en/testnet-faucet). The agent wallet needs its own.

## My agent says the run needs approval

Open the flow and choose **Approve next run**. Each approval covers one run.

## My agent says it is too early

The flow already ran within its minimum gap. The answer includes the date from which it can run again.

## A step paid 0

The bill was above your cap, or the pot was too small. Open the [receipt](/docs/model/receipts) to see which step it was. Your agent cannot see this.

## My wallet asks for several confirmations

Your wallet does not batch transactions, or you declined the smart account. Everything still works, one confirmation at a time. See [Export an MCP server](/docs/compose/export).

## The MCP URL shows an error in my browser

The URL is for MCP clients, not for a browser tab. Add `/SKILL.md` to the end to read a guide for the flow. If your agent says the URL does not open a flow, part of it is missing. Copy it again from the flow page.

## My strategy is sealed

This browser does not have its key yet, for example because you use a new device. Choose **Open with your wallet** and sign once. No money moves. Use the wallet that published the flow.

## My accountant cannot open the flow

Their access starts with the first run. Before that, the strategy opens only for you and your agent.

## Private Earn says the simulation is not running

Start it with `pnpm mainnet:simulate` on the computer you are using. See [Simulated mainnet](/docs/private-earn/simulated-mainnet).

## Bridge gives no quote

The quote comes from NEAR Intents, and it can refuse an amount that is too small. Try again after a moment, or with a larger amount.

## Bridge says standard quote

That is expected. NEAR gives confidential quotes only to invited partners, and HushPot has no partner key yet. See [Bridge with NEAR Intents](/docs/bridge/overview).
