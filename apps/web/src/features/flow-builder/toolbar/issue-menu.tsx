"use client";

import { CaretDownIcon } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { useId } from "react";
import { swift } from "@/shared/motion/transitions";
import { useWalletStore } from "@/shared/stores/wallet-store";
import { StatusLabel } from "@/shared/ui/status-label";
import { useBuilderStore } from "../builder-store";
import { findIssues, ISSUE_COPY, summariseIssues } from "../model/issue-copy";
import { stepTitle } from "../model/step-catalog";

type IssueMenuProps = { open: boolean; onOpenChange: (open: boolean) => void };

export function IssueMenu({ open, onOpenChange }: IssueMenuProps) {
  const listId = useId();
  const draft = useBuilderStore((state) => state.draft);
  const available = useWalletStore((state) => state.balances?.privateUsdc ?? null);
  const inspect = useBuilderStore((state) => state.inspect);
  const issues = findIssues(draft, available);
  const { tone, text } = summariseIssues(issues);
  const label = <StatusLabel tone={tone}>{text}</StatusLabel>;

  if (issues.length === 0) return <span role="status">{label}</span>;

  return (
    <div
      className="relative"
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && onOpenChange(false)}
      onKeyDown={(event) => event.key === "Escape" && onOpenChange(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => onOpenChange(!open)}
        className="flex h-10 items-center gap-1.5 rounded-full"
      >
        {label}
        <CaretDownIcon size={14} className="text-slate" />
      </button>
      {open && (
        <motion.ul
          id={listId}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={swift}
          className="absolute top-full left-0 z-20 mt-1 w-80 max-w-[calc(100vw-2.5rem)] divide-y divide-line rounded-control border border-line bg-paper px-4 shadow-float"
        >
          {issues.map((issue) => {
            const { message, opens } = ISSUE_COPY[issue.code];
            const step = draft.steps.find((entry) => entry.id === issue.stepId);
            return (
              <li key={`${issue.code}-${issue.stepId}`}>
                <button
                  type="button"
                  onClick={() => {
                    onOpenChange(false);
                    inspect(issue.stepId, opens);
                  }}
                  className="grid min-h-12 w-full content-center py-2.5 text-left text-sm underline-offset-4 hover:underline"
                >
                  {message}
                  {step && <span className="text-xs text-faint">{stepTitle(step)}</span>}
                </button>
              </li>
            );
          })}
        </motion.ul>
      )}
    </div>
  );
}
