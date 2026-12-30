import type { Flow, Run } from "@hushpot/domain";
import { STARTERS } from "../copy/starters";
import { WalletLine } from "../ui/wallet-line";

const receiptTimeFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZoneName: "short",
});

export function formatReceiptTime(timestamp: number): string {
  return receiptTimeFormat.format(timestamp);
}

export function ReceiptFacts({ flow, run }: { flow: Flow; run: Run }) {
  return (
    <dl className="grid gap-5 sm:grid-cols-2">
      <div className="grid gap-2">
        <dt className="text-xs text-slate">Paid from</dt>
        <dd>
          <WalletLine address={flow.owner} title={`${flow.name} pot`} />
        </dd>
      </div>
      <div className="grid gap-2">
        <dt className="text-xs text-slate">Started by</dt>
        <dd>
          <WalletLine address={flow[run.startedBy]} title={STARTERS[run.startedBy]} />
        </dd>
      </div>
    </dl>
  );
}
