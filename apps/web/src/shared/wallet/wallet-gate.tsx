"use client";

import { useState, type ReactNode } from "react";
import { useWalletStore, type WalletStatus } from "@/shared/stores/wallet-store";
import { Button, ButtonLink } from "@/shared/ui/button";
import { LogoMark } from "@/shared/ui/logo";

const TITLES: Partial<Record<WalletStatus, { title: string; text: string }>> = {
  "not-live": {
    title: "HushPot is not on testnet yet",
    text: "The contract still has to be deployed to BSC testnet. You can already compose a flow on the canvas.",
  },
  missing: {
    title: "You need a browser wallet",
    text: "Install one such as MetaMask, then reload this page. HushPot never asks for your private key.",
  },
  disconnected: {
    title: "Connect your wallet",
    text: "Your flows and balances are read from BSC testnet. Amounts stay sealed until you sign to open them.",
  },
  "wrong-network": {
    title: "Switch to BSC testnet",
    text: "Your wallet is on another network. HushPot only uses test money, so it runs on BSC testnet.",
  },
};

export function GateAction({ status }: { status: WalletStatus }) {
  const connect = useWalletStore((state) => state.connect);
  const switchNetwork = useWalletStore((state) => state.switchNetwork);
  const [busy, setBusy] = useState(false);

  async function perform(action: () => Promise<void>) {
    setBusy(true);
    await action();
    setBusy(false);
  }

  if (status === "disconnected") {
    return (
      <Button busy={busy} onClick={() => perform(connect)}>
        {busy ? "Check your wallet" : "Connect wallet"}
      </Button>
    );
  }
  if (status === "wrong-network") {
    return (
      <Button busy={busy} onClick={() => perform(switchNetwork)}>
        {busy ? "Check your wallet" : "Switch network"}
      </Button>
    );
  }
  if (status === "not-live") return <ButtonLink href="/flows/new">Open the canvas</ButtonLink>;
  return (
    <ButtonLink href="https://metamask.io/download" target="_blank" rel="noreferrer">
      Get MetaMask
    </ButtonLink>
  );
}

export function WalletGate({ children, fallback }: { children: ReactNode; fallback: ReactNode }) {
  const status = useWalletStore((state) => state.status);
  if (status === "ready") return children;
  const copy = TITLES[status];
  if (!copy) return fallback;
  return (
    <section className="grid justify-items-start gap-6 rounded-panel bg-paper p-6 shadow-node ring-1 ring-line sm:p-10">
      <span className="grid size-12 place-items-center rounded-full bg-seal-soft">
        <LogoMark className="size-7" />
      </span>
      <div className="grid max-w-xl gap-2">
        <h2 className="text-headline">{copy.title}</h2>
        <p className="text-slate">{copy.text}</p>
      </div>
      <GateAction status={status} />
    </section>
  );
}
