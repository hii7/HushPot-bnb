# HushPot

Private payments an AI can run.

You compose a stablecoin flow on a canvas, lock who gets paid and how much, and set money aside in an encrypted pot. Your AI agent gets one MCP URL for that flow. It can start a run after you approve it. It cannot change a recipient, pass a limit, or read a salary.

Built for the BNB Privacy Hackathon with [Zama](https://docs.zama.org/protocol) on BSC testnet.

> **Testnet only. The contracts are not audited.** Do not use real money.

## Who can see what

| | Public | AI agent | Recipient | Accountant | Owner |
|---|---|---|---|---|---|
| Wallets and timing | Yes | Yes | Yes | Yes | Yes |
| Amount when USDC is made private | Yes | Yes | Yes | Yes | Yes |
| Fixed payments | No | No | Their own | Yes | Yes |
| Bills the agent enters | No | Yes | Their own | Yes | Yes |
| Limits and the pot | No | No | No | No | Yes |
| Which step paid 0 | No | No | Their own | Yes | Yes |

Three things to know:

- A bill typed into a chat is seen by the AI provider and by the HushPot server. Fixed payments never pass through either.
- An accountant's access to past payments cannot be taken back.
- Swap and Earn settle in batches with a public total. A batch with one person in it reveals that person's amount.

## How it fits together

```
apps/web                 app, MCP route, wiring
packages/domain          business rules, no dependencies
packages/application     use cases and ports
packages/infrastructure  chain, wallet, Zama and MCP adapters
packages/contracts       Solidity contracts and deployment
packages/agent-signer    local signer that holds the agent wallet
```

Dependencies point inward only. The MCP route holds no key. It returns an unsigned transaction, and the signer on your computer accepts only a HushPot run on the right network.

## Run it locally

Needs Node 22, pnpm and [Foundry](https://getfoundry.sh).

```bash
pnpm install
pnpm dev
```

Checks:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Contracts, a local test chain and deployment: [packages/contracts](packages/contracts/README.md).

## Private Earn on a simulated mainnet

The Funds page can put idle USDT to work in Aave through [Privacy Pools v2](https://docs.privacypools.com), using its TypeScript SDK for the deposit, note discovery and withdrawal. Privacy Pools has no BSC testnet, so this runs on a local copy of BNB mainnet. It is separate from flows, and the AI agent has no access to it.

```bash
pnpm mainnet:simulate
pnpm --filter @hushpot/infrastructure test:private-earn
```

Real here: the deployed Privacy Pools and Aave contracts, the proofs made on your device, and the ceremony circuit files, which are checked against their published hashes. Simulated: the USDT, the deposit review, the relayer and the passing of time.

Public: the deposit wallet and amount, the withdrawal wallet and amount. Private: which deposit a withdrawal came from. Matching amounts and few other users make that easier to guess.

The test wallet lives in your browser. Never send it real money. Set `BNB_ARCHIVE_RPC` if the default public node is slow.

## Connect an AI agent

1. Create the agent wallet. The key stays in `~/.hushpot/agent-key`, and only the address is printed.

   ```bash
   node packages/agent-signer/bin/hushpot-signer.mjs create
   ```

2. Use that address as the agent wallet of your flow, and send it a little test BNB for fees.
3. Add the flow's MCP URL and the signer to your AI client:

   ```json
   {
     "mcpServers": {
       "hushpot-flow-1": { "type": "http", "url": "https://<your app>/api/mcp/1" },
       "hushpot-signer": { "command": "node", "args": ["<path to repo>/packages/agent-signer/bin/hushpot-signer.mjs"] }
     }
   }
   ```

4. Approve the next run in the app, then ask your agent to run the flow.

## CI/CD

Husky runs lint and typecheck before each commit. GitHub Actions runs lint, typecheck and build on every pull request and push to `main`. It deploys `main` to Vercel once these are set in the repository settings, with `apps/web` as the Vercel root directory:

- Variables: `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`
- Secret: `VERCEL_TOKEN`
