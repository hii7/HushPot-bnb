import clsx from "clsx";
import { BrandLogo } from "@/shared/brand/brand-logo";
import { AGENT_BRANDS, type BrandName } from "@/shared/brand/brands";
import { clientName } from "./client-setup";

type ClientSwitchProps = { value: BrandName; onChange: (client: BrandName) => void };

export function ClientSwitch({ value, onChange }: ClientSwitchProps) {
  return (
    <fieldset>
      <legend className="pb-1.5 text-sm">Your AI client</legend>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {AGENT_BRANDS.map((client) => (
          <label
            key={client}
            className={clsx(
              "flex cursor-pointer items-center gap-2.5 rounded-panel p-3 text-sm transition-colors sm:flex-col sm:gap-2 sm:py-4",
              "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-seal",
              client === value ? "bg-seal-soft ring-2 ring-seal ring-inset" : "bg-mist hover:bg-line",
            )}
          >
            <input
              type="radio"
              name="ai-client"
              value={client}
              checked={client === value}
              onChange={() => onChange(client)}
              className="sr-only"
            />
            <BrandLogo name={client} size={40} />
            {clientName(client)}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
