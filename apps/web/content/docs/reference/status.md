HushPot was built for the BNB Privacy Hackathon. This page lists what works today and what does not exist yet.

## Works on BSC testnet

- Publishing sealed strategies with encrypted amounts, caps and pots.
- Payments started by the owner or by an AI agent.
- Approvals, receipts, withdrawals and revoking.
- One MCP server and one `SKILL.md` for each flow.

## Works, with limits

- **Swap and Earn steps** are deployed on testnet and tested on a local chain. No agent has run one on testnet yet. Somebody has to finish each batch by hand.
- **Private Earn** uses real contracts on a local copy of BNB mainnet. It has not been used with real money.
- **One confirmation** depends on your wallet. HushPot falls back to separate confirmations.

## Not available yet

- Real money on BNB mainnet.
- Bridging to other networks.
- An audit, and verified contract source on BscScan.

## Privacy limits

A strategy is private until its first run, and amounts stay private after it. Wallets and timing of a run are public, and so is the amount you convert. Read [Who can see what](/docs/model/privacy) before you rely on it.
