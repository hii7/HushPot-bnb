"use client";

import { useState } from "react";
import type { BrandName } from "@/shared/brand/brands";
import { AgentAbilities } from "./agent-abilities";
import { ExampleConversation } from "./example-conversation";
import { FlowConnection } from "./flow-connection";

export function ConnectDesk() {
  const [client, setClient] = useState<BrandName>("claude");
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div className="contents lg:flex lg:flex-col lg:gap-5">
        <FlowConnection client={client} onClientChange={setClient} />
        <AgentAbilities className="order-1 grow lg:order-none" />
      </div>
      <ExampleConversation client={client} />
    </div>
  );
}
