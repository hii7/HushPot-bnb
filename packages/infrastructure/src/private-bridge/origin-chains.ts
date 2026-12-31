export type OriginChain = { name: string; placeholder: string };

export const EVM_PLACEHOLDER = "0x1111111111111111111111111111111111111111";
const SOLANA_PLACEHOLDER = "1nc1nerator11111111111111111111111111111111";
const LONG_HEX_PLACEHOLDER = `0x${"1".padStart(64, "0")}`;

export const ORIGIN_CHAINS = new Map<string, OriginChain>([
  ["eth", { name: "Ethereum", placeholder: EVM_PLACEHOLDER }],
  ["sol", { name: "Solana", placeholder: SOLANA_PLACEHOLDER }],
  ["btc", { name: "Bitcoin", placeholder: "bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4" }],
  ["base", { name: "Base", placeholder: EVM_PLACEHOLDER }],
  ["arb", { name: "Arbitrum", placeholder: EVM_PLACEHOLDER }],
  ["bsc", { name: "BNB Chain", placeholder: EVM_PLACEHOLDER }],
  ["op", { name: "Optimism", placeholder: EVM_PLACEHOLDER }],
  ["pol", { name: "Polygon", placeholder: EVM_PLACEHOLDER }],
  ["avax", { name: "Avalanche", placeholder: EVM_PLACEHOLDER }],
  ["tron", { name: "Tron", placeholder: "T9yD14Nj9j7xAB4dbGeiX9h8unkKHxuWwb" }],
  ["near", { name: "NEAR", placeholder: "0000000000000000000000000000000000000000000000000000000000000000" }],
  ["sui", { name: "Sui", placeholder: LONG_HEX_PLACEHOLDER }],
  ["aptos", { name: "Aptos", placeholder: LONG_HEX_PLACEHOLDER }],
  ["xrp", { name: "XRP Ledger", placeholder: "rrrrrrrrrrrrrrrrrrrrrhoLvTp" }],
  ["doge", { name: "Dogecoin", placeholder: "D596YFweJQuHY1BbjazZYmAbt8jJPbKehC" }],
  ["ltc", { name: "Litecoin", placeholder: "ltc1qw508d6qejxtdg4y5r3zarvary0c5xw7kgmn4n9" }],
  ["bch", { name: "Bitcoin Cash", placeholder: "bitcoincash:qpm2qsznhks23z7629mms6s4cwef74vcwvy22gdx6a" }],
  ["cardano", { name: "Cardano", placeholder: "addr1vx2fxv2umyhttkxyxp8x0dlpdt3k6cwng5pxj3jhsydzers66hrl8" }],
  ["zec", { name: "Zcash", placeholder: "t1Hsc1LR8yKnbbe3twRp88p6vFfC5t7DLbs" }],
  ["dash", { name: "Dash", placeholder: "XagqqFetxiDb9wbartKDrXgnqLah6SqX2S" }],
  ["gnosis", { name: "Gnosis", placeholder: EVM_PLACEHOLDER }],
  ["starknet", { name: "Starknet", placeholder: LONG_HEX_PLACEHOLDER }],
  ["monad", { name: "Monad", placeholder: EVM_PLACEHOLDER }],
  ["bera", { name: "Berachain", placeholder: EVM_PLACEHOLDER }],
  ["plasma", { name: "Plasma", placeholder: EVM_PLACEHOLDER }],
  ["xlayer", { name: "X Layer", placeholder: EVM_PLACEHOLDER }],
  ["hypercore", { name: "HyperCore", placeholder: EVM_PLACEHOLDER }],
  ["hood", { name: "Robinhood Chain", placeholder: EVM_PLACEHOLDER }],
  ["fogo", { name: "Fogo", placeholder: SOLANA_PLACEHOLDER }],
  ["aleo", { name: "Aleo", placeholder: "aleo1qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq3ljyzc" }],
  ["adi", { name: "ADI Chain", placeholder: EVM_PLACEHOLDER }],
]);
