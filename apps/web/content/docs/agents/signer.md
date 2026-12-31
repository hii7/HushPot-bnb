The HushPot signer is a small MCP server that runs on your computer. It holds the agent wallet and signs runs. The key never leaves your machine.

## Create the agent wallet

Run this in the HushPot folder:

```bash
node packages/agent-signer/bin/hushpot-signer.mjs create
```

It prints the address of the new wallet. Use it as the **Agent wallet** of your flow, and send it a little test BNB for fees.

The key is stored in `~/.hushpot/agent-key`, and only your user account can read it. If a wallet already exists, the command changes nothing.

To see the address again:

```bash
node packages/agent-signer/bin/hushpot-signer.mjs address
```

## Add it to your AI client

```bash
claude mcp add hushpot-signer -- node <path to HushPot>/packages/agent-signer/bin/hushpot-signer.mjs
```

## What it refuses

The signer has one tool, `sign_and_send`. It checks each transaction before it signs, and refuses:

- a different network than BSC testnet,
- a contract that is not HushPot,
- any call other than running a flow,
- a transaction that would send BNB.

It also tests the run first. If the contract would reject it, nothing is sent and your agent gets the reason.

> Never use a wallet with real money as the agent wallet.
