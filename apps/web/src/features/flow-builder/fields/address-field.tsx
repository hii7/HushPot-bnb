import { isAddress, type Address } from "@hushpot/domain";
import type { ReactNode } from "react";
import { TextField } from "@/shared/ui/field";
import { WalletEmblem } from "../nodes/emblems";
import { useParsedText } from "./use-parsed-text";

type AddressFieldProps = {
  label: string;
  value: Address | null;
  onChange: (value: Address | null) => void;
  hint?: ReactNode;
  name?: string;
};

function readAddress(text: string): Address | null {
  const candidate = text.trim();
  return isAddress(candidate) ? candidate : null;
}

export function AddressField({ label, value, onChange, hint, name }: AddressFieldProps) {
  const [text, setText] = useParsedText({ value, read: readAddress, write: (address) => address ?? "", onChange });
  const unreadable = text.trim() !== "" && readAddress(text) === null;
  return (
    <TextField
        label={label}
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="0x…"
        spellCheck={false}
        leading={<WalletEmblem address={value} name={name} size={22} />}
        className="font-mono"
        hint={hint}
        error={unreadable ? "Paste the full address: 0x and 40 characters" : undefined}
    />
  );
}
