"use client";

import type { BridgeToken } from "@hushpot/application";
import { useState } from "react";
import { PickerField } from "@/shared/ui/field";
import { CoinLogo } from "./coin-logo";
import { TokenDialog } from "./token-dialog";

type TokenPickerProps = {
  tokens: readonly BridgeToken[] | null;
  value: BridgeToken | null;
  readOnly: boolean;
  error?: string;
  onChange: (token: BridgeToken) => void;
};

export function TokenPicker({ tokens, value, readOnly, error, onChange }: TokenPickerProps) {
  const [open, setOpen] = useState(false);

  function pick(token: BridgeToken) {
    onChange(token);
    setOpen(false);
  }

  return (
    <>
      <PickerField
        label="Token and chain"
        leading={value ? <CoinLogo token={value} /> : undefined}
        disabled={readOnly}
        error={error}
        onClick={() => setOpen(true)}
      >
        {value ? `${value.symbol} on ${value.chain}` : <span className="text-faint">Choose a token</span>}
      </PickerField>
      {open && <TokenDialog tokens={tokens} value={value} onPick={pick} onClose={() => setOpen(false)} />}
    </>
  );
}
