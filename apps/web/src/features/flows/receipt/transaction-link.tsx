import { ArrowUpRightIcon } from "@phosphor-icons/react";
import type { Run } from "@hushpot/domain";
import { NETWORK } from "@/composition/container";
import { NETWORK_NAME } from "../copy/network";
import { useTransaction } from "../hooks/use-runs";

export function TransactionLink({ run }: { run: Run }) {
  const hash = useTransaction(run);
  return (
    <>
      <p className="text-xs text-slate">Transaction on {NETWORK_NAME}</p>
      <p className="font-mono text-xs break-all">{hash ?? `In block ${run.blockNumber}`}</p>
      {hash && NETWORK.explorer && (
        <a
          href={`${NETWORK.explorer}/tx/${hash}`}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-10 w-fit items-center gap-1.5 text-seal underline-offset-4 hover:underline"
        >
          Check on BscScan
          <ArrowUpRightIcon size={14} aria-hidden="true" />
        </a>
      )}
    </>
  );
}
