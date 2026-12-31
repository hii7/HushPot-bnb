import { ArrowUpRightIcon, CheckCircleIcon, PlusIcon } from "@phosphor-icons/react";
import { potShortfall, type Flow } from "@hushpot/domain";
import { Button } from "@/shared/ui/button";
import { LogoMark } from "@/shared/ui/logo";
import { NavyPanel } from "../ui/navy-panel";
import { RevealToggle } from "../ui/reveal-toggle";
import { TokenAmount } from "../ui/token-amount";

type PotCardProps = {
  flow: Flow;
  isOwner: boolean;
  canFund: boolean;
  revealed: boolean;
  opening: boolean;
  onReveal: (revealed: boolean) => void;
  onFund: () => void;
  onWithdraw: () => void;
};

export function PotCard({
  flow,
  isOwner,
  canFund,
  revealed,
  opening,
  onReveal,
  onFund,
  onWithdraw,
}: PotCardProps) {
  const covered = canFund && revealed && potShortfall(flow) === 0n;
  return (
    <section aria-labelledby="pot-title">
      <NavyPanel
        className="flex min-h-[25rem] flex-col justify-between gap-10 rounded-panel p-5 sm:p-6"
      >
        <div className="grid justify-items-start gap-7">
          <div className="flex w-full items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-paper text-ink">
              <LogoMark />
            </span>
            <h2 id="pot-title" className="text-xl">
              Pot
            </h2>
          </div>
          <div className="grid gap-2">
            <TokenAmount
              value={revealed ? flow.pot : null}
              seed={`pot-${flow.id}`}
              logoSize={38}
              onNavy
              className="text-2xl"
            />
            <p className="text-sm text-white/90">Money set aside for this flow. Only its owner can open it.</p>
          </div>
          {isOwner && <RevealToggle subject="amounts" revealed={revealed} opening={opening} onChange={onReveal} onNavy />}
        </div>
        {isOwner && <div className="grid gap-3 rounded-panel bg-paper p-4 text-ink">
          {covered && (
            <p className="flex items-center gap-2 text-sm text-ok">
              <CheckCircleIcon size={18} weight="fill" aria-hidden="true" />
              Covers the full limit of every step
            </p>
          )}
          <div className="grid auto-cols-fr grid-flow-col gap-2">
            {canFund && (
              <Button onClick={onFund} icon={<PlusIcon size={16} aria-hidden="true" />} className="px-3!">
                Add money
              </Button>
            )}
            <Button
              variant="secondary"
              onClick={onWithdraw}
              disabled={revealed && flow.pot === 0n}
              icon={<ArrowUpRightIcon size={16} aria-hidden="true" />}
              className="px-3!"
            >
              Withdraw
            </Button>
          </div>
        </div>}
      </NavyPanel>
    </section>
  );
}
