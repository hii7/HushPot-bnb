"use client";

import { EyeIcon, EyeSlashIcon } from "@phosphor-icons/react";
import { Button } from "@/shared/ui/button";

type RevealToggleProps = {
  subject: string;
  revealed: boolean;
  opening: boolean;
  onChange: (revealed: boolean) => void;
  onNavy?: boolean;
  className?: string;
};

export function RevealToggle({ subject, revealed, opening, onChange, onNavy = false, className }: RevealToggleProps) {
  return (
    <Button
      variant={onNavy ? "onNavy" : "secondary"}
      icon={revealed ? <EyeSlashIcon size={16} /> : <EyeIcon size={16} />}
      onClick={() => onChange(!revealed)}
      busy={opening}
      className={className}
    >
      {opening ? "Opening" : revealed ? `Hide ${subject}` : `Reveal ${subject}`}
    </Button>
  );
}
