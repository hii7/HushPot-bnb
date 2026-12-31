const AMOUNT_PATTERN = /^(\d+|\d{1,3}(,\d{3})+)(\.\d+)?$/;

export function parseUnits(input: string, decimals: number): bigint | null {
  const value = input.trim();
  if (!AMOUNT_PATTERN.test(value)) return null;
  const [whole = "0", fraction = ""] = value.replaceAll(",", "").split(".");
  if (fraction.length > decimals) return null;
  return BigInt(whole + fraction.padEnd(decimals, "0"));
}

export function formatUnits(units: bigint, decimals: number): string {
  const digits = units.toString().padStart(decimals + 1, "0");
  const whole = digits.slice(0, digits.length - decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const fraction = digits.slice(digits.length - decimals).replace(/0+$/, "");
  return fraction ? `${whole}.${fraction}` : whole;
}
