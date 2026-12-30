"use client";

import type { Address } from "@hushpot/domain";
import { CalendarDotsIcon, ReceiptIcon, RobotIcon } from "@phosphor-icons/react";
import { previewAccounts } from "@/composition/preview-accounts";
import { TokenLogo } from "@/shared/brand/token-logo";
import { SelectField, TextField } from "@/shared/ui/field";
import { useBuilderStore } from "../builder-store";
import { AddressField } from "../fields/address-field";
import { InlineAction } from "../fields/inline-action";
import { PotField } from "../fields/pot-field";
import { AgentLogos } from "../nodes/emblems";
import { IconTile, PanelCard } from "./panel-card";

type NumberChoice = { value: number; label: string };

const VALIDITY: readonly NumberChoice[] = [
  { value: 30, label: "30 days" },
  { value: 90, label: "90 days" },
  { value: 180, label: "180 days" },
  { value: 365, label: "1 year" },
];

const INTERVALS: readonly NumberChoice[] = [
  { value: 0, label: "No minimum" },
  { value: 1, label: "1 day" },
  { value: 7, label: "7 days" },
  { value: 14, label: "14 days" },
  { value: 30, label: "30 days" },
];

type NumberSelectProps = {
  label: string;
  value: number;
  choices: readonly NumberChoice[];
  onChange: (value: number) => void;
};

function NumberSelect({ label, value, choices, onChange }: NumberSelectProps) {
  return (
    <SelectField label={label} value={value} onChange={(event) => onChange(Number(event.target.value))}>
      {choices.map((choice) => (
        <option key={choice.value} value={choice.value}>
          {choice.label}
        </option>
      ))}
    </SelectField>
  );
}

type WalletFieldProps = {
  label: string;
  hint: string;
  offer: string;
  preview: Address;
  value: Address | null;
  onChange: (value: Address | null) => void;
};

function WalletField({ label, hint, offer, preview, value, onChange }: WalletFieldProps) {
  return (
    <div className="grid gap-1">
      <AddressField label={label} value={value} onChange={onChange} hint={hint} />
      {value === null && <InlineAction onClick={() => onChange(preview)}>{offer}</InlineAction>}
    </div>
  );
}

export function FlowSettings() {
  const { name, agent, accountant, expiresInDays, intervalDays } = useBuilderStore((state) => state.draft);
  const editDraft = useBuilderStore((state) => state.editDraft);
  return (
    <div className="grid gap-3">
      <div className="px-1 pb-1">
        <TextField
          label="Name"
          value={name}
          maxLength={48}
          placeholder="Monthly team pay"
          onChange={(event) => editDraft({ name: event.target.value })}
        />
      </div>
      <PanelCard
        title="Who runs it"
        emblem={
          <IconTile className="bg-ink text-paper">
            <RobotIcon size={16} weight="fill" />
          </IconTile>
        }
        aside={<AgentLogos />}
      >
        <WalletField
          label="Agent wallet"
          hint="The only wallet besides yours that can run this flow."
          offer="Use preview agent wallet"
          preview={previewAccounts.agent}
          value={agent}
          onChange={(address) => editDraft({ agent: address })}
        />
      </PanelCard>
      <PanelCard title="What it can spend" emblem={<TokenLogo token="cUSDC" size={26} />}>
        <PotField />
      </PanelCard>
      <PanelCard
        title="When it can run"
        emblem={
          <IconTile>
            <CalendarDotsIcon size={16} weight="fill" />
          </IconTile>
        }
      >
        <NumberSelect
          label="Valid for"
          value={expiresInDays}
          choices={VALIDITY}
          onChange={(days) => editDraft({ expiresInDays: days })}
        />
        <NumberSelect
          label="Minimum days between runs"
          value={intervalDays}
          choices={INTERVALS}
          onChange={(days) => editDraft({ intervalDays: days })}
        />
      </PanelCard>
      <PanelCard
        title="Who checks the books"
        emblem={
          <IconTile className="bg-bridge text-ink">
            <ReceiptIcon size={16} weight="fill" />
          </IconTile>
        }
      >
        <WalletField
          label="Accountant (optional)"
          hint="Can read what was paid. Cannot move money."
          offer="Use preview accountant"
          preview={previewAccounts.accountant}
          value={accountant}
          onChange={(address) => editDraft({ accountant: address })}
        />
      </PanelCard>
    </div>
  );
}
