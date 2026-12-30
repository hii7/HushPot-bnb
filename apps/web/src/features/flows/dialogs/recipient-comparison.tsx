import { LockKeyIcon, ProhibitIcon, QuestionIcon, type Icon } from "@phosphor-icons/react";
import { shortenAddress, type Address } from "@hushpot/domain";
import clsx from "clsx";
import { motion } from "motion/react";
import { WalletAvatar } from "@/shared/brand/wallet-avatar";
import { swift } from "@/shared/motion/transitions";

type Tone = "locked" | "untested" | "rejected";

const TONES: Record<Tone, { surface: string; badge: string; icon: Icon }> = {
  locked: { surface: "bg-ok-soft ring-ok/25", badge: "bg-ok", icon: LockKeyIcon },
  untested: { surface: "bg-mist ring-line-strong", badge: "bg-slate", icon: QuestionIcon },
  rejected: { surface: "bg-stop-soft ring-stop/40", badge: "bg-stop", icon: ProhibitIcon },
};

type WalletCardProps = { tone: Tone; caption: string; address: Address; name?: string };

function WalletCard({ tone, caption, address, name }: WalletCardProps) {
  const { surface, badge, icon: Badge } = TONES[tone];
  return (
    <div className={clsx("grid justify-items-center gap-2 rounded-panel px-2 py-4 text-center ring-1", surface)}>
      <span className="relative">
        <WalletAvatar address={address} name={name} size={52} />
        <span
          aria-hidden="true"
          className={clsx("absolute -right-1.5 -bottom-1 grid size-6 place-items-center rounded-full text-paper ring-2 ring-paper", badge)}
        >
          <Badge size={14} weight="bold" />
        </span>
      </span>
      <span className="grid">
        <span className="text-sm">{caption}</span>
        <span className="font-mono text-xs text-slate">{shortenAddress(address)}</span>
      </span>
    </div>
  );
}

type RecipientComparisonProps = { expected: Address; name: string; attempted: Address; rejected: boolean };

export function RecipientComparison({ expected, name, attempted, rejected }: RecipientComparisonProps) {
  return (
    <div className="grid grid-cols-2 gap-2">
      <WalletCard tone="locked" caption={`${name}, locked`} address={expected} name={name} />
      <motion.div
        animate={{ x: rejected ? [0, -7, 6, -3, 0] : 0 }}
        transition={{ ...swift, duration: 0.42 }}
        className="grid"
      >
        <WalletCard
          tone={rejected ? "rejected" : "untested"}
          caption={rejected ? "Rejected wallet" : "This run tries"}
          address={attempted}
        />
      </motion.div>
    </div>
  );
}
