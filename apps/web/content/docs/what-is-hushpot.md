HushPot runs private stablecoin orchestration strategies for AI agents. You draw payments, swaps and deposits on a canvas, lock who gets paid, and set the amounts. HushPot seals the whole strategy and gives you one MCP URL. Your AI agent can run the flow after you approve, but it never sees a salary, a cap or the pot.

![Opening a template, dragging in a step and filling it with test data](compose)

It runs on BSC testnet with test money. The contracts are not audited, so do not use real funds.

## Watch the videos

The demo shows the live site and a real AI agent in a terminal, on BSC testnet. Waits are cut. The Bridge arrival and Private Earn in it are simulated.

![Demo video: from a template to an AI agent that runs the flow, 2:21](https://youtu.be/Z_x4diVsh7k)

![Pitch video: the problem, the idea and what is proven so far, 2:13](https://youtu.be/6-9YLHOMWok)

## What you can do with HushPot

- **Bring money in from 31 chains.** More than 150 tokens can become private USDC that pays your team, through NEAR Intents. The quote is live, the arrival is simulated with test USDC, and making it private is a real transaction on BSC testnet. See [Bridge with NEAR Intents](/docs/bridge/overview).
- **Pay a team privately.** Everyone sees that a payment happened. Only you and the person it pays can read the amount. See [Who can see what](/docs/model/privacy).
- **Keep your strategy to yourself.** Wallets, steps, rules and schedule are sealed until the first run. See [Private strategies](/docs/model/strategies).
- **Let an agent handle bills.** Your agent reads an invoice and enters the amount. A bill above your private cap pays 0. See [Step types](/docs/compose/steps).
- **Combine payments, swaps and deposits.** One flow holds up to 5 steps and one pot. See [Flows and pots](/docs/model/flows).
- **Connect any MCP client.** Every flow has its own URL with three tools. See [Connect an agent](/docs/agents/connect).
- **Put idle USDT to work.** Private Earn deposits into Aave through Privacy Pools. It is simulated for now. See [Private Earn](/docs/private-earn/overview).

## What HushPot is not

- **Not a wallet for your agent.** Your agent holds a separate wallet that can only start approved runs. It cannot withdraw, revoke or change a flow.
- **Not an anonymity tool.** A run shows which wallets were paid and when. The amounts stay encrypted.
- **Not production software.** Everything runs on a testnet. See [Status and limits](/docs/reference/status).

## Next steps

- [Your first private flow](/docs/quickstart): from an empty wallet to an MCP URL.
- [Approvals and runs](/docs/model/runs): what your agent can and cannot do.
- [Connect an agent](/docs/agents/connect): Claude Code, Cursor, OpenCode and Windsurf.
