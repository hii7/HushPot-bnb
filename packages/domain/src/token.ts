export type TokenSymbol = "USDC" | "cUSDC" | "cBNB";

export type Token = {
  symbol: TokenSymbol;
  name: string;
  decimals: number;
  confidential: boolean;
};

export const TOKENS: Record<TokenSymbol, Token> = {
  USDC: { symbol: "USDC", name: "Test USDC", decimals: 6, confidential: false },
  cUSDC: { symbol: "cUSDC", name: "Private USDC", decimals: 6, confidential: true },
  cBNB: { symbol: "cBNB", name: "Private BNB", decimals: 6, confidential: true },
};
