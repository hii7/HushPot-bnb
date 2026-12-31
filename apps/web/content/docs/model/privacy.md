HushPot seals your strategy until its first run, and keeps your amounts encrypted after it. Who was paid, and when, becomes public with a run.

## Who can read each part

| | Public | AI agent | Recipient | Accountant | Owner |
| --- | --- | --- | --- | --- | --- |
| A strategy that has not run | No | Yes | No | No | Yes |
| Wallets and timing of a run | Yes | Yes | Yes | Yes | Yes |
| Amount when USDC is made private | Yes | Yes | Yes | Yes | Yes |
| Fixed payments | No | No | Their own | Yes | Yes |
| Bills the agent enters | No | Yes | Their own | Yes | Yes |
| Caps and the pot | No | No | No | No | Yes |
| Which step paid 0 | No | No | Their own | Yes | Yes |

## How a strategy stays private

Your browser encrypts the wallets, steps, rules and schedule before you publish. The contract keeps only the encrypted copy and a fingerprint to check it. The first run makes the strategy public, because the contract has to follow it. See [Private strategies](/docs/model/strategies).

## How amounts stay private

Your browser encrypts each amount with [Zama](https://docs.zama.org/protocol) before anything is sent. The contract compares and moves the encrypted values without opening them. To read an amount, the owner signs a free message. One signature covers 30 days.

## What to keep in mind

- **Your MCP URL opens your strategy.** Give it only to your agent. It cannot move money.
- **Bills are not hidden from your agent.** A bill typed into a chat is seen by your agent, its AI provider and the HushPot server. Fixed amounts and caps never pass through any of them.
- **An accountant keeps access.** Payments an accountant can read stay readable, even after you revoke the flow.
- **Swap and Earn show batch totals.** If only one person is in a batch, the total reveals their amount.
- **Converting is public.** The amount you make private can be read by anyone. Convert more than you plan to pay.
- **Bridge is public until the money is private.** The deposit on the other chain, the arrival and the amount you convert can be read by anyone. After that, your balance and payments are encrypted. The HushPot server and NEAR Intents see the token, chain and amount of each quote. See [Bridge with NEAR Intents](/docs/bridge/overview).
