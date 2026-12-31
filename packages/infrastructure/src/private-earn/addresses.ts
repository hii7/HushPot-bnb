import type { DeploymentAddresses, YieldDeployment } from "@0xbow/privacy-pools-v2-sdk";

export const BNB_CHAIN_ID = 56;
export const POOL_START_BLOCK = 119_401_440n;
export const ASP_URL = "https://api-v2.0xbow.io";
export const ACCESS_ROUTER = "0x40a6bC296D87f71Ab31Ca3Bfb50513441fBD5160";
export const RELAYER = "0x9e2f1B234953F46c6091636290E9035618EA3C07";

export const POOL: DeploymentAddresses = {
  poolAddress: "0x0Eb42804BF897662aF851370eaeAdcDBEC1b97ed",
  entrypointAddress: "0xca1e072236D231130059eeA6Bfceb7F4e9a1F0C3",
  keystoreAddress: "0x6E463391c79b7e1A88eF26E0B023f9A6C9938a71",
  aspRegistryAddress: "0x259C0BEa1d783c202509BD3b2688d23b8AEf58B0",
  relaySwapsAddress: "0xd0395c08DD8eA7671a7A65bDca8E473e8E8260a8",
};

export const USDT_YIELD: YieldDeployment = {
  ppRouter: "0x9929Ad2Edc2E0B5D59C3f5b2910812D0c8b84E16",
  zap: "0xc0FBB5D5936a6f089C1B30Ff0Fd0BEAd27b9F766",
  ppUSDC: "0x6C17bE9c864254CA4b2d36223f31AdE94B4d64c2",
  ppUSDCDecimals: 18,
  underlying: "0x55d398326f99059fF775485246999027B3197955",
  underlyingDecimals: 18,
  underlyingSymbol: "USDT",
  apyLabel: "Aave",
};
