All contracts are on BSC testnet, chain 97. They are not audited, and their source is not verified on BscScan yet.

## Addresses

| Contract | Address |
| --- | --- |
| HushPot | [`0xbf3d52f50db15e30e3f17d9acc821211fef75b61`](https://testnet.bscscan.com/address/0xbf3d52f50db15e30e3f17d9acc821211fef75b61) |
| Swap batcher | [`0x415958db4ab20d58fedbfa69847a42f5ac7698a2`](https://testnet.bscscan.com/address/0x415958db4ab20d58fedbfa69847a42f5ac7698a2) |
| Private BNB | [`0x7c3ac030c77bdd4037592c8e6072603a28bc21b0`](https://testnet.bscscan.com/address/0x7c3ac030c77bdd4037592c8e6072603a28bc21b0) |
| Earn batcher | [`0x3273ef8713a13c726bdff95c9497000f023c1300`](https://testnet.bscscan.com/address/0x3273ef8713a13c726bdff95c9497000f023c1300) |
| Private vault share | [`0x84c836b5b5310dfc76651d37e6c53a17e5062393`](https://testnet.bscscan.com/address/0x84c836b5b5310dfc76651d37e6c53a17e5062393) |
| Test vault | [`0xf5c05efa1e88654070ebada2613fc4206f3ececd`](https://testnet.bscscan.com/address/0xf5c05efa1e88654070ebada2613fc4206f3ececd) |
| Private USDC, by Zama | [`0xbD875FBC6048461f703691793049Da082CeF9e78`](https://testnet.bscscan.com/address/0xbD875FBC6048461f703691793049Da082CeF9e78) |

## Who can call what

| Action | Owner | Agent wallet | Anyone else |
| --- | --- | --- | --- |
| Run an approved flow | Yes | Yes | No |
| Approve the next run | Yes | No | No |
| Add money to the pot | Yes | No | No |
| Withdraw or revoke | Yes | No | No |
| Read an encrypted amount | Yes | No | Recipients and the accountant, for payments |

## A sealed strategy on testnet

On 31 December 2026 a sealed strategy was published and run on BSC testnet:

- **Published**, with its pot filled in the same transaction: [`0xbaf9b6fd…fe3b1`](https://testnet.bscscan.com/tx/0xbaf9b6fdfd64ae83371d433b4bc49874a771a867eab63ba8a94ff9a8210fe3b1). It names no recipient and no agent wallet.
- **Run by an AI agent** through its MCP server: [`0x511de338…d314e`](https://testnet.bscscan.com/tx/0x511de338e84fe418f4e062912527ff0b7d2589e39365f0fa3da1c5cacbed314e). From here on the wallets are public, and the amounts are not.
