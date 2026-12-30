import { CalendarXIcon, RepeatIcon, UserIcon } from "@phosphor-icons/react";
import type { Flow } from "@hushpot/domain";
import type { ReactNode } from "react";
import { formatDate } from "@/shared/lib/format-date";
import { Panel } from "../ui/panel";
import { WalletLine } from "../ui/wallet-line";

function describeInterval(days: number): string {
  if (days === 0) return "Any time after you approve";
  return days === 1 ? "Once a day" : `Once every ${days} days`;
}

function Rule({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <span className="flex items-center gap-3">
      <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-seal-soft text-seal">
        {icon}
      </span>
      <span className="grid">
        <span className="text-sm">{value}</span>
        <span className="text-xs text-slate">{label}</span>
      </span>
    </span>
  );
}

export function AccessPanel({ flow }: { flow: Flow }) {
  return (
    <Panel title="Access and timing" note="Set when you published. They cannot be changed.">
      <ul className="grid gap-5 sm:max-lg:grid-cols-2">
        <li>
          <WalletLine address={flow.agent} title="Your agent" />
        </li>
        <li>
          {flow.accountant ? (
            <WalletLine address={flow.accountant} title="Your accountant" />
          ) : (
            <Rule icon={<UserIcon size={18} />} label="Accountant" value="None added" />
          )}
        </li>
        <li>
          <Rule icon={<RepeatIcon size={18} />} label="How often it can run" value={describeInterval(flow.intervalDays)} />
        </li>
        <li>
          <Rule icon={<CalendarXIcon size={18} />} label="Ends" value={formatDate(flow.expiresAt)} />
        </li>
      </ul>
    </Panel>
  );
}
