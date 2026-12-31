Bridge brings in more than 150 tokens from 31 chains and turns them into private USDC that pays your team. You hold a token on another chain, [NEAR Intents](https://docs.near-intents.org) quotes the swap to USDC on BNB Chain, and HushPot makes the result private.

It is a card on the [canvas](/flows/new). A dashed line marked **Fills the pot** joins it to the agent trigger, because the private USDC it brings in can fill the pot of your flow. It is not a step of the flow: you sign it yourself, and your agent has no access.

> The quote is live, but the arrival is simulated. Nothing leaves your wallet on the other chain, and you receive test USDC without value.

## Examples

These are live quotes from 31 December 2026. Prices and times change.

| You hold | Arrives as | Takes about |
| --- | --- | --- |
| 1 SOL on Solana | 60.50 USDC | 23 seconds |
| 0.05 ETH on Ethereum | 81.45 USDC | 48 seconds |
| 100 USDC on Base | 99.96 USDC | 38 seconds |
| 0.002 BTC on Bitcoin | 101.52 USDC | 13 minutes |

## Use it

1. Open the [canvas](/flows/new) and add the **Bridge** card.
2. Open **Token and chain**, search for a token or chain, pick the one you hold, and enter an amount.
3. Choose **Get a live quote**. You see how much USDC would arrive, the least you would get, and how long it should take. You do not need a wallet for this.
4. Connect your wallet and choose **Bring it in as cUSDC**. Your wallet asks you to confirm each step on BSC testnet, so you need a little test BNB.
5. When **Now private** shows an amount, your private balance has grown by it and the line on the canvas turns solid. Choose **Set the pot to this amount** to use it for the [pot](/docs/model/flows) of the flow.

If you stop after the first confirmation, the test USDC is in your public balance. Choose **Make it private** to go on. Nothing is minted twice.

## What is live and what is simulated

| Part | Status |
| --- | --- |
| Quote | Live, from NEAR Intents. It is a dry quote, so it reserves nothing |
| Deposit and swap | Simulated. You send nothing from the other chain |
| Arrival | Simulated. The quoted amount arrives as new test USDC on BSC testnet |
| Making it private | Real, on BSC testnet with [Zama](https://docs.zama.org/protocol), signed by your wallet |
| Confidential mode | Built in, but switched off. It needs a partner key, and has not been tested with one |

The two halves cannot be joined yet. NEAR Intents works only on mainnets, and the private USDC that HushPot uses exists only on BSC testnet.

## What is public

This is how it would look with real money:

- **Public**: the deposit on the other chain, the arrival on BNB Chain, and the amount you make private. An observer can often pair them by time and amount.
- **Private**: your balance after that, and the amounts your flows pay.

**The HushPot server and NEAR Intents** see the token, chain and amount of every quote you ask for, but not your wallet address. The server passes them on and does not store them.

## Standard and confidential quotes

The card names the kind of quote you got.

- **Standard quote**: the swap would be listed on the public NEAR Intents explorer. This is what you get today.
- **Confidential quote**: the swap itself would stay private, on the NEAR private shard. The deposit and the arrival would still be public. NEAR gives this mode only to invited partners, and HushPot has no partner key yet.

If a confidential quote is refused, you get no quote instead of a standard one.

## Limits

- One direction only: from another chain into private USDC.
- The list holds more than 150 tokens on 31 chains. NEAR Intents supports more, and the list can change.
- A small amount may get no quote.
- A quote is an estimate, and the price moves. Ask for a new one if you wait.
