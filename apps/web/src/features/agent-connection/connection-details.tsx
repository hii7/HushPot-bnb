"use client";

import { describeAgentConnection } from "@hushpot/application";
import { STEP_TRAITS, type Flow } from "@hushpot/domain";
import { useAgentNeedsFees } from "@/shared/lib/use-agent-fees";
import { formatDate } from "@/shared/lib/format-date";
import { useOrigin } from "@/shared/lib/use-origin";
import { CopyButton } from "@/shared/ui/copy-button";
import { CodeBlock } from "./code-block";

const SIGNER_COMMAND = "claude mcp add hushpot-signer -- node <path to HushPot>/packages/agent-signer/bin/hushpot-signer.mjs";

function describeFlow({ steps }: Flow): string {
  return steps.map((step) => STEP_TRAITS[step.kind].title).join(" → ");
}

function describeGuardrails({ steps, intervalDays, expiresAt }: Flow): string {
  const capped = steps.filter((step) => step.rule === "capped").length;
  return [
    "recipients locked",
    capped > 0 ? `${capped} private ${capped === 1 ? "cap" : "caps"}` : "amounts fixed",
    "approval before every run",
    intervalDays > 0 ? `${intervalDays} days between runs` : "no waiting time",
    `ends ${formatDate(expiresAt)}`,
  ].join(", ");
}

export function ConnectionDetails({ flow }: { flow: Flow }) {
  const connection = describeAgentConnection(useOrigin(), flow);
  const agentNeedsFees = useAgentNeedsFees(flow.agent);
  const warnings = [
    ...(agentNeedsFees ? [`Send a little test BNB to the agent wallet ${flow.agent}, or it cannot run this flow.`] : []),
    ...(flow.approved ? [] : ["The next run still needs your approval on the flow page."]),
  ];
  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <p className="text-sm text-slate">MCP server URL</p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <code className="flex min-h-11 min-w-0 flex-1 items-center rounded-control bg-mist px-3.5 py-2 font-mono text-xs break-all ring-2 ring-seal/35">
            {connection.url}
          </code>
          <CopyButton text={connection.url} label="Copy URL" />
        </div>
        <p className="text-xs text-pretty text-slate">
          It opens your private strategy, so give it only to your agent. It cannot move money by itself.
        </p>
      </div>
      <div className="grid gap-2 rounded-panel p-5 text-sm ring-1 ring-line">
        <h3>How to use</h3>
        <ol className="grid list-decimal gap-1.5 pl-5 text-slate">
          <li>Copy the MCP URL above, or run the first command below.</li>
          <li>Add the HushPot signer, which keeps the agent key on your computer.</li>
          <li>
            Ask your agent to run the flow. It calls <code className="font-mono text-xs text-ink">run</code>, gets an
            unsigned transaction, and the signer sends it.
          </li>
        </ol>
      </div>
      <CodeBlock title="Add to Claude Code" text={connection.command} label="Copy command" />
      <CodeBlock title="Add the signer" text={SIGNER_COMMAND} label="Copy command" />
      <CodeBlock title="Config for other clients" text={connection.config} label="Copy JSON" />
      {warnings.length > 0 && (
        <ul className="grid gap-1.5 text-sm text-warn">
          {warnings.map((warning) => (
            <li key={warning} className="wrap-anywhere">
              {warning}
            </li>
          ))}
        </ul>
      )}
      <div className="grid gap-2 border-t border-line pt-4 text-xs text-slate">
        <p>
          Need readable docs?{" "}
          <a href={connection.skillUrl} target="_blank" rel="noreferrer" className="text-seal underline underline-offset-4">
            Open SKILL.md
          </a>{" "}
          for the same URL and the signing steps.
        </p>
        <p>
          Flow: {describeFlow(flow)}. Guardrails: {describeGuardrails(flow)}.
        </p>
      </div>
    </div>
  );
}
