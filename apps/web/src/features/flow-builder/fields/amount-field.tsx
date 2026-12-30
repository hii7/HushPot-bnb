import { formatAmount, parseAmount } from "@hushpot/domain";
import type { ReactNode } from "react";
import { TokenLogo } from "@/shared/brand/token-logo";
import { TextField } from "@/shared/ui/field";
import { useParsedText } from "./use-parsed-text";

type AmountFieldProps = {
  label: string;
  value: bigint;
  onChange: (value: bigint) => void;
  hint?: ReactNode;
  error?: string;
};

const readAmount = (text: string) => parseAmount(text, "cUSDC") ?? 0n;
const writeAmount = (value: bigint) => (value > 0n ? formatAmount(value, "cUSDC") : "");

export function AmountField({ label, value, onChange, hint, error }: AmountFieldProps) {
  const [text, setText] = useParsedText({ value, read: readAmount, write: writeAmount, onChange });
  const unreadable = text.trim() !== "" && parseAmount(text, "cUSDC") === null;
  return (
    <TextField
      label={label}
      value={text}
      onChange={(event) => setText(event.target.value)}
      inputMode="decimal"
      placeholder="0.00"
      suffix="cUSDC"
      leading={<TokenLogo token="cUSDC" size={20} />}
      hint={hint}
      error={unreadable ? "Use digits only, with up to 6 decimals" : error}
    />
  );
}
