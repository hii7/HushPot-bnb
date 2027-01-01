<p align="center">
  <a href="https://hushpot-privacy.vercel.app">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/readme/logo-dark.png" />
      <img src=".github/readme/logo.png" alt="HushPot" width="300" />
    </picture>
  </a>
</p>

<h1 align="center">Private Stablecoin Orchestration Strategies</h1>

<p align="center">
  Let AI run your payroll without ever seeing a salary. Compose a stablecoin strategy, seal it on chain, and hand your AI agent one MCP URL.
</p>

<p align="center">
  <a href="https://hushpot-privacy.vercel.app"><img src="https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Live demo on Vercel" /></a>
  <a href="https://youtu.be/Z_x4diVsh7k"><img src="https://img.shields.io/badge/Demo_Video-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="Demo video on YouTube" /></a>
  <a href="https://youtu.be/6-9YLHOMWok"><img src="https://img.shields.io/badge/Pitch_Video-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="Pitch video on YouTube" /></a>
  <a href="https://hushpot-privacy.vercel.app/docs"><img src="https://img.shields.io/badge/Docs-23_pages-2F5BE8?style=for-the-badge&logo=readthedocs&logoColor=white" alt="Docs with 23 pages" /></a>
  <a href="https://hushpot-privacy.vercel.app/docs/agents/connect"><img src="https://img.shields.io/badge/MCP-One_URL_per_flow-2F5BE8?style=for-the-badge&logo=modelcontextprotocol&logoColor=white" alt="One MCP URL per flow" /></a>
  <a href="https://testnet.bscscan.com/address/0xbf3d52f50db15e30e3f17d9acc821211fef75b61"><img src="https://img.shields.io/badge/BNB_Chain-Testnet-F0B90B?style=for-the-badge&logo=bnbchain&logoColor=black" alt="BNB Chain testnet" /></a>
  <a href="https://docs.zama.org/protocol"><img src="https://img.shields.io/badge/Zama-FHEVM-FFD208?style=for-the-badge&logoColor=black" alt="Zama FHEVM" /></a>
  <a href="https://docs.privacypools.com"><img src="https://img.shields.io/badge/Privacy_Pools-v2-111214?style=for-the-badge" alt="Privacy Pools v2" /></a>
  <a href="https://docs.near-intents.org"><img src="https://img.shields.io/badge/NEAR_Intents-Live_quotes-00EC97?style=for-the-badge&logo=near&logoColor=black" alt="NEAR Intents, live quotes" /></a>
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
</p>

<p align="center">
  <a href="#see-it-in-action">See it</a> ·
  <a href="#for-judges-where-to-look">For judges</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#evidence">Evidence</a> ·
  <a href="#setup">Setup</a> ·
  <a href="https://hushpot-privacy.vercel.app/docs">Docs</a>
</p>

---

HushPot lets an AI agent move stablecoins for you without learning how much. You draw a flow of payments, swaps and deposits on a canvas. HushPot seals the whole strategy, computes on the amounts with **Zama's fully homomorphic encryption**, enforces it in a contract on **BNB Chain**, and gives you **one MCP URL** for that flow. Any MCP client can run it after you approve.

> **The agent starts the run. The contract decides what it can do.**
>
> - **Money can come in from 31 chains** → more than 150 tokens become private USDC through NEAR Intents. The quote is live, the arrival is simulated today.
> - **Nobody else can read your strategy before it runs** → wallets, steps, rules and schedule are sealed on chain.
> - **It cannot redirect money** → a different recipient cancels the whole run.
> - **It cannot overspend** → an amount above your private cap pays 0, and the agent is not told.
> - **It cannot run twice** → every run needs a new approval from you.

**Live demo: <https://hushpot-privacy.vercel.app>** (connect a browser wallet, choose a [template](https://hushpot-privacy.vercel.app/templates), then **Fill with test data**).

> **Testnet only. The contracts are not audited.** Test USDC has no value. Do not use real money.

---

## Watch the videos

<table>
<tr>
<td width="50%" align="center">
  <a href="https://youtu.be/Z_x4diVsh7k"><img src="https://i.ytimg.com/vi/Z_x4diVsh7k/maxresdefault.jpg" alt="Watch the HushPot demo video on YouTube" width="100%" /></a>
  <br /><b><a href="https://youtu.be/Z_x4diVsh7k">Demo video</a></b> · 2:21
  <br />The live site and a real AI agent in a terminal
</td>
<td width="50%" align="center">
  <a href="https://youtu.be/6-9YLHOMWok"><img src="https://i.ytimg.com/vi/6-9YLHOMWok/maxresdefault.jpg" alt="Watch the HushPot pitch video on YouTube" width="100%" /></a>
  <br /><b><a href="https://youtu.be/6-9YLHOMWok">Pitch video</a></b> · 2:13
  <br />The problem, the idea and what is proven so far
</td>
</tr>
</table>

<sub>The demo was recorded on the live site and on BSC testnet. Waits are cut. The Bridge arrival and Private Earn in it are simulated.</sub>

---

## See it in action

<p align="center">
  <a href="https://hushpot-privacy.vercel.app"><img src=".github/readme/cover.webp" alt="The HushPot landing page" width="100%" /></a>
</p>

<table>
<tr>
<td width="50%" valign="middle">

### Compose a private flow

Start from a private template, or drag Pay, Swap and Earn onto the canvas. Each step gets a locked wallet and an amount that you fix, or a cap that your agent fills in.

[Templates](https://hushpot-privacy.vercel.app/templates) · [Canvas](https://hushpot-privacy.vercel.app/flows/new)

</td>
<td width="50%">
  <a href="https://hushpot-privacy.vercel.app/templates"><img src=".github/readme/compose.gif" alt="Opening a template, dragging a Swap step onto the canvas and filling it with test data" width="100%" /></a>
</td>
</tr>
<tr>
<td width="50%" valign="middle">

### Simulate before you publish

A real dry run against the contract on BSC testnet. You see every step, what is left in the pot, warnings, and the guardrails that will always apply. Nothing is published and no money moves.

[Try it](https://hushpot-privacy.vercel.app/flows/new) · [Guardrails](#rules-enforced-by-the-contract)

</td>
<td width="50%">
  <a href="https://hushpot-privacy.vercel.app/flows/new"><img src=".github/readme/simulate.gif" alt="A dry run with the transaction preview, the guardrails and the network fee" width="100%" /></a>
</td>
</tr>
<tr>
<td width="50%" valign="middle">

### Export it as an MCP server

Your browser seals the strategy and its amounts, then one wallet confirmation publishes the flow and fills the pot. The window with your MCP URL, commands and config opens by itself.

[Connect an agent](#connect-an-ai-agent) · [How an amount stays private](#how-an-amount-stays-private)

</td>
<td width="50%">
  <a href="https://hushpot-privacy.vercel.app/flows/new"><img src=".github/readme/export.gif" alt="Exporting a flow until the MCP server ready window shows its URL and config" width="100%" /></a>
</td>
</tr>
<tr>
<td width="50%" valign="middle">

### Let your agent run it

The agent previews the plan, enters the supplier's bill and sends the run through a local signer. It never sees the salary, and it says so when it cannot confirm what was paid.

[Transaction](https://testnet.bscscan.com/tx/0x83998a50fbfe4cc6f36b32992d422649f6158487e809a9b000a341456a0a8812) · [Connect an agent](#connect-an-ai-agent)

</td>
<td width="50%">
  <a href="https://testnet.bscscan.com/tx/0x83998a50fbfe4cc6f36b32992d422649f6158487e809a9b000a341456a0a8812"><img src=".github/readme/agent.gif" alt="An AI agent calling preview, run, sign_and_send and status for flow 2" width="100%" /></a>
</td>
</tr>
<tr>
<td width="50%" valign="middle">

### Open the receipt, as each viewer

The owner signs once to open the amounts. Here the salary was paid, and a bill of 81 above a cap of 80 was paid 0. Switch to Agent or Public to see what they can see.

[Who can see what](#who-can-see-what) · [Privacy page](https://hushpot-privacy.vercel.app/privacy)

</td>
<td width="50%">
  <a href="https://hushpot-privacy.vercel.app/privacy"><img src=".github/readme/receipt.gif" alt="A receipt opened by the owner, then seen as the agent and as the public" width="100%" /></a>
</td>
</tr>
<tr>
<td width="50%" valign="middle">

### Put idle cash to work, privately

Drop the Private Earn card on the canvas. It deposits USDT into Aave through Privacy Pools v2 and withdraws to a new wallet without pointing back to the deposit. It runs on a local copy of BNB mainnet.

[Private Earn](#privacy-pools-integration) · [Run it](#private-earn-on-a-simulated-mainnet)

</td>
<td width="50%">
  <a href="#privacy-pools-integration"><img src=".github/readme/private-earn.gif" alt="Depositing 100 USDT, earning for 30 simulated days and withdrawing 100.10 USDT to a new wallet" width="100%" /></a>
</td>
</tr>
</table>

<sub>How these were recorded: the dry run uses BSC testnet. The agent clip is a shortened replay of a real session on BSC testnet. The export and receipt clips run the same app and contracts on a local test chain, and Private Earn runs on a local copy of BNB mainnet. Long waits are cut.</sub>

---

## For judges: where to look

| Question | Where to see it |
| --- | --- |
| Does it work? | [Demo video](https://youtu.be/Z_x4diVsh7k), [live demo](https://hushpot-privacy.vercel.app), and a [run on BSC testnet](https://testnet.bscscan.com/tx/0x511de338e84fe418f4e062912527ff0b7d2589e39365f0fa3da1c5cacbed314e) that an AI agent started through MCP. |
| Is confidentiality at the heart of it? | Limits, pot, requested amounts and payments are all encrypted `euint64` values, and the key to each strategy is an encrypted `euint256`. The contract compares and moves amounts without decrypting. See [Zama Integration](#zama-integration). |
| Where is NEAR Intents used? | On the Bridge card of the canvas: more than 150 tokens on 31 chains become private USDC that pays the team. The quote is live, the arrival is simulated with test USDC, and turning it into cUSDC is a real transaction on BSC testnet. Confidential mode is built in, waits for a partner key and is not tested with one. See [NEAR Intents Integration](#near-intents-integration). |
| Can others copy my strategy? | Not before it runs. The contract holds an encrypted copy and a fingerprint, and the key to it is a Zama ciphertext. See [How a strategy stays private](#how-a-strategy-stays-private). |
| What is new? | An agent that can pay people but cannot read what they earn. A bill above the cap looks the same to the agent as one within it, so it cannot probe for your limit. |
| Is it honest? | Every step names what is public. See [Who can see what](#who-can-see-what) and [What is real and what is not](#what-is-real-and-what-is-not). |
| Is the code sound? | 28 contract tests, 33 tests of the business rules, and an agent journey of 12 checks. CI runs lint, types and a production build on every push. |
| Can a new user understand it? | [23 pages of docs](https://hushpot-privacy.vercel.app/docs) with clips, search and a raw Markdown version of every page. |
| Can I try the MCP server? | Publish a flow from a template and copy its URL. Every URL carries the key to one private strategy, so none is listed here. |

---

## What Makes HushPot Special

### Who This Is For

Meet Sari, who runs a small team and pays it in stablecoins. She wants an AI agent to handle payday and supplier bills. But an agent with her wallet can send money anywhere, and every salary it types ends up in a chat log and on a public block explorer.

Sari does not need another multisig. She needs to decide once who gets paid and how much at most, and then let the agent do the work without learning anybody's salary.

---

### The Problem

Agents can already pay. Doing it safely and privately is the hard part:

- **Amounts are public**: anyone can read every salary on a block explorer.
- **Strategies are public**: a payment rule stored in a contract shows everyone who you will pay, in which order and when.
- **Agents see everything**: to send a payment, the agent and its AI provider learn the amount.
- **Money sits on many chains**: before payday, somebody has to swap, bridge and convert it, in public and in several apps.
- **A wallet is all or nothing**: an agent that holds a key can empty it, or be talked into paying a stranger by a fake invoice.
- **Private tools do not compose**: private payments, swaps and yield live in separate apps, and none of them speaks to an agent.

---

### The Solution

HushPot is an orchestration layer for private stablecoins:

- **One canvas** for payments, swaps and deposits, with a pot that funds the whole flow.
- **One way in** from 31 chains: Bridge takes more than 150 tokens through NEAR Intents and turns them into private USDC that pays the team. The quote is live, the arrival is simulated with test USDC.
- **One private strategy** on chain: recipients, steps, rules and timing stay sealed until the first run, and amounts stay encrypted after it.
- **One MCP URL** that turns the flow into tools for Claude Code, Cursor, OpenCode, Windsurf or any other MCP client.

---

## Two Sides, One Flow

| | For people | For agents |
| --- | --- | --- |
| **Interface** | Canvas, templates, receipts | MCP server with `preview`, `run` and `status` |
| **Can do** | Compose, fund, approve, open amounts, withdraw, revoke | Prepare and start an approved run |
| **Cannot do** | Change a published flow | Change a wallet, pass a cap, read a salary, withdraw |
| **Key** | Your browser wallet | A separate agent wallet, held by a local signer |

---

## Features

- **Bring money in from 31 chains**: the Bridge card turns more than 150 tokens into private USDC through NEAR Intents. The quote is live, the arrival is simulated with test USDC, and turning it into cUSDC is a real transaction on BSC testnet.
- **Private strategies**: sealed in the browser, checked by the contract, and opened only by your wallet or your MCP URL.
- **Visual canvas**: drag steps in, reorder them, and see what is missing before you publish.
- **Private templates**: team pay, salary run, contractor invoices, treasury split, gas reserve and idle cash.
- **Dry run and guardrails**: the real contract call is estimated before anything is signed.
- **One confirmation**: publishing, funding and, if you like, approving the first run are one atomic transaction in wallets that support [EIP-5792](https://eips.ethereum.org/EIPS/eip-5792). Other wallets confirm step by step.
- **One MCP server per flow**: with a readable `SKILL.md`, commands and JSON config.
- **Local signer**: the agent key stays on your computer, and the signer refuses anything but a HushPot run.
- **Private receipts**: the owner and an optional accountant can open amounts, and save them as a PDF made in the browser. Agent and public views show what others see.
- **Batched swap and yield**: runs from different owners share a batch, so the pool only sees a total.
- **Private Earn**: a canvas card for Aave yield through Privacy Pools v2, signed by the owner only.
- **Guided tour**: **Take the tour** walks a new user from the Profile page to the receipt.
- **Profile**: your wallet, a free test USDC faucet, and your public and private balances.
- **Light and dark mode**, phone layout and keyboard control.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **App** | Next.js 16, React 19, Tailwind CSS 4, Zustand, React Flow, Motion, GSAP |
| **Confidential contracts** | Solidity 0.8.27, Zama FHEVM 0.14, OpenZeppelin Confidential Contracts 0.5 (ERC-7984), Foundry |
| **Encryption in the browser** | `@zama-fhe/sdk` 3.10 |
| **Agent interface** | `@modelcontextprotocol/server` 2.6 over HTTP, and a local signer over stdio |
| **Private yield** | `@0xbow/privacy-pools-v2-sdk` 1.1 |
| **Cross-chain quotes** | NEAR Intents 1Click API |
| **Chain access** | viem |
| **Network** | BSC testnet (97), and a local copy of BNB mainnet (56) for Private Earn |

---

## Zama Integration

Every rule that involves an amount runs on encrypted values inside [`HushPot.sol`](packages/contracts/src/HushPot.sol).

| HushPot | Zama and ERC-7984 | Detail |
| --- | --- | --- |
| Key to a strategy | `euint256`, `FHE.allow` | Only the owner can decrypt it, and the accountant after the first run |
| Caps and fixed amounts | `FHE.fromExternal` | Encrypted in the browser with a proof bound to the owner and the contract |
| "Above the cap pays 0" | `FHE.le`, `FHE.and`, `FHE.select` | Checks the cap and the pot without decrypting. Nothing reverts, so the agent cannot tell |
| Filling the pot | `confidentialTransferAndCall` | Encrypted transfer of cUSDC into one flow |
| Paying a step | `confidentialTransfer` | The recipient sees only their own payment |
| Who may open an amount | `FHE.allow`, `FHE.allowThis` | Owner for everything, accountant for payments, agent for nothing |
| Opening a receipt | User decryption with an EIP-712 signature | One free signature covers 30 days |
| Swap and Earn | `BatcherConfidential` | Only the total of a batch is decrypted |

| Component | File | Description |
| --- | --- | --- |
| **Flow contract** | [`HushPot.sol`](packages/contracts/src/HushPot.sol) | Sealed strategies, encrypted limits and pots, approval, runs, revoke and withdraw |
| **Swap route** | [`SwapBatcher.sol`](packages/contracts/src/routes/SwapBatcher.sol) | Private USDC to private BNB through a PancakeSwap V2 test pool |
| **Earn route** | [`EarnBatcher.sol`](packages/contracts/src/routes/EarnBatcher.sol) | Private USDC into a test vault |
| **Zama client** | [`zama-client.ts`](packages/infrastructure/src/zama-client.ts) | Encryption, permits and decryption in the browser |
| **Publishing** | [`flow-gateway.ts`](packages/infrastructure/src/flow-gateway.ts) | Dry run, encryption, and one atomic publish with a fallback |
| **Strategy sealing** | [`strategy.ts`](packages/infrastructure/src/strategy.ts) | Encrypts a strategy, and checks it against its fingerprint |
| **Agent server** | [`flow-server.ts`](packages/infrastructure/src/agent/flow-server.ts), [`flow-agent.ts`](packages/infrastructure/src/agent/flow-agent.ts) | MCP tools that return an unsigned transaction |
| **Agent signer** | [`run-signer.ts`](packages/agent-signer/src/run-signer.ts) | Signs only `run` on the HushPot contract, on the right network, without BNB |

---

## Privacy Pools Integration

Private Earn uses the [Privacy Pools v2](https://docs.privacypools.com) TypeScript SDK for a yield deposit, note discovery and withdrawal. It is a card on the same canvas, but not a step of the flow: the owner signs, and the agent has no access.

| Step | What happens |
| --- | --- |
| Deposit | USDT becomes ppUSDT, a share of an Aave position, and enters the pool with a zero-knowledge proof made on your device |
| Review | Privacy Pools screens the deposit before it can leave |
| Earn | The share grows with Aave's interest |
| Withdraw | A relayer sends USDT to any wallet, so the deposit wallet never appears |

**Public**: the wallet and amount of the deposit, and the wallet and amount of the withdrawal. **Private**: which deposit a withdrawal came from. A matching amount can still hint at it.

Code: [`privacy-pools-earn.ts`](packages/infrastructure/src/private-earn/privacy-pools-earn.ts), [`circuit-library.ts`](packages/infrastructure/src/private-earn/circuit-library.ts), [`simulated-mainnet.ts`](packages/infrastructure/src/private-earn/simulated-mainnet.ts).

---

## NEAR Intents Integration

**More than 150 tokens on 31 chains can become private USDC that pays the team.** The Bridge card takes a token on another chain, gets a quote for USDC on BNB Chain from the [NEAR Intents](https://docs.near-intents.org) 1Click API, and turns the result into private USDC (cUSDC) for a pot. On the canvas, a line marked "Fills the pot" joins the card to the agent trigger. It is not a step of the flow: the owner signs, and the agent has no access.

| Step | What happens | Status |
| --- | --- | --- |
| Choose a token | More than 150 tokens on 31 chains, from the NEAR Intents list | Live |
| Quote | The HushPot server asks NEAR Intents with `dry: true`, so nothing is reserved | Live, as a standard quote |
| Deposit and swap | The token would leave the other chain and be swapped to USDC | Simulated. Nothing is sent |
| Arrive | The quoted amount is minted as test USDC to the owner's wallet | Simulated, with a real mint on BSC testnet |
| Make it private | The test USDC becomes cUSDC with Zama, signed by the owner | Real on BSC testnet. The balance can fund a pot |

Live quotes from 31 December 2026: 1 SOL gives 60.50 USDC in about 23 seconds, 0.05 ETH on Ethereum gives 81.45 USDC in about 48 seconds, 100 USDC on Base gives 99.96 USDC in about 38 seconds, and 0.002 BTC gives 101.52 USDC in about 13 minutes.

**Why the arrival is simulated.** NEAR Intents works only on mainnets, and Zama's private USDC exists only on BSC testnet. The two halves cannot be joined for real today. No money has crossed chains.

**Confidential mode is built in, but not active.** NEAR gives [confidential quotes](https://docs.near-intents.org/integration/distribution-channels/1click-api/quickstart/confidential-swaps) only to invited partners with a key, and we have none yet. With the server setting `NEAR_INTENTS_API_KEY`, the same card asks for `confidentiality: "basic"`. If that is refused, it shows no quote, never a standard one in its place. This has been tested only against a stand-in for the API, not with a real key.

**Public**: the deposit on the other chain, the arrival on BNB Chain, and the amount that is made private. A standard swap is also listed on the NEAR Intents explorer. Confidential mode would keep only the swap private. **Private**: the balance and every payment after that. **Seen by the HushPot server and NEAR Intents**: the token, chain and amount of every quote, but not the owner's wallet.

Code: [`one-click.ts`](packages/infrastructure/src/private-bridge/one-click.ts), [`quote-desk.ts`](packages/infrastructure/src/private-bridge/quote-desk.ts), [`token-catalog.ts`](packages/infrastructure/src/private-bridge/token-catalog.ts), [`near-quotes.ts`](packages/infrastructure/src/private-bridge/near-quotes.ts), [`bridge-store.ts`](apps/web/src/shared/stores/bridge-store.ts).

---

## Architecture

### System Overview

```mermaid
flowchart LR
  O[Owner] -->|compose, approve| W[Web app and canvas]
  W -->|sealed strategy, encrypted limits and pot| H[HushPot contract on BSC testnet]
  W -->|one URL per flow| A[AI agent, any MCP client]
  A -->|preview, run, status| M[MCP server, holds no wallet key]
  M -->|reads the flow| H
  M -->|unsigned transaction| A
  A -->|sign_and_send| S[Local signer with the agent key]
  S -->|run| H
  H -->|private transfer| P[Recipients]
  H -->|private batch| B[Swap and Earn batchers]
  Z[Zama coprocessor and key service] --- H
  O -->|signature opens amounts| Z
```

Private Earn and Bridge are not in this picture. They are separate cards that the owner signs, outside the flow and the MCP server. Bridge asks for its quotes through the HushPot server, and adds to the owner's private balance, which can then fill a pot.

### One Run, End to End

```mermaid
sequenceDiagram
    participant O as Owner
    participant A as AI agent
    participant M as MCP server
    participant S as Local signer
    participant H as HushPot contract

    O->>H: publish the sealed strategy with encrypted limits, fill the pot
    O->>H: approve the next run
    A->>M: preview
    M-->>A: steps, wallets, which amounts to enter
    A->>M: run(recipients, bill)
    M->>M: encrypt the bill for the agent wallet
    M-->>A: unsigned transaction
    A->>S: sign_and_send
    S->>S: check contract, network and function
    S->>H: run
    Note over H: check the strategy, compare encrypted amounts, pay or pay 0
    A->>M: status
    M-->>A: finished, not how much was paid
    O->>H: open the receipt with a signature
```

### Code layers

Dependencies point inward only.

| Layer | Folder | Holds |
| --- | --- | --- |
| Domain | [`packages/domain`](packages/domain) | Flows, runs, money and visibility rules. No dependencies |
| Application | [`packages/application`](packages/application) | Use cases and the ports they need |
| Infrastructure | [`packages/infrastructure`](packages/infrastructure) | Chain, wallet, Zama, Privacy Pools, NEAR Intents and MCP adapters |
| Presentation | [`apps/web`](apps/web) | Pages, canvas, MCP route and wiring |
| Contracts | [`packages/contracts`](packages/contracts) | Solidity contracts, tests and deployment |
| Signer | [`packages/agent-signer`](packages/agent-signer) | The local MCP server that holds the agent wallet |

---

## How It Works

### Owner Flow

```
Get test USDC → Make it private → Pick a template → Simulate → Export MCP → Approve each run → Open the receipt
```

1. **Fund**: open your profile, get test USDC and make it private. Or bring a token in from another chain with Bridge.
2. **Compose**: lock a wallet for each step, then set an amount or a cap.
3. **Export**: publish the flow and fill its pot. The MCP URL appears.
4. **Approve**: one approval covers one run.
5. **Check**: open the receipt, withdraw what is left, or revoke the flow.

### Agent Flow

```
preview → run → sign_and_send → status
```

The MCP server never signs or sends. It returns an unsigned transaction, and the signer on your computer accepts only a HushPot run on the right network.

### How a strategy stays private

```
You draw a strategy → sealed with a random key in your browser → stored with a fingerprint → checked and followed at the first run
```

- The contract stores an AES-GCM ciphertext of the strategy and its `keccak256` fingerprint, with a secret salt so nobody can guess it.
- The key is stored as a Zama `euint256`. The owner can open it on any device with one free signature, and the accountant after the first run.
- The MCP URL carries the key, so the server stays without a database. Whoever has the URL can read the steps, but cannot move money or read a private amount.
- Every flow stores five encrypted limits, so the number of steps does not show.

The first run makes the wallets, order, rules and schedule public, because the contract has to follow them and token transfers record who was paid. The owner's wallet and the times of publishing, funding and approving are public from the start.

### How an amount stays private

```
You type 1,200 → encrypted in your browser → stored as a handle → compared and moved while encrypted → opened by your signature
```

Bills that the agent enters are different: the agent, its AI provider and the HushPot server see them. Fixed amounts and caps never pass through any of them.

---

## Who can see what

| | Public | AI agent | Recipient | Accountant | Owner |
| --- | --- | --- | --- | --- | --- |
| A strategy that has not run | No | Yes | No | No | Yes |
| Wallets and timing of a run | Yes | Yes | Yes | Yes | Yes |
| Amount when USDC is made private | Yes | Yes | Yes | Yes | Yes |
| Fixed payments | No | No | Their own | Yes | Yes |
| Bills the agent enters | No | Yes | Their own | Yes | Yes |
| Caps and the pot | No | No | No | No | Yes |
| Which step paid 0 | No | No | Their own | Yes | Yes |

- The first run makes a strategy public: wallets, order, rules and schedule. Amounts stay encrypted.
- An accountant's access to past payments cannot be taken back.
- Swap and Earn settle in batches with a public total. A batch with one person in it reveals that person's amount.

---

## Setup

Requirements: Node.js 22, pnpm 10 and [Foundry](https://getfoundry.sh) for the contracts.

### Web App

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000. No settings are needed: the app uses the contracts on BSC testnet. You need a browser wallet with a little [test BNB](https://www.bnbchain.org/en/testnet-faucet).

### Connect an AI agent

1. Create the agent wallet. The key stays in `~/.hushpot/agent-key`, and only the address is printed.

   ```bash
   node packages/agent-signer/bin/hushpot-signer.mjs create
   ```

2. Use that address as the agent wallet of your flow, and send it a little test BNB for fees.
3. Add the flow's MCP URL and the signer to your AI client:

   ```json
   {
     "mcpServers": {
       "hushpot-flow-2": { "type": "http", "url": "https://hushpot-privacy.vercel.app/api/mcp/2/<key>" },
       "hushpot-signer": { "command": "node", "args": ["<path to repo>/packages/agent-signer/bin/hushpot-signer.mjs"] }
     }
   }
   ```

   Copy the full URL from the flow page. It opens your private strategy, so give it only to your agent.

4. Approve the next run in the app, then ask your agent to run the flow.

### Private Earn on a simulated mainnet

Privacy Pools has no BSC testnet, so this runs on a local copy of BNB mainnet:

```bash
pnpm mainnet:simulate
```

Then add the **Private Earn** card on the [canvas](https://hushpot-privacy.vercel.app/flows/new). Real here: the deployed Privacy Pools and Aave contracts, the proofs, and the ceremony circuit files, checked against their published hashes. Simulated: the USDT, the deposit review, the relayer and the passing of time. The test wallet lives in your browser. Never send it real money.

### Bridge

Nothing to set up. Add the **Bridge** card on the [canvas](https://hushpot-privacy.vercel.app/flows/new), choose a token and an amount, then **Get a live quote**. **Bring it in as cUSDC** needs your wallet on BSC testnet with a little test BNB.

### Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | The site on port 3000 |
| `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` | Checks and production build. `pnpm test` needs Foundry |
| `pnpm mainnet:simulate` | Local copy of BNB mainnet for Private Earn |
| `pnpm --filter @hushpot/infrastructure test:private-earn` | Deposit, review, yield and withdrawal against that copy |
| `pnpm --filter @hushpot/infrastructure test:private-bridge` | The live token list, live standard quotes, and the confidential mode against a stand-in for the API |
| `pnpm --filter @hushpot/contracts testnet:check` | Dry run of the deployment. Sends nothing |
| `pnpm --filter @hushpot/infrastructure testnet:deploy` | Deploys from your browser wallet, without a private key in a file |

Contract tests, a local test chain and deployment: [packages/contracts](packages/contracts/README.md).

### Environment Variables

All are optional.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_HUSHPOT_DEPLOYMENT` | JSON with other contract addresses, for example of a local node |
| `NEXT_PUBLIC_SIMULATED_MAINNET_RPC` | Address of the simulated mainnet. Default `http://127.0.0.1:8556` |
| `BNB_ARCHIVE_RPC`, `BNB_FORK_BLOCK` | Archive node and block that `pnpm mainnet:simulate` copies |
| `NEAR_INTENTS_API_KEY` | Partner key for NEAR Intents. Read only by the server. Switches Bridge to confidential quotes |

### CI/CD

Husky runs lint and type checks before each commit. GitHub Actions runs lint, type checks and a production build on every pull request and push to `main`.

---

## Contract Addresses (BSC testnet)

| Contract | Address |
| --- | --- |
| HushPot | [`0xbf3d52f50db15e30e3f17d9acc821211fef75b61`](https://testnet.bscscan.com/address/0xbf3d52f50db15e30e3f17d9acc821211fef75b61) |
| Swap batcher | [`0x415958db4ab20d58fedbfa69847a42f5ac7698a2`](https://testnet.bscscan.com/address/0x415958db4ab20d58fedbfa69847a42f5ac7698a2) |
| Private BNB (cBNB) | [`0x7c3ac030c77bdd4037592c8e6072603a28bc21b0`](https://testnet.bscscan.com/address/0x7c3ac030c77bdd4037592c8e6072603a28bc21b0) |
| Earn batcher | [`0x3273ef8713a13c726bdff95c9497000f023c1300`](https://testnet.bscscan.com/address/0x3273ef8713a13c726bdff95c9497000f023c1300) |
| Private vault share | [`0x84c836b5b5310dfc76651d37e6c53a17e5062393`](https://testnet.bscscan.com/address/0x84c836b5b5310dfc76651d37e6c53a17e5062393) |
| Test vault | [`0xf5c05efa1e88654070ebada2613fc4206f3ececd`](https://testnet.bscscan.com/address/0xf5c05efa1e88654070ebada2613fc4206f3ececd) |
| Private USDC (cUSDCMock, by Zama) | [`0xbD875FBC6048461f703691793049Da082CeF9e78`](https://testnet.bscscan.com/address/0xbD875FBC6048461f703691793049Da082CeF9e78) |

---

## Evidence

### On BSC testnet

The first three rows used the first version of the contract, which encrypted amounts but did not seal strategies yet. The others use the current one.

| Date (UTC) | Step | Transaction |
| --- | --- | --- |
| 30 December 2026 | HushPot contract deployed | [`0x46aa158a…bcb233`](https://testnet.bscscan.com/tx/0x46aa158ade0c28b264d402ee6eed520492ef98cc1f732e526d76a5dff5bcb233) |
| 30 December 2026 | The pot of flow 1 is filled with an encrypted amount | [`0x495ba415…4417a`](https://testnet.bscscan.com/tx/0x495ba41538bfd83b36340c6f933b713eae1201b5e137db1feabaf69bb1d4417a) |
| 31 December 2026, 03:21 | Claude Code runs flow 2 through MCP and the local signer | [`0x83998a50…a8812`](https://testnet.bscscan.com/tx/0x83998a50fbfe4cc6f36b32992d422649f6158487e809a9b000a341456a0a8812) |
| 31 December 2026, 08:25 | HushPot contract with private strategies deployed | [`0xe4674580…4ea14d7f`](https://testnet.bscscan.com/tx/0xe46745800d8c3329f6cd731515a3f014082148b2ff4b465829f718438ea14d7f) |
| 31 December 2026, 08:39 | A sealed strategy is published and its pot filled, in one MetaMask confirmation | [`0xbaf9b6fd…fe3b1`](https://testnet.bscscan.com/tx/0xbaf9b6fdfd64ae83371d433b4bc49874a771a867eab63ba8a94ff9a8210fe3b1) |
| 31 December 2026, 08:43 | The owner approves one run | [`0x67df2354…e4a2a`](https://testnet.bscscan.com/tx/0x67df23545624f868490a9b9d9db00d852a76c14b9879dd9760e3e0a4e41a4e2a) |
| 31 December 2026, 08:44 | The agent runs that strategy through MCP and the local signer | [`0x511de338…d314e`](https://testnet.bscscan.com/tx/0x511de338e84fe418f4e062912527ff0b7d2589e39365f0fa3da1c5cacbed314e) |

The published transaction names no recipient and no agent wallet. Before the approval, and for a swapped recipient or a second run, the agent was refused. The receipt showed both payments in full.

In the earlier run of flow 2 the agent entered a bill of 401, one above the cap. Nothing it received showed the salary, the cap or the result. A second run in the same period was refused.

### Rules enforced by the contract

Each one has a test in [`HushPot.t.sol`](packages/contracts/test/HushPot.t.sol) or [`Routes.t.sol`](packages/contracts/test/Routes.t.sol):

| Attempt | Result |
| --- | --- |
| A bill exactly at the cap | Paid in full |
| A bill one unit above the cap | Pays 0, and the other steps are still paid |
| A pot that is too small | Skips only the steps it cannot cover |
| A different recipient, step, rule or date | The whole run is cancelled |
| Somebody reads the contract before the first run | No wallet of the strategy appears in its storage or events |
| A run without approval, or too early | Refused |
| The agent tries to approve, withdraw or revoke | Refused |
| Money sent to somebody else's flow | Refused |
| A failed swap | The money goes back to the flow's owner |

---

## What is real and what is not

| Part | Status |
| --- | --- |
| Sealed strategies, limits, pots, payments and receipts | Real encrypted transactions on BSC testnet |
| USDC and BNB | Test tokens without value |
| Pay by an AI agent | Done on BSC testnet |
| Swap | PancakeSwap V2 test pool. Tested on a local chain, not yet run by an agent on testnet |
| Earn inside a flow | Test vault with simulated yield |
| Private Earn | Real contracts and proofs on a local copy of BNB mainnet. No mainnet deposit yet |
| Bridge | Live standard quote from NEAR Intents. The arrival is simulated with test USDC, which then really becomes cUSDC on BSC testnet. No money has crossed chains |
| Confidential mode of Bridge | Built, but switched off until NEAR gives us partner access. Not tested with a real key |
| Privacy | Strategies are sealed until their first run, and amounts stay encrypted. Wallets and timing of a run are public, so HushPot is private, not anonymous |

---

## Roadmap

Not built yet:

- Private Earn on BNB mainnet, with the owner's own wallet.
- Confidential quotes in Bridge, as soon as we have a NEAR Intents partner key.
- A real arrival from another chain through NEAR Intents, once private USDC and HushPot run on BNB mainnet.
- Source code verified on BscScan, and an audit.
- An automatic keeper that settles Swap and Earn batches.

---

## Checklist

- [x] Encrypted limits, pot and payments on BSC testnet
- [x] Private strategies, sealed until the first run
- [x] Canvas, private templates, dry run and guardrails
- [x] One MCP server and `SKILL.md` per flow
- [x] Local signer that only runs flows
- [x] A run started by a real AI client on BSC testnet
- [x] Receipts for owner, accountant, agent and public
- [x] Private Earn with the Privacy Pools v2 SDK on a simulated mainnet
- [x] Bridge card with live quotes from NEAR Intents and a simulated arrival as cUSDC
- [x] Guided tour from the Profile page to the receipt
- [x] Live demo on Vercel
- [x] Docs with clips, search and raw Markdown
- [x] [Demo video](https://youtu.be/Z_x4diVsh7k) and [pitch video](https://youtu.be/6-9YLHOMWok)

---

## Hackathon Submission

| | |
| --- | --- |
| **Event** | [BNB Privacy Hackathon](https://www.hackquest.io/hackathons/BNB-Privacy-Hackathon) |
| **Idea** | Private stablecoin orchestration strategies for AI agents |
| **Built on** | Zama FHEVM and ERC-7984, Privacy Pools v2, NEAR Intents, Model Context Protocol |
| **Network** | BSC testnet, and a local copy of BNB mainnet for Private Earn |
| **Live demo** | <https://hushpot-privacy.vercel.app> |
| **Demo video** | <https://youtu.be/Z_x4diVsh7k> |
| **Pitch video** | <https://youtu.be/6-9YLHOMWok> |

---

## License

The Solidity contracts are marked MIT in their headers. The Privacy Pools SDK depends on `snarkjs` and `circomlibjs`, which are GPL-3.0. The token and chain logos of the Bridge card come from [web3icons](https://github.com/0xa3k5/web3icons), marked MIT. The logos are trademarks of their owners.
