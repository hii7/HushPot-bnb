import { accessToPaid, accessToRequested, settlesInPublic, type SealedStep, type Viewer } from "@hushpot/domain";

export type ReceiptViewer = Exclude<Viewer, "recipient">;

type ViewerCopy = {
  value: ReceiptViewer;
  label: string;
  explanation: string;
  bridgeExplanation?: string;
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
    bridgeExplanation: "Your agent knows the amounts it can enter, and bridge amounts, which are public.",
    opensAmounts: false,
  },
  {
    value: "public",
    label: "Public",
    explanation: "Anyone can see the wallets and the time of the run. Every amount stays encrypted.",
    bridgeExplanation: "Anyone can see the wallets, the time and bridge amounts. Every other amount stays encrypted.",
    opensAmounts: false,
  },
];

export type ReceiptView = { viewer: ReceiptViewer; opened: boolean };

export function findViewer(viewer: ReceiptViewer): ViewerCopy | undefined {
  return RECEIPT_VIEWERS.find((entry) => entry.value === viewer);
}

export function explainView(copy: ViewerCopy, steps: readonly SealedStep[]): string {
  return (steps.some(settlesInPublic) && copy.bridgeExplanation) || copy.explanation;
}

export function canReadRequested({ viewer, opened }: ReceiptView, step: SealedStep): boolean {
  return opened && accessToRequested(viewer, step) === "visible";
}

export function canReadPaid({ viewer, opened }: ReceiptView, step: SealedStep): boolean {
  return opened && accessToPaid(viewer, step) === "visible";
}
