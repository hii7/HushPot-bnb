Every flow has its own MCP server. Any MCP client that supports HTTP servers can use it.

![An AI agent running a flow through its MCP server](agent)

The clip is a shortened replay of a real run on BSC testnet, with the previous version of the contract. [See the transaction](https://testnet.bscscan.com/tx/0x83998a50fbfe4cc6f36b32992d422649f6158487e809a9b000a341456a0a8812).

## Claude Code

Copy the full URL from the flow page. It ends with a key that opens your private strategy:

```bash
claude mcp add --transport http hushpot-flow-2 https://hushpot-privacy.vercel.app/api/mcp/2/<key>
```

## Cursor, OpenCode and Windsurf

Open [Connect AI](/connect), pick your flow and your client, and copy the config. A typical config looks like this:

```json
{
  "mcpServers": {
    "hushpot-flow-2": {
      "type": "http",
      "url": "https://hushpot-privacy.vercel.app/api/mcp/2/<key>"
    }
  }
}
```

> Treat the URL like a password. Whoever has it can read your steps and recipients, but cannot move money or read a private amount.

## Add the signer

The MCP server never signs anything. To send runs, your agent also needs the [local signer](/docs/agents/signer), which holds the agent wallet on your computer.

## Ask your agent

> Run this month's HushPot payment flow. The supplier's bill is 60 cUSDC. Preview it first, then run it once.

A good agent previews the plan, runs it, checks the status and sends you the receipt link. If the run is not approved yet, it gives you a link to approve it.

## Give your agent the instructions

Add `/SKILL.md` to the end of the MCP URL to get a readable guide for your agent. It lists the steps, the wallets and the rules, without any private amount.
