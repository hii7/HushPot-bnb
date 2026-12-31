import { useFlowStore } from "@/shared/stores/flow-store";
import { useWalletStore } from "@/shared/stores/wallet-store";
import { useBuilderStore } from "./builder-store";
import { fillWithTestData } from "./model/test-data";

export function useTestData(): () => Promise<void> {
  const editDraft = useBuilderStore((state) => state.editDraft);

  return async function fill() {
    const { account } = useWalletStore.getState();
    if (account && !useFlowStore.getState().flows) await useFlowStore.getState().loadFlows();
    const lastAgent = useFlowStore.getState().flows?.[0]?.agent ?? account;
    editDraft(fillWithTestData(useBuilderStore.getState().draft, lastAgent));
  };
}
