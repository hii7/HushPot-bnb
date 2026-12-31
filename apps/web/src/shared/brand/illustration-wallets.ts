import type { Address } from "@hushpot/domain";

export const ILLUSTRATION_WALLETS = {
  owner: "0x8f3a5c1e7b2d4960a1c3e5f7092b4d6e8f0a21bc",
  agent: "0x41d7e9b3c5a70f2e8d6b4c1a3957e0f2d4b68ac1",
  accountant: "0xc02e4a6f8b1d3957e0a2c4d6f8193b5d7e9f0a34",
  budi: "0x2b9d4f6183a5c7e90f1b3d5a7c9e1f3b5d7a8e60",
  sari: "0x7e1c3a5d9f0b2468ace13579bdf02468ace1357f",
  joko: "0x95f0d2b4a6c8e1375913bd57f9e1c3a5b7d90e2c",
  supplier: "0xd46a8c0e2f4b6d8193a5c7e9f1b3d5f7a9c0b1e8",
} as const satisfies Record<string, Address>;
