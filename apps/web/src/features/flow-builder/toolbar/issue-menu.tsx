"use client";

import { CaretDownIcon, MagicWandIcon } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { useId } from "react";
import { swift } from "@/shared/motion/transitions";
import { useWalletStore } from "@/shared/stores/wallet-store";
import { StatusLabel } from "@/shared/ui/status-label";
import { useBuilderStore } from "../builder-store";
import { findIssues, ISSUE_COPY, summariseIssues } from "../model/issue-copy";
import { stepTitle } from "../model/step-catalog";
import { useTestData } from "../use-test-data";

type IssueMenuProps = { open: boolean; onOpenChange: (open: boolean) => void };

export function IssueMenu({ open, onOpenChange }: IssueMenuProps) {
  const listId = useId();
  const draft = useBuilderStore((state) => state.draft);
  const available = useWalletStore((state) => state.balances?.privateUsdc ?? null);
  const inspect = useBuilderStore((state) => state.inspect);
  const fillTestData = useTestData();
  const issues = findIssues(draft, available);
  const { tone, text } = summariseIssues(issues);
  const label = <StatusLabel tone={tone}>{text}</StatusLabel>;

  if (issues.length === 0) return <span data-tour="draft-ready" role="status">{label}</span>;

  return (
    <div
      data-tour={tone === "stop" ? "issues" : "draft-ready"}
      className="sm:relative"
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
          className="absolute top-full left-5 z-20 mt-1 w-80 sm:left-0 max-w-[calc(100vw-2.5rem)] divide-y divide-line rounded-control border border-line bg-paper px-4 shadow-float"
        >
          {tone === "stop" && draft.steps.length > 0 && (
            <li>
              <button
                type="button"
                data-tour="fill"
                onClick={() => {
                  onOpenChange(false);
                  void fillTestData();
                }}
                className="flex w-full items-center gap-3 py-3 text-left text-sm text-seal"
              >
                <MagicWandIcon size={20} className="shrink-0" />
                <span className="grid">
                  Fill with test data
                  <span className="text-xs text-faint">Test wallets and small amounts for every empty field</span>
                </span>
              </button>
            </li>
          )}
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
