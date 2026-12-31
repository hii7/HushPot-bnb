"use client";

import { CheckIcon, CopyIcon } from "@phosphor-icons/react";
import clsx from "clsx";
import { useEffect, useState } from "react";

const CONFIRM_MS = 1800;

type CopyIconButtonProps = { text: string; label: string; className?: string };

export function CopyIconButton({ text, label, className }: CopyIconButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), CONFIRM_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <button
      type="button"
      title={label}
      aria-label={copied ? "Copied" : label}
      onClick={() => void navigator.clipboard.writeText(text).then(() => setCopied(true), () => undefined)}
      className={clsx("grid size-8 place-items-center rounded-control text-slate transition-colors hover:bg-ink/7 hover:text-ink", className)}
    >
      {copied ? <CheckIcon size={16} className="text-ok" /> : <CopyIcon size={16} />}
    </button>
  );
}
