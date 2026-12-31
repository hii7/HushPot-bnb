You can run HushPot on your own computer. The local app uses the same contracts on BSC testnet.

## Requirements

- Node.js 22
- pnpm 10
- [Foundry](https://getfoundry.sh), only for the contracts and the simulated mainnet

## Start the app

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`. No settings are needed. MCP URLs then start with `http://localhost:3000`, so only agents on your computer can use them.

## Commands

| Command | What it does |
| --- | --- |
| `pnpm lint` | Checks the code style |
| `pnpm typecheck` | Checks the types |
| `pnpm test` | Runs the business rule and contract tests. Needs Foundry |
| `pnpm build` | Makes a production build |
| `pnpm mainnet:simulate` | Starts the [simulated mainnet](/docs/private-earn/simulated-mainnet) for Private Earn |

## Settings

All of them are optional.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_HUSHPOT_DEPLOYMENT` | JSON with other contract addresses, for example of a local node |
| `NEXT_PUBLIC_SIMULATED_MAINNET_RPC` | Address of the simulated mainnet |
| `BNB_ARCHIVE_RPC`, `BNB_FORK_BLOCK` | Node and block that the simulated mainnet copies |
| `NEAR_INTENTS_API_KEY` | Partner key for NEAR Intents. Switches Bridge to confidential quotes. Read only by the server, so never add `NEXT_PUBLIC_` to its name |
