Private Earn deposits idle USDT into Aave through [Privacy Pools v2](https://docs.privacypools.com) and withdraws it to any wallet, without pointing back to your deposit.

![Depositing, earning and withdrawing from the Private Earn card](private-earn)

It is a card on the [canvas](/flows/new), next to Pay, Swap and Earn. It is not a step of the flow: you sign it yourself, and your agent has no access.

> Private Earn runs on a simulated mainnet for now. There is no version with real money yet. See [Simulated mainnet](/docs/private-earn/simulated-mainnet).

## How it works

1. **Deposit.** Your USDT becomes a share of an Aave position and enters the pool with a proof made on your device. The minimum is 11 USDT.
2. **Review.** Privacy Pools screens every deposit before it can leave. On mainnet this often takes under an hour, but it can take 7 days.
3. **Earn.** The share grows with Aave's interest.
4. **Withdraw.** A relayer sends USDT to the wallet you choose, so your deposit wallet does not appear.

## What is public

- **Public**: the wallet and amount of your deposit, and the wallet and amount of the withdrawal.
- **Private**: which deposit a withdrawal came from.

A withdrawal of an unusual amount soon after a deposit can still give you away. The more people use the pool, the harder it is to guess.
