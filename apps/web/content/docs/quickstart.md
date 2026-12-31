You need a browser wallet such as MetaMask and a little test BNB for network fees. Test money is free, and nothing here has real value.

If you prefer to be shown around, choose **Take the tour**. It walks you from the Profile page to your first receipt.

## 1. Get test BNB

Open the [BNB Chain faucet](https://www.bnbchain.org/en/testnet-faucet) and request test BNB for your wallet. Publishing a flow costs far less than 0.01 test BNB.

## 2. Get test USDC and make it private

Open your [Profile](/profile) and connect your wallet. Choose **Get 10,000 test USDC**, then enter an amount and choose **Make private**.

![Getting test USDC, making part of it private and opening the private balance](profile)

The amount you convert is public. Convert more than one payroll adds up to, so nobody can work out the total.

**Or bring it in from another chain.** [Bridge](/docs/bridge/overview) quotes more than 150 tokens on 31 chains and gives you the result as private USDC. The quote is live, and the arrival is simulated with test USDC.

## 3. Compose a flow

Open [Templates](/templates) and choose **Use template**. On the canvas, add a wallet and an amount to each step, choose the agent wallet, and put money in the pot.

To try it quickly, open the list of things to fix in the top left corner and choose **Fill with test data**.

## 4. Simulate it

Choose **Simulate**. HushPot runs a dry run against the contract and shows each step, the money left in the pot, and the guardrails that will apply. Nothing is published.

## 5. Export the MCP server

Choose **Export MCP** and check the review. After you confirm in your wallet, a window opens with the MCP URL, the commands and a config you can copy.

![Exporting a flow until the MCP server window opens](export)

## 6. Connect and run

1. [Create an agent wallet](/docs/agents/signer) and send it a little test BNB.
2. [Add the MCP URL](/docs/agents/connect) and the signer to your AI client.
3. Choose **Approve next run** on the flow page.
4. Ask your agent to run the flow, then open the [receipt](/docs/model/receipts).

> Use the address of your agent wallet when you compose the flow. It is locked once you publish.
