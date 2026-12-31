import { accessFor, REQUESTED_FIELD, type SealedStep, type Viewer } from "@hushpot/domain";

export type ReceiptViewer = Exclude<Viewer, "recipient">;

type ViewerCopy = {
  value: ReceiptViewer;
  label: string;
  explanation: string;
  opensAmounts: boolean;
};

export const RECEIPT_VIEWERS: readonly ViewerCopy[] = [
  {
    value: "owner",
    label: "Owner",
    explanation: "You can open every amount, and see which steps were not paid.",
    opensAmounts: true,
  },
  {
    value: "accountant",
    label: "Accountant",
    explanation: "Your accountant can open every payment, but not your limits or the pot, and cannot move money.",
    opensAmounts: true,
  },
  {
    value: "agent",
    label: "Agent",
    explanation: "Your agent knows only the amounts it can enter. It is never told what a step was paid.",
    opensAmounts: false,
  },
  {
    value: "public",
    label: "Public",
    explanation: "Anyone can see the wallets and the time of the run. Every amount stays encrypted.",
    opensAmounts: false,
  },
];

export type ReceiptView = { viewer: ReceiptViewer; opened: boolean };

export function findViewer(viewer: ReceiptViewer): ViewerCopy | undefined {
  return RECEIPT_VIEWERS.find((entry) => entry.value === viewer);
}

export function canReadRequested({ viewer, opened }: ReceiptView, step: SealedStep): boolean {
  return opened && accessFor(viewer, REQUESTED_FIELD[step.rule]) === "visible";
}

export function canReadPaid({ viewer, opened }: ReceiptView): boolean {
  return opened && accessFor(viewer, "unpaid-step") === "visible";
}
