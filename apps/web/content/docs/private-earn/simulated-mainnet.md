Privacy Pools has no version on BSC testnet. To use the real contracts without real money, HushPot can copy BNB mainnet to your computer.

## Start it

You need the HushPot code and [Foundry](https://getfoundry.sh). Run this in the HushPot folder:

```bash
pnpm mainnet:simulate
```

Then start the app with `pnpm dev`, open the [canvas](/flows/new), add the **Private Earn** card and choose **Open the simulation**. The hosted app cannot reach a simulation unless one runs on your computer.

## What is real and what is simulated

| Part | Status |
| --- | --- |
| Privacy Pools and Aave contracts | Real, copied from BNB mainnet |
| Proofs | Real, made in your browser |
| Circuit files | The official ones, checked against their published hashes |
| USDT | Test money. You start with 1,000 |
| Deposit review | Simulated with a button |
| Relayer | Simulated |
| Time | **Skip 30 days** moves the copy forward |

## Good to know

- The first deposit on a fresh copy can take a minute.
- The test wallet lives in your browser. Never send it real money.
- Set `BNB_ARCHIVE_RPC` to use your own archive node if the public one is slow.
