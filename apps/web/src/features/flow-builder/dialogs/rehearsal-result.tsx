import { CheckCircleIcon, CircleNotchIcon, WalletIcon, XCircleIcon } from "@phosphor-icons/react";
import { PUBLISH_FAILURES } from "@/shared/copy/failures";
import type { Rehearsal } from "../use-rehearsal";

const WEI_PER_BNB = 1e18;

export function RehearsalResult({ rehearsal }: { rehearsal: Rehearsal }) {
  return (
    <p role="status" className="flex items-start gap-2 text-sm">
      {rehearsal.status === "running" && (
        <>
          <CircleNotchIcon size={20} aria-hidden="true" className="shrink-0 animate-spin text-seal" />
          Encrypting and testing on BSC testnet. This can take 20 seconds.
        </>
      )}
      {rehearsal.status === "passed" && (
        <>
          <CheckCircleIcon size={20} weight="fill" aria-hidden="true" className="shrink-0 text-ok" />
          Dry run OK on BSC testnet, fee about {(Number(rehearsal.fee) / WEI_PER_BNB).toFixed(5)} tBNB
        </>
      )}
      {rehearsal.status === "failed" && (
        <>
          <XCircleIcon size={20} weight="fill" aria-hidden="true" className="shrink-0 text-stop" />
          Dry run failed. {PUBLISH_FAILURES[rehearsal.failure].title}
        </>
      )}
      {rehearsal.status === "offline" && (
        <>
          <WalletIcon size={20} aria-hidden="true" className="shrink-0 text-slate" />
          Connect your wallet to test this on BSC testnet too.
        </>
      )}
    </p>
  );
}
