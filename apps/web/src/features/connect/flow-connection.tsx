"use client";

import { flowStatus, hasEnded, type Flow } from "@hushpot/domain";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/shared/brand/brand-logo";
import { AGENT_BRANDS, type BrandName } from "@/shared/brand/brands";
import { useFlowStore } from "@/shared/stores/flow-store";
import { useOwnSealed } from "@/shared/stores/use-own-sealed";
import { ButtonLink } from "@/shared/ui/button";
import { SelectField } from "@/shared/ui/field";
import { Skeleton } from "@/shared/ui/skeleton";
import { SealedStrategies } from "@/shared/wallet/sealed-strategies";
import { WalletGate } from "@/shared/wallet/wallet-gate";
import { ClientSwitch } from "./client-switch";
import { SetupPanel } from "./setup-panel";

type ClientChoice = { client: BrandName; onClientChange: (client: BrandName) => void };

type ActiveFlowConnectionProps = ClientChoice & { flows: readonly Flow[]; initial: Flow };

function FlowConnectionSkeleton() {
  return (
    <div role="status" className="grid gap-6">
      <span className="sr-only">Loading your flows</span>
      <Skeleton className="h-[4.4375rem]" />
      <Skeleton className="h-[10.3125rem] sm:h-32" />
      <Skeleton className="h-[27.125rem] sm:h-[24.9375rem]" />
    </div>
  );
}

function NoActiveFlow() {
  return (
    <div className="grid justify-items-start gap-5 rounded-panel bg-seal-soft p-6">
      <span className="flex -space-x-2">
        {AGENT_BRANDS.map((brand) => (
          <BrandLogo key={brand} name={brand} size={44} />
        ))}
      </span>
      <p className="max-w-sm text-base text-slate">
        You have no active flow. Create one with its recipients and limits, and its URL will appear here.
      </p>
      <ButtonLink href="/flows/new">Create a flow</ButtonLink>
    </div>
  );
}

function ActiveFlowConnection({ flows, initial, client, onClientChange }: ActiveFlowConnectionProps) {
  const [selectedId, setSelectedId] = useState(initial.id);
  const selected = flows.find((flow) => flow.id === selectedId) ?? initial;
  return (
    <div className="grid gap-6">
      <SelectField
        label="Flow"
        value={selected.id}
        onChange={(event) => setSelectedId(Number(event.target.value))}
      >
        {flows.map((flow) => (
          <option key={flow.id} value={flow.id}>
            {flow.name}
          </option>
        ))}
      </SelectField>
      <ClientSwitch value={client} onChange={onClientChange} />
      <SetupPanel client={client} flow={selected} />
    </div>
  );
}

function OwnFlowConnection({ client, onClientChange }: ClientChoice) {
  const flows = useFlowStore((state) => state.flows);
  const sealed = useOwnSealed();
  const now = useFlowStore((state) => state.now);
  const loadFlows = useFlowStore((state) => state.loadFlows);

  useEffect(() => {
    void loadFlows();
  }, [loadFlows]);

  const active = flows?.filter((flow) => !hasEnded(flowStatus(flow, now)));
  const first = active?.[0];

  if (!active) return <FlowConnectionSkeleton />;
  if (!first) return sealed.length > 0 ? <SealedStrategies flowIds={sealed} /> : <NoActiveFlow />;
  return <ActiveFlowConnection flows={active} initial={first} client={client} onClientChange={onClientChange} />;
}

export function FlowConnection(choice: ClientChoice) {
  return (
    <section
      aria-labelledby="flow-connection"
      className="rounded-panel bg-paper p-5 pt-7 shadow-node ring-1 ring-ink/5 sm:p-8"
    >
      <h2 id="flow-connection" className="pb-6 text-title">
        Connect your agent
      </h2>
      <WalletGate fallback={<FlowConnectionSkeleton />}>
        <OwnFlowConnection {...choice} />
      </WalletGate>
    </section>
  );
}
