import { isAddress, type Address } from "@hushpot/domain";
import { AddressField } from "./address-field";

export const NO_RECIPIENT: Address = "0x";

type RecipientFieldProps = { name: string; value: Address; onChange: (value: Address) => void };

export function RecipientField({ name, value, onChange }: RecipientFieldProps) {
  return (
    <AddressField
      label="Recipient address"
      name={name}
      value={isAddress(value) ? value : null}
      onChange={(address) => onChange(address ?? NO_RECIPIENT)}
      hint="Locked once published. Addresses are always public."
    />
  );
}
