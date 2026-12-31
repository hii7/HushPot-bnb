A strategy is everything you decided on the canvas: who gets paid, in which order, by which rules and when. HushPot seals it in your browser before you publish, so other people cannot read it on the blockchain before it runs.

## What is sealed

| Part | Before the first run | After the first run |
| --- | --- | --- |
| Recipients, step types and their order | Sealed | Public |
| Fixed or capped rule of each step | Sealed | Public |
| Agent wallet and accountant | Sealed | Public |
| End date and minimum gap | Sealed | Public |
| How many steps there are | Sealed | Public |
| Amounts, caps and the pot | Encrypted | Encrypted |
| Names of flows and steps | Only in your browser | Only in your browser |

What anyone can see from the start: that your wallet published a flow, when it did, and when you fund, approve or revoke it.

## Why a run opens it

A run sends money to real wallets, and a token transfer on BNB Chain records who received it. The contract also has to read the steps to follow them. HushPot can hide how much you pay, but not who was paid.

If you do not want one run to show your whole plan, split it into several flows. Each one stays sealed until its own first run.

## How it works

1. Your browser creates a random key and encrypts the strategy with it.
2. The contract stores the encrypted strategy and its fingerprint. It cannot read either.
3. The key is stored on chain as a [Zama](https://docs.zama.org/protocol) encrypted value that only your wallet can open.
4. To run, your agent sends the strategy. The contract checks it against the fingerprint, and refuses it if anything was changed.

Every flow stores five encrypted limits, even if it has fewer steps, so the number of steps does not show.

## Who can open it

- **You**, on any device. A new browser asks for one free signature.
- **Your agent**, through the MCP URL, which contains the key.
- **Your accountant**, after the first run. The app opens it with their wallet.

Anyone else who opens the page of your flow sees only that it is private.

> The MCP URL opens your strategy. Keep it out of shared chats, screenshots and public code. Whoever has it can read the steps, but cannot move money or read a private amount.

## Who else handles it

- **The HushPot server** reads the strategy while it answers your agent. It does not save it, but the hosting service may keep the URL in its request logs.
- **Your agent's AI provider** sees the wallets and rules that `preview` returns.
- **The public BSC node** that checks a run sees the strategy just before the run is sent.
