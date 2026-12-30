import { isAddress, type Address } from "@hushpot/domain";
import { previewAccounts } from "@/composition/preview-accounts";
import { AddressField, type AddressSuggestion } from "./address-field";

export const NO_RECIPIENT: Address = "0x";

const PREVIEW_RECIPIENTS: readonly AddressSuggestion[] = [
  { address: previewAccounts.budi, name: "Budi (preview)" },
  { address: previewAccounts.sari, name: "Sari (preview)" },
  { address: previewAccounts.joko, name: "Joko (preview)" },
  { address: previewAccounts.supplier, name: "Cable Store (preview)" },
];

type RecipientFieldProps = { name: string; value: Address; onChange: (value: Address) => void };

export function RecipientField({ name, value, onChange }: RecipientFieldProps) {
  return (
    <AddressField
      label="Recipient address"
      name={name}
      value={isAddress(value) ? value : null}
      onChange={(address) => onChange(address ?? NO_RECIPIENT)}
      suggestions={PREVIEW_RECIPIENTS}
      hint="Locked once published. Addresses are always public."
    />
  );
}
