"use client";

import { CheckIcon, CopyIcon } from "@phosphor-icons/react";
import { useEffect, useState, type ComponentProps } from "react";
import { useNoticeStore } from "@/shared/stores/notice-store";
import { Button } from "./button";

type CopyButtonProps = Omit<ComponentProps<typeof Button>, "onClick" | "icon" | "children"> & {
  text: string;
  label?: string;
};

export function CopyButton({ text, label = "Copy", ...props }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const notify = useNoticeStore((state) => state.notify);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      notify("Your browser blocked copying. Select the text instead.", "stop");
    }
  }

  return (
    <Button {...props} onClick={copy} icon={copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}>
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </Button>
  );
}
