**Export MCP** publishes your flow, fills its pot and gives you an MCP server for your agent.

![Exporting a flow until the MCP server window opens](export)

## What happens

1. Your browser seals the strategy, and encrypts the amounts, the caps and the pot.
2. Your wallet may ask for one free signature, so HushPot can check that your private balance covers the pot.
3. You confirm the transaction in your wallet.
4. The **MCP server ready** window opens.

## One confirmation

In a wallet that supports batched transactions, such as MetaMask with a smart account, publishing and funding are one confirmation. Both succeed or neither does. MetaMask may offer to switch to a smart account the first time. Your address stays the same, and you can switch back.

If you decline, or your wallet does not support it, HushPot asks for each step separately.

## What you get

- The MCP URL of this flow. It opens your strategy, so give it only to your agent.
- A command for Claude Code and a config for other clients.
- The command to add the local signer.
- A `SKILL.md` that explains the flow to your agent.

You can open this window again from the flow page with **Show the MCP URL**.

> A published flow cannot be edited, only revoked. Check the recipients before you confirm.
