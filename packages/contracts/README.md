# HushPot contracts

| Contract | Job |
|---|---|
| `HushPot` | Holds every flow: its sealed strategy, encrypted limits and encrypted pot. Runs a flow after the owner approves it. |
| `SwapBatcher`, `EarnBatcher` | Pool private USDC from several runs, then swap it or deposit it. Results go to the flow owner. |
| `ConfidentialWrapper` | Private version of an ordinary token, used for test BNB and vault shares. |
| `SimulatedYieldVault` | Test vault. Its yield is simulated by minting test USDC. |

Not audited. BSC testnet only.

## Test

```bash
pnpm install
forge test
LIVE_TOKEN=true forge test --match-contract LiveToken
```

The second command runs a payroll against the real cUSDCMock on a local copy of BSC testnet. It takes one to two minutes and spends nothing.

## Local node

```bash
anvil
./local-stack.sh > deployment.json
```

This installs Zama's cleartext stack and deploys HushPot with test tokens. The output is one line of JSON. Pass it to the app and the agent signer as `NEXT_PUBLIC_HUSHPOT_DEPLOYMENT`. Values are not encrypted on a local node.

## Deploy to BSC testnet

You need a browser wallet with a little test BNB from https://www.bnbchain.org/en/testnet-faucet. The deployment costs about 0.01 test BNB.

Dry run, sends nothing:

```bash
pnpm --filter @hushpot/contracts testnet:check
```

Deploy. This prints a local page. Open it in the browser that has your wallet, connect, and confirm up to six transactions. If you stop halfway, run it again and it continues. Never put a private key in a command or a file.

```bash
pnpm --filter @hushpot/infrastructure testnet:deploy
```

The addresses are saved to `packages/infrastructure/src/bsc-testnet.json`, and the app and the MCP server read them from there. Restart the app afterwards.

## Verify on BscScan

Create a free Etherscan API key. It also covers BscScan.

```bash
export ETHERSCAN_API_KEY=...
forge verify-contract <hushPot address> src/HushPot.sol:HushPot --chain 97 --watch \
  --constructor-args $(cast abi-encode "f(address)" 0xbD875FBC6048461f703691793049Da082CeF9e78)
```

## Limits

- A strategy is stored encrypted, so the contract checks its steps when it runs, not when it is published. A strategy it refuses never runs, and the owner can withdraw the pot.
- A flow has 1 to 5 steps, and at most 2 of them can be Swap or Earn. Steps plus Swap and Earn steps cannot exceed 6. Heavier flows would pass Zama's limit for one transaction.
- A batch with one person in it reveals that person's amount, because the batch total is public.
- After a change to a contract, run `forge build` and then `pnpm --filter @hushpot/infrastructure abi`.
